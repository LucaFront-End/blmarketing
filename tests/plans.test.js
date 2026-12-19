import { test } from 'node:test'
import assert from 'node:assert/strict'
import { packages } from '../src/components/planData.js'

test('every plan describes review meetings, a monthly report and decisions in both languages', () => {
  assert.deepEqual(
    packages.map((p) => p.id),
    ['contenido', 'captacion', 'escala'],
  )
  for (const plan of packages) {
    for (const lang of ['es', 'en']) {
      const { rows, sample, title, lead } = plan[lang]
      assert.ok(title && lead && sample.next && sample.insight)
      const meeting = rows.find(([key]) => key === 'meeting')
      const report = rows.find(([key]) => key === 'report')
      assert.match(meeting[1], plan.id === 'contenido' ? /mensual|monthly/i : /semanal|weekly/i)
      assert.match(meeting[1], /20/)
      assert.match(report[1], /mensual|monthly/i)
      assert.equal(sample.bars.length, 2)
      assert.ok(sample.bars.every(([label, n]) => label && Number.isFinite(n) && n > 0))
      assert.doesNotMatch(JSON.stringify(plan[lang]), /\$|\b(?:ARS|MXN|USD)\b|\.pdf/)
    }
    assert.deepEqual(
      plan.es.sample.bars.map((b) => b[1]),
      plan.en.sample.bars.map((b) => b[1]),
    )
    assert.deepEqual(
      plan.es.rows.map((x) => x[0]),
      plan.en.rows.map((x) => x[0]),
    )
  }
})
test('the included websites have distinct scopes and the two reports use different metrics', () => {
  const [, leads, scale] = packages
  assert.match(leads.es.title, /web gratis de hasta 3 páginas/i)
  assert.match(leads.es.highlight, /más vendido/i)
  assert.match(leads.es.rows[0][2], /4 reels al mes/)
  assert.match(scale.es.lead, /5 páginas/)
  assert.match(scale.es.title, /sitio web gratis/i)
  assert.notEqual(leads.es.sample.unit, scale.es.sample.unit)
  assert.equal(new Set(packages.map((p) => p.es.sample.title)).size, packages.length)
})
