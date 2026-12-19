import { Group, Vector3, Quaternion, Euler } from 'three'
import { createHandset } from './handset.js'
import { curve } from '../motion/timeline.js'

// Keep the dial, receiver, cable and glove in the pilot's depth buffer.
// The mouthpiece separates from the cradle only after the fingers close.
export function createCall(scene, arm, brand, head) {
  const kit = new Group()
  scene.add(kit)
  let phone
  const ear = new Vector3()
  const target = new Quaternion(),
    angles = new Euler()
  const scale = 0.47
  // The centre of the upper speaker grille in receiver coordinates.
  const speaker = new Vector3(0, -0.6 * 1.085, 0).applyAxisAngle(new Vector3(0, 0, 1), 0.24)
  speaker.add(new Vector3(1.65, -0.09, 0)).multiplyScalar(scale)
  const offset = new Vector3()
  const earAxis = new Vector3(),
    speakerAxis = new Vector3()
  return (call, time) => {
    kit.visible = !!call && call.weight > 0.004
    if (!kit.visible) return
    if (!phone) {
      phone = createHandset(brand)
      kit.add(phone.base, phone.receiver, phone.cord)
    }
    const { weight, age, quiet } = call
    const { base, receiver, grip, updateCord } = phone
    // Also unwind in order when scrolling back mid-call. Keep the receiver
    // at full size while held so the pads stay tangent to the handle.
    const talk = call.talk * curve((weight - 0.64) / 0.36)
    const reach = curve((age - 0.15) / 0.43) * curve((weight - 0.38) / 0.18)
    const close = curve((age - 0.56) / 0.17) * curve((weight - 0.56) / 0.08)
    const breathe = quiet ? 0 : Math.sin(time * 1.73)
    const lift = Math.sin(talk * Math.PI)
    const swing = quiet ? 0 : Math.sin(time * 2.15)
    const ring = quiet ? 0 : (1 - curve(age / 0.6)) * Math.sin(age * 42)
    const enter = curve(weight / 0.37)
    kit.scale.setScalar(enter)
    kit.position.set(-1.78 * (1 - enter), -1.95 * (1 - enter), 0.4 * (1 - enter))
    base.position.set(-1.68 - 0.55 * talk, -1.8 + 0.05 * breathe, 0.89 - 0.46 * talk)
    base.rotation.set(0.32 + 0.032 * swing, -0.045 + 0.24 * talk, -0.085 + 0.046 * ring)
    base.scale.setScalar(scale)
    receiver.position
      .set(0, 2.91, -0.95)
      .multiplyScalar(scale)
      .applyQuaternion(base.quaternion)
      .add(base.position)
    base.position.y -= 0.18 * lift
    base.position.z -= 0.13 * lift
    // A single quarter turn carries the right speaker up. Turning the
    // opposite end up required a roll through the astronaut's forearm.
    target.setFromEuler(angles.set(-0.49, 0, 1.7 + 0.03 * breathe, 'XYZ'))
    // Anchor the speaker at the left ear pad while the pilot nods.
    // The pad turns with the head. Offset by the projected radius so the
    // two faces meet at their rims instead of intersecting when tilted.
    ear.set(-1.305, -0.109, -0.033)
    head.localToWorld(ear)
    earAxis.set(-1, 0, 0).transformDirection(head.matrixWorld)
    speakerAxis.set(Math.sin(0.24), -Math.cos(0.24), 0).applyQuaternion(target)
    const rim = speakerAxis.cross(earAxis).length() * 0.235
    ear.addScaledVector(earAxis, rim + 0.011)
    ear.sub(offset.copy(speaker).applyQuaternion(target))
    receiver.position.lerp(ear, talk)
    receiver.position.y += lift * 0.08
    receiver.position.z += lift * 0.56
    receiver.position.x -= lift * (0.17 + 0.16 * talk)

    receiver.quaternion.copy(base.quaternion).slerp(target, curve((talk - 0.06) / 0.92))
    receiver.scale.setScalar(scale)
    updateCord()
    arm.hold(grip, reach, close)
    return phone
  }
}
