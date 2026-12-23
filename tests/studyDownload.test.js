import test from 'node:test'
import assert from 'node:assert/strict'
import { unzipSync } from 'fflate'
import { studyDownload } from '../scripts/studyDownload.mjs'
import { studyData, studyCSV, studyRows, studyZIP } from '../src/pages/studyData.js'
import { findings, pairedFinding } from '../src/pages/studyFindings.js'
import { studyCitation, studyLimits, studyUsage } from '../src/pages/studyUsage.js'
import { href, publicOrigin } from '../src/pages/routes.js'
import { csv } from '../src/tools/csv.js'

test('each study has a distinct static press download per language', () => {
  const paths = Object.keys(studyData).flatMap(id => [studyZIP(id, false), studyZIP(id, true)])
  assert.equal(new Set(paths).size, 8)
  for (const path of paths) assert.match(path, /^\/recursos\/[a-z0-9-]+-(en|es)\.zip$/)
})

for (const study of Object.values(studyData)) for (const en of [false, true]) {
  const { id, rows } = study
  test('press download matches ' + href(id, en), () => {
    const { data, zip } = studyDownload(study, en)
    const files = unzipSync(zip)
    const name = studyCSV(id, en).split('/').at(-1)
    const text = name.replace(/\.csv$/, '.txt')
    assert.deepEqual(Object.keys(files).sort(), [name, text])
    assert.equal(data, csv(studyRows(id, en), en))
    assert.deepEqual(Buffer.from(files[name]), Buffer.from(data))
    assert.deepEqual(zip, studyDownload(study, en).zip)

    const report = new TextDecoder('utf-8', { fatal: true }).decode(files[text])
    const { method, rules, finding, disclosure } = findings(study, en)
    const url = publicOrigin + href(id, en)
    const pair = pairedFinding(id, rows, en)
    for (const phrase of [
      finding, method, ...rules, disclosure, studyLimits(en), studyCitation(study, en),
      url + '#fuentes', url + '#metodo', publicOrigin + studyUsage(en).path,
      pair.label, pair.hits + '/' + rows.length,
      ...study.labels.map((label, i) => label[+en] + ' · ' + study.totals[i] + '/' + rows.length),
    ].filter(Boolean)) assert.ok(report.includes(phrase), phrase)
    assert.doesNotMatch(report, /undefined|\[object Object\]|localhost|file:\/\//)
  })
}
