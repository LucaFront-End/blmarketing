import { href, routes, fieldIDs, serviceIDs, packageIDs, toolIDs } from './pages/routes.js'

const domain = 'https://blmarketing.com.ar'
const preferenceKey = 'bl.measure.analytics.v1'
const contacts = new Set(['click_whatsapp', 'click_email', 'preparar_mensaje'])
const topics = new Set([...serviceIDs, ...packageIDs, ...fieldIDs])
const tools = new Set(toolIDs.flatMap(id => [href(id, false), href(id, true)]))
const pages = new Set(Object.keys(routes).flatMap(id => [href(id, false), href(id, true)]))
const aiWindowMs = 30 * 60 * 1000
// Exact assistant hosts. A general Google/Bing search, openai.com page or
// social post is not evidence of an assistant referral.
const assistants = new Map([
  ['chatgpt.com', 'chatgpt'],
  ['chat.openai.com', 'chatgpt'],
  ['perplexity.ai', 'perplexity'],
  ['gemini.google.com', 'gemini'],
  ['copilot.microsoft.com', 'copilot'],
  ['claude.ai', 'claude'],
  ['grok.com', 'grok'],
  ['chat.deepseek.com', 'deepseek'],
  ['chat.mistral.ai', 'mistral'],
])
const assistantNames = new Set(assistants.values())

// Strip everything except the referring site. Never pass through query strings,
// contact information, outbound URLs, or the visitor's message.
function referringSite(value) {
  try {
    const referrer = new URL(value)
    return ['http:', 'https:'].includes(referrer.protocol) ? referrer.origin + '/' : ''
  } catch {
    return ''
  }
}

// Only inspect the initial navigation. A copied UTM is a weaker signal and
// cannot override another referrer, including a link from our own site.
function assistantEntry(win) {
  const navigation = win.performance?.getEntriesByType?.('navigation')?.[0]
  if (navigation?.type && navigation.type !== 'navigate') return null
  const params = new URLSearchParams(win.location.search)
  // A campaign builder may append a second tag. Check every value before
  // crediting even a real assistant referrer. Do not persist ad identifiers.
  const tags = []
  for (const [key, value] of params) {
    const name = key.trim().toLowerCase()
    if (name === 'utm_source') tags.push(value)
    if (name === 'utm_medium' && /(?:^|[\s_.-])(?:paid|cpc|ppc|cpm|sponsored)/i.test(value.trim())) return null
    if (['gclid', 'gbraid', 'wbraid', 'msclkid'].includes(name) && value.trim()) return null
  }
  if (win.document.referrer) {
    const site = referringSite(win.document.referrer)
    const host = site && new URL(site).hostname.replace(/^www\./, '')
    const source = assistants.get(host)
    return source ? { ai_source: source, ai_signal: 'referrer' } : null
  }
  if (tags.length !== 1) return null
  const tag = tags[0].trim().toLowerCase().replace(/^www\./, '')
  const source = assistants.get(tag) || (assistantNames.has(tag) && tag)
  return source ? { ai_source: source, ai_signal: 'utm_source' } : null
}

// The GA4 web stream must also have Enhanced Measurement turned OFF. The SPA
// sends explicit page views and contact events. Automatic outbound-link events
// can contain complete WhatsApp URLs, including their editable message.
export function createAnalytics(win, id) {
  if (win?.location.origin !== domain || !/^G-[A-Z0-9]{6,20}$/.test(id || '')) return null
  const doc = win.document
  const disable = 'ga-disable-' + id
  let preference = null
  try {
    const saved = win.localStorage.getItem(preferenceKey)
    if (saved === 'yes' || saved === 'no') preference = saved
  } catch {
    // A blocked storage API only affects remembering the choice after reload.
  }
  let page = null
  let sent = null
  let loaded = false
  // No identifiers, storage or cross-tab attribution. An entry can explain
  // clicks in this SPA document for at most 30 minutes, never a lead or sale.
  let entry = preference === 'no' ? null : assistantEntry(win)
  const expires = Date.now() + aiWindowMs
  if (entry) win.addEventListener?.('pagehide', () => { entry = null }, { once: true })

  function activeEntry() {
    if (Date.now() >= expires) entry = null
    return entry
  }
  const privacy = {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  }
  function command() {
    ;(win.dataLayer ||= []).push(arguments)
  }

  function loadTag() {
    if (loaded) return
    loaded = true
    win.gtag = command
    command('consent', 'default', { ...privacy, analytics_storage: 'granted' })
    command('js', new Date())
    command('config', id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'blmarketing.com.ar',
      page_location: page.page_location,
      page_referrer: page.page_referrer,
    })
    const script = doc.createElement('script')
    script.async = true
    script.referrerPolicy = 'origin'
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    doc.head.appendChild(script)
  }

  function view() {
    if (preference !== 'yes' || !page || sent === page.page_location) return
    loadTag()
    command('event', 'page_view', { ...page, send_to: id })
    if (!sent && activeEntry()) {
      command('event', 'ai_referral', { ...page, ...entry, send_to: id })
    }
    sent = page.page_location
  }

  function choose(yes) {
    preference = yes ? 'yes' : 'no'
    if (!yes) entry = null
    try {
      win.localStorage.setItem(preferenceKey, preference)
    } catch {
      // Respect the in-memory choice for this visit.
    }
    win[disable] = !yes
    if (loaded) command('consent', 'update', { ...privacy, analytics_storage: yes ? 'granted' : 'denied' })
    if (yes) return view()
    for (const key of ['_ga', '_ga_' + id.slice(2)]) {
      doc.cookie = key + '=; Max-Age=0; Path=/; Domain=blmarketing.com.ar; Secure'
    }
  }

  function track(data) {
    if (!pages.has(data?.page_path)) return
    if (data.event === 'bl_page_view') {
      const url = domain + data.page_path
      if (entry && !page) entry.ai_landing_path = data.page_path
      if (page?.page_location !== url) {
        page = {
          page_location: url,
          page_referrer: sent || referringSite(doc.referrer),
          page_title: doc.title,
          language: data.language === 'en' ? 'en' : 'es',
        }
      }
      view()
    } else if (
      data.event === 'tool_service_click' && loaded && preference === 'yes' &&
      tools.has(data.page_path) && page?.page_location === domain + data.page_path && serviceIDs.includes(data.service)
    ) {
      command('event', 'tool_service_click', { ...page, service: data.service, send_to: id })
    } else if (
      data.event === 'tool_export_click' && loaded && preference === 'yes' &&
      tools.has(data.page_path) && page?.page_location === domain + data.page_path
    ) {
      // An intent to copy, download or print. Never send the result or the form.
      command('event', 'tool_export_click', { ...page, send_to: id })
    } else if (contacts.has(data.event) && loaded && preference === 'yes' && page?.page_location === domain + data.page_path) {
      command('event', data.event, {
        ...page,
        ...(data.event === 'click_whatsapp' ? activeEntry() : null),
        send_to: id,
        market: ['ar', 'mx'].includes(data.market) ? data.market : 'other',
        service: topics.has(data.service) ? data.service : 'general',
      })
    }
  }

  return { choose, track, choice: () => preference }
}
