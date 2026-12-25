import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { href, intro } from '../src/pages/routes.js'
import { pageHead } from '../src/navigation/head.js'

test('Six buyer journeys contain service scope, linked evidence and the correct related plan before hydration', async t => {
  const server = await createServer({
    configFile: false, appType: 'custom', logLevel: 'silent',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  t.after(() => server.close())
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  const examples = {
    pilar: ['captacion', 'shootPlan', 'story-laura', 'Meta Ads'],
    sanMiguel: ['captacion', 'waLink', 'story-alma', 'Muñiz'],
    gastro: ['captacion', 'tables', 'cho', 'Tarento'],
    meta: ['captacion', 'measure', 'gao', 'WhatsApp'],
    google: ['escala', 'budget', 'vel', 'Google Ads'],
    seo: ['escala', 'geoCheck', 'rut', 'ChatGPT'],
  }
  for (const en of [false, true]) {
    for (const [id, [plan, guide, sample, term]] of Object.entries(examples)) {
      const html = render(en, id).split('<main').at(-1).split('</main>')[0]
      assert.equal(html.match(/<h1\b/g)?.length, 1, id)
      const block = html.match(/<section class="buyer-example [\s\S]*?<\/section>/g)
      assert.equal(block?.length, 1, id)
      assert.ok(block[0].includes('href="' + href(guide, en) + '"'), id)
      assert.ok(intro(id, en).includes(term), id)
      if (id === 'google') {
        assert.ok(html.includes(en ? 'B2B Google Ads in Buenos Aires' : 'Google Ads B2B en Buenos Aires'))
        const flow = html.split('id="b2b"')[1].split('</details>')[0]
        for (const path of ['tortuguitas', 'quoteFunnel']) assert.ok(flow.includes('href="' + href(path, en) + '"'))
        assert.match(flow, /40[.,]000/)
        assert.match(flow, /24[.,]000/)
      }
      for (const target of [plan, sample]) {
        assert.ok(html.includes('href="' + href(target, en) + '"'), id + ' → ' + target)
      }
      const service = key => pageHead(key, en).schema['@graph'].find(i => i['@type'] === 'Service')
      assert.equal(service(id).isRelatedTo['@id'], service(plan)['@id'])
      assert.equal(service(id).isRelatedTo.name, service(plan).name)
      assert.equal(service(id).description, intro(id, en))
    }
    assert.ok(!render(en, 'mexico').includes('class="buyer-example'))
  }
})
