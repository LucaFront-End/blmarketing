import { test } from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { Group, PerspectiveCamera, Vector3 } from 'three'
import { reviews } from '../src/components/reviewData.js'
import { delivery, reviewTrack } from '../src/motion/reviewFlight.js'
import { projectAt, projectAnchor } from '../src/motion/projectRail.js'
import { createReviewStar, makePostmark } from '../src/objects/reviewStar.js'

test('all fifteen signed client stories include the original and an English translation', () => {
  assert.equal(reviews.length, 15)
  assert.equal(new Set(reviews.map(({ signature }) => signature.trim())).size, reviews.length)
  assert.deepEqual(reviews.slice(-3).map(({ signature }) => signature), [
    'RutaXAsia 🇲🇽', 'Josepja 🇲🇽', 'Sutra México 🇲🇽',
  ])
  for (const { signature, area, quote } of reviews) {
    assert.ok(signature.trim())
    assert.notEqual(quote[0], quote[1])
    for (const lang of [0, 1]) assert.ok(area[lang].trim() && quote[lang].trim())
  }
})

test('each signature has its own locally served logo for the postcard', () => {
  assert.equal(new Set(reviews.map(({ logo }) => logo)).size, reviews.length)
  for (const { signature, logo, logoStyle } of reviews) {
    assert.match(logo, /^[a-z0-9-]+\.(jpg|png|webp)$/)
    const file = new URL('../public/assets/clientes/' + logo, import.meta.url)
    assert.ok(statSync(file).size > 0, signature)
    assert.ok(parseFloat(logoStyle.width) > 0, signature)
  }
})

test('every review can be selected and revisited within a bounded scroll track', () => {
  const order = reviews.map((_, i) => i)
  for (const h of [375, 640, 844, 901, 1080])
    for (const extra of [0, 45, 106]) {
      const pt = { at: 6000, extra, ...reviewTrack(h, reviews.length, extra) }
      let prev = -1
      for (const i of [...order, ...order.slice().reverse(), order.at(-1), 0]) {
        const sample = projectAt(pt, projectAnchor(pt, i), prev)
        assert.equal(sample.index, i)
        assert.equal(sample.shift, 0)
        prev = i
      }
      assert.ok(pt.step > extra)
      assert.ok(pt.hold <= 3200 + reviews.length + extra * (reviews.length - 1))
    }
})

test('the 3D star lands on its seal and returns to the glove under both lens normalizations', () => {
  const camera = new PerspectiveCamera(30.2, 1, 0.1, 30)
  camera.position.z = 11.2
  camera.updateMatrixWorld()
  for (const normalise of [false, true]) {
    if (normalise) {
      camera.projectionMatrix.multiplyScalar(1 / camera.position.z)
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    const base = new Group()
    base.position.set(2.62, 0.15, 0.66)
    const model = createReviewStar()
    base.add(model)
    const postmark = makePostmark(base, camera)
    for (const mobile of [false, true])
      for (const direction of [-1, 1]) {
        const x = mobile ? -0.29 : 1.22,
          y = mobile ? 0.74 : -0.58,
          size = mobile ? 0.19 : 0.15
        for (let i = 0; i <= 100; i++) {
          const { stamp: reach, arc, returning } = delivery(i / 100)
          model.position.set(0, 1.1, 0)
          model.scale.setScalar(0.87)
          model.rotation.set(0, 0, 0)
          postmark(model, { x, y, size, reach, arc, direction, mobile, returning })
          const center = model.getWorldPosition(new Vector3()).project(camera)
          assert.ok(Number.isFinite(center.x + center.y))
          assert.ok(model.scale.x > 0 && model.scale.x < 1.1)
          if (i === 50) {
            assert.ok(Math.abs(center.x / 2 - x) < 1e-6)
            assert.ok(Math.abs(-center.y / 2 - y) < 1e-6)
            const edge = model.localToWorld(new Vector3(1, 0, 0)).project(camera)
            assert.ok(Math.abs(edge.x - center.x - size) < 0.002)
          }
          if (i === 100) assert.ok(model.position.distanceTo(new Vector3(0, 1.1, 0)) < 1e-6)
        }
      }
  }
})
