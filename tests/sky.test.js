import test from 'node:test'
import assert from 'node:assert/strict'
import { skyFrame, starCatalog, starCamera, projectStar } from '../src/motion/sky.js'

const frame = (lo, hi, p, quiet = false, width = 1440, height = 900, time = 12) =>
  skyFrame({ lo, hi, p, quiet, width, height, time })
const camera = (f) => starCamera(f.stars, 1440, 900)
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' != ' + b)
const last = 10

test('all layers agree where flights meet, including jumps through the menu', () => {
  for (const quiet of [false, true])
    for (let i = 0; i <= last; i++) {
      const start = frame(i, i === last ? 0 : i + 1, 0, quiet)
      for (const from of [0, 1, 4, 6, 7, 8, 9, last]) {
        if (i === from) continue
        const end = frame(from, i, 1, quiet)
        for (const layer of ['moon', 'amber', 'bank', 'mist']) {
          for (const name of Object.keys(start[layer])) close(start[layer][name], end[layer][name])
        }
        const a = camera(start),
          b = camera(end)
        for (const name of Object.keys(a)) close(a[name], b[name])
        close(start.wash, end.wash)
      }
    }
})

test('the foreground cloud moves faster than the horizon with gentle motion on request', () => {
  const delta = (key, quiet) => Math.abs(frame(0, 1, 0, quiet)[key].x - frame(0, 1, 0.6, quiet)[key].x)
  for (const quiet of [true, false]) {
    assert.ok(delta('bank', quiet) > 1.8 * delta('mist', quiet))
    assert.ok(delta('mist', quiet) > 10)
  }
  assert.ok(delta('bank', true) < delta('bank', false))
  assert.deepEqual(frame(0, 1, 0.38, true, 390, 844, 10), frame(0, 1, 0.38, true, 390, 844, 53))
  assert.equal(camera(frame(0, 1, 0.5, true)).trail, 0)
  assert.ok(camera(frame(0, 1, 0.5)).trail > 0.9)
  assert.equal(camera(frame(last, 0, 0.5)).light, 0)
})

test('the horizon returns home only at the beginning and the final contact scene', () => {
  for (let i = 0; i <= last; i++) {
    const home = i === 0 || i === last ? 1 : 0
    assert.equal(frame(i, 7, 0).stars.home, home)
    assert.equal(frame(7, i, 1).stars.home, home)
  }
})

test('clouds cover the bottom and planets stay out of the center at every landing', () => {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [740, 820],
    [768, 1024],
    [1366, 768],
    [1920, 1080],
  ]) {
    for (let i = 0; i < last; i++)
      for (let j = 0; j <= 40; j++) {
        const f = frame(i, i + 1, j / 40, false, w, h, j * 1.47)
        for (const k of ['bank', 'mist', 'moon', 'amber']) {
          const o = f[k]
          assert.ok(Object.values(o).every(Number.isFinite))
          assert.ok(o.scale > 0 && o.opacity >= 0 && o.opacity <= 1)
        }
        assert.ok(f.mist.y >= 0 && Math.abs(f.mist.x) < w * 0.12)
        if (j === 0 || j === 40) {
          assert.ok(f.moon.x < w * 0.2 && f.amber.x > w * 0.79)
          if (i === 0 && !j && w > 740) assert.ok(f.moon.y - f.moon.scale * 0.125 * Math.min(w, h) > h * 0.51)
        }
      }
  }
})

test('stars project through depth and fade before wrapping, with no repaint drift at rest', () => {
  const set = starCatalog(50)
  assert.deepEqual(set, starCatalog(50))
  const a = camera(frame(0, 1, 0)),
    b = camera(frame(0, 1, 0.5))
  const star = { x: 0.21, y: 0.13, z: 0.65, size: 1, bright: 1 }
  assert.ok(projectStar(star, a).r < projectStar(star, b).r)
  for (const sign of [-1, 1]) {
    const s = { ...star, z: b.depth + sign * 0.000001 }
    assert.ok(projectStar(s, b).alpha < 0.00001)
  }
  assert.deepEqual(camera(frame(0, 1, 0, false, 1440, 900, 89)), a)
})
