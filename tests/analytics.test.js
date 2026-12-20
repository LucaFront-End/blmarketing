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
