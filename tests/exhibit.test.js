import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Group, Scene, Vector3 } from 'three'
import { fitExhibit, newExhibit, updateExhibit } from '../src/motion/exhibit.js'
import { createKeepsake } from '../src/objects/keepsakes.js'
import { createProjectDisplay } from '../src/objects/projectDisplay.js'
const ids = ['cho', 'vel', 'gao', 'rut']

test('each keepsake has a centered two-unit envelope and true depth for rotation', () => {
  for (const id of ids) {
    const obj = createKeepsake(id)
    const bounds = new Box3().setFromObject(obj)
    const size = bounds.getSize(new Vector3())
    assert.ok(bounds.getCenter(new Vector3()).length() < 1e-5)
    assert.ok(Math.abs(Math.max(...size.toArray()) - 2) < 1e-5)
    assert.ok(size.z > 0.8 && size.y > 0.7)
    obj.traverse((mesh) => {
      if (mesh.isMesh) assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
    })
  }
})

test('quick changes converge to the most recent brand, including reduced motion and slower displays', () => {
  for (const fps of [4, 16, 60, 120])
    for (const quiet of [false, true]) {
      const state = newExhibit()
      let pose
      for (const id of ['cho', 'rut', 'vel', 'cho', 'gao']) {
        pose = updateExhibit(state, id, 1, 1 / fps, quiet)
        assert.ok(pose.open >= 0 && pose.open <= 1)
      }
      for (let i = 0; i < fps * 4; i++) pose = updateExhibit(state, 'gao', 1, 1 / fps, quiet)
      assert.equal(pose.id, 'gao')
      assert.equal(pose.open, 1)
      assert.ok(Math.abs(pose.turn) < 0.0001)
      assert.equal(updateExhibit(state, 'gao', 0, 1 / fps, quiet), null)
      assert.equal(state.open, 0)
      assert.equal(state.shown, null)
    }
})

test('the anchored display presents one model, reuses it and disappears during the flight', () => {
  const scene = new Scene(),
    palm = new Group()
  const draw = createProjectDisplay(scene, palm)
  const base = scene.children[0]
  const state = newExhibit()
  let t = 0
  for (const id of [...ids, ...ids]) {
    for (let i = 0; i < 72; i++) {
      t += 1 / 48
      draw(updateExhibit(state, id, 1, 1 / 48, false), t)
    }
    assert.ok(base.visible)
    const visible = base.children.filter((obj) => obj.isGroup && obj.visible && obj.children[0].isGroup)
    assert.equal(visible.length, 1)
    const model = visible[0]
    const first = base.position.y
    palm.position.y += 0.15
    draw(updateExhibit(state, id, 1, 1 / 48, false), t)
    assert.ok(Math.abs(base.position.y - first - 0.15) < 1e-6)
    base.updateMatrixWorld(true)
    assert.ok(new Box3().setFromObject(model).min.x > 1.3)
  }
  assert.equal(base.children.filter((obj) => obj.isGroup && obj.children[0].isGroup).length, ids.length)
  draw(null, t)
  assert.equal(base.visible, false)
})

test('the astronaut fits above mobile controls when scrolling within the case', () => {
  const pt = { x: 115, y: 245, size: 190, ceiling: 70 }
  for (let extra = 0; extra < 238; extra++) {
    const pose = fitExhibit(pt, pt.y - extra)
    assert.ok(pose.y - 0.45 * pose.size >= pt.ceiling - 0.01)
    assert.ok(pose.y + 0.45 * pose.size <= pt.y + 0.45 * pt.size - extra + 0.01)
    assert.ok(pose.size <= pt.size && pose.size > 0)
  }
})
