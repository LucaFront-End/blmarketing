import { resolvePath } from '../pages/routes.js'
import { crossTo, settleTravel, returnToTop } from './voyage.js'

export function destination(event, link, here) {
  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.metaKey ||
    link.hasAttribute('download') ||
    (link.target && link.target.toLowerCase() !== '_self') ||
    link.relList?.contains('external')
  )
    return
  const url = new URL(link.href, here)
  if (url.origin !== here.origin || !/^https?:$/.test(url.protocol)) return
  // A 404 document has no canonical or alternates and carries noindex.
  // Load the destination document so none of that head can follow the visitor.
  if (resolvePath(here.pathname).id === 'missing') return
  const route = resolvePath(url.pathname)
  if (route.id === 'missing') return
  // Let native in-document anchors keep their normal focus and scroll.
  if (here.pathname === url.pathname && here.search === url.search && url.hash) return
  return { ...route, url }
}

function anchor(url, doc = document) {
  if (!url.hash) return null
  try {
    return doc.getElementById(decodeURIComponent(url.hash.slice(1)))
  } catch {
    return null
  }
}

// Manual history restoration can suppress the browser's jump on reload.
// Only fill in a missing jump. Never override a scroll or a newer navigation.
export function restoreInitialAnchor(win) {
  const { location, document } = win
  const fragment = location.hash
  if (!fragment) return
  const target = fragment === '#publicaciones' ? document.getElementById('reels') : anchor(location, document)
  if (!target) return
  if (
    !target.closest('.ob-bound') &&
    !['#anuncio-whatsapp', '#anuncio-whatsapp-san-miguel', '#b2b'].includes(fragment) &&
    !target.closest('.jn-article [data-chapter]') &&
    !['#marcas', '#campanas', '#piezas', '#tienda'].includes(fragment) &&
    !(document.getElementById('reels') &&
      ['#reels', '#clientes', '#sitios-web', '#publicaciones'].includes(fragment))
  ) return
  win.requestAnimationFrame(() => {
    if (win.scrollY === 0 && location.hash === fragment && target.isConnected)
      target.scrollIntoView({ behavior: 'instant' })
  })
}

// Keep the current page usable while a new chunk is fetched. A newer
// navigation (including the Back button) supersedes an earlier download.
export function routeGate(prepare, fallback) {
  let requested = 0
  return (next, commit) => {
    const ticket = ++requested
    if (!next) return
    const loading = prepare(next.id)
    if (!loading) return commit()
    loading.then(
      () => { if (ticket === requested) commit() },
      () => { if (ticket === requested) fallback(next.url.href) },
    )
  }
}

export function connectRoutes(render, prepare = () => undefined) {
  const ready = routeGate(prepare, (url) => location.assign(url))
  function warm(event) {
    const link = event.target.closest?.('a[href]')
    if (!link || link.origin !== location.origin || link.hasAttribute('download')) return
    const { id } = resolvePath(link.pathname)
    if (id !== 'missing') prepare(id)?.catch(() => {})
  }
  for (const event of ['pointerover', 'focusin', 'touchstart'])
    document.addEventListener(event, warm, { passive: true })
  const offsets = new Map()
  const key = () => crypto.randomUUID?.() ?? performance.now().toString(36)
  const entry = () => {
    if (!history.state?.blVisit) history.replaceState({ ...history.state, blVisit: key() }, '')
    return history.state.blVisit
  }
  const order = new Map()
  let index = 0
  let last = entry(),
    mounted = location.pathname,
    pending = false
  order.set(last, index)
  history.scrollRestoration = 'manual'
  restoreInitialAnchor(window)
  const remember = () => {
    if (!pending) offsets.set(last, scrollY)
  }
  remember()
  window.addEventListener('scroll', remember, { passive: true })

  function travel({ id, en, url }, back, restore) {
    pending = true
    crossTo(id, back, () => {
      // The URL is already final here so query-dependent contact/market
      // controls see it on their first effect, including Back and Forward.
      mounted = url.pathname
      window.scrollTo({ top: 0, behavior: 'instant' })
      render(id, en, restore ?? false)
      const main = document.querySelector('main')
      main?.setAttribute('tabindex', '-1')
      main?.focus({ preventScroll: true })
      const target = anchor(url)
      if (target && restore === undefined) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: restore ?? 0, behavior: 'instant' })
      pending = false
      remember()
    })
  }
  document.addEventListener('click', (event) => {
    const link = event.composedPath().find((n) => n.matches?.('a[href]'))
    if (link && !(link instanceof HTMLAnchorElement)) return
    const next = destination(event, link, location)
    if (!next) {
      if (
        link?.hasAttribute('data-footer-launch') && !pending && !event.defaultPrevented &&
        event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
      ) {
        event.preventDefault()
        ready(null)
        const previous = last
        const departure = scrollY
        returnToTop(link, () => {
          const before = location.href
          if (before !== link.href) {
            offsets.set(previous, departure)
            last = key()
            order.set(last, ++index)
            history.pushState({ blVisit: last }, '', link.href)
            window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL: before, newURL: location.href }))
          }
          const main = document.querySelector('main#home')
          main?.setAttribute('tabindex', '-1')
          main?.focus({ preventScroll: true })
          remember()
        })
        return
      }
      if (link && link.hash && !event.defaultPrevented && event.button === 0) ready(null)
      return
    }
    event.preventDefault()
    ready(next, () => navigate(next))
  })
  function navigate(next) {
    if (!pending && next.url.href === location.href) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    remember()
    const visit = key()
    try {
      history.pushState({ blVisit: visit }, '', next.url)
    } catch {
      location.assign(next.url)
      return
    }
    last = visit
    order.set(visit, ++index)
    travel(next, false)
  }
  window.addEventListener('popstate', () => {
    ready(null)
    const url = new URL(location.href)
    const route = resolvePath(url.pathname)
    if (route.id === 'missing') return
    last = entry()
    const back = order.has(last) && order.get(last) < index
    index = order.get(last) ?? index + 1
    order.set(last, index)
    const restore = offsets.get(last)
    if (!pending && url.pathname === mounted) {
      if (restore !== undefined) window.scrollTo({ top: restore, behavior: 'instant' })
      return
    }
    const next = { ...route, url }
    ready(next, () => travel(next, back, restore))
  })
  window.addEventListener('hashchange', () => {
    last = entry()
    remember()
  })
  window.addEventListener('pagehide', settleTravel)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) settleTravel()
  })
}
