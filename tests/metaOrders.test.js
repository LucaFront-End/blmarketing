import test from 'node:test'
import assert from 'node:assert/strict'
import { afterCancellations, sampleChats, sampleOrders } from '../src/pages/metaOrders.js'
import { count, studyData } from '../src/pages/studyData.js'

test('The Meta Ads booking example uses the expanded Pilar sample and a subset of WhatsApp links', () => {
  const pilar = studyData.observatory.rows.filter(row => row.district === 'Pilar')
  const [, , chats, bookingsViaChat] = count(pilar)
  assert.deepEqual([pilar.length, chats, bookingsViaChat], [24, 17, 9])
  assert.ok(pilar.every(({ flags }) => !flags[3] || (flags[1] && flags[2])))
})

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
