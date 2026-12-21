import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sitemaps } from '../scripts/sitemaps.mjs'
import { contentKey, verifiedLastmod } from '../scripts/sitemap-content.mjs'
import { routes, toolIDs, href } from '../src/pages/routes.js'

const origin = 'https://blmarketing.com.ar'
const pages = [false, true].flatMap((en) =>
  Object.keys(routes).map((id) => ({ id, en, url: origin + href(id, en) })),
)
const locs = (s) => [...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

test('Only a matching main section can reuse a verified content date', () => {
  const body = '<main id="home"><h1>En Pilar</h1><a href="/casos/">Casos</a></main>'
  const entry = { date: '2026-12-21T19:32:07.000Z', key: contentKey(body) }
  const cosmetic = '<nav>Blog</nav>' + body.replace('<h1>', '<h1 class="red">') + '<footer>Al pie</footer>'
  assert.equal(verifiedLastmod(cosmetic, entry), entry.date)
  assert.equal(verifiedLastmod(body.replace('Pilar', 'Tigre'), entry), undefined)
  assert.equal(verifiedLastmod(body.replace('/casos/', '/proyectos/'), entry), undefined)
  assert.equal(verifiedLastmod('<main></main>', entry), undefined)
  assert.equal(verifiedLastmod(body, { ...entry, date: '2026-02-31T00:00:00.000Z' }), undefined)
  assert.equal(verifiedLastmod(body, { ...entry, date: 'invalid' }), undefined)
  assert.equal(verifiedLastmod(body), undefined)
})

test('The same dates appear in the matching feeds, without copying dates across languages or stale content', () => {
  const input = pages.map(p => ({ ...p, doc: '<main>' + p.url + '</main>' }))
  const dates = {}
  for (const p of input.filter(p => p.id === 'pilar' || p.id === toolIDs[0])) {
    dates[new URL(p.url).pathname] = {
      date: p.en ? '2026-12-19T19:00:00.000Z' : '2026-12-20T20:00:00.000Z',
      key: contentKey(p.doc),
    }
  }
  input.find(p => p.id === 'pilar' && p.en).doc = '<main>Updated after publication</main>'
  const files = sitemaps(input, dates)
  assert.equal((files['sitemap.xml'].match(/<lastmod>/g) ?? []).length, 3)
  for (const [name, xml] of Object.entries(files)) {
    for (const url of locs(xml)) {
      const expected = url === origin + href('pilar', true) ? undefined : dates[new URL(url).pathname]?.date
      const tag = expected ? '<lastmod>' + expected + '</lastmod>' : ''
      assert.ok(xml.includes('<url><loc>' + url + '</loc>' + tag + '</url>'), name + ' / ' + url)
    }
  }
})
test('Local feed contains the full set of Spanish area pages only', () => {
  const files = sitemaps(pages)
  const local = locs(files['sitemap-zonas.xml'])
  assert.deepEqual(local, pages.filter(p => p.url.startsWith(origin + '/zonas/')).map(p => p.url))
  assert.ok(local.length >= 24 && local.every(url => locs(files['sitemap-comercial.xml']).includes(url)))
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
