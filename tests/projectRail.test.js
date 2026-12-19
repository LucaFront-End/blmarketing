import test from 'node:test'
import assert from 'node:assert/strict'
import { projectTrack, projectAnchor, projectAt } from '../src/motion/projectRail.js'
import { readRail } from '../src/motion/timeline.js'
import { newExhibit, updateExhibit } from '../src/motion/exhibit.js'

const route = (height, extra = 0) => {
  const projects = { at: 1400, extra, ...projectTrack(height, 4, extra) }
  return [{ at: 0, extra: 0 }, projects, { at: 1400 + projects.hold + extra + 800, extra: 0 }]
}
test('the flight stays pinned throughout all four projects and takes off at the same pace afterward', () => {
  for (const height of [320, 568, 667, 844, 901, 1520]) {
    const stops = route(height)
    const [, pt, next] = stops
    let last = -1
    const sequence = []
    const end = pt.at + pt.hold
    for (const direction of [1, -1]) {
      for (let d = 0; d <= pt.hold; d++) {
        const y = direction > 0 ? pt.at + d : end - d
        assert.deepEqual(readRail(stops, y), { index: 1, phase: 0, shift: 0 })
        const s = projectAt(pt, y, last)
        assert.ok(s.progress >= 0 && s.progress <= 1)
        if (last !== s.index) sequence.push(s.index)
        last = s.index
      }
    }
    assert.deepEqual(sequence, [0, 1, 2, 3, 2, 1, 0])
    assert.equal(readRail(stops, end + 400).phase, 0.5)
    assert.equal(readRail(stops, next.at).index, 2)
  }
})

test('manual selection and the guided tour land inside each band, even from a distant project', () => {
  const [, pt] = route(840)
  for (const prev of [0, 1, 2, 3])
    for (const index of [0, 3, 1, 2]) {
      const y = projectAnchor(pt, index)
      for (const n of [-110, 0, 110]) assert.equal(projectAt(pt, y + n, prev).index, index)
      assert.equal(projectAt(pt, y + pt.step, index).index, Math.min(3, index + 1))
      assert.equal(projectAt(pt, y - pt.step, index).index, Math.max(0, index - 1))
    }
})

test('each project gets independent reading space for large fonts and very short displays', () => {
  const stops = route(380, 188)
  const pt = stops[1]
  for (const index of [0, 1, 2, 3]) {
    const y = projectAnchor(pt, index)
    for (const offset of [0, 50, 140, 188]) {
      assert.equal(projectAt(pt, y + offset).index, index)
      assert.equal(projectAt(pt, y + offset).shift, offset)
      assert.deepEqual(readRail(stops, y + offset), { index: 1, shift: offset, phase: 0 })
    }
  }
  assert.equal(readRail(stops, pt.at + pt.hold + pt.extra + 200).phase, 0.25)
})

test('small reversals at a switch do not make the glove flicker, but a deliberate reversal switches back', () => {
  const [, pt] = route(844)
  const edge = pt.at + pt.step / 2
  let index = 0
  for (const dx of [-4, 2, -3, 5, 1, -2]) {
    index = projectAt(pt, edge + dx, index).index
    assert.equal(index, 0)
  }
  index = projectAt(pt, edge + 22, index).index
  assert.equal(index, 1)
  assert.equal(projectAt(pt, edge - 4, index).index, 1)
  assert.equal(projectAt(pt, edge - 20, index).index, 0)
})

test('a fast swipe settles on the requested object and stays there without further scrolling', () => {
  const [, pt] = route(700)
  const ids = ['cho', 'vel', 'gao', 'rut']
  const state = newExhibit()
  let sample, pose
  for (const target of [0, 3, 2, 1, 0]) {
    const y = projectAnchor(pt, target)
    for (let frame = 0; frame < 80; frame++) {
      sample = projectAt(pt, y, sample?.index)
      pose = updateExhibit(state, ids[sample.index], 1, 1 / 30, false)
    }
    assert.equal(pose.id, ids[target])
    assert.equal(pose.open, 1)
  }
})
