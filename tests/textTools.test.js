import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runTextTool as run, textTools } from '../src/tools/textTools.js'

test('18 text tools have localized titles, slugs, examples and unique descriptions', () => {
  assert.equal(Object.keys(textTools).length, 18)
  const unique = new Set()
  for (const item of Object.values(textTools)) {
    assert.ok(['film', 'web', 'google', 'social', 'seo', 'meta'].includes(item.service))
    assert.ok(['shoot', 'maps', 'tables', 'budget'].includes(item.guide))
    for (const field of ['slug', 'title', 'short', 'description', 'how', 'example', 'tip']) {
      assert.equal(item[field].length, 2)
      assert.ok(item[field].every((x) => x.trim()))
    }
    for (const slug of item.slug) assert.match(slug, /^[a-z0-9-]+$/)
    for (const description of item.description) {
      assert.ok(description.length >= 115 && description.length <= 150)
      unique.add(description)
    }
  }
  assert.equal(unique.size, 36)
})

test('social count includes spaces, newlines and emoji, and preserves the first line', () => {
  const result = run('socialCount', { text: '🍕 Hola\nBuen día' })
  assert.equal(result.stats[0][1], 15)
  assert.equal(result.stats[1][1], 3)
  assert.equal(result.stats[4][1], 485)
  assert.equal(result.text, '🍕 Hola')
})

test('voiceover removes camera notes, distinguishes takes and preserves accented words', () => {
  const text = '[Paneo] Mirá el horno. Ya sale la primera tanda.'
  const result = run('voiceRead', { text, mode: 'sentence' })
  assert.deepEqual(result.stats, [
    ['Palabras', 8],
    ['Tomas', 2],
  ])
  assert.equal(result.extra, 'Mirá el horno.\nYa sale la primera tanda.')
  assert.equal(run('voiceRead', { text, mode: 'line' }).stats[1][1], 1)
  assert.ok(run('voiceRead', { text: '[no voice]', mode: 'line' }, true).warning)
})

test('slug collisions are resolved even against existing suffixes', () => {
  const result = run('slugBatch', {
    text: 'Café frío\nCafe frío-2\nCafe Frio\n!!!\nCrème brûlée',
    mode: 'path',
  })
  assert.equal(result.text, '/cafe-frio\n/cafe-frio-2\n/cafe-frio-3\n/creme-brulee')
  assert.ok(result.warning)
})

const page = {
  title: 'A & B</title>',
  description: '¿Ya leíste "esto"?',
  site: 'https://example.com/item',
  image: 'https://example.com/img.webp',
}
test('SERP preview reports lengths and outputs escaped HTML', () => {
  const result = run('serpPreview', page)
  assert.match(result.text, /A &amp; B&lt;\/title&gt;/)
  assert.match(result.text, /&quot;esto&quot;/)
  assert.equal(result.stats[0][1], page.title.length)
  assert.ok(run('serpPreview', { ...page, site: 'javascript:bad()' }).warning)
})

test('Open Graph emits localized values, alt and validated URL fields', () => {
  const result = run('openGraph', { ...page, type: 'article', locale: 'es_MX', alt: 'Chica con <cartel>' })
  assert.match(result.text, /og:locale" content="es_MX"/)
  assert.match(result.text, /og:image:alt" content="Chica con &lt;cartel&gt;"/)
  assert.ok(run('openGraph', { ...page, image: 'https://foo:bar@example.com' }).warning)
})

test('alt follows image purpose without including text from hidden fields', () => {
  assert.equal(
    run('imageAlt', { mode: 'photo', subject: 'Mesa', detail: 'abierta' }).text,
    'alt="Mesa abierta"',
  )
  assert.equal(run('imageAlt', { mode: 'link', action: 'Abrir "menú"' }).text, 'alt="Abrir &quot;menú&quot;"')
  assert.equal(run('imageAlt', { mode: 'decor', subject: 'Mesa' }).text, 'alt=""')
})

test('email signatures escape all visible HTML and preserve plain text', () => {
  const input = {
    name: '<img>',
    color: '#163d37',
    mail: 'ana+ventas@example.com',
    site: 'https://example.com',
  }
  const result = run('signature', input)
  assert.equal(result.extension, 'html')
  assert.ok(result.text.includes('&lt;img&gt;') && !result.text.includes('<img>'))
  assert.ok(result.extra.includes('ana+ventas@example.com'))
  assert.ok(run('signature', { ...input, site: 'data:text/html,hello' }).warning)
  assert.ok(run('signature', { ...input, mail: 'name\\not@site' }).warning)
})

test('mailto escapes the query and preserves email body CRLF', () => {
  const result = run('mailButton', {
    mail: 'hola@example.com',
    subject: 'Café & té',
    body: 'Hola\nCómo va?',
    action: 'Pedir <info>',
  })
  const link = new URL(result.text)
  assert.equal(link.protocol, 'mailto:')
  assert.equal(link.searchParams.get('body'), 'Hola\r\nCómo va?')
  assert.equal(link.searchParams.get('subject'), 'Café & té')
  assert.ok(result.extra.includes('&amp;body=') && result.extra.includes('&lt;info&gt;'))
})

test('Maps distinguishes destination and search parameters and handles accents', () => {
  const data = { address: 'Córdoba, Argentina', place: 'ABC123', travel: 'walking', action: 'Maps' }
  const route = new URL(run('mapsLink', { ...data, mode: 'route' }).text)
  assert.equal(route.pathname, '/maps/dir/')
  assert.equal(route.searchParams.get('api'), '1')
  assert.equal(route.searchParams.get('destination'), data.address)
  assert.equal(route.searchParams.get('destination_place_id'), data.place)
  assert.equal(route.searchParams.get('travelmode'), 'walking')
  const search = new URL(run('mapsLink', { ...data, mode: 'search' }).text)
  assert.equal(search.searchParams.get('query'), data.address)
  assert.equal(search.searchParams.has('travelmode'), false)
})

test('WhatsApp sharing leaves the recipient blank and URL parameters intact', () => {
  const data = { body: '¿Vamos?', site: 'https://example.com/?a=x&b=y#menu', action: 'Compartir' }
  const result = run('shareWa', data)
  const link = new URL(result.text)
  assert.equal(link.origin, 'https://wa.me')
  assert.equal(link.pathname, '/')
  assert.equal(link.searchParams.get('text'), data.body + '\n' + data.site)
})

test('keyword match types replace outer notation and avoid nested punctuation', () => {
  const text = '[pilar]\n“Mi café”\nPilar\n[error'
  assert.equal(run('adMatches', { text, mode: 'phrase' }).text, '"pilar"\n"Mi café"')
  assert.equal(run('adMatches', { text, mode: 'broad' }).text, 'pilar\nMi café')
  const result = run('adMatches', { text, mode: 'exact' })
  assert.equal(result.text, '[pilar]\n[Mi café]')
  assert.ok(result.warning.includes('[error'))
})

test('keyword cleaner compares complete phrases and preserves original spelling', () => {
  const data = { text: '[Café]\nCafe\ncafe\nCafé en grano', skip: 'CAFÉ' }
  assert.equal(run('keywordClean', data).text, '[Café]\nCafe\nCafé en grano')
  const result = run('keywordClean', { ...data, markers: 'ignore', accent: 'ignore' })
  assert.equal(result.text, 'Café en grano')
  assert.equal(result.extra, '[Café]\nCafe\ncafe')
})

test('product markup handles decimal separators, optional data and script escaping', () => {
  const data = { ...page, title: 'Producto</script>', price: '1850,5', currency: 'ARS', stock: 'InStock' }
  const result = run('productSchema', data)
  const parsed = JSON.parse(result.extra)
  assert.equal(parsed.offers.price, '1850.50')
  assert.equal(parsed.offers.priceCurrency, 'ARS')
  assert.equal(parsed.offers.availability, 'https://schema.org/InStock')
  assert.equal(parsed.name, data.title)
  assert.ok(!parsed.sku)
  assert.equal(result.text.match(/<\/script>/g).length, 1)
  for (const price of ['-4', '5e3', '12.333,40']) assert.ok(run('productSchema', { ...data, price }).warning)
})

test('AIDA and PAS are distinct and preserve the same call to action', () => {
  const result = run('copyBrief', {
    hook: 'A',
    solution: 'I',
    proof: 'D',
    action: 'Z',
    problem: 'P',
    impact: 'T',
  })
  assert.equal(result.text, 'A\n\nI\n\nD\n\nZ')
  assert.equal(result.extra, 'P\n\nT\n\nI\n\nZ')
})

test('hashtags preserve acronyms, accents and word boundaries', () => {
  const result = run('hashTags', {
    text: 'SEO local, café de Pilar, #SEOLocal #2026',
    mode: 'caps',
    layout: 'row',
  })
  assert.equal(result.text, '#SEOLocal #CaféDePilar')
  assert.equal(result.stats[1][1], 2)
})

test('line break formatting removes fillers without splitting joined emoji', () => {
  const result = run('igBreaks', { text: ' Hola  \n\u2800\n\n  👩‍💻  \n ', mode: 'space' })
  assert.equal(result.text, 'Hola\n\n👩‍💻')
  assert.equal(result.extra, 'Hola')
})

test('case changes preserve protected words, URL paths and emails', () => {
  const data = {
    text: 'GUÍA SEO de CDMX\nMIRÁ https://example.org/AbC y Ana@SITE.mx',
    keep: 'SEO, CDMX',
    mode: 'sentence',
  }
  assert.equal(run('letterCase', data).text, 'Guía SEO de CDMX\nMirá https://example.org/AbC y Ana@SITE.mx')
})

test('tracking cleaner preserves original URL encoding and fragments, reports invalid rows', () => {
  const text = 'https://example.org/?size=M&UTM_Source=z&a=%20&fbclid=abc#utm_1\nnota'
  const result = run('cleanLinks', { text, mode: 'utm' })
  assert.equal(result.text, 'https://example.org/?size=M&a=%20&fbclid=abc#utm_1')
  assert.ok(result.warning.includes('nota'))
  assert.equal(run('cleanLinks', { text, mode: 'all' }).text, 'https://example.org/?size=M&a=%20#utm_1')
})
