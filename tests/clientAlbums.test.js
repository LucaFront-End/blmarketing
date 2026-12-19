import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { clients } from '../src/pages/socialClients.js'
import { shoots } from '../src/pages/shoots.js'
import { albums } from '../src/pages/clientAlbums.js'

test('the directory preserves all credits and reuses featured assets', () => {
  assert.equal(clients.length, 35)
  assert.equal(albums.size, clients.length)
  assert.equal(new Set([...albums.values()].map((a) => a.id)).size, albums.size)
  assert.deepEqual(
    shoots.map((s) => s.id),
    ['alma', 'nazaret', 'malbicho', 'cool', 'forklift', 'varvarco', 'calafate', 'gaori', 'tarento'],
  )
  for (const s of shoots) assert.equal(albums.get(s.brand.name), s)
  assert.equal(albums.get('Ecogom').base, '/assets/rodajes/ecogom')
  assert.equal(albums.get('Distribuidora Vespucio').brand.account, 'distribuidoravespucio')
  assert.equal(albums.get('Logística Flex').id, 'logistica')
})
test('each gallery has local lightweight thumbnails and a matching accessible source', () => {
  for (const [name, item] of albums) {
    assert.equal(
      clients.find((b) => b.name === name),
      item.brand,
    )
    if (item.editorial) {
      assert.equal(name, 'Envíos Flex')
      continue
    }
    assert.equal(item.captions.length, 2)
    for (const pair of [item.access, ...item.captions])
      assert.ok(pair.length === 2 && pair.every((x) => x.trim().length > 0))
    if (!item.posts)
      for (const suffix of ['', '-a', '-b', '-a-sm', '-b-sm']) {
        const file = readFileSync('public' + item.base + suffix + '.webp')
        assert.equal(file.toString('ascii', 8, 12), 'WEBP')
        if (suffix.endsWith('-sm')) assert.ok(file.length < 50000, name)
      }
    if (item.permalink) {
      assert.ok(item.permalink.startsWith(item.brand.url + 'reel/'))
    } else if (!item.photoOnly) {
      const file = readFileSync(item.id === 'gaori' ? 'src/reels/gaori.mp4' : 'public' + item.base + '.mp4')
      assert.ok(file.length < 4000000 && file.includes('avc1'), name)
      assert.ok(file.indexOf('moov') > 0 && file.indexOf('moov') < file.indexOf('mdat'), name)
      assert.equal(file.includes('mp4a'), !item.silent, name)
    }
  }
})
