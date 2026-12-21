import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sitemaps } from '../scripts/sitemaps.mjs'
import { routes, toolIDs, href } from '../src/pages/routes.js'

const origin = 'https://blmarketing.com.ar'
const pages = [false, true].flatMap((en) =>
  Object.keys(routes).map((id) => ({ id, en, url: origin + href(id, en) })),
)
const locs = (s) => [...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
test('Local feed contains the full set of Spanish area pages only', () => {
  const files = sitemaps(pages)
  const local = locs(files['sitemap-zonas.xml'])
  assert.deepEqual(local, pages.filter(p => p.url.startsWith(origin + '/zonas/')).map(p => p.url))
  assert.ok(local.length >= 14 && local.every(url => locs(files['sitemap-comercial.xml']).includes(url)))
})
test('The commercial coverage report isolates canonical ES pages from tools, articles and cases', () => {
  const urls = locs(sitemaps(pages)['sitemap-comercial.xml'])
  for (const id of ['home', 'meta', 'pilar', 'sanMiguel', 'zonaNorte', 'captacion', 'contact'])
    assert.ok(urls.includes(origin + href(id)))
  assert.ok(urls.every((url) => !/\/(en|blog|herramientas)\/|\/portafolio\/.+|\?/.test(url)))
  assert.throws(() => sitemaps(pages.filter((p) => p.id !== 'zonaNorte')), /Missing/)
})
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
