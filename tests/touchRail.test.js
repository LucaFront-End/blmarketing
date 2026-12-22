import test from 'node:test'
import assert from 'node:assert/strict'
import { newGlide } from '../src/motion/glide.js'
import { projectAnchor, projectAt, projectTrack } from '../src/motion/projectRail.js'
import { reviewTrack } from '../src/motion/reviewFlight.js'
import { readRail, transition } from '../src/motion/timeline.js'
import { syncTouchStops, touchFrame, touchStops } from '../src/motion/touchRail.js'

test('finger movement interrupts a long jump, reverses immediately and never coasts twice', () => {
  for (const hz of [15, 30, 60, 120]) {
    const glide = { cursor: 0, speed: 1, jump: { from: 0, to: 8, phase: 0.4 } }
    for (const target of [0.13, 0.52, 0.84, 0.51, 0.45, 0, 0.6, 1, 1.1, 1.45, 1, 1, 1]) {
      const before = glide.cursor
      const { lo, p, pace } = touchFrame(glide, target, 10, 1 / hz)
      assert.equal(lo + p, target)
      assert.equal(glide.jump, null)
      assert.equal(Math.sign(pace), Math.sign(target - before))
      assert.ok(Math.abs(pace) <= 1)
    }
    assert.equal(glide.speed, 0)
  }
})

test('overscroll at the edges stays inside the first and last scene', () => {
  const g = newGlide()
  assert.deepEqual(touchFrame(g, -0.4, 10, 0), { lo: 0, hi: 1, p: 0, pace: 0 })
  assert.deepEqual(touchFrame(g, 10.9, 10, 0.01), { lo: 9, hi: 10, p: 1, pace: 1 })
  assert.equal(transition(0, true).detail, 1)
  assert.equal(transition(1, true).words, 1)
  assert.equal(transition(0.5, true).words, 0)
  assert.ok(transition(0.15, true).words > transition(0.15).words)
})

test('swiping within a tall plan or footer never starts a new flight', () => {
  const plan = { at: 2400, extra: 645 }
  const faq = { at: 3745, extra: 0 }
  const footer = { at: 4445, extra: 590 }
  for (const height of [568, 740, 844, 912]) {
    for (const point of [plan, faq, footer]) {
      const [area] = touchStops(point, height)
      assert.equal(area.top, 0)
      assert.equal(area.height - height, point.extra)
      for (const offset of [0, Math.floor(point.extra / 2), point.extra]) {
        const sample = readRail([plan, faq, footer], point.at + offset)
        assert.equal(sample.phase, 0)
        assert.equal(sample.shift, offset)
      }
    }
  }
})

test('each native stop selects the same slide as its button, including on rotation', () => {
  for (const h of [568, 667, 740, 844, 932]) {
    const extra = 92
    const step = Math.round(h * 0.93)
    for (const rail of [
      projectTrack(h, 4, extra),
      reviewTrack(h, 15, extra, true),
      { count: 5, step, hold: step * 4, introOnly: true },
    ]) {
      const point = { at: 1570, extra, ...rail }
      const pins = touchStops(point, h)
      assert.equal(pins.length, point.count)
      assert.equal(pins.at(-1).top + pins.at(-1).height - h, point.hold + extra)
      pins.forEach(({ top, height }, i) => {
        const y = point.at + top
        assert.equal(y, projectAnchor(point, i))
        assert.equal(projectAt(point, y).index, i)
        assert.equal(projectAt(point, y + height - h).index, i)
        if (point.introOnly && i) {
          assert.equal(height, h)
          assert.equal(top, extra + step * i)
        }
      })
    }
  }
})

test('layout changes reuse the same snap targets and unmount removes them', () => {
  const pins = Array.from({ length: 3 }, () => ({ style: {}, remove() { this.removed = true } }))
  const initial = [...pins]
  const leg = { pins }
  for (const viewport of [740, 818, 740]) {
    syncTouchStops(leg, { at: 0, extra: 0, step: 650, count: 3 }, viewport)
    assert.equal(leg.pins[1], initial[1])
    assert.equal(leg.pins[1].style.top, '650px')
    assert.equal(leg.pins[1].style.height, viewport + 'px')
  }
  syncTouchStops(leg, null)
  assert.equal(leg.pins.length, 0)
  assert.ok(initial.every(pin => pin.removed))
})
