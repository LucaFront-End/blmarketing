import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Box3, Mesh, Object3D, Vector3 } from 'three'
import { filmCamera } from '../src/objects/filmCamera.js'
import { megaphone } from '../src/objects/megaphone.js'
import { computer } from '../src/objects/computer.js'
import { direct, pickupState } from '../src/motion/performance.js'

const props = [
  ['camera', filmCamera, 'flash'],
  ['megaphone', megaphone, 'mouth'],
  ['computer', computer],
]

for (const [name, create, extra] of props) {
  test(`${name} has a solid model, attached hand targets and moving mechanisms`, () => {
    const object = create()
    const { root, grip, action } = object
    assert.ok(root instanceof Object3D)
    const anchors = extra ? [grip, action, object[extra]] : [grip, action]
    for (const anchor of anchors) {
      assert.ok(anchor instanceof Object3D)
      assert.equal(root.getObjectById(anchor.id), anchor)
    }

    // Test the actual vertices, not a bounding rectangle around a sprite.
    const size = new Box3().setFromObject(root, true).getSize(new Vector3())
    assert.ok(size.toArray().every((d) => Number.isFinite(d) && d > 0.3))
    assert.ok(Math.max(size.x, size.y) < 5)
    const meshes = []
    root.traverse((node) => {
      if (node instanceof Mesh) meshes.push(node)
    })
    assert.ok(meshes.length > 1)

    function sample(t, use, hold) {
      object.update(t, use, hold)
      root.updateMatrixWorld(true)
      const points = anchors.map((a) => a.getWorldPosition(new Vector3()))
      for (const p of points) assert.ok(p.toArray().every(Number.isFinite))
      assert.ok(points[0].distanceTo(points[1]) > 0.01)
      const transforms = meshes.flatMap((mesh) => mesh.matrixWorld.elements)
      assert.ok(transforms.every(Number.isFinite))
      return transforms
    }

    sample(0, 0, 0)
    sample(0.3, 0.1, 0.5)
    const held = sample(0.7, 0, 1)
    const used = sample(0.7, 1, 1)
    assert.ok(held.some((value, i) => Math.abs(value - used[i]) > 1e-5))
    sample(1.2, 0, 0)
  })
}

// A deterministic clock drives the same mutable director used by the render loop.
function animator(hz) {
  const take = pickupState()
  let now = 0
  function advance(index, proximity, seconds) {
    for (let i = 0; i < Math.ceil(seconds * hz); i++) {
      now += 1 / hz
      direct(take, index, proximity, 1 / hz, now)
      assert.ok(Object.values(take).every(Number.isFinite))
      for (const key of ['approach', 'grasp', 'lift', 'use', 'key', 'flash']) {
        assert.ok(take[key] >= 0 && take[key] <= 1.001, key)
      }
    }
  }
  return { take, advance }
}

test('approach, grip, lift, use, then release when scrolling away', () => {
  for (const hz of [30, 60, 120]) {
    const { take, advance } = animator(hz)
    advance(0, 0.3, 1)
    assert.ok(take.approach > 0.1 && take.grasp < 0.1 && take.use < 0.01)
    advance(0, 0.62, 1)
    assert.ok(take.grasp > 0.2 && take.lift < 0.15 && take.use < 0.01)
    advance(0, 1, 1)
    assert.ok(take.grasp > 0.95 && take.lift > 0.95 && take.use > 0.95)
    advance(0, 0.62, 1)
    assert.ok(take.grasp > 0.2 && take.lift < 0.15 && take.use < 0.01)
    advance(-1, 0, 1)
    assert.equal(take.index, -1)
    assert.ok(take.approach < 0.01 && take.grasp < 0.01 && take.use < 0.01)
  }
})

test('switching props unwinds the first grip, and cancel immediately clears every effect', () => {
  const { take, advance } = animator(60)
  advance(0, 1, 1)
  for (const next of [1, 2, 1, 0]) {
    const previous = take.index
    advance(next, 1, 1 / 60)
    assert.equal(take.index, previous)
    assert.ok(take.use < 1)
    advance(next, 1, 2)
    assert.equal(take.index, next)
    assert.ok(take.use > 0.9 && take.age > 0)
  }
  direct(take, 0, 1, 1 / 60, 10, true)
  assert.deepEqual(take, pickupState())
})
