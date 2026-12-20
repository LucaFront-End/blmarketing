import test from 'node:test'
import assert from 'node:assert/strict'
import { business } from '../src/tools/business.js'

// [Published example, alternative inputs, alternative results, invalid combinations]
const cases = {
  markup: [
    [10000, 100 / 3, 50, 1000],
    { price: 5000, target: 0 },
    [6000, -20, -100 / 6, 1000],
    [{ cost: 0 }, { price: 0 }, { target: 100 }],
  ],
  breakEven: [
    [300, 3000, 1500000, 12.5],
    { fixed: 3001, days: 1 },
    [2, 3000, 10000, 2],
    [{ cost: 5000 }, { days: 0 }],
  ],
  reverseDiscount: [
    [10000, 8000, 2800, 28],
    { coupon: 0 },
    [9000, 7200, 1800, 20],
    [{ first: 100 }, { coupon: 100 }, { paid: 0 }],
  ],
  promoPacks: [[-200, 800, 4000, 5000], { qty: 6 }, [-600, 400, 3000, 4000], [{ qty: 0 }, { price: 0 }]],
  wholesalePrice: [
    [800, 1000, 9600, 2400],
    { own: 0, retail: 0, count: 1 },
    [600, 600, 600, 0],
    [{ own: 100 }, { retail: 100 }, { count: 0 }],
  ],
  paymentFee: [[10000, 500, 200, 700], { rate: 0 }, [9500, 0, 200, 200], [{ rate: 100 }, { net: 0 }]],
  installments: [
    [51600, 57600, 6000, 20000],
    { extra: 0, count: 6 },
    [57600, 57600, 0, 10000],
    [{ count: 1 }, { extra: 97 }],
  ],
  marketplace: [
    [3000, 15, 3000, 14000 / 0.85],
    { price: 10000, fee: 0 },
    [-4000, -40, 0, 14000],
    [{ fee: 100 }, { price: 0 }],
  ],
  freeShipping: [
    [40000, 10000, 4000, 100 / 3],
    { basket: 50000, shipping: 0 },
    [30000, 0, 0, 0],
    [{ ticket: 0 }, { margin: 0 }],
  ],
  averageOrder: [[20000, 21000, 100000, 2100000], { share: 0 }, [20000, 20000, 0, 2000000], [{ orders: 0 }]],
  returnCosts: [[200, 5, 4000, 40000], { returned: 0 }, [0, 0, 4000, 0], [{ returned: 201 }, { shipped: 0 }]],
  inventoryTurns: [
    [3, 10, 12, 100000],
    { end: 0 },
    [7.5, 4, 0, 40000],
    [{ start: 0, end: 0 }, { sold: 0 }, { days: 0 }],
  ],
  reorderPoint: [
    [90, 50, 40, 15],
    { peak: 10, longest: 4, position: 25 },
    [40, 0, 40, -15],
    [{ peak: 5 }, { longest: 2 }, { delay: 0 }],
  ],
  dishPrice: [
    [10000, 3000, 37.5, 2000],
    { yieldCount: 18, target: 25 },
    [8000, 2000, 25, 0],
    [{ target: 0 }, { yieldCount: 0 }, { price: 0 }],
  ],
  cakePrice: [
    [48000, 3000, 36000, 18000],
    { slices: 12, margin: 0 },
    [36000, 3000, 36000, 18000],
    [{ slices: 0 }, { margin: 100 }],
  ],
  kitchenYield: [
    [20, 10000, 16, 2500],
    { usable: 5, portion: 300 },
    [0, 8000, 16, 2400],
    [{ usable: 0 }, { usable: 6 }, { portion: 0 }],
  ],
  deliveryMargin: [
    [1000, 4000, 5000, 3000],
    { direct: 3500, flat: 300 },
    [-200, 3700, 3500, 3300],
    [{ price: 0 }],
  ],
  cateringQuote: [
    [10000, 500000, 400000, 25],
    { guests: 25 },
    [12500, 312500, 250000, 16],
    [{ guests: 0 }, { margin: 100 }],
  ],
  loyaltyCard: [[2020, 80, 72000, 80], { redeem: 0 }, [2100, 0, 0, 0], [{ cards: 0 }, { stamps: 0 }]],
  freelanceRate: [
    [10000, 120, 75, 180000],
    { internal: 10, job: 3.5 },
    [8000, 150, 93.75, 28000],
    [{ internal: 160 }, { job: 0 }],
  ],
  projectCapacity: [
    [2, 104, 14, 0],
    { booked: 340 },
    [0, 0, 0, 16],
    [{ staff: 0 }, { job: 0 }, { hours: 0 }],
  ],
  salesTarget: [
    [40000, 70, 600000, 30],
    { sold: 2200000 },
    [0, 110, 0, 0],
    [{ days: 0 }, { sellers: 0 }, { ticket: 0 }, { goal: 0 }],
  ],
  quoteFunnel: [[30, 10, 3, 450000], { won: 0, lost: 20 }, [0, 30, 0, 0], [{ won: 0, lost: 0 }, { won: 24 }]],
  hotelRates: [
    [37500, 50000, 75, 280],
    { blocked: 0 },
    [35000, 50000, 70, 300],
    [{ blocked: 300 }, { sold: 281 }, { sold: 0 }, { rooms: 0 }],
  ],
}

function run(id, overrides = {}, en = false) {
  const spec = business[id]
  const initial = Object.fromEntries(spec.fields.map(([key, , , value]) => [key, value]))
  return spec.calculate(Object.freeze({ ...initial, ...overrides }), en)
}

function checkError(id, overrides) {
  const es = run(id, overrides, false)
  const en = run(id, overrides, true)
  assert.ok(typeof es === 'string' && es.length > 5, id + ' ES ' + JSON.stringify(overrides))
  assert.ok(typeof en === 'string' && en.length > 5, id + ' EN ' + JSON.stringify(overrides))
  assert.notEqual(es, en)
}

function checkResults(id, overrides, expected) {
  const es = run(id, overrides, false)
  const en = run(id, overrides, true)
  assert.ok(Array.isArray(es), String(es))
  assert.ok(Array.isArray(en), String(en))
  assert.equal(es.length, expected.length)
  assert.equal(en.length, expected.length)
  assert.ok(es.length > 0 && es.length <= 4)
  for (const [i, [label, value, type]] of es.entries()) {
    assert.ok(label && en[i][0])
    assert.ok(['money', 'percent', 'int', 'number', 'ratio'].includes(type))
    assert.deepEqual(en[i].slice(1), [value, type])
    assert.ok(Number.isFinite(value))
    if (type === 'int') assert.ok(Number.isSafeInteger(value))
    assert.ok(
      Math.abs(value - expected[i]) <= Math.max(1, Math.abs(expected[i])) * 1e-10,
      id + ' ' + label + ' ' + value + ' vs ' + expected[i],
    )
  }
}

test('Business calculators provide unique routes, localized copy and safe numeric fields', () => {
  const slugs = new Set()
  const descriptions = new Set()
  assert.equal(Object.keys(business).length, 24)
  assert.deepEqual(Object.keys(business).sort(), Object.keys(cases).sort())
  for (const [id, tool] of Object.entries(business)) {
    for (const prop of ['slug', 'short', 'title', 'description', 'how', 'example', 'tip']) {
      assert.equal(tool[prop].length, 2)
      for (const text of tool[prop]) {
        assert.ok(typeof text === 'string' && text.trim())
        if (['how', 'example', 'tip'].includes(prop)) assert.ok(text.length > 30)
      }
    }
    for (const slug of tool.slug) {
      assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      assert.ok(!slugs.has(slug))
      slugs.add(slug)
    }
    for (const text of tool.description) {
      assert.ok(text.length >= 115 && text.length <= 150)
      assert.ok(!descriptions.has(text))
      descriptions.add(text)
    }
    assert.ok(tool.fields.length > 0 && tool.fields.length <= 6)
    assert.equal(new Set(tool.fields.map(([key]) => key)).size, tool.fields.length)
    for (const [key, es, en, value, kind] of tool.fields) {
      assert.ok(key && es && en && Number.isFinite(value))
      assert.ok(['int', 'number', 'money', 'percent'].includes(kind))
      for (const bad of [undefined, NaN, Infinity, -1]) checkError(id, { [key]: bad })
      if (kind === 'int') {
        checkError(id, { [key]: 0.5 })
        checkError(id, { [key]: Number.MAX_SAFE_INTEGER + 1 })
      }
      if (kind === 'percent') checkError(id, { [key]: 100.01 })
    }
  }
})

for (const [id, [sample, changed, expected, invalid]] of Object.entries(cases)) {
  test(id + ' reproduces its example and an alternative, with localized validation', () => {
    checkResults(id, {}, sample)
    checkResults(id, changed, expected)
    for (const overrides of invalid) checkError(id, overrides)
  })
}

test('Whole units handle decimal boundaries and insufficient capacity', () => {
  checkResults('breakEven', { fixed: 0.3, price: 0.3, cost: 0.2, days: 1 }, [3, 0.1, 0.9, 3])
  checkResults('projectCapacity', { staff: 1, hours: 0.3, booked: 0, buffer: 0, job: 0.1 }, [3, 0.3, 0, 0])
  checkResults(
    'projectCapacity',
    { staff: 1, hours: 0.299, booked: 0, buffer: 0, job: 0.1 },
    [2, 0.299, 0.099, 0],
  )
  checkResults('cateringQuote', { team: 0, travel: 0, margin: 0 }, [6000, 300000, 300000, 0])
  checkResults('promoPacks', { qty: 1 }, [400, 400, 1000, 1000])
  checkResults('salesTarget', { goal: 2000001 }, [600001 / 15, 140000000 / 2000001, 600001, 31])
})

test('Extremely large counts and monetary amounts return localized errors instead of invalid results', () => {
  checkError('paymentFee', { net: Number.MAX_VALUE })
  checkError('hotelRates', { rooms: Number.MAX_SAFE_INTEGER })
  checkError('salesTarget', { ticket: Number.MIN_VALUE })
})
