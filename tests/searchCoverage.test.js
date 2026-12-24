import { test } from 'node:test'
import assert from 'node:assert/strict'
import { coverageCost } from '../src/pages/searchCoverage.js'

test('Search spend is shared by in-area enquiries, never treated as sales', () => {
  assert.deepEqual(coverageCost(120000, 12, 4), { served: 8, perEnquiry: 10000, perLocal: 15000 })
  assert.deepEqual(coverageCost(2400, 12, 12), { served: 0, perEnquiry: 200, perLocal: null })
  assert.equal(coverageCost(100, 3, 0).perLocal, 100 / 3)
  assert.equal(coverageCost(0, 10, 4).perLocal, 0)
  for (const args of [[-1, 4, 0], [45, 0, 0], [45, 2, 3], [15, 3, -2], [1, 1.5, 0], [NaN, 7, 2]])
    assert.equal(coverageCost(...args), null)
})
