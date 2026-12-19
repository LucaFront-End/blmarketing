import { Group, Vector3 } from 'three'
import { createPostcard } from './postcard.js'
import { curve } from '../motion/timeline.js'

// A common rigid frame for the paper and both finger contacts. Once a
// glove closes, a nod or a change in bank cannot separate it from the edge.
export function placeReadingFrame(frame, mail, t) {
  const { lift, scan, tilt, skim, nod, flip, direction } = mail
  const rock = tilt * Math.sin(t * 1.86)
  frame.position.set(
    0.055 + lift * (0.054 * scan + 0.043 * rock) - 0.13 * flip * direction,
    -0.79 + 0.275 * lift + 0.026 * rock + 0.04 * nod + 0.07 * flip,
    1.39 + 0.06 * (1 - lift) + 0.06 * nod,
  )
  frame.rotation.set(
    0.085 + 0.34 * lift + 0.064 * rock + 0.12 * (skim - 0.5) * lift,
    -0.105 - 0.084 * scan * lift - 0.11 * flip * direction,
    -0.045 + 0.066 * rock + 0.067 * scan * lift - 0.1 * flip * direction,
    'YXZ',
  )
}

export function makeReader(root, camera, arms) {
  let current, previous
  const frame = new Group()
  const origin = new Vector3(),
    depth = new Vector3()
  function paper() {
    const card = createPostcard()
    root.add(card)
    return card
  }
  function setCard(card, index) {
    card.visible = true
    if (card.userData.index !== index) {
      card.userData.setIndex(index)
      card.userData.index = index
    }
    card.position.copy(frame.position)
    card.quaternion.copy(frame.quaternion)
    card.scale.setScalar(1)
  }
  function sail(card, p, dir, quiet) {
    // Clear the open fingers in depth before the sheet sails sideways.
    const flight = curve((p - 0.04) / 0.96)
    const swing = quiet ? 0.38 : 1
    // Mail arrives from the right even when navigating backwards.
    card.position.x -= flight * (dir === 1 ? 3.2 : 3.56) * swing
    card.position.y += swing * (1.62 * flight ** 3 - 0.44 * Math.sin(Math.PI * flight))
    card.position.z += 0.93 * Math.sin(Math.PI * curve(p / 0.78)) + 0.58 * p
    card.rotation.z += dir * p * 1.03 * swing
    card.rotation.y += dir * flight * 3.68 * swing
    card.rotation.x += Math.sin(Math.PI * p) * 0.28 * swing
    card.scale.setScalar(1 - curve(p) * 0.99)
  }
  return function present(mail, t) {
    if (current) current.visible = false
    if (previous) previous.visible = false
    if (!mail || mail.weight <= 0.001) return
    current ??= paper()
    placeReadingFrame(frame, mail, t)
    const { index, old, grip, reach, arrive, release, exit, direction, quiet, mobile } = mail
    if (old >= 0 && release < 1) {
      previous ??= paper()
      setCard(previous, old)
      sail(previous, release, direction, quiet)
      previous.scale.multiplyScalar(1 - exit)
    }
    if (arrive > 0) {
      setCard(current, index)
      if (arrive < 1) {
        // The source point is the edge of the large, readable postcard.
        depth.set(0, 0, 1.35).project(camera)
        origin.set(2 * mail.sourceX, -2 * mail.sourceY, depth.z).unproject(camera)
        root.worldToLocal(origin)
        const u = 1 - arrive
        const arc = Math.sin(arrive * Math.PI)
        const travel = quiet ? 0.22 : 1
        current.position.lerp(origin, curve(u) * travel)
        current.position.x += arc * (mobile ? 0.51 : 0.04) * travel
        current.position.y += arc * (mobile ? -0.14 : -0.53) * travel
        current.position.z += arc * 0.79 + 0.36 * u
        current.rotation.z -= u * 0.66 * direction * travel
        current.rotation.y -= u * 1.18 * direction * travel
        current.rotation.x += arc * 0.27 * travel
        current.scale.setScalar(curve(arrive * 1.47))
      }
      if (exit > 0) sail(current, exit, direction, quiet)
    }
    if (reach > 0) {
      for (const arm of arms) arm.pinch(frame, reach, grip)
    }
    return current
  }
}
