import { captureLayers } from './layers.js'
import { freezeDeparture } from './legacy.js'

// During a native capture some browsers route all taps to the html
// element. Only the stationary navbar can be hit-tested in page space.
function navbarTap(event) {
  if (
    event.target !== document.documentElement ||
    event.button !== 0 ||
    event.defaultPrevented ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey ||
    event.shiftKey
  )
    return
  const bar = document.querySelector('header.bl-nav')
  if (!bar) return
  const { clientX: x, clientY: y } = event
  for (const control of bar.querySelectorAll('a[href],button:not([disabled])')) {
    const r = control.getBoundingClientRect()
    if (!r.width || !r.height || x < r.left || x >= r.right || y < r.top || y >= r.bottom) continue
    if (getComputedStyle(control).visibility !== 'visible') continue
    // Keep the mobile drawer open until the click reaches its real link.
    event.stopPropagation()
    if (event.type === 'click') {
      event.preventDefault()
      control.click()
    }
    return
  }
}

// Never move #root itself. It holds sticky and fixed elements measured by
// both scroll directors. The browser composites its old and live viewports.
export function changeView(flight, commit, begin) {
  const html = document.documentElement
  html.dataset.sailing = flight.model ? 'model' : 'poster'
  html.dataset.bearing = flight.backwards ? 'back' : 'forward'
  html.style.setProperty('--cross-time', flight.duration + 'ms')

  let active = true,
    layers,
    previous,
    incoming,
    backing,
    view,
    backup
  function mount() {
    if (!active || flight.swapped) return
    flight.swapped = true
    commit()
  }
  function start() {
    if (!active) return
    mount()
    // The WebGL pose and the compositor follow the same clock. The rAF
    // time is also available when the UA doesn't expose pseudo animations.
    const animation = document.getAnimations?.().find((a) => a.animationName === 'bl-depart')
    begin(animation)
  }
  function draw(frame, p, hasModel) {
    if (hasModel) {
      backup?.remove()
      backup = null
      return
    }
    if (!backup) {
      backup = document.createElement('div')
      backup.className = 'bl-flight-image'
      backup.setAttribute('aria-hidden', 'true')
      const image = new Image()
      image.alt = ''
      image.src = '/assets/orbit/hero-s.webp'
      backup.append(image)
      document.body.append(backup)
    }
    const { x, y, size } = frame
    const image = backup.firstChild
    image.style.width = size + 'px'
    image.style.transform =
      'translate3d(' +
      (x - size * 0.5) +
      'px,' +
      (y - size * 0.5) +
      'px,0) rotate(' +
      (flight.quiet ? 0 : flight.dir * Math.sin(Math.PI * p) * -24) +
      'deg)'
  }
  function run() {
    draw(flight.from, 0, flight.model)
    if (document.startViewTransition && !document.hidden) {
      try {
        layers = captureLayers()
        layers.capture(false)
        view = document.startViewTransition(async () => {
          mount()
          // Settle React's layout effects before locating the new artwork.
          await Promise.resolve()
          if (!active) return
          for (const animation of document.getElementById('root').getAnimations?.({ subtree: true }) ?? []) {
            if (['jl-in', 'bk-rise', 'bk-unmask'].includes(animation.animationName)) animation.finish()
          }
          layers.capture(true)
        })
        window.addEventListener('pointerdown', navbarTap, true)
        window.addEventListener('click', navbarTap, true)
        view.ready.then(start, start)
        return
      } catch {
        layers?.remove()
        layers = null
        // A document being restored from history can reject a capture.
      }
    }
    if (!document.hidden) {
      try {
        previous = freezeDeparture()
      } catch {
        previous = null
      }
    }
    mount()
    if (!previous) return start()
    // Let the shared camera establish the destination's sticky layout.
    queueMicrotask(() => {
      if (!active) return
      try {
        incoming = freezeDeparture(true)
        backing = document.createElement('div')
        backing.style.cssText =
          'position:fixed;inset:0;pointer-events:none;background:var(--paper);z-index:46'
        document.body.append(backing)
        incoming.attach()
      } catch {
        backing?.remove()
      }
      previous.attach()
      start()
    })
  }
  function close() {
    active = false
    window.removeEventListener('pointerdown', navbarTap, true)
    window.removeEventListener('click', navbarTap, true)
    view?.skipTransition()
    layers?.remove()
    previous?.remove()
    incoming?.remove()
    backing?.remove()
    backup?.remove()
    html.removeAttribute('data-sailing')
    html.removeAttribute('data-bearing')
    html.style.removeProperty('--cross-time')
  }
  function accelerate() {
    for (const a of document.getAnimations?.() ?? [])
      if (/^bl-(depart|enter|type|image|sky)$/.test(a.animationName)) a.playbackRate = 3
  }
  return { draw, run, close, mount, accelerate }
}
