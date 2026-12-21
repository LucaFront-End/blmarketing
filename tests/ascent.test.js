import test from 'node:test'
import assert from 'node:assert/strict'
import { ascentFrame, ascentScroll, burnProfile } from '../src/navigation/ascent.js'
import { footerFrame } from '../src/motion/footerPilot.js'

test('a rocket flight scrolls only up and arrives before the camera releases the pilot', () => {
  for (const h of [375, 768, 844, 1080]) {
    for (const start of [70, h * 2, 38000]) {
      let prev = start
      assert.equal(ascentScroll(0, start, h), start)
      for (let n = 0; n <= 300; n++) {
        const p = n / 300
        const top = ascentScroll(p, start, h)
        assert.ok(top >= 0 && top <= prev + 1e-8)
        if (p >= 0.75) assert.equal(top, 0)
        if (p >= 0.32 && p <= 0.64) assert.equal(burnProfile(p).sky, 1)
        prev = top
      }
    }
  }
})

test('the gloves and twin thrusters follow the same burn, and the landing matches the real hero', () => {
  for (const [w, h] of [[320, 568], [390, 844], [833, 390], [1366, 768], [1920, 1080]]) {
    const side = Math.min(w * 0.35, h * 0.25)
    const from = footerFrame({ left: w * 0.77 - side / 2, top: 100, height: side, width: side }, 1, 0.4)
    const to = { ...from, x: w * 0.61, y: h * 0.53, size: Math.min(w,h) * 0.78 }
    const originals = structuredClone({ from, to })
    const sample = p => ascentFrame(from, to, p, w, h, 2520)
    assert.equal(sample(0), from)
    assert.equal(sample(1), to)
    assert.equal(sample(0.45).pose.boost, 1)
    assert.equal(sample(0.45).pose.thrust, 1)
    assert.equal(sample(0.8).pose.thrust, 0)
    const calm = ascentFrame(from, to, 0.5, w, h, 1980, true)
    assert.equal(calm.pose.spin, 0)
    assert.equal(calm.pose.thrust, 1)
    assert.ok(calm.size < sample(0.5).size)
    assert.ok(sample(0.08).y > from.y)
    assert.ok(sample(0.99).pose.spin > 6.28)
    let previous = from
    for (let step = 1; step <= 240; step++) {
      const f = sample(step / 240)
      assert.ok(f.size > 0 && f.x > 0 && f.x < w && f.y > 0 && f.y < h)
      assert.ok(Math.abs(f.y - previous.y) < h * 0.033)
      assert.ok(Math.abs(f.x - previous.x) < w * 0.033)
      assert.ok(Math.abs(f.size - previous.size) < Math.min(w,h) * 0.033)
      assert.equal(f.take, f.pose.task)
      previous = f
    }
    assert.deepEqual({ from, to }, originals)
  }
})
