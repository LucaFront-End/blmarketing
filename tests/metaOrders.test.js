import test from 'node:test'
import assert from 'node:assert/strict'
import { afterCancellations, sampleChats, sampleOrders } from '../src/pages/metaOrders.js'

test('The headline test leads into a cancellation check on the same orders', () => {
  assert.deepEqual(sampleChats, [18, 12])
  assert.deepEqual(sampleOrders, [3, 5])
  for (const [cancelled, change] of [-40, -25, 0, 50, 200, null].entries()) {
    assert.deepEqual(afterCancellations(cancelled), {
      deliveredA: 3,
      deliveredB: 5 - cancelled,
      change,
    })
  }
})
