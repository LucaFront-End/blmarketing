import test from 'node:test'
import assert from 'node:assert/strict'
import {
  readRail,
  transition,
  resumeProgress,
  followElapsed,
  frameSlices,
  maxElapsed,
} from '../src/motion/timeline.js'

const stops = [
  { at: 0, extra: 0 },
  { at: 860, extra: 500 },
  { at: 2220, extra: 0 },
]

function near(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) <= 1e-7, `${label} expected ${expected}, got ${actual}`)
}

function checkRail(route, pixels, expectedIndex, expectedShift, expectedPhase) {
  const { index, shift, phase } = readRail(route, pixels)
  assert.equal(index, expectedIndex, `stop at ${pixels}px`)
  near(shift, expectedShift, `shift at ${pixels}px`)
  near(phase, expectedPhase, `phase at ${pixels}px`)
}

test('rail holds a long chapter while it scrolls, in either direction', () => {
  const samples = [
    [-50, 0, 0, 0],
    [0, 0, 0, 0],
    [430, 0, 0, 0.5],
    [859.5, 0, 0, 859.5 / 860],
    [860, 1, 0, 0],
    [861, 1, 1, 0],
    [1192.5, 1, 332.5, 0],
    [1360, 1, 500, 0],
    [1575, 1, 500, 0.25],
    [1790, 1, 500, 0.5],
    [2219, 1, 500, 859 / 860],
    [2220, 2, 0, 0],
    [9999, 2, 0, 0],
  ]
  for (const sample of [...samples, ...samples.slice().reverse()]) checkRail(stops, ...sample)
})

test('the last chapter can scroll internally without starting a new flight', () => {
  const route = [...stops.slice(0, -1), { at: 2220, extra: 340 }]
  checkRail(route, 2220, 2, 0, 0)
  checkRail(route, 2370, 2, 150, 0)
  checkRail(route, 2560, 2, 340, 0)
  checkRail(route, 2561, 2, 340, 0)
})

test('each leg uses its own length after the extra scroll space', () => {
  const route = [
    { at: 0, extra: 80 },
    { at: 480, extra: 0 },
    { at: 1200, extra: 200 },
    { at: 2200, extra: 0 },
  ]
  for (let pixels = 2200; pixels >= 0; pixels -= 5) {
    const { index, shift, phase } = readRail(route, pixels)
    const current = route[index]
    const next = route[index + 1]
    assert.ok(current.at <= pixels && (!next || pixels < next.at))
    assert.ok(shift >= 0 && shift <= current.extra)
    assert.ok(phase >= 0 && phase <= 1)
    if (shift < current.extra || !next) assert.equal(phase, 0)
    const distance = next ? next.at - current.at - current.extra : 0
    near(current.at + shift + phase * distance, pixels, 'reconstructed scroll position')
  }
})

test('travel is bounded, monotone and symmetric when the visitor reverses scroll', () => {
  let previous = 0
  for (let i = 0; i <= 1000; i++) {
    const phase = i / 1000
    const { travel, words, scale } = transition(phase)
    assert.ok(travel >= 0 && travel <= 1)
    assert.ok(words >= 0 && words <= 1)
    assert.ok(Number.isFinite(scale) && scale > 0)
    assert.ok(travel + 1e-7 >= previous, `backward motion at ${phase}`)
    near(travel + transition(1 - phase).travel, 1, `symmetry at ${phase}`)
    if (phase <= 0.12) near(travel, 0, 'before departure')
    if (phase >= 0.88) near(travel, 1, 'after arrival')
    previous = travel
  }
})

test('the character owns the middle of the flight and copy returns at each destination', () => {
  for (let i = 270; i <= 730; i++) {
    const phase = i / 1000
    near(transition(phase).words, 0, `hidden copy at ${phase}`)
    near(transition(1 - phase).words, 0, `hidden copy in reverse at ${phase}`)
  }
  for (const phase of [-2, -0.001, 0, 1, 1.001, 3]) {
    const { travel, words, scale } = transition(phase)
    near(travel, phase <= 0 ? 0 : 1, 'clamped travel')
    near(words, 1, 'visible copy at rest')
    assert.ok(Number.isFinite(scale) && scale > 0)
  }
})

test('small wheel steps resume from the last landing without replaying the previous turn', () => {
  for (const rest of [0.12, 0.26, 0.39, 0.49, 0.5, 0.51, 0.66, 0.96]) {
    near(resumeProgress(rest, rest), Math.round(rest), 'rested')
    near(resumeProgress(0, rest), 0, 'back')
    near(resumeProgress(1, rest), 1, 'forward')
    assert.ok(Math.abs(resumeProgress(rest + 0.01, rest) - Math.round(rest)) < 0.01)
    assert.ok(Math.abs(resumeProgress(rest - 0.01, rest) - Math.round(rest)) < 0.01)
  }
  near(resumeProgress(0.5, NaN), 0.5, 'uninterrupted')
})

test('the position filter remains bounded in both directions at low frame rates', () => {
  for (const rate of [2, 4, 8, 15, 20, 30, 60, 120]) {
    for (const dest of [0, 1]) {
      const dt = Math.min(maxElapsed, 1 / rate)
      let cursor = (1 - dest) * 1000
      for (let i = 0; i < rate; i++) cursor = followElapsed(cursor, dest * 1000, dt, 1320, 12)
      assert.ok(transition(cursor / 1000).words > 0.99, 'text is visible after one second at ' + rate + 'fps')
      assert.ok(Math.abs(cursor - dest * 1000) < 12)
    }
  }
  assert.ok(frameSlices(16) <= 15, 'bounded after a long interruption')
})
