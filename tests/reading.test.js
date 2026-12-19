import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Matrix4, Vector3, PerspectiveCamera } from 'three'
import { limb } from '../src/pilot.js'
import { createReader } from '../src/motion/readMail.js'
import { makeReader } from '../src/objects/reader.js'

function sample(reader, index, count, quiet = false) {
  return Array.from({ length: count }, () => reader.step(index, 1 / 60, 0.5, 1, quiet))
}

test('open gloves before departure, catch the next print, lift it and read in both directions', () => {
  for (const quiet of [false, true]) {
    const reader = createReader()
    const first = sample(reader, 0, 90, quiet).at(-1)
    assert.equal(first.grip, 1)
    assert.equal(first.lift, 1)
    let last = 0
    for (const index of [1, 2, 3, 4, 5, 4, 3, 2, 1, 0]) {
      const frames = sample(reader, index, 90, quiet)
      assert.equal(frames[0].old, last)
      assert.equal(frames[0].direction, Math.sign(index - last))
      assert.equal(frames.find((m) => m.release > 0).grip, 0)
      assert.ok(frames.some((m) => m.arrive > 0 && m.old === last && m.grip === 0))
      const caught = frames.find((m) => m.arrive === 1 && m.grip === 1)
      assert.ok(caught.lift < 0.5)
      const end = frames.at(-1)
      assert.deepEqual([end.index, end.old, end.grip, end.read], [index, -1, 1, 1])
      if (!quiet) assert.ok(end.scan > caught.scan)
      last = index
    }
  }
})

test('rapid scroll keeps only the latest selection and leaving releases the last card', () => {
  const reader = createReader()
  sample(reader, 0, 65)
  for (const i of [3, 1, 2, 5, 3, 1, 5, 4]) sample(reader, i, 7)
  const mail = sample(reader, 4, 90).at(-1)
  assert.deepEqual([mail.index, mail.old, mail.grip], [4, -1, 1])
  const leaving = reader.step(4, 0.016, 1, 0.6, false)
  assert.equal(leaving.grip, 0)
  assert.ok(leaving.exit > 0)
  assert.equal(reader.step(4, 0.016, 1, 0, false), null)
  const back = sample(reader, 5, 1)[0]
  assert.equal(back.old, -1)
  assert.ok(back.arrive < 0.2)
})

function gaps(hand, card) {
  const inverse = card.matrixWorld.clone().invert(),
    matrix = new Matrix4(),
    p = new Vector3()
  let front = Infinity,
    back = Infinity
  hand.traverseVisible((mesh) => {
    if (!mesh.isMesh) return
    matrix.multiplyMatrices(inverse, mesh.matrixWorld)
    const attr = mesh.geometry.attributes.position
    for (let i = 0; i < attr.count; i++) {
      p.fromBufferAttribute(attr, i).applyMatrix4(matrix)
      if (Math.abs(p.x) > 0.959 || Math.abs(p.y) > 0.55) continue
      if (p.z >= 0) front = Math.min(front, p.z)
      else back = Math.min(back, -p.z)
    }
  })
  return [front, back]
}

test('both gloves grip both faces without piercing the paper as it tilts, and the two meshes are reused', () => {
  const root = new Group(),
    camera = new PerspectiveCamera(34, 1, 0.2, 80)
  camera.position.z = 10
  camera.updateMatrixWorld()
  const arms = [-1, 1].map((side) => limb(root, side, true))
  const count = root.children.length
  const reader = createReader(),
    render = makeReader(root, camera, arms)
  let time = 0
  for (const index of [0, 1, 2, 3, 4, 5, 0]) {
    for (const mail of sample(reader, index, 108)) {
      time += 1 / 60
      for (const [i, arm] of arms.entries()) {
        const side = i ? 1 : -1
        arm.pose(new Vector3(side * 1.1, -0.62, 0.86), new Vector3(side, -1, 0), [0, 0, 0])
      }
      const card = render({ ...mail, sourceX: 0.94, sourceY: 0.3, mobile: index % 2 === 1 }, time)
      if (mail.grip !== 1 || mail.arrive !== 1 || Math.round(time * 60) % 11 !== 0) continue
      assert.equal(card.userData.index, index)
      root.updateMatrixWorld(true)
      const geo = card.children[0].geometry
      if (!geo.boundingBox) geo.computeBoundingBox()
      const thickness = geo.boundingBox.max.z
      for (const arm of arms) {
        const dist = gaps(arm.palm.parent, card)
        for (const d of dist)
          assert.ok(
            d >= thickness && d < thickness + 0.025,
            'grip distances ' + dist + ' with edge at ' + thickness,
          )
      }
    }
  }
  assert.equal(root.children.length, count + 2)
  render(null, time)
  assert.ok(root.children.slice(count).every((c) => !c.visible))
})
