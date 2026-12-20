import { campaignIDs } from '../src/pages/campaignData.js'
import { webIDs } from '../src/pages/webWork.js'
import { productionIDs } from '../src/pages/productionRoutes.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { camera, track, performanceAt } from '../src/pages/flight.js'
import { routes, resourceIDs, journalIDs, northIDs } from '../src/pages/routes.js'

const stories = JSON.parse(readFileSync(new URL('../src/pages/stories.json', import.meta.url), 'utf8'))
test('each scripted studio page covers three original decisions in both languages', () => {
  const inner = Object.keys(routes).filter(
    (id) =>
      ![
        'home',
        'missing',
        ...productionIDs,
        ...webIDs,
        ...campaignIDs,
        ...resourceIDs,
        ...journalIDs,
        ...northIDs,
      ].includes(id),
  )
  assert.deepEqual(Object.keys(stories).sort(), inner.sort())
  for (const id of inner)
    for (const lang of ['es', 'en']) {
      const lines = stories[id][lang]
      assert.equal(lines.length, 3)
      assert.equal(new Set(lines.map(([name]) => name)).size, 3)
      lines.flat().forEach((line) => assert.ok(line && !/\$|\b(?:USD|MXN|ARS)\b/.test(line)))
    }
})
test('scroll maps to the correct scene in both directions', () => {
  for (const height of [667, 720, 844, 1068]) {
    const length = 1.65 * height
    for (const i of [0, 1, 2, 1, 0]) {
      const pin = track((-length * (i + 0.36)) / 3, length, height)
      assert.equal(pin.step, i)
      assert.equal(track(0, 0, height, i).step, i)
      assert.equal(pin.entry, 1)
    }
    assert.equal(track(-length - 925, length, height).beat, 1)
  }
})
test('the flight joins both anchors without a jump and leaves with the stage', () => {
  const from = { left: 250, top: 180, width: 300, height: 300 }
  const to = { left: 430, top: 244, width: 380, height: 380 }
  for (const calm of [true, false]) {
    for (const direction of [1, -1]) {
      let prev
      for (let n = 0; n <= 720; n++) {
        const top = 720 - n
        const { entry, p } = track(top, 1188, 720)
        const plane = camera(
          { ...from, top: from.top - n },
          { ...to, top: to.top + top },
          top,
          720,
          entry,
          p,
          calm,
          false,
          direction,
        )
        if (prev) assert.ok(Math.hypot(plane.x - prev.x, plane.y - prev.y, plane.size - prev.size) < 2)
        else assert.deepEqual(plane, { x: 250, y: 180, size: 300 })
        prev = plane
      }
      assert.ok(Math.abs(prev.x - to.left) < 0.001 && Math.abs(prev.y - to.top) < 0.001)
      const exit = camera(from, { ...to, top: to.top - 140 }, -1328, 720, 1, 1, calm, false, direction)
      assert.ok(Math.abs(exit.y - to.top + 140) < 0.001)
    }
  }
})

test('all scripted pages have distinct choreographies that reverse and support reduced motion', () => {
  const fingerprints = new Set()
  for (const id of Object.keys(stories)) {
    const forward = []
    for (let n = 0; n <= 100; n++) {
      const pose = performanceAt(id, n / 100)
      assert.ok(Object.values(pose).every(Number.isFinite))
      assert.ok(pose.grip >= 0 && pose.grip <= 1)
      assert.equal(performanceAt(id, n / 100, true).spin, 0)
      forward.push(pose)
    }
    for (let n = 100; n >= 0; n--) assert.deepEqual(performanceAt(id, n / 100), forward[n])
    fingerprints.add(JSON.stringify(forward))
  }
  assert.equal(fingerprints.size, Object.keys(stories).length)
})
