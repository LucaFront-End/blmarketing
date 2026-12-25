import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { href } from '../src/pages/routes.js'

test('Zona Norte links to a bilingual local SEO example backed by the San Isidro sample', async t => {
  const records = JSON.parse(readFileSync(new URL('../src/pages/clinics.json', import.meta.url), 'utf8'))
  const local = records.filter(row => row.district === 'San Isidro')
  const bookable = local.filter(row => row.flags[1])
  const both = bookable.filter(row => row.flags[3])
  const server = await createServer({
    configFile: false, appType: 'custom', logLevel: 'silent',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  t.after(() => server.close())
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  for (const en of [false, true]) {
    const region = render(en, 'zonaNorte')
    assert.ok(region.includes('id="localidades"'))
    assert.ok(region.includes('href="' + href('seo', en) + '#seo-local"'))
    const html = render(en, 'seo')
    const sections = [...html.matchAll(/<section id="seo-local"[^>]*>([\s\S]*?)<\/section>/g)]
    assert.equal(sections.length, 1)
    const block = sections[0][1]
    assert.ok(block.includes((en ? 'Of ' : 'De ') + local.length + (en ? ' clinic' : ' sitios')))
    assert.ok(block.includes('San Isidro, ' + bookable.length + (en ? ' offered' : ' permitían')))
    assert.ok(block.includes((en ? 'Only ' : 'Solo ') + both.length + (en ? ' also' : ' mostraban')))
    assert.ok(render(en, 'healthStudy').includes('id="san-isidro"'))
    for (const [id, hash] of [['localSeo', ''], ['healthStudy', '#san-isidro'], ['zonaNorte', '#localidades']]) {
      assert.ok(block.includes('href="' + href(id, en) + hash + '"'), id)
    }
  }
})
