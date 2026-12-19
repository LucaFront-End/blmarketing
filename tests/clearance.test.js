import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { filmCamera } from '../src/objects/filmCamera.js'
import { megaphone } from '../src/objects/megaphone.js'
import { computer } from '../src/objects/computer.js'
import { clearSuit } from '../src/objects/stage.js'

// Independently measure the visible shell in world coordinates, including
// the finder, speaker rim, keyboard and their animated mechanisms.
function extent(body, direction) {
  const point = new T.Vector3()
  let max = -Infinity
  body.traverseVisible((node) => {
    if (!node.isMesh || node.material.transparent) return
    const position = node.geometry.attributes.position
    for (let n = 0; n < position.count; n++) {
      point.fromBufferAttribute(position, n).applyMatrix4(node.matrixWorld)
      max = Math.max(max, point.dot(direction))
    }
  })
  return max
}

test('tools clear a moving visor and chest throughout pickup and release', () => {
  const helmet = new T.Mesh(new T.SphereGeometry(1, 32, 24))
  helmet.scale.set(1.28, 1.08, 1.32)
  const pack = new T.Mesh(new T.BoxGeometry(1.65, 1.45, 1.35))
  pack.position.y = -0.4
  for (const [i, create] of [filmCamera, megaphone, computer].entries()) {
    const tool = create(),
      model = tool.root
    const side = i === 1 ? 1 : -1
    const keyboard = i === 2 ? tool.grip.parent : undefined
    const chestNormal = new T.Vector3(side, 0, 0)
    const visorNormal = new T.Vector3(side, -[0.59, 0.56, 0][i], 0)
    for (let frame = 0; frame <= 12; frame++) {
      const t = frame / 12
      const lift = Math.sin(Math.PI * t)
      const yaw = side * (0.76 + 0.64 * lift)
      helmet.rotation.set(0.15 * t, yaw, 0.12)
      helmet.position.set(0.19 * side * lift, 1.05 + 0.08 * Math.sin(t * 6), 0.1)
      pack.rotation.y = yaw
      helmet.updateMatrixWorld(true)
      pack.updateMatrixWorld(true)
      model.position.set(side * (2.65 - lift * 1.2), -1 + 1.28 * lift, 0.3)
      model.rotation.set(-0.14 * lift, 0.16 * side * lift, 0.17 * t)
      model.scale.setScalar(0.5 + 0.1 * lift)
      tool.update(t, lift, lift)
      model.updateMatrixWorld(true)
      clearSuit(model, helmet, pack, i, keyboard)
      for (const [target, normal] of [
        [helmet, visorNormal],
        [pack, chestNormal],
      ]) {
        if (keyboard && target === helmet) keyboard.visible = false
        const gap = -extent(model, normal.clone().negate()) - extent(target, normal)
        if (keyboard) keyboard.visible = true
        assert.ok(gap > 0.04, 'positive clearance for tool ' + i + ' at frame ' + frame)
      }
      if (keyboard) {
        const normal = new T.Vector3(side, -1.3, 0)
        assert.ok(-extent(keyboard, normal.clone().negate()) - extent(helmet, normal) > 0.04)
      }
      const before = model.position.clone()
      clearSuit(model, helmet, pack, i, keyboard)
      assert.ok(model.position.distanceTo(before) < 1e-6, 'solver must not drift')
    }
  }
})
