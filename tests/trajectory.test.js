import assert from 'node:assert/strict'
import { test } from 'node:test'
import { follow, interpolate } from '../src/motion/trajectory.js'

test('jumps, fast scroll, reversal and flings stay bounded at different refresh rates', () => {
  for (const hz of [30, 60, 90, 120, 144]) {
    let value = 0
    for (const target of [150, 900, 10, 7500, 3150, 0]) {
      for (let i = 0; i < 4 * hz; i++) {
        const next = follow(value, target, 1 / hz, 2350)
        assert.ok(Math.abs(next - value) <= 2350 / hz + 1e-5)
        assert.ok(Math.abs(next - target) <= Math.abs(value - target))
        value = next
      }
      assert.equal(value, target)
    }
  }
})

test('trajectory samples are continuous at a contact, also in reverse', () => {
  const keys = [0, 260, 400, 934, 1800, 2080, 2700].map((at, i) => ({ at, id: i, pad: 130 }))
  for (const dir of [1, -1]) {
    let last = dir === 1 ? 0 : keys.length - 1
    for (let i = 0; i <= 2700; i++) {
      const { a, b, q } = interpolate(keys, dir === 1 ? i : 2700 - i)
      const position = a.id + (b.id - a.id) * q
      assert.ok((position - last) * dir >= 0 && Math.abs(position - last) < 0.018)
      last = position
    }
  }
})
test('one wheel notch interpolates over multiple animation frames and settles', () => {
  let value = 0
  const path = Array.from({ length: 50 }, () => (value = follow(value, 125, 1 / 60, 1700)))
  assert.ok(path[0] < 32 && path[4] < 115 && path[4] > 80)
  assert.equal(path.at(-1), 125)
  assert.ok(new Set(path).size > 22)
})
