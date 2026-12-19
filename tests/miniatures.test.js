import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Box3, Vector3 } from 'three'
import { productions } from '../src/pages/productionRoutes.js'
import { directions, modelFactory } from '../src/pages/directions.js'
import { playCase } from '../src/pages/playCase.js'
const cues = JSON.parse(readFileSync(new URL('../src/pages/caseCues.json', import.meta.url), 'utf8'))
test('each production has its own world, reversible flight path and bilingual scenes', () => {
  const ids = Object.values(productions)
    .map((p) => p.id)
    .sort()
  assert.deepEqual(Object.keys(directions).sort(), ids)
  assert.deepEqual(Object.keys(cues).sort(), ids)
  const flights = new Set(),
    worlds = new Set()
  for (const id of ids) {
    assert.equal(cues[id].length, 3)
    assert.ok(cues[id].every((line) => line.length === 2 && line.every(Boolean)))
    worlds.add(directions[id].world)
    const flight = []
    for (const calm of [false, true]) {
      for (let i = 0; i <= 50; i++) {
        const { dx, dy, pose, size } = playCase(id, null, i / 50, calm, 0, 0, 0, 0, 0)
        assert.ok(
          [dx, dy, size, pose.bank, pose.roll, pose.exhibit.lift, pose.exhibit.turn].every(Number.isFinite),
        )
        assert.ok(Math.abs(dx) < 0.11 && Math.abs(dy) < 0.12 && size <= 1.04)
        flight.push([dx, dy, size, pose.bank, pose.exhibit.lift])
      }
    }
    flights.add(JSON.stringify(flight))
  }
  assert.equal(worlds.size, ids.length)
  assert.equal(flights.size, ids.length)
})
test('each set builds on demand and its prop reverses with scroll', async () => {
  for (const id of Object.keys(directions)) {
    const make = await modelFactory(id),
      model = make(id)
    const signature = (p) => {
      model.userData.animate(p, 1)
      model.updateMatrixWorld(true)
      const result = []
      model.traverse((node) => {
        if (node.isMesh)
          result.push(node.visible, ...node.matrixWorld.elements.map((n) => Number(n.toFixed(6))))
      })
      const dims = new Box3().setFromObject(model, true).getSize(new Vector3())
      const longest = Math.max(...dims.toArray())
      assert.ok(longest > 0.5 && longest < 2.8, id + ' ' + longest)
      return JSON.stringify(result)
    }
    const key = signature(0.12),
      middle = signature(0.53),
      end = signature(0.94)
    assert.ok(key !== middle || middle !== end, id)
    assert.equal(signature(0.53) === middle, true, id)
    assert.equal(signature(0.12) === key, true, id)
  }
})
