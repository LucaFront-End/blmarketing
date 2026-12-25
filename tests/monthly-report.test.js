import test from 'node:test'
import assert from 'node:assert/strict'
import { templates } from '../src/tools/templates.js'
import { calculateReport } from '../src/tools/monthlyReport.js'

for (const en of [false, true]) {
  const sheet = templates.report.rows[+en]
  const run = edits => calculateReport(sheet, edits, en)
  test('Monthly report matches the downloadable example and isolates edits · ' + en, () => {
    assert.deepEqual(run({}).rows, sheet)
    assert.match(run({}).comparison, /-20%/)
    const changed = run({ '2-3': '96000,60', '3-3': '14' })
    assert.equal(changed.rows[6][3], '10')
    assert.equal(changed.rows[9][3], en ? '9600.06' : '9600,06')
    assert.equal(sheet[6][3], '8')
    assert.equal(changed.rows[6][2], '6')
  })
  test('Invalid amounts, partial inputs and impossible attendance cannot be exported · ' + en, () => {
    for (const data of [{ '2-2': '=1' }, { '3-3': '1.2' }, { '4-3': '12' }, { '7-3': '7' },
      { '2-2': '' }, { '3-3': '4' }, { '2-3': '-34' }, { '2-3': '50.000' }]) {
      assert.ok(run(data).error)
      assert.equal(run(data).rows, undefined)
    }
  })
  test('No attendees or zero base cost gives no invented percentage · ' + en, () => {
    const vacant = run({ '3-3': '0', '4-3': '0', '5-3': '0', '7-3': '0' })
    assert.equal(vacant.rows[10][3], en ? 'Unavailable' : 'Sin dato')
    assert.doesNotMatch(vacant.comparison, /%|NaN|Infinity/)
    assert.doesNotMatch(run({ '2-2': '0' }).comparison, /%|NaN|Infinity/)
  })
}
