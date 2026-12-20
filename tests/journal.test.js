import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { north } from '../src/pages/northData.js'
import { northIDs, journalIDs, articleIDs, routes, href, enquiryHref } from '../src/pages/routes.js'
import { blogPosts } from '../src/pages/blogPosts.js'
import { editions, estimate, coverPath } from '../src/pages/editions.js'
import { performanceAt } from '../src/pages/flight.js'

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
