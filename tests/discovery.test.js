import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { href, serviceIDs, enquiryHref } from '../src/pages/routes.js'
import { pageHead } from '../src/navigation/head.js'
import { localAreas, localIDs } from '../src/pages/localAreas.js'
import { north } from '../src/pages/northData.js'
import { serviceData } from '../src/pages/serviceData.js'

test('Area guides, ad examples and tools connect through visible content in the initial HTML', async (t) => {
  const server = await createServer({
    configFile: false,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    logLevel: 'silent',
  })
  t.after(() => server.close())
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  for (const en of [false, true]) {
    const content = (id) => render(en, id).replace(/<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>/g, '')
    const links = (id, expected) => {
      const html = content(id)
      for (const dest of expected) {
        assert.ok(html.includes('href="' + href(dest, en) + '"'), href(id, en) + ' → ' + href(dest, en))
      }
      return html
    }
    links('home', [...serviceIDs, 'pilar', 'sanMiguel', 'zonaNorte'])
    const region = links('zonaNorte', [
      'pilar', 'sanMiguel', 'nordelta', 'escobar', 'tigre', 'sanIsidro', 'meta', 'google', 'web', 'film', 'story-alma', ...localIDs,
    ])
    assert.ok(region.includes(enquiryHref(en, 'zonaNorte')))
    const service = pageHead('zonaNorte', en).schema['@graph'].find((item) => item['@type'] === 'Service')
    assert.equal(service.areaServed.length, 7 + localIDs.length)
    for (const id of localIDs) {
      const guide = north[id]
      const html = links(id, ['zonaNorte', guide.project.route, guide.next, ...guide.services.map(([to]) => to)])
      assert.equal(html.match(/<h1\b/g)?.length, 1)
      assert.ok(html.includes(enquiryHref(en, id)))
      assert.ok(html.includes('local-orbit') && html.includes('nt-tool'))
      assert.ok(html.includes(guide.ref[0]) && html.includes(guide.project.image))
      assert.equal(guide.project.image, localAreas[id].cover)
      const item = pageHead(id, en).schema['@graph'].find(node => node['@type'] === 'Service')
      assert.ok(item.areaServed[0].startsWith(localAreas[id].name + ', '))
      assert.ok(service.areaServed.includes(item.areaServed[0]))
    }
    links('sanMiguel', ['story-charly', 'bellaVista'])
    links('pilar', ['delViso'])
    links('tortuguitas', ['story-nataclor'])
    links('bellaVista', ['story-tredici'])
    assert.ok(service.areaServed.every((place) => place.endsWith('Buenos Aires, Argentina')))
    const page = links('meta', ['metaProfit', 'google', 'captacion', 'zonaNorte'])
    assert.match(page, en ? /Sample data/ : /Datos ficticios/)
    assert.match(page, en ? /40% less/ : /40% menos/)
    for (const id of ['metaProfit', 'compareAds', 'roasFloor', 'frequency', 'tables', 'pilar', 'captacion']) links(id, ['meta'])
    const dish = links('dishPrice', ['meta', 'tables'])
    assert.match(dish, en ? /Calculate by ingredient/ : /Calcular por ingrediente/)
    assert.match(dish, en ? /12-pizza batch/ : /12 pizzas/)
  }
})

test('Google Ads simulation respects the selected market and labels the out-of-area query', () => {
  for (const en of [false, true]) {
    for (const mx of [false, true]) {
      const ad = serviceData(en, mx).google
      assert.ok(ad.intro.includes(ad.city))
      assert.equal(ad.city, mx ? (en ? 'Mexico City' : 'Ciudad de México') : 'Pilar')
      assert.ok(ad.options[0][2].endsWith(ad.shortCity))
      assert.ok(ad.options[2][2].endsWith(mx ? 'Guadalajara' : 'Rosario'))
    }
  }
})
