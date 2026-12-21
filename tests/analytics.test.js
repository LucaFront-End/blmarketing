import test from 'node:test'
import assert from 'node:assert/strict'
import { createAnalytics } from '../src/analytics.js'
import { pageEvent, contactEvent } from '../src/measurement.js'

const origin = 'https://blmarketing.com.ar'
const id = 'G-12345ABCDE'

test('Export intent needs consent, an active tool page and no payload', () => {
  const { win, events } = browser()
  const analytics = createAnalytics(win, id)
  const page = pageEvent('waLink', false)
  const click = { ...page, event: 'tool_export_click', text: 'PRIVATE', number: 'PRIVATE' }
  analytics.track(page)
  analytics.track(click)
  assert.equal(events().length, 0)
  analytics.choose(true)
  analytics.track(click)
  analytics.track({ ...click, page_path: '/' })
  analytics.choose(false)
  analytics.track(click)
  assert.deepEqual(events().map(e => e[1]), ['page_view', 'tool_export_click'])
  assert.doesNotMatch(JSON.stringify(win.dataLayer), /PRIVATE/)
})

function browser(saved) {
  const scripts = []
  const win = {
    location: { origin },
    dataLayer: [],
    localStorage: {
      getItem: () => saved,
      setItem: (_, value) => (saved = value),
    },
    document: {
      title: 'BL Marketing',
      referrer: 'https://google.com/?q=PRIVATE',
      createElement: () => ({}),
      head: { appendChild: (script) => scripts.push(script) },
    },
  }
  return { win, scripts, events: () => win.dataLayer.filter((v) => v[0] === 'event') }
}

test('No tag or prompt in previews, non-HTTPS or missing configuration', () => {
  for (const host of ['http://blmarketing.com.ar', 'https://test.vercel.app', 'http://localhost:5173'])
    assert.equal(createAnalytics({location: {origin:host}}, id), null)
  for (const code of [undefined, '', 'GT-12345678', 'G-ABC?code=1'])
    assert.equal(createAnalytics(browser().win, code), null)
})

test('Consent is required before loading gtag. Navigation and consent updates do not duplicate views.', () => {
  const { win, scripts, events } = browser()
  const analytics = createAnalytics(win, id)
  analytics.track(pageEvent('home', false))
  analytics.track(pageEvent('pilar', false))
  assert.equal(scripts.length, 0)
  assert.equal(win.dataLayer.length, 0)
  analytics.choose(true)
  analytics.track(pageEvent('pilar', false))
  analytics.track(pageEvent('contact', true))
  assert.equal(scripts.length, 1)
  assert.equal(win.dataLayer.find(v=>v[0]==='config')[2].send_page_view,false)
  assert.deepEqual(events().map(v=>v[1]), ['page_view','page_view'])
  assert.equal(events()[0][2].page_location, origin+'/zonas/pilar/')
  assert.equal(events()[1][2].page_referrer, origin+'/zonas/pilar/')
  assert.equal(analytics.choice(), 'yes')
  analytics.choose(false)
  analytics.track(pageEvent('google', false))
  assert.equal(events().length, 2)
  assert.equal(win['ga-disable-'+id],true)
  assert.equal(createAnalytics(win, id).choice(), 'no')
})

test('Explicit events include only safe metadata, never a form payload or a lead claim', () => {
  const { win, events } = browser('yes')
  const analytics = createAnalytics(win,id)
  const page = pageEvent('gastro',false)
  analytics.track(page)
  analytics.track({...page,page_path:'/contacto/?name=PRIVATE'})
  analytics.track({...page,event:'generate_lead'})
  const safe = contactEvent({id:'gastro', en:false, target:'https://wa.me/112233?text=PRIVATE'})
  analytics.track({...safe, service:'PRIVATE', market:'PRIVATE', link_url:'PRIVATE'})
  assert.deepEqual(events().map(v=>v[1]), ['page_view','click_whatsapp'])
  assert.doesNotMatch(JSON.stringify(win.dataLayer),/112233|PRIVATE|generate_lead|wa.me/)
})

const metaPage = pageEvent('meta', false)
const whatsapp = contactEvent({ id: 'meta', en: false, target: 'https://wa.me/112233?text=PRIVATE' })

test('Known assistant referrers get one entry event and keep WhatsApp tied to the original page', () => {
  for (const [host, name] of [
    ['chatgpt.com', 'chatgpt'], ['chat.openai.com', 'chatgpt'], ['www.perplexity.ai', 'perplexity'],
    ['gemini.google.com', 'gemini'], ['copilot.microsoft.com', 'copilot'], ['claude.ai', 'claude'],
    ['grok.com', 'grok'], ['chat.deepseek.com', 'deepseek'], ['chat.mistral.ai', 'mistral'],
  ]) {
    const { win, events } = browser('yes')
    win.document.referrer = 'https://' + host + '/PRIVATE?chat=PRIVATE'
    win.location.search = '?utm_source=chatgpt.com&message=PRIVATE'
    const analytics = createAnalytics(win, id)
    const landing = pageEvent('pilar', false)
    analytics.track(landing)
    analytics.track(landing)
    win.location.search = '?utm_source=claude'
    analytics.track(metaPage)
    analytics.track({ ...whatsapp, ai_source: 'PRIVATE' })
    assert.deepEqual(events().map(e => e[1]), ['page_view', 'ai_referral', 'page_view', 'click_whatsapp'])
    for (const event of [events()[1][2], events()[3][2]]) {
      assert.equal(event.ai_source, name)
      assert.equal(event.ai_signal, 'referrer')
      assert.equal(event.ai_landing_path, landing.page_path)
    }
    assert.equal(events()[3][2].page_location, origin + metaPage.page_path)
    assert.doesNotMatch(JSON.stringify(win.dataLayer), /112233|PRIVATE|utm_source=|generate_lead|wa.me/)
  }
})

test('An allowlisted UTM with no referrer stays separate from direct referrals and waits for consent', () => {
  const { win, events, scripts } = browser()
  win.document.referrer = ''
  win.location.search = '?utm_source=ChatGPT.com&utm_campaign=PRIVATE'
  const analytics = createAnalytics(win, id)
  analytics.track(pageEvent('home', true))
  win.location.search = ''
  analytics.track(metaPage)
  analytics.track(whatsapp)
  assert.equal(scripts.length, 0)
  assert.equal(win.dataLayer.length, 0)
  analytics.choose(true)
  analytics.choose(true)
  analytics.track(whatsapp)
  assert.deepEqual(events().map(e => e[1]), ['page_view', 'ai_referral', 'click_whatsapp'])
  assert.equal(events()[1][2].page_referrer, '')
  assert.equal(events()[1][2].ai_signal, 'utm_source')
  assert.equal(events()[2][2].ai_source, 'chatgpt')
  assert.equal(events()[2][2].ai_landing_path, '/en/')
  assert.doesNotMatch(JSON.stringify(win.dataLayer), /PRIVATE|utm_source=/)
})

test('Non-assistants, internal links, spoofed sources and reloads never create attribution', () => {
  for (const [referrer, search, type = 'navigate'] of [
    ['https://www.google.com/', ''], ['https://bing.com/', ''], ['https://openai.com/', ''],
    ['https://chatgpt.com.example.org/', ''], ['https://notclaude.ai/', ''], ['https://blog.google.com/', ''],
    [origin + '/zonas/pilar/', '?utm_source=chatgpt.com'], ['https://www.google.com/', '?utm_source=gemini'],
    ['', '?utm_source=chatgpt.com.example.org'], ['', '?utm_source=claude&email=PRIVATE&utm_source=chatgpt.com'],
    ['', '?utm_source=perplexity.ai&utm_medium=cpc'], ['https://claude.ai/', '', 'back_forward'],
    ['https://chatgpt.com/', '?utm_source=chatgpt.com', 'reload'], ['', ''],
  ]) {
    const { win, events } = browser('yes')
    win.document.referrer = referrer
    win.performance = { getEntriesByType: () => [{ type }] }
    win.location.search = search
    const analytics = createAnalytics(win, id)
    analytics.track(pageEvent('home', false))
    win.location.search = '?utm_source=chatgpt.com'
    analytics.track(metaPage)
    analytics.track(whatsapp)
    assert.deepEqual(events().map(e => e[1]), ['page_view', 'page_view', 'click_whatsapp'])
    assert.doesNotMatch(JSON.stringify(win.dataLayer), /ai_source|ai_landing_path|ai_signal|PRIVATE/)
  }
})

test('Revocation, pagehide or the end of the 30 minute window clears attribution without losing subsequent clicks', t => {
  const now = Date.now()
  const clock = t.mock.method(Date, 'now', () => now)
  for (const reason of ['revoked', 'pagehide', 'expired']) {
    clock.mock.mockImplementation(() => now)
    const { win, events } = browser('yes')
    const listeners = new Map()
    win.addEventListener = (type, listener) => listeners.set(type, listener)
    win.document.referrer = 'https://claude.ai/'
    const analytics = createAnalytics(win, id)
    analytics.track(metaPage)
    if (reason === 'revoked') {
      analytics.choose(false)
      analytics.track(whatsapp)
      analytics.choose(true)
    } else if (reason === 'pagehide') {
      listeners.get('pagehide')()
    } else {
      clock.mock.mockImplementation(() => now + 30 * 60 * 1000)
    }
    analytics.track(whatsapp)
    assert.deepEqual(events().map(e => e[1]), ['page_view', 'ai_referral', 'click_whatsapp'])
    assert.equal(events()[2][2].ai_source, undefined)
  }
})
