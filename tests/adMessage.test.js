import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { adDistricts } from '../src/pages/adDistricts.js'
import { studyData, count } from '../src/pages/studyData.js'
import { href, studyIDs } from '../src/pages/routes.js'

test('Ad examples use all 100 public pages and the same booking definition as the study', () => {
  assert.equal(adDistricts.length, 8)
  assert.equal(adDistricts.reduce((n, d) => n + d.total, 0), 100)
  for (const area of adDistricts) {
    const rows = studyData.observatory.rows.filter(row => row.district === area.name)
    assert.deepEqual([area.total, area.chat, area.booking], [rows.length, ...count(rows).slice(2)])
    assert.ok(area.booking <= area.chat)
  }
})

test('Ad previews distinguish all district, placement and goal combinations in both languages', async t => {
  const server = await createServer({
    configFile: false, appType: 'custom', logLevel: 'silent',
    server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] },
  })
  t.after(() => server.close())
  const { adExample } = await server.ssrLoadModule('/src/pages/AdMessage.jsx')
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  for (const en of [false, true]) {
    const meta = render(en, 'meta')
    const study = render(en, 'observatory')
    const tryAd = href('meta', en) + '#anuncio-whatsapp'
    assert.equal(study.split(tryAd).length, 2)
    for (const id of studyIDs.filter(id => id !== 'observatory')) {
      assert.equal(render(en, id).includes(tryAd), false)
    }
    assert.ok(render(en, 'leads').includes(href('google', en) + '#b2b'))
    const google = render(en, 'google')
    assert.ok(google.includes('id="b2b"'))
    assert.equal(google.split('href="' + href('leads', en) + '"').length, 2)
    const drafts = new Set()
    assert.equal(meta.split('id="anuncio-whatsapp"').length, 2)
    assert.ok(meta.includes(href('observatory', en) + '#pilar'))
    assert.ok(render(en, 'pilar').includes(href('occupancy', en)))
    const local = render(en, 'sanMiguel')
    assert.ok(local.includes(href('meta', en) + '#anuncio-whatsapp-san-miguel'))
    assert.ok(meta.includes('id="anuncio-whatsapp-san-miguel"'))
    assert.ok(local.includes(href('observatory', en) + '#san-miguel'))
    for (const area of adDistricts) {
      assert.ok(study.includes('id="' + area.anchor.slice(1) + '"'))
      for (const channel of ['Facebook', 'Instagram']) {
        for (const intent of ['table', 'delivery', 'pickup']) {
          const ad = adExample(area.name, intent, channel, en)
          assert.ok(ad.text.includes(area.name) && ad.text.includes(channel))
          assert.ok(ad.outcome.length > 20)
          drafts.add(ad.text)
        }
      }
    }
    assert.equal(drafts.size, 48)
  }
})
