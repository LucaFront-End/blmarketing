import { projectAnchor } from './projectRail.js'

export const touchMedia = '(pointer: coarse), (max-width: 740px) and (any-pointer: coarse)'

export function supportsTouchRail() {
  return CSS.supports('scroll-snap-stop: always') && CSS.supports('height: 100svh')
}

// Native snap areas live in document space. The visible 3D scenes are fixed,
// so using their boxes as snap targets would move the targets during a swipe.
export function touchStops(point, viewport) {
  const stops = []
  for (let i = 0; i < (point.count || 1); i++) {
    stops.push({
      top: i ? projectAnchor(point, i) - point.at : 0,
      // An oversized snap area leaves the text freely scrollable. This is
      // important for the plans, the footer and large system font sizes.
      height: viewport + (point.introOnly && i ? 0 : point.extra),
    })
  }
  return stops
}

export function syncTouchStops(leg, point, viewport) {
  const stops = point ? touchStops(point, viewport) : []
  const pins = leg.pins
  while (pins.length > stops.length) pins.pop().remove()
  stops.forEach(({ top, height }, i) => {
    if (!pins[i]) {
      const pin = document.createElement('span')
      pin.className = 'flight-stop'
      pin.setAttribute('aria-hidden', 'true')
      leg.wrap.append(pin)
      pins.push(pin)
    }
    const style = pins[i].style
    if (style.top !== top + 'px') style.top = top + 'px'
    if (style.height !== height + 'px') style.height = height + 'px'
  })
}

// The browser already handles inertia and settling. Only adjust the bank of
// the astronaut, never queue more distance or finish an abandoned gesture.
export function touchFrame(glide, position, last, dt) {
  const cursor = Math.max(0, Math.min(last, position))
  const delta = Number.isFinite(glide.cursor) ? cursor - glide.cursor : 0
  const rate = delta / Math.max(dt, 1 / 120)
  glide.cursor = cursor
  glide.jump = null
  glide.speed = Math.max(-1, Math.min(1, rate * 0.4))
  const lo = Math.min(last - 1, Math.floor(cursor))
  return { lo, hi: lo + 1, p: cursor - lo, pace: glide.speed }
}
