import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Vector3 } from 'three'
import { reviews, reviewCopy } from '../src/components/reviewData.js'
import { delivery, reviewTrack } from '../src/motion/reviewFlight.js'
import { projectAt, projectAnchor } from '../src/motion/projectRail.js'
import { createReviewStar, makePostmark } from '../src/objects/reviewStar.js'

test('six bilingual BL tips remain until an approved quote and signature are supplied together', () => {
  assert.equal(reviews.length, 6)
  for (const lang of [0, 1]) {
    assert.equal(new Set(reviews.map((item) => item.tip[lang])).size, 6)
    for (const item of reviews) {
      const example = { ...item, quote: null, signature: null }
      const quote = ['Una cita', 'A quote']
      assert.ok(example.tip[lang].trim())
      assert.deepEqual(reviewCopy(example, lang), { live: false, body: example.tip[lang], by: null })
      assert.equal(reviewCopy({ ...example, quote, signature: ' ' }, lang).live, false)
      assert.equal(reviewCopy({ ...example, signature: 'BL' }, lang).live, false)
      assert.equal(reviewCopy({ ...example, quote, signature: 'BL' }, lang).body, quote[lang])
    }
  }
})

test('all six stops can be selected and revisited on the same native scroll track', () => {
  for (const h of [375, 640, 844, 901, 1080])
    for (const extra of [0, 45, 106]) {
      const pt = { at: 6000, extra, ...reviewTrack(h, 6, extra) }
      let prev = -1
      for (const i of [0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0, 5, 0]) {
        const sample = projectAt(pt, projectAnchor(pt, i), prev)
        assert.equal(sample.index, i)
        assert.equal(sample.shift, 0)
        prev = i
      }
      assert.ok(pt.hold <= 5 * (Math.max(240, h * 0.42 + 1) + extra))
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
