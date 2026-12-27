import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bearing, frameCopy, pivot, passage, resting } from '../src/navigation/arc.js'
import { destination, restoreInitialAnchor } from '../src/navigation/router.js'
import { href, routes } from '../src/pages/routes.js'

test('a reload restores a cited district only if the browser did not scroll', () => {
  const run = (id, inStudy, interrupt = () => {}) => {
    const jumps = []
    const target = {
      isConnected: true,
      closest: selector => inStudy && selector === '.ob-bound' ||
        ['practica', 'cap-2'].includes(id) && selector === '.jn-article [data-chapter]',
      scrollIntoView: options => jumps.push(options.behavior),
    }
    const win = {
      scrollY: 0,
      location: { hash: '#' + id },
      document: { getElementById: key => key === (id === 'publicaciones' ? 'reels' : id) ? target : null },
      requestAnimationFrame: callback => { interrupt(win, target); callback() },
    }
    restoreInitialAnchor(win)
    return jumps
  }
  assert.deepEqual(run('tigre', true), ['instant'])
  assert.deepEqual(run('practica', false), ['instant'])
  assert.deepEqual(run('cap-2', false), ['instant'])
  assert.deepEqual(run('practica', false, win => { win.scrollY = 900 }), [])
  assert.deepEqual(run('publicaciones', false), ['instant'])
  assert.deepEqual(run('marcas', false), ['instant'])
  assert.deepEqual(run('tigre', false), [])
  assert.deepEqual(run('%xx', true), [])
  assert.deepEqual(run('fuentes', true, win => { win.scrollY = 100 }), [])
  assert.deepEqual(run('pilar', true, win => { win.location.hash = '#tigre' }), [])
  assert.deepEqual(run('san-miguel', true, (_, el) => { el.isConnected = false }), [])
})

for (const [w, h] of [
  [375, 667],
  [430, 932],
  [1320, 840],
  [915, 412],
]) {
  test('a single continuous arc on ' + w + ' x ' + h, () => {
    const a = {
      ...resting(w, h),
      take: { index: 0, approach: 1, grasp: 1 },
      pose: { spin: 2 * Math.PI, time: 121 },
    }
    const b = { ...resting(w, h, -1), take: { index: 2, approach: 1, grasp: 1 }, pose: { time: 122 } }
    const dir = bearing(false)
    assert.equal(dir, 1)
    for (const quiet of [true, false]) {
      const at = (p) => passage(a, b, p, w, h, dir, quiet, true)
      assert.equal(at(0), a)
      assert.equal(at(1), b)
      assert.equal(at(pivot).take.approach, 0)
      const delta = 1e-6
      for (const k of ['x', 'y', 'size']) {
        const l = (at(pivot)[k] - at(pivot - delta)[k]) / delta
        const r = (at(pivot + delta)[k] - at(pivot)[k]) / delta
        assert.ok(Math.abs(l - r) < 0.1)
      }
      let last = at(0)
      for (let i = 1; i <= 240; i++) {
        const p = i / 240,
          frame = at(p)
        assert.ok(frame.x >= 0 && frame.x <= w && frame.y >= 0 && frame.y <= h && frame.size > 0)
        assert.ok(Math.abs(frame.x - last.x) / w < 0.02)
        assert.ok(Math.abs(frame.y - last.y) / h < 0.02)
        assert.ok(Math.abs(frame.size - last.size) / h < 0.02)
        if (i < 240 && quiet) assert.ok(Math.abs(frame.pose.spin) < 0.01)
        if (p < 0.3) assert.equal(frame.take.index, 0)
        if (p > 0.6) assert.equal(frame.take.index, 2)
        last = frame
      }
    }
  })
}
test('detaching from a scroll director also freezes its mutable hand and exhibit', () => {
  const input = { ...resting(1220, 900), pose: { exhibit: { open: 0.84 }, move: { turn: 0.1 } } }
  const copy = frameCopy(input)
  input.take.approach = 0.5
  input.pose.exhibit.open = 0
  input.pose.move.turn = 1
  assert.equal(copy.take.approach, 0)
  assert.equal(copy.pose.exhibit.open, 0.84)
  assert.equal(copy.pose.move.turn, 0.1)
})

const here = new URL('https://blmarketing.com.ar/')
test('leaving a missing page loads a fresh document without its noindex directive', () => {
  for (const path of ['/404.html', '/pagina-inexistente/', '/en/missing-url/']) {
    for (const link of ['/', '/contacto/', '/en/', '/en/services/meta-ads/']) {
      assert.equal(destination({ button: 0 }, { href: link, hasAttribute: () => false }, new URL(path, here)), undefined)
    }
  }
})
const navigate = (href, e = {}, a = {}) =>
  destination({ button: 0, ...e }, { href, hasAttribute: () => false, ...a }, here)
test('both languages, enquiry, market and fragment links survive navigation', () => {
  for (const en of [true, false])
    for (const id of Object.keys(routes)) {
      const hit = navigate(href(id, en))
      assert.equal(hit.id, id)
      assert.equal(hit.en, en)
    }
  const path = '/en/contact/?pais=mx&servicio=film#consulta'
  assert.equal(navigate(path).url.href, here.origin + path)
})
test('native links stay native', () => {
  for (const dest of ['#home', 'https://wa.me/11', 'mailto:a@b.com', 'tel:123', '/asset.js'])
    assert.equal(navigate(dest), undefined)
  for (const e of ['ctrlKey', 'shiftKey', 'metaKey', 'altKey', 'defaultPrevented'])
    assert.equal(navigate('/nosotros/', { [e]: true }), undefined)
  assert.equal(navigate('/paquetes/', { button: 1 }), undefined)
  assert.equal(navigate('/paquetes/', {}, { target: '_blank' }), undefined)
  assert.equal(navigate('/paquetes/', {}, { hasAttribute: () => true }), undefined)
})

test('the pilot faces the incoming scene in each direction', () => {
  for (const back of [true, false]) {
    const w = 1440,
      h = 930,
      dir = bearing(back)
    const from = resting(w, h, dir),
      to = resting(w, h, -dir)
    const at = (p) => passage(from, to, p, w, h, dir, false)
    assert.equal(dir, back ? -1 : 1)
    assert.equal(at(0.5).x, w / 2)
    assert.equal(Math.sign(at(0.5).pose.look), dir)
    assert.equal(Math.sign(at(0.51).x - at(0.49).x), dir)
    assert.ok(at(0.5).size < w / 2)
  }
})

test('the camera keeps the pilot large and central while both scenes pass behind', () => {
  for (const [w, h] of [
    [360, 740],
    [430, 932],
    [1280, 720],
    [1680, 1050],
    [900, 420],
  ]) {
    for (const dir of [-1, 1]) {
      const from = resting(w, h, dir)
      const to = resting(w, h, -dir)
      const at = (p) => passage(from, to, p, w, h, dir, false, true)
      const mid = at(pivot)
      assert.ok(mid.size >= Math.min(w * 0.47, h * 0.7))
      assert.ok(mid.size <= Math.min(w * 0.9, h * 0.72))
      for (const p of [0.44, 0.47, 0.5, 0.53, 0.56]) {
        assert.ok(Math.abs(at(p).x / w - 0.5) < 0.075)
        assert.ok(Math.abs(at(p).y / h - 0.5) < 0.075)
      }
      // Ease out of the old pose and into the destination with no snap.
      for (const k of ['x', 'y', 'size']) {
        assert.ok(Math.abs(at(0.00001)[k] - from[k]) < 0.00001)
        assert.ok(Math.abs(at(0.99999)[k] - to[k]) < 0.00001)
      }
    }
  }
})
