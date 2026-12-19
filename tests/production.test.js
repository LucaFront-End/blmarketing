import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { albums } from '../src/pages/clientAlbums.js'
import { href, groupOf, label, resolvePath } from '../src/pages/routes.js'
import { caseKey, productions, productionIDs } from '../src/pages/productionRoutes.js'
const art = JSON.parse(readFileSync('src/pages/caseStories.json', 'utf8'))
const stamps = readFileSync('src/pages/Badge.jsx', 'utf8')
test('every album links to its own canonical page, including the original Gaori case', () => {
  assert.equal(productionIDs.length, 34)
  assert.deepEqual(
    Object.keys(art).sort(),
    Object.values(productions)
      .map((a) => a.id)
      .sort(),
  )
  const urls = new Set()
  for (const item of albums.values()) {
    const key = caseKey(item)
    if (item.id === 'gaori') assert.equal(key, 'gao')
    else assert.equal(productions[key], item)
    assert.equal(groupOf(key), 'work')
    for (const en of [false, true]) {
      const url = href(key, en)
      assert.equal(label(key, en), item.brand.name)
      assert.equal(resolvePath(url).id, key)
      assert.ok(url.startsWith(href('work', en)))
      urls.add(url)
    }
  }
  assert.equal(urls.size, 70)
})
test('each production has a distinct bilingual narrative, two photo notes, and a visual identity', () => {
  for (const [id, c] of Object.entries(art)) {
    assert.equal(c.breaks.join(' '), productions['story-' + id].brand.name)
    assert.equal(c.frames.length, 2)
    assert.equal(c.labels.length, 2)
    for (const pair of [c.title, c.lead, c.question, c.idea, c.outcome, c.line, ...c.labels, ...c.frames])
      assert.ok(pair.length === 2 && pair.every((x) => x.length > 0), id)
    assert.ok(stamps.includes(c.mark + ':'), id)
    assert.match(c.accent, /^#[0-9a-f]{6}$/)
    assert.ok(['film', 'meta', 'social', 'web', 'rut'].includes(c.scene))
  }
  for (const key of ['title', 'lead', 'question', 'idea', 'outcome', 'line'])
    for (const lang of [0, 1]) {
      assert.equal(new Set(Object.values(art).map((c) => c[key][lang])).size, 34, key)
    }
})
