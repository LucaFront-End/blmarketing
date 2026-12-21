import test from 'node:test'
import assert from 'node:assert/strict'
import { casesNeeded, dispatch, calendarBackwards } from '../src/pages/areaMath.js'
import { localAreas } from '../src/pages/localAreas.js'
import { north } from '../src/pages/northData.js'
import { href, intro, title } from '../src/pages/routes.js'

test('Whole packs, supplier minimums and picnic portions round up correctly', () => {
  assert.deepEqual(casesNeeded(45, 12, 5), { count: 5, total: 60, extra: 15 })
  assert.deepEqual(casesNeeded(7, 3, 1), { count: 3, total: 9, extra: 2 })
  assert.deepEqual(casesNeeded(12, 3, 1), { count: 4, total: 12, extra: 0 })
  for (const invalid of [0, NaN, -1, 1.2]) assert.equal(casesNeeded(5, invalid, 1), null)
})

test('Dispatch slots account for a partial slot and reject invalid volumes', () => {
  assert.deepEqual(dispatch(210, 5, 2, 18), { capacity: 180, available: -30, needed: 21 })
  assert.deepEqual(dispatch(91, 5, 2, 10), { capacity: 100, available: 9, needed: 10 })
  assert.equal(dispatch(1, 0, 1, 1), null)
  assert.equal(dispatch(1, 2, 1, Number.MAX_SAFE_INTEGER), null)
})

test('Orders close before customisation and collection, including across leap days', () => {
  assert.deepEqual(calendarBackwards('2028-03-02', 2, 10), ['2028-02-19', '2028-02-29', '2028-03-02'])
  assert.deepEqual(calendarBackwards('2027-01-01', 3, 7), ['2026-12-22', '2026-12-29', '2027-01-01'])
  assert.equal(calendarBackwards('2026-02-29', 3, 7), null)
  assert.equal(calendarBackwards('2027-01-01', 3, 0), null)
})

test('Additional local pages have unique introductions, examples and imagery matching their linked work', () => {
  const ids = Object.keys(localAreas)
  assert.ok(ids.length >= 17)
  for (const en of [false,true]) {
    for (const fn of [title, intro, href, (id, en) => north[id].title[+en], (id, en) => north[id].local[+en]]) {
      assert.equal(new Set(ids.map(id => fn(id, en))).size, ids.length)
    }
    for (const id of ids) {
      assert.match(north[id].ref[0], /^https:\/\//)
      assert.equal(north[id].project.image, localAreas[id].cover)
      assert.ok(north[id].steps[en ? 'en' : 'es'][0][1].includes(localAreas[id].name), id)
    }
  }
})
