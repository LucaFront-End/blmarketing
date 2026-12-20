import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  bios,
  bioLength,
  campaignLink,
  copyScript,
  generators,
  quoteTotals,
  shots,
  whatsAppLink,
} from '../src/tools/generators.js'

test('five generators have complete independent bilingual metadata', () => {
  assert.deepEqual(Object.keys(generators), ['waLink', 'utmLink', 'quote', 'bio', 'reelScript'])
  const slugs = new Set()
  for (const tool of Object.values(generators)) {
    for (const field of ['slug', 'title', 'short', 'description', 'how', 'example', 'tip']) {
      assert.equal(tool[field].length, 2)
      assert.ok(tool[field].every((v) => v.trim()))
      assert.notEqual(...tool[field])
    }
    for (const slug of tool.slug) {
      assert.match(slug, /^[a-z0-9-]+$/)
      assert.ok(!slugs.has(slug))
      slugs.add(slug)
    }
    assert.ok(tool.description.every((d) => d.length >= 115 && d.length <= 150))
  }
})

test('WhatsApp removes Argentina domestic prefixes and preserves subscriber digits', () => {
  const target = 'https://wa.me/5491112345678'
  for (const raw of [
    '11 1234-5678',
    '011 15 1234-5678',
    '+54 (11) 1234 5678',
    '0054 9 11 12345678',
    '5491112345678',
  ]) {
    assert.equal(whatsAppLink('AR', raw), target)
  }
  assert.equal(whatsAppLink('AR', '0230 15 1234567'), 'https://wa.me/5492301234567')
  assert.equal(whatsAppLink('AR', '02323 15 123456'), 'https://wa.me/5492323123456')
  assert.equal(whatsAppLink('AR', '11 1512 3456'), 'https://wa.me/5491115123456')
})

test('WhatsApp adds the Mexican 1 once, encodes multi-line messages and checks country', () => {
  for (const raw of ['55 1234 5678', '+52 55 1234 5678', '0052 1 55 1234 5678', '5215512345678']) {
    assert.equal(whatsAppLink('MX', raw), 'https://wa.me/5215512345678')
  }
  const message = '¡Buen día! ¿Café & pan? ☕\n#1 + 2'
  const url = new URL(whatsAppLink('other', '+1 202 555 0123', message))
  assert.equal(url.pathname, '/12025550123')
  assert.equal(url.searchParams.get('text'), message)
  assert.equal(url.hash, '')
  for (const phone of ['+52 55 1234 5678', 'abc 11 1234 5678', '00000', '12345', '']) {
    assert.equal(whatsAppLink('AR', phone), '')
  }
  assert.equal(whatsAppLink('MX', '+54 9 11 1234 5678'), '')
  assert.equal(whatsAppLink('other', '+1234567890123456'), '')
})

test('campaign tags replace all previous UTMs without losing filters, case, or anchors', () => {
  const data = {
    url: 'https://example.com/abc?q=x%20y&utm_term=old&UTM_SOURCE=z&utm_source=f&utm_content=old#menu',
    source: ' LinkedIn ',
    medium: 'social',
    campaign: 'Café #1 & más',
    id: '123',
    source_platform: 'social',
  }
  const link = new URL(campaignLink(data))
  assert.equal(link.hash, '#menu')
  assert.deepEqual(
    [...link.searchParams],
    [
      ['q', 'x y'],
      ['utm_source', 'LinkedIn'],
      ['utm_medium', 'social'],
      ['utm_campaign', 'Café #1 & más'],
      ['utm_id', '123'],
      ['utm_source_platform', 'social'],
    ],
  )
  for (const url of [
    'example.com',
    'https://',
    'https://a@b.com',
    'javascript:evil()',
    'file:///x',
    '//example.com',
  ]) {
    assert.equal(campaignLink({ ...data, url }), '')
  }
  for (const key of ['source', 'medium', 'campaign']) assert.equal(campaignLink({ ...data, [key]: ' ' }), '')
})

test('quotes add integer cents for Argentine and US-style amounts and reject partial totals', () => {
  const example = { name: ' Jornada ', qty: '1', price: '150.000' }
  const { items, total } = quoteTotals([example, { name: 'Edición', qty: 4, price: '25,000.00' }])
  assert.equal(total, 25000000)
  assert.equal(items[0].name, 'Jornada')
  assert.equal(items[1].subtotal, 10000000)
  for (const [price, cents] of [
    ['1,5', 150],
    ['0', 0],
    ['0.01', 1],
    ['2.123.000,31', 212300031],
    ['2123000.31', 212300031],
  ]) {
    assert.equal(quoteTotals([{ ...example, price }]).total, cents)
  }
  for (const price of ['-1', '1e3', '3,14,20', '1,1234', '', '0.03.01', '1000000000']) {
    assert.equal(quoteTotals([example, { ...example, price }]).total, null)
  }
  for (const adjustment of [{ name: ' ' }, { qty: 0 }, { qty: 1000 }, { qty: 1.5 }]) {
    assert.equal(quoteTotals([example, { ...example, ...adjustment }]).total, null)
  }
  assert.equal(quoteTotals([]).total, null)
})

test('bio variants omit missing data and count line breaks and Unicode code points', () => {
  const data = { offer: 'Panería', area: 'Pilar', detail: 'Dos horneadas', action: 'Reservá' }
  const versions = bios(data)
  assert.equal(new Set(versions).size, 3)
  for (const bio of versions) for (const value of Object.values(data)) assert.ok(bio.includes(value))
  assert.equal(bios({ ...data, area: '', detail: '' })[0], 'Panería\n→ Reservá')
  assert.equal(bioLength('📍\nOK'), 4)
})

test('Reel script has no timing gaps, strips duplicate punctuation and includes local edits', () => {
  for (const duration of [15, 30, 45])
    for (const en of [true, false]) {
      const data = { brand: 'XYZ', question: '¿Coffee??', process: 'P', result: 'R', action: 'A', duration }
      const scenes = shots(data, en)
      assert.equal(scenes[0].line, en ? 'Coffee?' : '¿Coffee?')
      let time = 0
      for (const scene of scenes) {
        assert.equal(scene.start, time)
        assert.ok(scene.end > time)
        time = scene.end
      }
      assert.equal(time, duration)
      scenes[1].camera = 'CAMERA 42'
      const text = copyScript(data.brand, scenes, en)
      assert.ok(text.includes('XYZ') && text.includes('CAMERA 42'))
      assert.ok(text.endsWith(en ? 'Voice · A' : 'Voz · A'))
    }
})
