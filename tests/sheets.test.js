import { test } from 'node:test'
import assert from 'node:assert/strict'
import { csv } from '../src/tools/csv.js'
import { sheets } from '../src/tools/sheets.js'
import { templates } from '../src/tools/templates.js'

test('new worksheets have unique localised URLs, copy and metadata', () => {
  assert.equal(Object.keys(sheets).length, 18)
  const distinct = ['slug', 'title', 'description']
  const values = Object.fromEntries(distinct.map((key) => [
    key, new Set(Object.values(templates).flatMap((item) => item[key])),
  ]))
  for (const [id, item] of Object.entries(sheets)) {
    assert.ok(!Object.hasOwn(templates, id), id)
    assert.ok(['web', 'social', 'google', 'meta', 'seo', 'film'].includes(item.service), id)
    assert.ok(['maps', 'budget', 'tables', 'shoot'].includes(item.guide), id)
    for (const key of [...distinct, 'short', 'how', 'tip', 'example']) {
      const pair = item[key]
      assert.equal(pair.length, 2, id)
      assert.notEqual(pair[0], pair[1], id)
      for (const text of pair) {
        assert.ok(typeof text === 'string' && text.trim().length > 0, id)
        if (key === 'slug') assert.match(text, /^[a-z0-9]+(-[a-z0-9]+)*$/, id)
        if (key === 'description') assert.ok(text.length >= 115 && text.length <= 150, id)
        if (values[key]) {
          assert.ok(!values[key].has(text), text)
          values[key].add(text)
        }
      }
    }
  }
})

test('every sheet exports complete, aligned examples without formulas or extra CSV lines', () => {
  for (const [id, { rows }] of Object.entries(sheets)) {
    assert.equal(rows.length, 2, id)
    assert.equal(rows[0].length, rows[1].length, id)
    assert.equal(rows[0][0].length, rows[1][0].length, id)
    for (const [lang, sheet] of rows.entries()) {
      const [header, ...examples] = sheet
      assert.ok(header.length >= 2 && header.length <= 8, id)
      assert.equal(new Set(header).size, header.length, id)
      assert.ok(examples.length >= 6 && examples.length <= 12, id)
      assert.equal(new Set(examples.map((row) => JSON.stringify(row))).size, examples.length, id)
      for (const row of sheet) {
        assert.equal(row.length, header.length, id)
        for (const cell of row) {
          assert.ok(typeof cell === 'string' && cell.trim().length > 0, id)
          assert.doesNotMatch(cell, /^\s*[=+@-]|[\t\n\r]/, id)
        }
      }
      const file = csv(sheet, Boolean(lang))
      assert.ok(file.startsWith('\uFEFF"' + header.join(lang ? '","' : '";"') + '"\r\n'), id)
      assert.equal(file.split('\r\n').length, sheet.length + 1, id)
    }
  }
})

test('competitor totals include delivery and the SWOT matrix covers each pairing', () => {
  for (const lang of [0, 1]) {
    const [, price, shipping, total] = sheets.competitors.rows[lang]
    for (const column of [1, 2, 3])
      assert.equal(Number(total[column]), Number(price[column]) + Number(shipping[column]))
    const pairs = new Set(sheets.swot.rows[lang].slice(1).map(([pair]) => pair))
    assert.deepEqual(pairs, new Set(lang ? ['SO', 'ST', 'WO', 'WT'] : ['FO', 'FA', 'DO', 'DA']))
  }
})

test('community shift covers four hours and each saved reply has its own shortcut', () => {
  for (const lang of [0, 1]) {
    let start = 9 * 60
    for (const [time, duration] of sheets.cmTasks.rows[lang].slice(1)) {
      const [hours, minutes] = time.split(':').map(Number)
      assert.equal(hours * 60 + minutes, start)
      start += Number(duration)
    }
    assert.equal(start, 13 * 60)
    const shortcuts = sheets.quickReplies.rows[lang].slice(1).map(([key]) => key)
    assert.equal(new Set(shortcuts).size, shortcuts.length)
    for (const key of shortcuts) assert.match(key, /^\/[a-z]+$/)
  }
})
