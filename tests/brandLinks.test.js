import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { clients } from '../src/components/clients.js'
import { brandControls, newRotation, hold, pass } from '../src/motion/brandFlight.js'
import { createBrandOrbit } from '../src/objects/brandOrbit.js'

function fixture(t, home) {
  const box = { left: 22, top: 125 }
  const link = (href) =>
    Object.assign(new EventTarget(), {
      style: {},
      dataset: {},
      href,
      offsetParent: { getBoundingClientRect: () => box },
      setAttribute(k, v) {
        this[k] = v
      },
      removeAttribute(k) {
        delete this[k]
      },
      getAttribute(k) {
        return this[k]
      },
    })
  const links = clients.map((_, i) => link('/en/portfolio/case-' + i + '/'))
  const label = link('')
  const controls = home ? { '.current-brand': label, '.orbit-pause': link(''), '.orbit-next': link('') } : {}
  const previous = globalThis.document
  globalThis.document = {
    querySelectorAll: () => links,
    querySelector: (key) =>
      controls[key] ||
      (key.startsWith('img[') ? { complete: true, naturalWidth: 100, naturalHeight: 100 } : null),
    createElement: () => ({ getContext: () => ({ drawImage() {}, fillRect() {} }) }),
  }
  t.after(() => {
    globalThis.document = previous
  })
  const state = { ...newRotation(), enter: 1, age: hold + pass * 0.425 }
  const update = brandControls((el, e, fn) => el.addEventListener(e, fn), state)
  return { links, label, box, tick: () => update(1 / 30, 1, false) }
}

test('a click on the active caption always uses the displayed localized case, including during a handoff', (t) => {
  const { links, label, tick } = fixture(t, true)
  const start = tick()
  assert.equal(label.href, links[0].href)
  label.dispatchEvent(new Event('pointerdown'))
  for (let i = 0; i < 30; i++) assert.equal(tick().position, start.position)
  label.dispatchEvent(new Event('pointercancel'))
  for (let i = 0; i < 30; i++) tick()
  assert.equal(label.href, links[1].href)
  assert.equal(label.textContent, clients[1].name)
  document.activeElement = links[5]
  const focus = tick()
  for (let i = 0; i < 60; i++) assert.equal(tick().position, focus.position)
})

test('the eight about-page links follow the actual projected badge centers, and disappear outside the orbit', (t) => {
  const { links, box, tick } = fixture(t, false)
  const scene = new T.Scene(),
    glove = new T.Group(),
    camera = new T.PerspectiveCamera(30.2, 1, 0.1, 30)
  camera.position.z = 11.2
  camera.updateMatrixWorld()
  const display = createBrandOrbit(scene, glove, camera)
  for (const frame of [
    { x: 190, y: 265, size: 255 },
    { x: 670, y: 325, size: 451 },
  ]) {
    for (let k = 0; k < 30; k++) {
      display(tick(), k / 30, frame)
      for (const [j, link] of links.entries()) {
        const badge = scene.children[0].children[j]
        const p = badge.position.clone().project(camera)
        assert.equal(link.dataset.on, 'true')
        assert.ok(Math.abs(parseFloat(link.style.left) + box.left - frame.x - p.x * frame.size * 0.5) < 0.051)
        assert.ok(Math.abs(parseFloat(link.style.top) + box.top - frame.y + p.y * frame.size * 0.5) < 0.051)
        assert.equal(link.style.width, link.style.height)
      }
    }
    display(null, 0, frame)
    assert.ok(links.every((link) => link.dataset.on === 'false'))
  }
})
