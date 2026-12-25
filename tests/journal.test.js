import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { north } from '../src/pages/northData.js'
import { northIDs, journalIDs, articleIDs, routes, href, enquiryHref } from '../src/pages/routes.js'
import { blogPosts } from '../src/pages/blogPosts.js'
import { editions, estimate, coverPath } from '../src/pages/editions.js'
import { performanceAt } from '../src/pages/flight.js'
import { compareSource, directDifference, guideSheets, geoSample, geoSheet, geoSummary } from '../src/pages/guideSheets.js'
import { csv } from '../src/tools/csv.js'
import { pageHead } from '../src/navigation/head.js'

test('Delivery examples show both sides of the break-even threshold', () => {
  assert.equal(directDifference(1500, 0), 1000)
  assert.equal(directDifference(2500, 0), 0)
  assert.equal(directDifference(3200, 0), -700)
  assert.equal(directDifference(2100, 400), 0)
})

test('Sales guides use their own publication date and reproducible bilingual worksheets', () => {
  for (const en of [false, true]) {
    const articles = pageHead('blog', en).schema['@graph'].find((item) => item['@type'] === 'Blog').blogPost
    assert.equal(articles.filter(a => a.datePublished === '2026-12-21').length, 3)
    assert.deepEqual(Object.keys(guideSheets).sort(), ['chatSales', 'delivery', 'geoCheck'])
    for (const id of articleIDs) {
      const node = pageHead(id, en).schema['@graph'].find((item) => item['@type'] === 'BlogPosting')
      assert.equal(node.datePublished, guideSheets[id] ? '2026-12-21' : '2026-12-20')
      if (!guideSheets[id] || id === 'geoCheck') continue
      const [header, ...rows] = guideSheets[id].rows[+en]
      for (const row of rows) {
        assert.equal(row.length, header.length)
        assert.equal(row.filter(s => String(s).startsWith('=')).length, 2)
      }
      const results = rows.map(([, , price, costs, charge, fee, ad, , count]) =>
        (price - costs - charge - fee - ad) * count)
      if (id === 'delivery') assert.deepEqual(results, [40000, 40000, 40000, 26400])
      if (id === 'chatSales') assert.deepEqual(rows.map(([,spend,,paid,refunds,,margin,lost]) =>
        (paid - refunds) * margin - spend - lost), [0, 30000])
    }
  }
})

test('a directory or a search URL mentioning the brand is not the cited domain', () => {
  const site = 'https://www.BLMarketing.com.ar/'
  assert.equal(compareSource(site, 'blmarketing.com.ar/servicios/seo-geo/#detalle'), 'same')
  assert.equal(compareSource('ejemplo.com.ar', 'https://www.ejemplo.com.ar./'), 'same')
  assert.equal(compareSource(site, 'https://www.guia.ar/?next=blmarketing.com.ar'), 'other')
  assert.equal(compareSource(site, 'https://guia.ar/blmarketing.com.ar'), 'other')
  assert.equal(compareSource(site, 'https://blmarketing.com.ar.guia.ar'), 'other')
  assert.equal(compareSource(site, 'https://otrablmarketing.com.ar/'), 'other')
  assert.equal(compareSource(site, 'https://datos.blmarketing.com.ar/'), 'subdomain')
  assert.equal(compareSource(site, ''), null)
  for (const bad of ['texto sin enlace', 'https://', 'ftp://ejemplo.com.ar', 'https://foo@ejemplo.com.ar', 'sin-dominio']) {
    assert.equal(compareSource(site, bad), 'invalid')
  }
})

test('GEO sample starts blank and counts both measures independently only for completed answers', () => {
  for (const en of [false, true]) {
    const rows = geoSample(en)
    assert.deepEqual(geoSummary(rows), { reviewed: 0, mentions: null, citations: null })
    assert.deepEqual(geoSummary([]), { reviewed: 0, mentions: null, citations: null })
    assert.equal(rows.length, 3)
    assert.equal(new Set(rows.map(row => row.question)).size, 3)
    assert.deepEqual(guideSheets.geoCheck.rows[+en], geoSheet(rows, en))
    for (const [i, row] of rows.entries()) {
      assert.ok(row.question.includes('Benavídez'))
      assert.deepEqual(guideSheets.geoCheck.rows[+en][i + 1], ['', '', row.question, 'Benavídez', '', '', '', ''])
    }
    rows[0].mention = 'yes'
    rows[1].citation = 'yes'
    assert.equal(geoSummary(rows).reviewed, 0)
    rows[0].citation = 'no'
    rows[1].mention = 'no'
    assert.deepEqual(geoSummary(rows), { reviewed: 2, mentions: 0.5, citations: 0.5 })
    rows[2] = { mention: 'yes', citation: 'yes' }
    assert.deepEqual(geoSummary(rows), { reviewed: 3, mentions: 2 / 3, citations: 2 / 3 })
    rows[1].citation = 'no'
    assert.deepEqual(geoSummary(rows), { reviewed: 3, mentions: 2 / 3, citations: 1 / 3 })
  }
})

test('Bilingual GEO CSV preserves edits and neutralises spreadsheet formulas in all free text', () => {
  for (const en of [false, true]) {
    const row = {
      date: '2026-12-21', platform: 'Example', question: 'A, B; "C"', area: 'Pilar',
      mention: 'yes', citation: 'no', url: 'https://example.org/', accuracy: en ? 'Partial' : 'Parciales',
    }
    const sheet = geoSheet([row], en)
    assert.equal(sheet[0].length, 8)
    assert.deepEqual(sheet[1], [row.date, row.platform, row.question, row.area, en ? 'Yes' : 'Sí', 'No', row.url, row.accuracy])
    assert.ok(csv(sheet, en).includes(en ? ',"A, B; ""C""",' : ';"A, B; ""C""";'))
    for (const text of ['=2+2', ' +1', '-123', '@text', '\ttext', '\r\n=1', '\u200b＝1']) {
      const [, data] = geoSheet([Object.fromEntries(Object.keys(row).map(key => [key, text]))], en)
      assert.deepEqual(data, [0, 1, 2, 3, 4, 5, 6, 7].map(i => i === 4 || i === 5 ? '' : "'" + text))
    }
  }
})

test('local journeys cover three unique scenes and link to a neighbouring area', () => {
  assert.deepEqual(Object.keys(north).sort(), [...northIDs].sort())
  for (const id of northIDs) {
    const area = north[id]
    assert.ok(area.scene && routes[area.next] && id !== area.next)
    for (const lang of ['es', 'en']) {
      const steps = area.steps[lang]
      assert.equal(steps.length, 3)
      assert.equal(new Set(steps.map((s) => s[1])).size, 3)
      assert.ok(steps.every((s) => s.length === 3 && s.every(Boolean)))
      assert.ok(enquiryHref(lang === 'en', id).includes('proyecto=' + id))
    }
  }
})

test('each guide has full translations, sources, cover assets and cross-links', () => {
  assert.deepEqual(Object.keys(editions).sort(), [...articleIDs].sort())
  for (const id of articleIDs) {
    for (const small of [false, true]) assert.ok(existsSync('public' + coverPath(id, small)))
    assert.ok(blogPosts[id].related.every((route) => routes[route]))
    for (const lang of ['es', 'en']) {
      const post = blogPosts[id][lang]
      assert.ok(href(id, lang === 'en').endsWith('/blog/' + post.slug + '/'))
      assert.ok(post.title && post.lead && post.description && post.takeaway)
      assert.ok(post.sections.length >= 4 && post.sources.length > 0)
      for (const { url, label } of post.sources) assert.ok(label && new URL(url).protocol === 'https:')
      for (const { table, paragraphs } of post.sections) {
        assert.ok(paragraphs.length > 0)
        if (table) assert.ok(table.every((row) => row.length === table[0].length))
      }
    }
  }
  for (const id of [...journalIDs, ...northIDs])
    for (const progress of [0, 0.25, 0.5, 0.75, 1])
      assert.ok(Object.values(performanceAt(id, progress)).every(Number.isFinite))
})

test('interactive examples reproduce campaign limits and restaurant attendance', () => {
  assert.deepEqual(estimate('budget', [60000, 20, 4, 50000]), [190000, 9500, 6250])
  assert.deepEqual(estimate('tables', [96000, 12, 8, 24]), [800 / 12, 12000, 4000])
  for (const invalid of [
    [1, '', 1, 1],
    [1, 101, 3, 0],
    [1, 25, 0, 1],
    [1, 25, 2, 3],
    [1, 15, 3.2, 1],
  ])
    assert.equal(estimate('budget', invalid), null)
  for (const invalid of [
    [1, 1, 0, 0],
    [1, 3, 4, 9],
    [1, 3, 2, 1],
    [-2, 1, 1, 2],
  ])
    assert.equal(estimate('tables', invalid), null)
})
