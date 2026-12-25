import { studyData,studyCSV,studyRows,matchesSignal } from '../src/pages/studyData.js'
import { hasBothSignals, menuBookingGroups, pairedFinding } from '../src/pages/studyFindings.js'
import { readFileSync as readGraphic } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import { restaurants, tally, zones, metrics, exportRows, csvPath } from '../src/pages/observatoryData.js'
import { href } from '../src/pages/routes.js'
import { pageHead } from '../src/navigation/head.js'
import { studyNote } from '../src/pages/studyNotes.js'
import { districtAnchor, districtCitation, restaurantChatSummary, restaurantDistrictCSV, restaurantDistrictRows, studyCitation, studyUsage } from '../src/pages/studyUsage.js'

test('restaurant district downloads and citations distinguish WhatsApp pages from the full sample', () => {
  const study = studyData.observatory
  assert.ok(study.rows.every(r => !r.flags[3] || r.flags[2]))
  for (const en of [false, true]) {
    const [header, ...records] = restaurantDistrictRows(en)
    assert.ok(restaurantDistrictCSV(en).endsWith(en ? '-en.csv' : '-es.csv'))
    assert.equal(header[1], en ? 'District' : 'Partido')
    assert.equal(records.length, 8)
    assert.deepEqual(records.map(r => r[1]), study.districts)
    const totals = header.slice(2, -1).map((_, i) => records.reduce((sum, row) => sum + row[i+2], 0))
    assert.deepEqual(totals, [100, 57, 23, 13, 7, 72, 37, 35, 28])
    for (const row of records) {
      const [date, district, n, both, menu, book, neither, chat, explicit, other, noChat, source] = row
      const sample = study.rows.filter(r => r.district === district)
      assert.equal(row.length, header.length)
      assert.equal(date, '2026-12-22')
      assert.equal(n, sample.length)
      assert.equal(both + menu + book + neither, n)
      assert.equal(chat + noChat, n)
      assert.equal(explicit + other, chat)
      assert.equal(source, 'https://blmarketing.com.ar' + href(study.id, en) + '#' + districtAnchor(district))
      const detail = restaurantChatSummary(sample, en)
      assert.ok(detail.includes(explicit + (en ? ' of the ' : ' de las ') + chat + ' '))
      assert.ok(districtCitation(study, district, en).endsWith(detail + ' ' + source))
    }
    const tigre = records.find(r => r[1] === 'Tigre')
    assert.deepEqual([tigre[2], tigre[3], tigre[7], tigre[8]], [27, 17, 21, 10])
  }
})

test('district citations and matching records share the same sample and bilingual URL fragment', () => {
  const fields = {observatory:[0,1],healthStudy:[1,3],estateStudy:[1,3],buildStudy:[0,3]}
  assert.equal(districtAnchor('General San Martín'), 'general-san-martin')
  for (const s of Object.values(studyData)) {
    const [first, second] = fields[s.id]
    assert.equal(districtCitation(s, 'Otro', false), '')
    for (const district of s.districts) {
      const rows = s.rows.filter(r => r.district === district)
      const matches = rows.filter(r => r.flags[first] && r.flags[second])
      assert.deepEqual(rows.filter(r => hasBothSignals(s.id, r)), matches)
      for (const en of [true,false]) {
        const text = districtCitation(s, district, en)
        assert.ok(text.includes(district) && text.includes('2026'))
        assert.ok(text.includes(matches.length + (en ? ' of the ' : ' de las ') + rows.length + ' '))
        assert.ok(text.endsWith('https://blmarketing.com.ar' + href(s.id,en) + '#' + districtAnchor(district)))
      }
    }
  }
  assert.match(districtCitation(studyData.buildStudy,'San Isidro',false), /0 de las 10 portadas/)
})

test('construction records distinguish homepage evidence from district sources in both languages', () => {
  const {rows, totals} = studyData.buildStudy
  assert.deepEqual(totals, [29, 12, 14, 3])
  assert.equal(rows.filter(row => row.districtSource).length, 13)
  for (const en of [false, true]) {
    const [headers, ...data] = studyRows('buildStudy', en)
    assert.equal(headers.length, 15)
    assert.equal(new Set(data.map(r => r[4])).size, 30)
    rows.forEach((row, i) => {
      assert.equal(row.evidence.length, 4)
      row.flags.forEach((observed, j) => {
        const ref = data[i][10 + j]
        assert.equal(Boolean(row.evidence[j]), observed, row.name)
        if (observed) {
          assert.ok(ref.length >= 10)
          assert.equal(ref, row.evidence[j][+en])
          assert.doesNotMatch(ref, /\d{8}|javascript:|[?&]phone=|@/)
        } else assert.equal(ref, en ? 'Not verified on this page' : 'Sin verificar en esta portada')
      })
      if (row.districtSource) {
        assert.equal(data[i][14], row.districtSource)
        assert.equal(new URL(row.districtSource).hostname, new URL(row.url).hostname)
      }
    })
    const ha = data.find(r => r[3] === 'Estudio HA')
    assert.ok(ha[14].includes('/alsina/'))
    assert.equal(ha[6], en ? 'Not verified' : 'Sin verificar')
  }
})

test('construction chat filters explain every recorded contact without changing the sample', () => {
  const {rows}=studyData.buildStudy
  const select=key=>rows.filter(r=>matchesSignal(r,key))
  assert.equal(select('').length,30)
  assert.equal(select('0').length,29)
  assert.equal(select('2').length,14)
  assert.equal(select('link').length,11)
  assert.deepEqual(select('widget').map(r=>r.name),['Pamela Martos Estudio','La Posta Construcciones','Fritz + Fritz Arquitectos'])
  assert.deepEqual(new Set([...select('link'),...select('widget')]),new Set(select('2')))
  for (const en of [false,true]) {
    const data=studyRows('buildStudy',en)
    assert.equal(data.filter(r=>r[9].includes('Joinchat')).length,3)
    assert.match(data.find(r=>r[3]==='NaturArq')[9],/nueve imágenes|nine-image/)
  }
})

test('commercial guides point to the correct study and use the district denominator', () => {
  for (const [id, study, anchor, sample, figures] of [
    ['acassuso','estateStudy','#san-isidro',10,[8,10]],
    ['sanIsidro','healthStudy','#san-isidro',10,[8,6]],
    ['delViso','buildStudy','#pilar',10,[5]],
    ['nordelta','buildStudy','#tigre',10,[10,4]],
    ['google','buildStudy','',30,[29,3]],
    ['web','estateStudy','',30,[30,23]],
    ['seo','healthStudy','',30,[26,16]],
  ]) {
    for (const en of [false, true]) {
      const card = studyNote(id,en)
      assert.equal(card.url, href(study,en) + anchor)
      assert.equal(card.n, sample)
      const values = card.detail.match(/\d+/g).map(Number).sort()
      assert.deepEqual(values, [...figures,sample].sort())
    }
  }
  assert.equal(studyNote('contact',false), null)
})

test('paired findings are reproducible at both the district and study level', () => {
  for (const [id, expected] of Object.entries({observatory:57, healthStudy:15, estateStudy:20, buildStudy:2})) {
    const {rows,districts} = studyData[id]
    for (const en of [true,false]) {
      assert.equal(pairedFinding(id,rows,en).hits, expected)
      assert.equal(districts.reduce((sum,d) => sum + pairedFinding(id,rows.filter(r=>r.district===d),en).hits,0),expected)
    }
  }
  const pilar = studyData.observatory.rows.filter(row => row.district === 'Pilar')
  assert.deepEqual([pairedFinding('observatory',pilar,false).hits,pilar.length], [12,24])
})

test('Both downloadable restaurant graphics reflect the four mutually exclusive groups', () => {
  const groups = menuBookingGroups(studyData.observatory.rows)
  assert.deepEqual(groups, [57, 23, 13, 7], 'Update both graphics if the underlying sample changes')
  for (const lang of ['es', 'en']) {
    const file = readGraphic(new URL('../public/recursos/carta-reserva-zona-norte-2026-' + lang + '.png', import.meta.url))
    assert.equal(file.toString('ascii', 1, 4), 'PNG')
    assert.deepEqual([file.readUInt32BE(16), file.readUInt32BE(20)], [2480, 1420])
  }
})

test('the first edition has thirty traceable entries and three balanced samples', () => {
  assert.equal(restaurants.length, 30)
  for (const attr of ['name', 'url']) assert.equal(new Set(restaurants.map(r => r[attr])).size, 30)
  for (const r of restaurants) {
    assert.ok(new URL(r.url).protocol === 'https:')
    assert.ok(r.locality && zones[r.district] && r.note[0] && r.note[1])
    for (const key of Object.keys(metrics)) assert.equal(typeof r[key], 'boolean')
    if (r.via) assert.ok(r.wa && r.book, r.name)
  }
  const totals = Object.keys(zones).map(id => {
    const group = restaurants.filter(r => r.district === id)
    assert.equal(group.length, 10)
    return Object.values(tally(group))
  })
  assert.deepEqual(totals, [[7,9,7,2],[9,8,8,3],[9,8,10,5]])
  assert.deepEqual(tally(restaurants), { menu: 25, book: 25, wa: 25, via: 10 })
  assert.equal(restaurants.filter(r => r.menu && r.book && r.wa).length, 19)
})

test('all current editions use unique sources, bilingual notes and checkable totals', () => {
  const all = Object.values(studyData).flatMap(s=>s.rows)
  assert.equal(all.length,190)
  assert.equal(new Set(all.map(r=>r.url)).size,190)
  const expected = [[80,70,72,37],[30,26,24,16],[30,25,27,23],[29,12,14,3]]
  assert.deepEqual(Object.values(studyData).map(s=>s.totals),expected)
  assert.ok(studyData.observatory.rows.every(r=>!r.flags[3] || (r.flags[2] && r.flags[1])))
  for (const r of all) {
    assert.ok(['https:', 'http:'].includes(new URL(r.url).protocol))
    assert.ok(r.name && r.locality && r.district && r.note[0] && r.note[1])
    assert.ok(r.flags.length===4 && r.flags.every(x=>typeof x==='boolean'))
  }
})
for (const en of [false, true]) {
  test('the archive keeps its original 30 rows and URL in ' + (en?'English':'Spanish'),()=>{
    assert.equal(exportRows(en).length,31)
    assert.notEqual(csvPath(en),studyCSV('observatory',en))
    assert.deepEqual(exportRows(en).slice(1),studyRows('observatory',en).slice(1,31))
  })
  for (const [id,s] of Object.entries(studyData)) test('download matches ' + href(id, en), () => {
    const rows = studyRows(id,en)
    assert.equal(rows.length,s.rows.length+1)
    const dataset = pageHead(id, en).schema['@graph'].find(v => v['@type'] === 'Dataset')
    assert.equal(dataset.isAccessibleForFree, true)
    assert.equal(dataset.license['@type'], 'CreativeWork')
    const usage = studyUsage(en)
    assert.equal(dataset.license.url, 'https://blmarketing.com.ar' + href('research', en) + '#' + usage.id)
    assert.equal(dataset.license.name, usage.name)
    assert.match(usage.id, /2026-12$/)
    const citation = studyCitation(s, en)
    assert.ok(citation.includes(dataset.name) && citation.endsWith(dataset.url))
    assert.ok(citation.includes(s.rows.length + (en ? ' pages reviewed' : ' páginas relevadas')))
    assert.equal(new URL(dataset.url).pathname, href(id, en))
    assert.equal(new URL(dataset.distribution.contentUrl).pathname, studyCSV(id,en))
    assert.equal(dataset.distribution.encodingFormat, 'text/csv')
    for (const [i, record] of s.rows.entries()) {
      const row = rows[i+1]
      assert.equal(row.length, id==='buildStudy' ? 15 : 10)
      assert.equal(row[0], dataset.datePublished)
      assert.equal(row[3], record.name)
      assert.equal(row[4], record.url)
      assert.equal(row[9], record.note[+en])
      assert.ok(row.every(v => v.length && !/^[=+@-]/.test(v)))
    }
  })
}
