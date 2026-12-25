import { test } from 'node:test'
import assert from 'node:assert/strict'
import { coverageCost, quoteCost } from '../src/pages/searchCoverage.js'

test('Search spend is shared by in-area enquiries, never treated as sales', () => {
  assert.deepEqual(coverageCost(120000, 12, 4), { served: 8, perEnquiry: 10000, perLocal: 15000 })
  assert.deepEqual(coverageCost(2400, 12, 12), { served: 0, perEnquiry: 200, perLocal: null })
  assert.equal(coverageCost(100, 3, 0).perLocal, 100 / 3)
  assert.equal(coverageCost(0, 10, 4).perLocal, 0)
  for (const args of [[-1, 4, 0], [45, 0, 0], [45, 2, 3], [15, 3, -2], [1, 1.5, 0], [NaN, 7, 2]])
    assert.equal(coverageCost(...args), null)
})

test('B2B quote costs separate pending requests from sent quotes and enforce local totals', () => {
  const { served } = coverageCost(120000, 12, 4)
  assert.deepEqual(quoteCost(120000, served, 3, 2), { other: 3, current: 40000, ifAllQuoted: 24000 })
  assert.deepEqual(quoteCost(0, 0, 0, 0), { other: 0, current: null, ifAllQuoted: null })
  assert.deepEqual(quoteCost(600, 3, 0, 3), { other: 0, current: null, ifAllQuoted: 200 })
  for (const args of [[600, 2, 2, 1], [45, 3, -1, 0], [45, 4, 1.5, 1], [45, undefined, 0, 1], [45, 4, 2, -1], [NaN, 4, 0, 1]])
    assert.equal(quoteCost(...args), null)
})
