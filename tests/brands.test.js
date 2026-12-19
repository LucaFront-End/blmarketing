import { test } from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { clients, logoURL, badgeStyle } from '../src/components/clients.js'
import { advanceBrands, newRotation, brandPoint, hold, pass } from '../src/motion/brandFlight.js'

test('every logo is local and has a unique, readable name and a valid crop', () => {
  assert.equal(new Set(clients.map((c) => c.name)).size, clients.length)
  for (const c of clients) {
    assert.ok(c.name && c.width && c.ratio)
    assert.ok(statSync(new URL('../public' + logoURL(c), import.meta.url)).size > 200)
    const [x, y, w, h] = c.crop ?? [0, 0, 1, 1]
    assert.ok(x >= 0 && y >= 0 && x + w <= 1 && y + h <= 1)
  }
})

test('all eight agency positions have distinct artwork centered like the 3D faces', () => {
  assert.equal(clients.length, 8)
  assert.equal(new Set(clients.map(logoURL)).size, 8)
  for (const brand of clients) {
    const style = badgeStyle(brand)
    const [x, y, w, h] = brand.crop ?? [0, 0, 1, 1]
    const width = parseFloat(style.width)
    const height = parseFloat(style.height)
    assert.ok(Math.abs(parseFloat(style.left) + (x + w / 2) * width - 50) < 1e-5)
    assert.ok(Math.abs(parseFloat(style.top) + (y + h / 2) * height - 50) < 1e-5)
    assert.ok(Math.abs((width * w) / (height * h) - brand.ratio) < 1e-5)
  }
})

test('each brand reaches the hand in order at different frame rates and loops', () => {
  for (const fps of [15, 30, 60, 120]) {
    const s = newRotation()
    const labels = []
    for (let n = 0; n < (clients.length + 0.4) * fps * (hold + pass); n++) {
      const show = advanceBrands(s, 1 / fps, 1, false, false)
      if (labels.at(-1) !== show.index) labels.push(show.index)
    }
    assert.deepEqual(labels, [...clients.keys(), 0])
  }
})

test('pausing during a throw settles at the visible logo and still permits manual skips', () => {
  for (const part of [0.02, 0.26, 0.46, 0.62, 0.92]) {
    const s = { ...newRotation(), age: hold + part * pass }
    const label = advanceBrands(s, 0, 1, true, true).index
    for (let n = 0; n < 200; n++) {
      const show = advanceBrands(s, 1 / 30, 1, true, true)
      assert.equal(show.index, label)
      if (n >= 30) assert.equal(show.position, label)
    }
    s.manual++
    for (let n = 0; n < 50; n++) advanceBrands(s, 1 / 30, 1, true, true)
    assert.equal(s.current, label + 1)
  }
})

test('no invisible ticking when travelling between sections', () => {
  const s = { ...newRotation(), current: 4, age: 1, enter: 1 }
  for (let n = 0; n < 100; n++) assert.equal(advanceBrands(s, 0.1, 0, false, false), null)
  assert.equal(s.current, 4)
  assert.equal(s.age, 1)
  assert.equal(s.enter, 0)
  assert.ok(advanceBrands(s, 0.05, 0.3, false, false).open < 0.1)
})

test('each medallion clears the others and stays within the stage throughout the loop', () => {
  for (const y of [-0.16, -0.08, 0.01]) {
    const hand = { x: 0.336, y, z: 0.15 }
    for (let k = 0; k <= 160; k++) {
      const points = clients.map((_, j) => brandPoint(j, { position: k / 160 }, hand))
      for (const [i, p] of points.entries()) {
        assert.ok(Math.abs(p.x) + p.scale < 0.66)
        assert.ok(Math.abs(p.y) + p.scale < 0.66)
        for (const q of points.slice(0, i)) {
          const distance = Math.hypot(p.x - q.x, p.y - q.y)
          assert.ok(distance > p.scale + q.scale, 'collision at frame ' + k + ', y=' + y)
        }
      }
    }
  }
})
