import test from 'node:test'
import assert from 'node:assert/strict'
import { toolIDs, resourceIDs, serviceIDs, articleIDs, groupOf, href, intro } from '../src/pages/routes.js'
import { catalog } from '../src/tools/catalog.js'
import { csv } from '../src/tools/csv.js'
import { pageHead } from '../src/navigation/head.js'

test('Both directories link to each tool exactly once with its own localized metadata', () => {
  assert.equal(resourceIDs.length, 101)
  assert.deepEqual(toolIDs, Object.keys(catalog))
  const descriptions = new Set()
  for (const en of [false, true]) {
    const collection = pageHead('tools', en).schema['@graph'].find((o) => o['@type'] === 'ItemList')
    assert.deepEqual(
      collection.itemListElement.map((link) => link.url),
      toolIDs.map((id) => 'https://blmarketing.com.ar' + href(id, en)),
    )
    for (const [id, item] of Object.entries(catalog)) {
      assert.equal(groupOf(id), 'tools')
      assert.ok(serviceIDs.includes(item.service) && articleIDs.includes(item.guide))
      assert.equal(intro(id, en), item.description[+en])
      descriptions.add(intro(id, en))
      const graph = pageHead(id, en).schema['@graph']
      const data = graph.find((o) => o.isAccessibleForFree)
      assert.equal(data.name, item.title[+en])
      assert.equal(data['@type'], item.rows ? 'DigitalDocument' : 'WebApplication')
      if (item.rows) assert.ok(data.encoding.contentUrl.endsWith('/recursos/' + item.slug[+en] + '.csv'))
      for (const key of ['how', 'tip', 'example']) assert.ok(item[key][+en].length > 30)
    }
  }
  assert.equal(descriptions.size, 200)
})

test('CSV preserves accents, quotes, separators and embedded line breaks', () => {
  const rows = [
    ['Día', 'Idea'],
    [1, 'A; "B", C\nD'],
  ]
  assert.equal(csv(rows, false), '\uFEFF"Día";"Idea"\r\n"1";"A; ""B"", C\nD"\r\n')
  assert.equal(csv(rows, true), '\uFEFF"Día","Idea"\r\n"1","A; ""B"", C\nD"\r\n')
})
