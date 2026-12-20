import { test } from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import {
  visuals,
  iconSizes,
  faviconTags,
  fullHex,
  colorCheck,
  samplePalette,
  compressPhoto,
  imageBounds,
  photoRect,
  photoFormats,
} from '../src/tools/visuals.js'

test('six bilingual visuals have complete instructions and a bundled sample', () => {
  assert.deepEqual(Object.keys(visuals), ['compress', 'webp', 'instaFit', 'favicon', 'palette', 'contrast'])
  for (const item of Object.values(visuals)) {
    for (const key of ['slug', 'title', 'short', 'description', 'how', 'example', 'tip']) {
      assert.equal(item[key].length, 2)
      assert.ok(item[key].every(Boolean))
    }
    for (const text of item.description) assert.ok(text.length >= 115 && text.length <= 150)
  }
  assert.equal(statSync('public/assets/rodajes/nazaret-a.webp').size, 59100)
})

test('WCAG contrast uses unrounded thresholds, short and full HEX, and is symmetric', () => {
  assert.equal(fullHex(' abc '), '#AABBCC')
  for (const invalid of ['fff0', 'red', '#ffaa@0', 'transparent', ''])
    assert.equal(colorCheck(invalid, '#fff'), null)
  assert.equal(colorCheck('000', 'fff').ratio, 21)
  assert.equal(colorCheck('#aaaaaa', '#aaa').ratio, 1)
  const gray = colorCheck('#777', '#fff')
  assert.equal(gray.ratio.toFixed(2), '4.48')
  assert.deepEqual(
    gray.checks.map((v) => v.pass),
    [false, true, false, false],
  )
  assert.equal(colorCheck('#FFF', '777').ratio, gray.ratio)
  assert.equal(colorCheck('767676', 'fff').checks[0].pass, true)
  assert.ok(colorCheck('fff', '000').checks.every((v) => v.pass))
})

test('color palette ignores transparent pixels and separates repeated colors in proportion', () => {
  const red = [255, 0, 0, 255],
    blue = [0, 0, 255, 255]
  assert.deepEqual(samplePalette([0, 0, 0, 127]), [])
  assert.deepEqual(samplePalette([...red, ...blue, ...red, ...red, 0, 0, 0, 0], 8), [
    { hex: '#FF0000', weight: 0.75 },
    { hex: '#0000FF', weight: 0.25 },
  ])
  assert.deepEqual(samplePalette([...red, ...red]), [{ hex: '#FF0000', weight: 1 }])
  const varied = samplePalette(
    Array.from({ length: 4000 }, (_, i) => (i % 4 === 3 ? 255 : i % 256)),
    8,
  )
  assert.equal(varied.length, 8)
  assert.ok(varied.every(({ hex, weight }) => /^#[A-F0-9]{6}$/.test(hex) && weight > 0))
  assert.ok(Math.abs(varied.reduce((s, c) => s + c.weight, 0) - 1) < 0.00001)
})

test('Instagram presets keep portrait and landscape photos within the padded canvas', () => {
  for (const [w, h] of Object.values(photoFormats)) {
    for (const [iw, ih] of [
      [2000, 400],
      [400, 2000],
      [300, 300],
    ]) {
      const [x, y, width, height] = photoRect(iw, ih, w, h, 180)
      assert.ok(x >= 179.99 && y >= 179.99)
      assert.ok(Math.abs(width / height - iw / ih) < 1e-8)
      assert.ok(Math.abs(x * 2 + width - w) < 1e-8)
    }
  }
  assert.deepEqual(photoRect(800, 400, 32, 32), [0, 8, 32, 16])
  assert.deepEqual(photoRect(800, 400, 32, 32, 0, true), [-16, 0, 64, 32])
})

test('favicon HTML points to every output size, including a touch icon', () => {
  for (const size of iconSizes) {
    assert.ok(faviconTags.includes('sizes="' + size + 'x' + size + '" href="/favicon-' + size + '.png"'))
  }
  assert.match(faviconTags, /apple-touch-icon/)
})

test('WebP and JPEG bounds never upscale and respect memory limits', () => {
  assert.deepEqual(imageBounds(600, 400), [600, 400])
  assert.deepEqual(imageBounds(8192, 2048), [4096, 1024])
  const [width, height] = imageBounds(10000, 10000)
  assert.ok(width * height <= 12000000 && width === height)
  assert.deepEqual(imageBounds(1, 10000), [1, 4096])
})

test('JPEG quality search uses actual bytes, reduces dimensions and reports unreachable targets', async () => {
  const encode = async (w, h, q) => ({ size: Math.ceil(w * h * q) })
  const small = await compressPhoto(100, 50, 200000, encode)
  assert.equal(small.quality, 0.92)
  const medium = await compressPhoto(500, 500, 200000, encode)
  assert.ok(medium.quality > 0.79 && medium.blob.size <= 200000 && medium.width === 500)
  const large = await compressPhoto(3000, 2000, 100000, encode)
  assert.ok(large.fits && large.width < 3000 && large.blob.size <= 100000)
  const impossible = await compressPhoto(4000, 3000, 1000, async () => ({ size: 3000 }))
  assert.equal(impossible.fits, false)
  assert.equal(impossible.blob.size, 3000)
})
