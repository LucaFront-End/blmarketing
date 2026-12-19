import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { clients } from '../src/pages/socialClients.js'
import { activeShoot, inView, shoots } from '../src/pages/shoots.js'

test('all nine chapters can be reached in either direction and clamp at both ends', () => {
  const stops = shoots.map((_, i) => i)
  assert.deepEqual(
    stops.map((i) => activeShoot(400 * i, 3200)),
    stops,
  )
  assert.deepEqual(
    stops
      .slice()
      .reverse()
      .map((i) => activeShoot(i * 400, 3200)),
    stops.slice().reverse(),
  )
  assert.equal(activeShoot(-100, 3200), 0)
  assert.equal(activeShoot(3600, 3200), 8)
  assert.equal(activeShoot(22, 0), 0)
})
test('minor movements at an edge do not keep swapping the reel or restarting playback', () => {
  assert.equal(activeShoot(201, 3200, 0), 0)
  assert.equal(activeShoot(199, 3200, 1), 1)
  assert.equal(activeShoot(220, 3200, 0), 1)
  assert.equal(activeShoot(180, 3200, 1), 0)
  assert.equal(inView(0.45, false), false)
  assert.equal(inView(0.46, false), true)
  assert.equal(inView(0.25, true), true)
  assert.equal(inView(0.2, true), false)
  assert.equal(inView(0, false), false)
})
test('the unified series credits all nine featured businesses with both languages and two photos', () => {
  assert.deepEqual(shoots.map((s) => s.brand.name).sort(), [
    'Alma de Barrio',
    'Casa Nazaret',
    'Cool Tejidos',
    'Forklift Argentina',
    'Gaori Sushi',
    'Heladería Tarento',
    'Malbicho',
    'Varvarco',
    'Viviendas El Calafate',
  ])
  assert.equal(clients.length, 35)
  for (const s of shoots) {
    assert.ok(s.brand.url)
    assert.equal(s.captions.length, 2)
    for (const text of [s.access, s.copy, ...s.captions]) assert.equal(text.filter(Boolean).length, 2)
  }
})
test('all films are fast-start MP4s with sound and individual light covers', () => {
  const media = new Set()
  let totalThumbSize = 0
  for (const s of shoots) {
    const extras = s.posts ? [] : ['-a', '-b', '-a-sm', '-b-sm']
    for (const suffix of ['', '-index', ...extras]) {
      const file = readFileSync('public' + s.base + suffix + '.webp')
      assert.equal(file.toString('ascii', 0, 4), 'RIFF')
      assert.equal(file.toString('ascii', 8, 12), 'WEBP')
      if (suffix === '-index') totalThumbSize += file.length
      if (suffix.endsWith('-sm')) assert.ok(file.length < 50000)
      media.add(file.toString('hex', 64, 160))
    }
    const clip = readFileSync(s.id === 'gaori' ? 'src/reels/gaori.mp4' : 'public' + s.base + '.mp4')
    assert.ok(clip.length < 4000000)
    assert.ok(clip.includes('avc1') && clip.includes('mp4a'))
    assert.ok(clip.indexOf('moov') > 0 && clip.indexOf('moov') < clip.indexOf('mdat'))
    media.add(clip.subarray(-200).toString('hex'))
  }
  assert.ok(totalThumbSize < 105000)
  assert.equal(media.size, 59)
})
test('Gaori reuses the existing Instagram photos and the completed promotion is labelled', () => {
  const gaori = shoots.find((s) => s.id === 'gaori')
  assert.equal(gaori.detail, 'gao')
  assert.equal(gaori.posts.length, 2)
  assert.ok(readFileSync('public/assets/m_gaorigg.jpg').length > 0)
  for (const [x, y, w, h] of gaori.posts) assert.ok(x + w <= 820 && y + h <= 1550)
  assert.match(gaori.copy[0], /finalizada/)
  assert.match(gaori.copy[1], /ended/)
})
