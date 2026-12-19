import assert from 'node:assert/strict'
import test from 'node:test'
import { Quaternion, Vector3 } from 'three'
import { advance, arcPoint, axisFor, floatOffset, maneuver, newGlide } from '../src/motion/glide.js'
import { curve, transition } from '../src/motion/timeline.js'
import { direct, pickupState } from '../src/motion/performance.js'

const last = 10

test('a roll and a forward loop each complete one continuous revolution in either direction', () => {
  const turnLegs = Array.from({ length: last }, (_, i) => i).filter((i) => axisFor(i, i + 1))
  assert.deepEqual(turnLegs, [0, 5])
  for (const lo of turnLegs) {
    const axis = new Vector3(...axisFor(lo, lo + 1)).normalize()
    const identity = new Quaternion()
    let prev = identity
    let sum = 0
    for (let i = 0; i <= 240; i++) {
      const p = i / 240
      const a = maneuver(lo, lo + 1, p, 0.69)
      const b = maneuver(lo, lo + 1, p, -0.69)
      const frame = new Quaternion().setFromAxisAngle(axis, a.turn)
      const delta = frame.angleTo(prev)
      assert.ok(delta < 0.05)
      sum += delta
      prev = frame
      assert.equal(b.turn, a.turn)
      if (i === 0 || i === 240) assert.ok(frame.angleTo(identity) < 0.0001)
      if (i === 120) {
        assert.ok(new Vector3(0, 1, 0).applyQuaternion(frame).y < -0.7)
        assert.ok(a.tuck > 0.99)
      }
    }
    assert.ok(sum > 6.28 && sum < 6.7)
  }
})

test('reversal near the apex brakes first, then returns without wrapping the angle', () => {
  for (const lo of [0, 5]) {
    const g = newGlide()
    for (let i = 0; i < 45; i++) advance(g, lo + 1, lo, last, 1 / 60)
    assert.ok(g.cursor > lo + 0.44 && g.cursor < lo + 0.5)
    const before = g.cursor
    const v = g.speed
    advance(g, lo, lo, last, 1 / 60)
    assert.ok(g.speed > 0 && g.speed < v && g.cursor > before)
    for (let i = 0; i < 130; i++) {
      const old = g.cursor
      advance(g, lo, lo, last, 1 / 60)
      assert.ok(Math.abs(old - g.cursor) < 0.013)
    }
    assert.equal(g.cursor, lo)
  }
})

test('a fast flick during a roll finishes that leg and bypasses intervening stunts', () => {
  for (const rate of [5, 20, 60, 120]) {
    const g = newGlide()
    advance(g, 0.45, 0.45, last, 1 / rate)
    const legs = new Set()
    for (let k = 0; k < 3 * rate; k++) {
      const { lo, hi } = advance(g, last, 0, last, 1 / rate)
      if (axisFor(lo, hi)) legs.add(lo)
    }
    assert.deepEqual([...legs], [0])
    assert.equal(g.cursor, last)
    assert.equal(axisFor(0, last), null)
    assert.equal(axisFor(last, 0), null)
  }
})

test('landings stay readable across frame rates in both motion settings', () => {
  for (const rate of [2, 5, 15, 30, 60, 90, 120])
    for (const quiet of [true, false]) {
      for (const [from, to] of [
        [0, 1],
        [1, 0],
        [2, 3],
        [4, 5],
        [5, 6],
        [6, 5],
        [6, 7],
        [7, 6],
        [7, 8],
        [8, 7],
        [8, 9],
        [9, last],
      ]) {
        const g = newGlide()
        let phase
        for (let k = 0; k < (rate === 2 ? 4 : 2.2) * rate; k++)
          phase = advance(g, to, from, last, 1 / rate, quiet)
        assert.ok(Math.abs(g.cursor - to) < 0.01)
        assert.ok(transition(phase.p).words > 0.99)
      }
    }
})

test('objects are released before either full turn, including after reversing', () => {
  const take = pickupState()
  const g = newGlide()
  let k = 0
  for (const goal of [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0]) {
    for (let j = 0; j < 160; j++) {
      const { lo, hi, p, pace } = advance(g, goal, 0, last, 1 / 60)
      const i = p < 0.5 ? lo : hi
      const item = i >= 2 && i <= 4 ? i - 2 : -1
      const grip = 1 - curve((Math.min(p, 1 - p) - 0.047) / 0.182)
      direct(take, item, grip, 1 / 60, ++k / 60)
      if (maneuver(lo, hi, p, pace).tuck > 0.01) assert.ok(take.approach < 0.001 && take.grasp < 0.001)
    }
    if (goal >= 2 && goal <= 4) assert.ok(take.grasp > 0.95)
  }
})

test('the arc brings a small mobile pilot into view and leaves reading positions untouched', () => {
  for (const [w, h] of [
    [320, 568],
    [375, 844],
    [430, 932],
    [1024, 768],
    [1440, 900],
    [1920, 900],
  ]) {
    const mobile = w <= 740
    const a = { x: 0.91 * w, y: 110, size: 62 }
    const b = { x: 0.25 * w, y: 0.36 * h, size: 0.34 * w }
    for (const q of [0, 0.5, 1]) {
      const pos = arcPoint(a, b, 5, 6, q, w, h, mobile)
      if (q === 0.5) {
        assert.ok(pos.y > 0.35 * h && pos.y < 0.67 * h)
        assert.ok(pos.x >= 0.4 * w && pos.x <= 0.67 * w)
        assert.ok(pos.size >= Math.min(w * 0.4, h * 0.6))
      } else {
        for (const field of ['x', 'y', 'size'])
          assert.ok(Math.abs(pos[field] - (q === 0 ? a : b)[field]) < 0.001)
      }
    }
  }
  const idle = floatOffset(1, 460, 0, false, 0)
  const soft = floatOffset(1, 460, 0, false, 0, true)
  const holding = floatOffset(1, 460, 0, false, 1)
  assert.ok(Math.abs(idle.y) > 4 && Math.abs(soft.y) < Math.abs(idle.y))
  assert.ok(Math.abs(holding.y) < Math.abs(idle.y))
})
