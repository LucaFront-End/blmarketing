import test from 'node:test'
import assert from 'node:assert/strict'
import { catalog } from '../src/tools/catalog.js'
import { searchTools } from '../src/tools/search.js'
import { metrics } from '../src/tools/metrics.js'
import { topics, suggestions } from '../src/tools/topics.js'
import { miniSite, publicLink, vCard } from '../src/tools/links.js'
import { href, resolvePath } from '../src/pages/routes.js'

test('Search matches regional vocabulary and avoids accidental word endings', () => {
  for (const [term, id] of [
    ['PUNTO de REORDEN', 'reorderPoint'], ['punto de pedido', 'reorderPoint'],
    ['pasteles', 'cakePrice'], ['comision rappi', 'deliveryMargin'], ['mayoreo', 'wholesalePrice'],
    ['meses sin intereses', 'installments'], ['carta qr', 'menuSign'], ['stock de seguridad', 'reorderPoint'],
  ]) assert.equal(searchTools(catalog, term, false)[0], id, term)
  assert.equal(searchTools(catalog, 'reorder point', true)[0], 'reorderPoint')
  assert.ok(!searchTools(catalog, 'para bio', false).includes('churn'))
  assert.deepEqual(searchTools(catalog, '', false), Object.keys(catalog))
})

test('100 unique primary tasks, complete topic map, working deep links', () => {
  const ids = Object.values(topics).flatMap((g) => g[3].split(' '))
  assert.equal(ids.length, 100)
  assert.deepEqual(ids.sort(), Object.keys(catalog).sort())
  assert.deepEqual(
    ['calculator', 'generator', 'template'].map((k) => ids.filter((id) => catalog[id].kind === k).length),
    [42, 33, 25],
  )
  for (const id of ids) {
    assert.equal(new Set([...suggestions[id], id]).size, 4)
    for (const choice of suggestions[id]) assert.ok(catalog[choice])
    const item = catalog[id]
    if (item.calculate) {
      for (const en of [false, true]) {
        const numbers = Object.fromEntries(item.fields.map((f) => [f[0], f[3]]))
        assert.ok(Array.isArray(item.calculate(numbers, en)), id)
        assert.equal(typeof item.calculate({ ...numbers, [item.fields[0][0]]: NaN }, en), 'string')
      }
    }
    for (const en of [false, true]) assert.deepEqual(resolvePath(href(id, en)), { id, en })
  }
})
test('Marketing worked examples and invalid data', () => {
  const correct = {
    clicks: [1.5, 80, 1200],
    roasFloor: [10 / 3, 5, 10000, 30],
    leadQuality: [750, 50, 1500, 6000],
    creatorDeal: [100000, 4000, 13],
    emailStats: [1900, 25, 5, 20],
    frequency: [2.5, 10000, 12000],
    growth: [2120, 120, 6, 70],
    hookRate: [30, 40, 6, 9000],
    seoClicks: [2, 280, 120, 6],
    churn: [8, 92, 194, 6],
  }
  for (const [id, metric] of Object.entries(metrics)) {
    const n = Object.fromEntries(metric.fields.map((f) => [f[0], f[3]]))
    for (const en of [true, false]) {
      assert.deepEqual(
        metric.calculate(n, en).map((row) => row[1]),
        correct[id],
      )
      assert.equal(
        typeof metric.calculate(Object.fromEntries(metric.fields.map((f) => [f[0], 0])), en),
        'string',
      )
    }
  }
  assert.equal(typeof metrics.emailStats.calculate({ sent: 1, opens: 2, clicks: 1, bounces: 0 }), 'string')
  assert.deepEqual(
    metrics.growth.calculate({ start: 5, plus: 1, lost: 5, days: 1, target: 10 }).map((r) => r[1]),
    [1, -4, -80],
  )
})
test('Printable links and downloaded contacts preserve names and keep markup as plain text', () => {
  assert.equal(publicLink('wrong'), '')
  const contact = {
    name: 'Lucía',
    last: 'Del Valle',
    phone: '+54 9 11 1234 5678',
    business: 'Café, Pan',
    email: '',
  }
  const v = vCard(contact)
  assert.ok(
    v.includes('FN:Lucía Del Valle') &&
      v.includes('TEL;TYPE=CELL:+5491112345678') &&
      v.endsWith('END:VCARD\r\n'),
  )
  assert.equal(vCard({ ...contact, phone: '' }), '')
  const page = {
    color: '#152E35',
    name: 'Café & Pan',
    intro: '<hola>',
    items: [{ url: 'https://example.com/', label: 'Menú' }],
  }
  const html = miniSite(page, false)
  assert.ok(html.includes('&lt;hola&gt;') && html.includes('Café &amp; Pan') && html.includes('>Menú</a>'))
  assert.equal(miniSite({ ...page, items: [] }, true), '')
})
