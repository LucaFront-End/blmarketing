import test from 'node:test'
import assert from 'node:assert/strict'
import { restaurants, tally, zones, metrics, exportRows, csvPath } from '../src/pages/observatoryData.js'
import { href } from '../src/pages/routes.js'
import { pageHead } from '../src/navigation/head.js'

test('the first edition has thirty traceable entries and three balanced samples', () => {
  assert.equal(restaurants.length, 30)
  for (const attr of ['name', 'url']) assert.equal(new Set(restaurants.map(r => r[attr])).size, 30)
  for (const r of restaurants) {
    assert.ok(new URL(r.url).protocol === 'https:')
    assert.ok(r.locality && zones[r.district] && r.note[0] && r.note[1])
    for (const key of Object.keys(metrics)) assert.equal(typeof r[key], 'boolean')
    if (r.via) assert.ok(r.wa && r.book, r.name)
  }
  const totals = Object.keys(zones).map(id => {
    const group = restaurants.filter(r => r.district === id)
    assert.equal(group.length, 10)
    return Object.values(tally(group))
  })
  assert.deepEqual(totals, [[7,9,7,2],[9,8,8,3],[9,8,10,5]])
  assert.deepEqual(tally(restaurants), { menu: 25, book: 25, wa: 25, via: 10 })
  assert.equal(restaurants.filter(r => r.menu && r.book && r.wa).length, 19)
})

for (const en of [false, true]) {
  test('dataset and localized export match the directory at ' + href('observatory', en), () => {
    const rows = exportRows(en)
    assert.equal(rows.length, 31)
    const dataset = pageHead('observatory', en).schema['@graph'].find(v => v['@type'] === 'Dataset')
    assert.equal(new URL(dataset.url).pathname, href('observatory', en))
    assert.equal(new URL(dataset.distribution.contentUrl).pathname, csvPath(en))
    assert.equal(dataset.distribution.encodingFormat, 'text/csv')
    for (const [i, record] of restaurants.entries()) {
      const row = rows[i+1]
      assert.equal(row.length, 10)
      assert.equal(row[0], dataset.datePublished)
      assert.equal(row[3], record.name)
      assert.equal(row[4], record.url)
      assert.equal(row.at(-1), record.note[+en])
      assert.ok(row.every(v => v.length && !/^[=+@-]/.test(v)))
    }
  })
}
