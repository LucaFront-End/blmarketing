import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Matrix4, Vector3 } from 'three'
import { limb } from '../src/pilot.js'
import { createCall } from '../src/objects/call.js'
import { curve } from '../src/motion/timeline.js'

const point = new Vector3()
const matrix = new Matrix4()

function inFrame(mesh, frame, measure) {
  const inverse = frame.matrixWorld.clone().invert()
  mesh.traverseVisible((part) => {
    if (!part.isMesh) return
    matrix.multiplyMatrices(inverse, part.matrixWorld)
    const positions = part.geometry.attributes.position
    for (let i = 0; i < positions.count; i++) {
      measure(point.fromBufferAttribute(positions, i).applyMatrix4(matrix))
    }
  })
}

// Signed distance to the rounded handle sections, in telephone units.
// Measure actual glove vertices and not just the animation target.
function handleGap({ x, y, z }) {
  const u2 = (x / 1.65) ** 2
  const dy = Math.abs(y - 0.188 + 0.288 * u2) - (0.195 + 0.06 * u2 ** 2 - 0.142)
  const dz = Math.abs(z) - (0.285 + 0.095 * u2 ** 2 - 0.142)
  return Math.hypot(Math.max(0, dy), Math.max(0, dz)) + Math.min(Math.max(dy, dz), 0) - 0.142
}

test('the glove wraps both sides of the handle during lift, replay and scroll reversal', () => {
  const scene = new Group()
  const suit = new Group()
  const head = new Group()
  scene.add(suit)
  suit.add(head)
  head.position.set(0, 1.006, 0.154)
  head.scale.set(1.115, 1.075, 1.09)
  const arm = limb(suit, -1, true)
  const glove = arm.palm.parent
  const answer = createCall(scene, arm, null, head)
  const home = new Vector3(-1.31, 0.12, 0.83)
  const pole = new Vector3(-0.5, -1, -1)
  function frame(age, weight, t) {
    const talk = curve((age - 0.73) / 1.14)
    suit.position.set(0.02, 0.116 + 0.07 * Math.sin(t * 1.8), 0)
    suit.rotation.set(0.02, -0.363 + talk * 0.26, 0.12 - talk * 0.18, 'ZXY')
    head.rotation.set(0.23 * (1 - talk), -0.19 + talk * 0.3 + 0.18 * Math.sin(t), 0.103, 'YXZ')
    arm.pose(home, pole, [0.17, 0.08, 0.78])
    const { receiver, base, cord } = answer({ age, weight, talk, quiet: false }, t)
    scene.updateMatrixWorld(true)
    let gap = Infinity
    const tips = new Set()
    let thumb = false
    inFrame(glove, receiver, (p) => {
      if (Math.abs(p.x) > 1.65) return
      gap = Math.min(gap, handleGap(p))
      // Check that the four pads curl around the visible face, and
      // the thumb opposes them on the underside of the receiver.
      if (p.z > 0.29 && Math.abs(p.y - 0.188) < 0.08) tips.add(Math.floor(p.x / 0.26))
      if (p.z > 0.08 && p.y < -0.1) thumb = true
    })
    assert.ok(gap > 0, 'no penetration at ' + age + 's and weight ' + weight)
    if (weight >= 0.64 && age >= 0.73) {
      assert.ok(gap < 0.015)
      assert.equal(tips.size, 4)
      assert.ok(thumb)
    }
    inFrame(cord, base, ({ x, y, z }) => {
      const slope = Math.atan(0.355)
      const dy = y - (1.3 - 0.355 * 0.225)
      const dz = z - 0.225
      const h = Math.cos(slope) * dy + Math.sin(slope) * dz
      const r = Math.hypot(x, Math.cos(slope) * dz - Math.sin(slope) * dy)
      assert.ok(r > 1.24 || h > 0.36 || h < 0, 'coil clears the rotary dial')
    })
  }
  for (let i = 0; i <= 50; i++) frame(i * 0.04, 1, i * 0.04)
  for (let i = 50; i >= 0; i--) frame(i * 0.04, 1, 4 - i * 0.04)
  for (let i = 50; i >= 1; i--) frame(2, i / 50, 6 - i * 0.04)
  arm.pose(home, pole, [0.17, 0.08, 0.78])
  answer(null, 6)
  assert.ok(glove.position.distanceTo(home) < 1e-6)
})
