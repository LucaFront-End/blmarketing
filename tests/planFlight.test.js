import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3, Box3, Group, Scene } from 'three'
import { planModel } from '../src/objects/planModels.js'
import { createProjectDisplay } from '../src/objects/projectDisplay.js'
import { orbitPoint } from '../src/objects/planOrbit.js'
import { burn, updateExhibit, newExhibit } from '../src/motion/exhibit.js'

test('the three miniature props have depth, real geometry and independent animation', () => {
  for (const id of ['satellite', 'rocket', 'system']) {
    const obj = planModel(id)
    obj.userData.animate(8, 0.5, false, 0.8)
    const size = new Box3().setFromObject(obj).getSize(new Vector3())
    assert.ok(size.z > 0.56 && size.y > 1.3 && size.x > 1.12)
    obj.traverse((m) => {
      if (m.isMesh) assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
    })
  }
})
test('the flight returns to the palm without crossing the visor, or stays still in reduced motion', () => {
  const v = new Vector3()
  let before
  for (let frame = 0; frame < 14 * 60; frame++) {
    const time = frame / 60
    const u = burn(time)
    assert.equal(burn(time, true), 0)
    orbitPoint(u * 2 * Math.PI, v)
    if (before) assert.ok(v.distanceTo(before) < 0.18)
    if (Math.abs(v.x) < 1.2) assert.ok(v.z < -2 || (v.y < -0.65 && v.z > 2))
    before = v.clone()
  }
  assert.ok(Math.abs(v.x - 2.615) < 0.001)
})
test('switching during a launch and leaving the chapter hides every part of the trail', () => {
  const scene = new Scene(),
    palm = new Group(),
    draw = createProjectDisplay(scene, palm)
  const state = newExhibit()
  const step = (id, w = 1) => draw(updateExhibit(state, id, w, 1 / 60, false), state.elapsed)
  const trails = () => {
    let n = 0
    scene.traverseVisible((o) => {
      if (o.isInstancedMesh && o.count === 38) n++
    })
    return n
  }
  for (let i = 0; i < 160; i++) step('rocket')
  assert.equal(trails(), 1)
  for (const id of ['satellite', 'system', 'rocket', 'star']) {
    for (let i = 0; i < 45; i++) step(id)
    assert.equal(trails(), 0)
    assert.equal(state.shown, id)
  }
  step('rocket', 0)
  assert.equal(state.elapsed, 0)
  assert.equal(trails(), 0)
})
