import { ascentFrame, ascentScroll } from './ascent.js'
import { launchSky } from './launchSky.js'

export function ascend({ from, model, viewport, target, render, finish }) {
  const root = document.documentElement
  const start = scrollY
  const [w0, h0] = viewport()
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches
  const duration = quiet ? 1980 : w0 <= 740 ? 2410 : 2620
  const scene = launchSky(quiet)
  const input = new AbortController()
  const capture = { signal: input.signal, passive: true, capture: true }
  let last, raf, elapsed = 0
  root.dataset.liftoff = model ? 'model' : 'poster'
  document.dispatchEvent(new Event('bl-liftoff'))

  function close(complete) {
    if (input.signal.aborted) return
    cancelAnimationFrame(raf)
    input.abort()
    delete root.dataset.liftoff
    scene.close()
    finish(complete)
  }
  const cancel = () => close(false)
  function tick(now) {
    if (input.signal.aborted) return
    const [w, h] = viewport()
    if (Math.abs(w - w0) > w0 * 0.25) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      close(true)
      return
    }
    // A slow shader compile or a phone address-bar resize must not skip a beat.
    elapsed += last === undefined ? 0 : Math.min(98, now - last)
    last = now
    const p = Math.min(1, elapsed / duration)
    const top = Math.round(ascentScroll(p, start, h0))
    if (Math.abs(scrollY - top) > 0.45) window.scrollTo({ top, behavior: 'instant' })
    const end = target(w, h) || { ...from, x: w * 0.51, y: -from.size * 0.65 }
    const frame = ascentFrame(from, end, p, w, h, duration, quiet)
    scene.draw(frame, p, w, h, from, model)
    render(frame, w, h)
    if (p < 1) raf = requestAnimationFrame(tick)
    else close(true)
  }
  // Let the next manual gesture win, including the browser's Back button.
  for (const type of ['wheel', 'touchmove', 'popstate', 'pagehide', 'bl-context-lost'])
    window.addEventListener(type, cancel, capture)
  window.addEventListener('pointerdown', (e) => {
    if (!e.target.closest?.('[data-footer-launch]')) cancel()
  }, capture)
  window.addEventListener('keydown', (e) => {
    if (['Escape', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', 'Tab', ' '].includes(e.key)) cancel()
  }, capture)
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancel() }, capture)
  raf = requestAnimationFrame(tick)
  return { cancel }
}
