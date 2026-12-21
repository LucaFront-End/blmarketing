import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sitemaps } from '../scripts/sitemaps.mjs'
import { routes, toolIDs, href } from '../src/pages/routes.js'

const origin = 'https://blmarketing.com.ar'
const pages = [false, true].flatMap((en) =>
  Object.keys(routes).map((id) => ({ id, en, url: origin + href(id, en) })),
)
const locs = (s) => [...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
test('Tool feeds match every canonical detail page by language without changing the main sitemap', () => {
  const files = sitemaps(pages)
  assert.deepEqual(locs(files['sitemap.xml']), pages.map(({url}) => url))
  for (const en of [true, false]) {
    const urls = locs(files[en ? 'sitemap-tools-en.xml' : 'sitemap-herramientas.xml'])
    assert.equal(urls.length, 100)
    assert.deepEqual(urls.sort(), toolIDs.map((id) => origin + href(id, en)).sort())
    assert.ok(!urls.includes(origin + href('tools', en)))
  }
  assert.throws(() => sitemaps([...pages, pages[0]]), /Duplicate/)
  assert.throws(() => sitemaps(pages.filter((p) => p.id !== toolIDs[0])), /Missing/)
})
