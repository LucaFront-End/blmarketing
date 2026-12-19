import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Group, Scene, Vector3 } from 'three'
import { sites, homeShot } from '../src/pages/webWork.js'
import { webMoment, hangAtTip } from '../src/motion/webStage.js'
import { makePointer } from '../src/objects/pointer.js'

test('all web covers and all four mobile layouts are local WebP files', () => {
  const paths = sites.flatMap((p) => [homeShot(p), homeShot(p, true)])
  assert.equal(new Set(paths).size, 60)
  for (const key of ['securiva', 'grupo-cab', 'dilo-digital', 'josepja'])
    paths.push('/assets/portadas/' + key + '-mobile.webp')
  for (const path of paths) {
    const bytes = readFileSync(new URL('../public' + path, import.meta.url))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
    assert.ok(bytes.length > 1000)
  }
})
test('the four projects settle in order and rewinding returns the computer', () => {
  for (let i = 0; i <= 4; i++) {
    const m = webMoment(i)
    assert.equal(m.index, Math.max(i - 1, 0))
    assert.equal(m.release, i === 0 ? 1 : 0)
    assert.equal(m.cursor, i === 0 ? 0 : 1)
    assert.equal(m.open, i === 0 ? 0 : 1)
  }
  let index = 3
  for (let n = 400; n >= 0; n--) {
    const m = webMoment(n / 100)
    assert.ok(m.index <= index + 1e-6 && index - m.index < 0.03)
    assert.ok(m.tint.every(Number.isFinite))
    index = m.index
  }
  assert.equal(webMoment(1.5, true).motion, 0)
  assert.equal(webMoment(1.5, true).tap, 0)
  assert.ok(webMoment(1.5).tap > 0.99)
})
test('the pointer moves with the actual glove and detaches outside the web chapter', () => {
  const scene = new Scene(),
    tip = new Group()
  const draw = makePointer(scene, tip)
  const data = { weight: 1, vertical: false, tap: 0.1, motion: 0.2 }
  tip.position.set(-1, 0.5, 0.32)
  draw(data)
  const mesh = scene.children[0]
  tip.position.set(2, 1, 0)
  draw(data)
  assert.ok(mesh.position.distanceTo(new Vector3(2, 1, 0.06)) < 1e-5)
  draw(null)
  assert.equal(mesh.visible, false)
  draw({ ...data, vertical: true })
  assert.equal(scene.children.length, 1)
  for (const size of [122, 217, 356, 520]) {
    const hand = { x: -0.23, y: -0.124 }
    const actor = { x: 0, y: 0, size }
    hangAtTip(actor, { pinX: 374, pinY: 360 }, hand, 1)
    assert.ok(Math.abs(actor.x + hand.x * size - 374) < 1e-5)
    assert.ok(Math.abs(actor.y + hand.y * size - 360) < 1e-5)
  }
})
