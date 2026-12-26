import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ingredientCosts } from '../src/tools/ingredientCosts.js'

const flour = { price: '2400', purchased: '1000', used: '750' }
const cheese = { price: '12000', purchased: '1000', used: '400' }
const eggs = { price: '3600', purchased: '12', used: '4' }

test('a recipe can combine ingredients measured in grams and in units', () => {
  assert.deepEqual(ingredientCosts([flour, cheese, eggs]), {
    costs: [1800, 4800, 1200],
    total: 7800,
  })
})

test('decimal commas and points work across fields and portions can exceed a package', () => {
  const row = { price: ' 10,50 ', purchased: '0.75', used: '1,125' }
  assert.deepEqual(ingredientCosts([row]), { costs: [15.75], total: 15.75 })
})

test('the sum preserves fractions of a cent until display', () => {
  const row = { price: '1', purchased: '3', used: '1' }
  assert.deepEqual(ingredientCosts([row, row, row]), {
    costs: [1 / 3, 1 / 3, 1 / 3],
    total: 1,
  })
})

test('invalid fields suppress the total and keep other row costs in place', () => {
  for (const key of ['price', 'purchased', 'used']) {
    for (const value of [
      '', ' ', '0', '0,00', '-1', '+2', '1e3', '0x10', '1 000', '1.000,00', '1,234.56',
      '2,', '1.2.3', '4g', 'Infinity', 'NaN', '9'.repeat(320), null, undefined, 3,
    ]) {
      assert.deepEqual(ingredientCosts([flour, { ...cheese, [key]: value }, eggs]), {
        costs: [1800, null, 1200],
        total: null,
      }, key + ' = ' + value)
    }
  }
})

test('an empty or incomplete recipe has no total', () => {
  assert.deepEqual(ingredientCosts([]), { costs: [], total: null })
  assert.deepEqual(ingredientCosts([null, {}, eggs]), { costs: [null, null, 1200], total: null })
})

test('overflow in one cost or in the sum never returns infinity', () => {
  const row = { price: '1' + '0'.repeat(308), purchased: '1', used: '1' }
  assert.deepEqual(ingredientCosts([{ ...row, used: '2' }]), { costs: [null], total: null })
  assert.deepEqual(ingredientCosts([row, row]), { costs: [1e308, 1e308], total: null })
})
