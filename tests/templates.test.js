import { test } from 'node:test'
import assert from 'node:assert/strict'
import { templates } from '../src/tools/templates.js'

test('seven templates have paired English and Spanish metadata, URLs and spreadsheet rows', () => {
  const ids = ['contentCalendar', 'leads', 'planning', 'shootPlan', 'localSeo', 'brief', 'report']
  assert.deepEqual(Object.keys(templates).sort(), ids.sort())
  const slugs = new Set()
  for (const [id, template] of Object.entries(templates)) {
    assert.ok(['meta', 'google', 'seo', 'film', 'web', 'social'].includes(template.service), id)
    assert.ok(['budget', 'shoot', 'maps', 'tables'].includes(template.guide), id)
    for (const key of ['slug', 'title', 'short', 'description', 'how', 'example', 'tip']) {
      const pair = template[key]
      assert.equal(pair.length, 2, id + '.' + key)
      assert.ok(pair.every((text) => typeof text === 'string' && text.trim()), id + '.' + key)
      assert.notEqual(pair[0], pair[1], id + '.' + key)
    }
    for (const slug of template.slug) {
      assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/)
      assert.ok(!slugs.has(slug), slug)
      slugs.add(slug)
    }
    for (const description of template.description)
      assert.ok(description.length >= 115 && description.length <= 150, id)
    const [es, en] = template.rows
    assert.equal(template.rows.length, 2)
    assert.equal(es.length, en.length, id)
    assert.equal(es[0].length, en[0].length, id)
    assert.notDeepEqual(es[0], en[0], id)
    for (const sheet of template.rows) {
      const width = sheet[0].length
      assert.ok(width >= 2 && width <= 8 && sheet.length >= 7, id)
      assert.equal(new Set(sheet[0]).size, width, id)
      assert.equal(new Set(sheet.map((row) => JSON.stringify(row))).size, sheet.length, id)
      for (const row of sheet) {
        assert.equal(row.length, width, id)
        for (const cell of row) {
          assert.ok(typeof cell === 'string' && cell.trim(), id)
          assert.doesNotMatch(cell, /^\s*[=+@-]|[\r\n\t]/, id)
        }
      }
    }
  }
})

test('calendar covers 30 days and shot list runs for an uninterrupted hour', () => {
  for (const sheet of templates.contentCalendar.rows) {
    assert.deepEqual(sheet.slice(1).map(([day]) => Number(day)), Array.from({ length: 30 }, (_, i) => i + 1))
  }
  for (const sheet of templates.shootPlan.rows) {
    let minute = 0
    for (const [range] of sheet.slice(1)) {
      const [start, end] = range.match(/\d+/g).map(Number)
      assert.equal(start, minute)
      assert.ok(end > start)
      minute = end
    }
    assert.equal(minute, 60)
  }
})

test('paid media worksheet respects the installation budget and qualified lead target', () => {
  for (const sheet of templates.planning.rows) {
    const all = sheet.slice(1)
    const ads = all.filter((row) => row[1] === 'Google Ads')
    const sum = (rows, column) => rows.reduce((total, row) => total + Number(row[column]), 0)
    assert.equal(sum(all, 3), 4 * 60000)
    assert.equal(sum(ads, 3), 190000)
    assert.equal(sum(ads, 5), 20)
    for (const row of ads) assert.equal(Number(row[3]) / Number(row[5]), 9500)
  }
})

test('monthly report reconciles bookings, attendance and unit costs for both months', () => {
  for (const sheet of templates.report.rows) {
    for (const column of [2, 3]) {
      const [shifts, spend, booked, cancelled, missed, seated, diners, perBooking, perGroup, perDiner] =
        sheet.slice(1).map((row) => Number(row[column]))
      assert.equal(shifts, 4)
      assert.equal(booked - cancelled - missed, seated)
      assert.equal(spend / booked, perBooking)
      assert.equal(spend / seated, perGroup)
      assert.equal(spend / diners, perDiner)
    }
  }
})
