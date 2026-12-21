import { test } from 'node:test'
import assert from 'node:assert/strict'
import { footerFlight, footerFrame } from '../src/motion/footerPilot.js'

const dock = { left: 128, top: 320, width: 184, height: 184 }

test('home hangs up before waving and follows the footer on short and tall screens', () => {
  for (const [w, h] of [[320, 568], [390, 844], [1440, 900], [1920, 1080]]) {
    const footer = { x: w * 0.76, y: h + 102, size: 130 }
    const point = { x: w * 0.64, y: h / 2, size: Math.min(w * 0.91, 540), extra: 525, footer }
    const at = (y) => footerFlight(point, y, w, h, false)
    assert.deepEqual(at(0), { x: point.x, y: point.y, size: point.size, receiver: 1, landing: 0, bend: 0 })
    for (let y = 0; y <= point.extra; y++) {
      if (at(y).landing > 0.9) assert.equal(at(y).receiver, 0)
      assert.ok(at(y).x + at(y).size * 0.34 <= w, 'the right glove stays in frame')
      assert.ok(at(y).size <= point.size && at(y).size >= footer.size)
    }
    for (const y of [point.extra, point.extra + 250]) {
      assert.ok(Math.abs(at(y).x - footer.x) < 0.001)
      assert.equal(at(y).y, footer.y - y)
      assert.equal(at(y).landing, 1)
      assert.equal(at(y).size, footer.size)
    }
  }
})

test('the footer follows the dock through scrolling and leaves all props behind', () => {
  for (const side of [125, 265]) {
    for (let i = 0; i < 180; i++) {
      const rect = { left: 40, top: 800 - 6 * i, width: side, height: side }
      const frame = footerFrame(rect, 5 + i / 60, i / 60)
      assert.ok(Math.abs(frame.x - rect.left - side / 2) < side * 0.02)
      assert.ok(Math.abs(frame.y - rect.top - side / 2) < side * 0.07)
      assert.ok(frame.size > side * 0.8 && frame.size <= side)
      assert.equal(frame.take.index, -1)
      assert.equal(frame.pose.task, frame.take)
    }
  }
})

test('the glove waves, then settles back into the same idle motion', () => {
  const idle = footerFrame(dock, 4, -1)
  assert.deepEqual(footerFrame(dock, 4, 0), idle)
  assert.ok(footerFrame(dock, 4, 0.6).pose.greet > idle.pose.greet + 0.5)
  assert.deepEqual(footerFrame(dock, 4, 2), idle)
})

test('reduced motion keeps a centered, still pose throughout arrival and focus', () => {
  const still = footerFrame(dock, 0, -1, true)
  assert.equal(still.x, dock.left + dock.width / 2)
  assert.equal(still.y, dock.top + dock.height / 2)
  assert.equal(still.pose.still, true)
  assert.deepEqual(footerFrame(dock, 3.1, 0.6, true), still)
})
