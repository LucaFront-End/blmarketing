import test from 'node:test'
import assert from 'node:assert/strict'
import { studySummary } from '../src/pages/studySummary.js'
import { studyData, studyCSV, count, studyDate } from '../src/pages/studyData.js'
import { studyUsage } from '../src/pages/studyUsage.js'

test('the shared summary preserves dataset schema and district counts without sending individual records', () => {
  assert.equal(studySummary.date, studyDate)
  assert.deepEqual(studySummary.licenses, [studyUsage(false), studyUsage(true)])
  assert.deepEqual(Object.keys(studySummary.studies), Object.keys(studyData))
  const serialized = JSON.stringify(studySummary)
  for (const [id, study] of Object.entries(studyData)) {
    const summary = studySummary.studies[id]
    assert.deepEqual(summary.csv, [studyCSV(id, false), studyCSV(id, true)])
    assert.deepEqual(summary.districts, study.districts)
    assert.deepEqual(summary.labels, study.labels)
    assert.deepEqual(summary.sample, { n: study.rows.length, counts: count(study.rows) })
    for (const district of study.districts) {
      const rows = study.rows.filter(row => row.district === district)
      assert.deepEqual(summary.byDistrict[district], { n: rows.length, counts: count(rows) })
    }
    for (const row of study.rows) assert.ok(!serialized.includes(row.url))
  }
})
