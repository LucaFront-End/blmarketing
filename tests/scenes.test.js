import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Group, Vector3 } from 'three'
import { createCall } from '../src/objects/call.js'
import { createCinema } from '../src/objects/cinema.js'
import { createReviewStar } from '../src/objects/reviewStar.js'
import { curve } from '../src/motion/timeline.js'

test('the beam origin stays on the illuminated lens while the reels rotate', () => {
  const projector = createCinema()
  const bounds = new Box3().setFromObject(projector)
  const lens = () => projector.userData.lens.getWorldPosition(new Vector3())
  const p = lens()
  assert.ok(Math.abs(bounds.max.x - 1) < 0.001)
  // The barrel is angled toward the viewer. Its outer rim extends
  // farther right than the optical axis. Check the glass itself.
  let distance = Infinity
  projector.traverse((node) => {
    if (!node.isMesh || !node.material.emissive?.getHex()) return
    const pos = node.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const vertex = new Vector3().fromBufferAttribute(pos, i).applyMatrix4(node.matrixWorld)
      distance = Math.min(distance, p.distanceTo(vertex))
    }
  })
  assert.ok(p.x > 0 && distance < 1e-6)
  let spools
  projector.traverse((node) => {
    if (node.isInstancedMesh && node.count === 2) spools = node
  })
  assert.ok(spools)
  const initial = spools.instanceMatrix.array.slice()
  projector.userData.animate(0.63, 1, false)
  assert.notDeepEqual(initial, spools.instanceMatrix.array)
  const changed = spools.instanceMatrix.array.slice()
  projector.userData.animate(0.87, 1, true)
  assert.deepEqual(changed, spools.instanceMatrix.array)
  assert.ok(lens().distanceTo(p) < 1e-6)
  const star = new Box3().setFromObject(createReviewStar()).getSize(new Vector3())
  assert.ok(star.x > 0 && star.y > 0 && star.z > 0)
})
test('the hand closes before lift, tracks the earpiece and returns to the cradle', () => {
  const scene = new Group(),
    head = new Group()
  head.position.set(0, 1.12, 0.15)
  head.rotation.y = 0.19
  scene.add(head)
  let hand
  const arm = {
    hold(grip, reach, close) {
      hand = { grip, reach, close }
    },
  }
  const pose = createCall(scene, arm, null, head)
  const at = (age) => pose({ weight: 1, age, talk: curve((age - 0.73) / 1.14), quiet: true }, age)
  const phone = at(0),
    initial = phone.receiver.position.clone()
  let previous = initial.clone()
  for (let i = 0; i <= 120; i++) {
    const age = i / 60
    const { receiver, cord, grip } = at(age)
    assert.equal(hand.grip, grip)
    assert.ok(previous.distanceTo(receiver.position) < 0.085)
    if (age <= 0.73) assert.ok(receiver.position.distanceTo(initial) < 1e-6)
    if (age >= 0.76) assert.equal(hand.close, 1)
    assert.ok(cord.geometry.attributes.position.array.every(Number.isFinite))
    previous.copy(receiver.position)
  }
  assert.ok(previous.distanceTo(initial) > 0.3)
  head.position.x += 0.07
  at(2.1)
  assert.ok(Math.abs(phone.receiver.position.x - previous.x - 0.07) < 1e-6)
  at(0)
  assert.ok(phone.receiver.position.distanceTo(initial) < 1e-6)
  assert.equal(hand.close, 0)
  pose(null, 0)
  assert.equal(phone.receiver.parent.visible, false)
})
