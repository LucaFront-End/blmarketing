import { routes, href, resolvePath, fieldIDs, serviceIDs, packageIDs } from './pages/routes.js'

import { createAnalytics } from './analytics.js'

export const analytics = createAnalytics(globalThis.window, import.meta.env?.VITE_GA_MEASUREMENT_ID?.trim())
const allowed = new Set([...fieldIDs, ...serviceIDs, ...packageIDs])
export function pageEvent(id, en) {
  if (!Object.hasOwn(routes, id)) return
  return { event: 'bl_page_view', page_path: href(id, en), language: en ? 'en' : 'es' }
}
export function contactEvent({ id, en, target, topic, market }) {
  if (!Object.hasOwn(routes, id)) return
  const current = new URL(target, 'https://blmarketing.com.ar')
  const email = current.protocol === 'mailto:'
  const whatsapp = current.origin === 'https://wa.me'
  const prepare =
    current.origin === 'https://blmarketing.com.ar' && resolvePath(current.pathname).id === 'contact'
  if (!email && !whatsapp && !prepare) return
  const chosen = prepare
    ? current.searchParams.get('servicio') || current.searchParams.get('proyecto')
    : topic
  return {
    event: whatsapp ? 'click_whatsapp' : email ? 'click_email' : 'preparar_mensaje',
    page_path: href(id, en),
    service: allowed.has(chosen) ? chosen : allowed.has(id) ? id : 'general',
    market:
      market === 'mx' || id === 'mexico' || (prepare && current.searchParams.get('pais') === 'mx')
        ? 'mx'
        : market === 'ar'
          ? 'ar'
          : 'other',
  }
}
export function emit(event) {
  if (!event) return
  ;(window.dataLayer ||= []).push(event)
  analytics?.track(event)
}
export function measureContacts() {
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || e.button !== 0 || a.hasAttribute('download')) return
      const raw = a.getAttribute('href')
      if (!/^mailto:|^https:\/\/wa\.me\/|^\/(?:en\/contact|contacto)\//i.test(raw)) return
      const { id, en } = resolvePath(location.pathname)
      // Both contact buttons share the same controls. A plan CTA carries its
      // offer directly. Market describes the offer, not the visitor's location.
      const form = a.closest('.sp-contact')?.querySelector('.sp-composer')
      const selected = form?.querySelector('[data-region]')?.selectedIndex
      const params = new URLSearchParams(location.search)
      const market = ['ar', 'mx', 'other'][selected] ?? a.dataset.contactMarket ??
        (params.get('pais') === 'mx' ? 'mx' : fieldIDs.includes(id) ? 'ar' : 'other')
      const choice = form?.querySelector('[data-topic]')
      const topic = a.dataset.contactService || choice?.value ||
        (id === 'contact' && ((!choice && params.get('servicio')) || params.get('proyecto')))
      emit(contactEvent({ id, en, target: raw, market, topic }))
    },
    true,
  )
}
