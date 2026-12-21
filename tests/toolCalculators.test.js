import test from 'node:test'
import assert from 'node:assert/strict'
import { calculators } from '../src/tools/calculators.js'

function run(id, overrides = {}, en = false) {
  const { fields, calculate } = calculators[id]
  const defaults = Object.fromEntries(fields.map(([key, , , initial]) => [key, initial]))
  return calculate(Object.freeze({ ...defaults, ...overrides }), en)
}

function values(id, overrides) {
  return run(id, overrides).map(([, value]) => value)
}

function invalid(id, ...cases) {
  for (const input of cases) {
    const es = run(id, input)
    const en = run(id, input, true)
    assert.equal(typeof es, 'string', id + ' ES ' + JSON.stringify(input))
    assert.equal(typeof en, 'string', id + ' EN ' + JSON.stringify(input))
    assert.ok(es.length && en.length && es !== en)
  }
}

import { articleIDs } from '../src/pages/routes.js'

test('Every calculator has bilingual copy, unique slugs and consistent localized output', () => {
  const slugs = new Set()
  const formats = ['money', 'percent', 'int', 'number']
  for (const [id, spec] of Object.entries(calculators)) {
    for (const prop of ['slug', 'title', 'short', 'description', 'how', 'example', 'tip']) {
      assert.equal(spec[prop].length, 2)
      assert.ok(spec[prop].every((text) => typeof text === 'string' && text.trim()))
    }
    for (const slug of spec.slug) {
      assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      assert.ok(!slugs.has(slug))
      slugs.add(slug)
    }
    assert.ok(spec.description.every((text) => text.length >= 115 && text.length <= 150))
    assert.ok(['meta', 'google', 'seo', 'film', 'web', 'social'].includes(spec.service))
    assert.ok(articleIDs.includes(spec.guide))
    assert.ok(spec.fields.length > 0 && spec.fields.length <= 6)
    assert.equal(new Set(spec.fields.map(([key]) => key)).size, spec.fields.length)
    for (const [key, es, en, value, type] of spec.fields) {
      assert.ok(key && es && en && Number.isFinite(value) && formats.includes(type))
      invalid(id, { [key]: -1 }, { [key]: NaN }, { [key]: Infinity }, { [key]: undefined })
      if (type === 'int') invalid(id, { [key]: 1.25 }, { [key]: Number.MAX_SAFE_INTEGER + 1 })
      if (type === 'percent') invalid(id, { [key]: 100.1 })
    }
    const es = run(id)
    const en = run(id, {}, true)
    assert.ok(Array.isArray(es) && es.length > 0 && es.length <= 4)
    assert.deepEqual(
      es.map((row) => row.slice(1)),
      en.map((row) => row.slice(1)),
    )
    for (const [i, [label, n, type]] of es.entries()) {
      assert.ok(label && en[i][0] && Number.isFinite(n) && [...formats, 'ratio'].includes(type))
    }
  }
})

test('Ad budget rounds leads up once and only spreads media spend over days', () => {
  assert.deepEqual(values('adBudget'), [270000, 60, 9000, 300000])
  assert.deepEqual(values('adBudget', { close: 15 }), [360000, 80, 12000, 390000])
  assert.deepEqual(values('adBudget', { sales: 1, close: 33, cpl: 10, days: 2, extras: 7 }), [40, 4, 20, 47])
  assert.equal(values('adBudget', { sales: 113, close: 1.13 })[1], 10000)
  invalid('adBudget', { sales: 0 }, { close: 0 }, { cpl: 0 }, { days: 0 }, { cpl: Number.MAX_VALUE })
})

test('Meta separates campaign costs from the media-only ROAS denominator, including losses', () => {
  assert.deepEqual(values('metaProfit'), [240000, 6, 3, 600000])
  assert.deepEqual(values('metaProfit', { revenue: 600000 }), [0, 3, 3, 600000])
  assert.deepEqual(values('metaProfit', { revenue: 0 }), [-240000, 0, 3, 600000])
  invalid('metaProfit', { margin: 0 }, { spend: 0 }, { margin: Number.MIN_VALUE })
})

test('Engagement counts interactions, so multiple actions can exceed reach', () => {
  assert.deepEqual(values('engagement'), [5, 400, 1.1, 0.5])
  assert.deepEqual(
    values('engagement', { reach: 2, likes: 2, comments: 1, saves: 0, shares: 1 }),
    [200, 4, 0, 50],
  )
  invalid('engagement', { reach: 0 }, { comments: Number.MAX_SAFE_INTEGER })
})

test('Funnel losses partition all abandoned carts and preserve the order of stages', () => {
  assert.deepEqual(values('ecommerce'), [2, 75, 160, 140])
  assert.deepEqual(values('ecommerce', { checkouts: 0, orders: 0 }), [0, 100, 400, 0])
  assert.deepEqual(values('ecommerce', { visits: 100, carts: 100, checkouts: 100 }), [100, 0, 0, 0])
  invalid('ecommerce', { visits: 0 }, { carts: 0 }, { visits: 200 }, { checkouts: 401 }, { orders: 241 })
})

test('Customer value uses contribution margin and accepts fractional average purchases', () => {
  assert.deepEqual(values('lifetime'), [20000, 30000, 10000, 3])
  assert.deepEqual(values('lifetime', { orders: 1.5 }), [5000, 15000, 10000, 1.5])
  assert.deepEqual(values('lifetime', { margin: 0 }), [-10000, 0, 10000, 0])
  invalid('lifetime', { orders: 0.9 }, { customers: 0 }, { cost: 0 })
})

test('Appointment occupancy uses capacity and only counts missed bookings as recoverable', () => {
  assert.deepEqual(values('occupancy'), [8500 / 120, 15, 20, 120000])
  assert.deepEqual(values('occupancy', { attended: 0 }), [0, 100, 20, 800000])
  assert.deepEqual(values('occupancy', { slots: 100, attended: 100 }), [100, 0, 0, 0])
  invalid('occupancy', { slots: 0 }, { booked: 0 }, { booked: 121 }, { attended: 101 })
})

test('Content costs include fractional team hours, revisions and one-time expenses', () => {
  assert.deepEqual(values('contentCost'), [30000, 18, 216000, 240000])
  assert.deepEqual(values('contentCost', { edit: 11 }), [33000, 20, 240000, 264000])
  assert.deepEqual(values('contentCost', { prep: 0.5 }), [26250, 15.5, 186000, 210000])
  invalid('contentCost', { pieces: 0 }, { rate: Number.MAX_VALUE })
})

test('Campaign comparison distinguishes cheaper leads from cheaper sales', () => {
  assert.deepEqual(values('compareAds'), [30000, 20000, 2000, 4000])
  assert.deepEqual(values('compareAds', { wonA: 90, wonB: 50 }), [2000, 4000, 2000, 4000])
  invalid('compareAds', { wonA: 0 }, { wonB: 0 }, { wonA: 91 }, { wonB: 51 }, { leadsA: 0 }, { leadsB: 0 })
})
