import { curve } from './timeline.js'
import { clients } from '../components/clients.js'

const tau = 2 * Math.PI
export const stepAngle = tau / clients.length
export const catchAngle = 0.278
export const hold = 1.64
export const pass = 1.36
const cycle = hold + pass
const mix = (a, b, t) => a + (b - a) * t

// Advance one physical slot at a time. A manual tap can complete a
// hand-off even when the visitor has stopped automatic rotation.
export function newRotation() {
  return { current: 0, age: 0, manual: 0, enter: 0 }
}
export function advanceBrands(state, dt, weight, paused, quiet, held = false) {
  const elapsed = Math.min(dt, 0.12)
  if (weight < 0.001) {
    state.enter = 0
    return null
  }
  state.enter = Math.min(1, state.enter + elapsed / 0.67)
  // Keep the exact badge under a finger or focus ring, even halfway through
  // a throw. The pause button still settles the highlighted brand in the palm.
  const step = held ? 0 : elapsed
  if (state.manual) state.age = Math.max(state.age, hold) + step * 1.74
  else if (!paused) state.age += step * (quiet ? 0.78 : 1)
  else if (state.age >= hold + pass / 2) state.age += step * 1.45
  else if (state.age > hold - 0.22) state.age = Math.max(hold - 0.22, state.age - step * 1.45)
  if (state.age >= cycle) {
    state.current = (state.current + 1) % clients.length
    state.age -= cycle
    if (state.manual) state.manual--
  }
  const fraction = curve((state.age - hold) / pass)
  const swing = quiet ? 0.45 : 1
  const release = Math.sin(Math.PI * curve((state.age - hold + 0.22) / 0.82)) * swing
  const receive = Math.sin(Math.PI * curve((state.age - hold - 0.51) / 0.84)) * swing
  const rise = curve(state.enter)
  return {
    position: state.current + fraction,
    index: (state.current + Math.round(fraction)) % clients.length,
    weight,
    open: weight * rise,
    quiet,
    lift: 0.27 * release - 0.21 * receive - 0.18 * (1 - rise),
    flick: release,
    drop: receive,
    phase: fraction,
  }
}

// Express the orbit on the pilot's camera plane. Objects recede behind
// the helmet on the upper arc and cross in front of the glove on approach.
export function pathAt(angle) {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  return { x: 0.516 * c, y: 0.545 * s + 0.002, z: 0.12 - 2.22 * s + 0.58 * c }
}

export function brandPoint(j, show, hand) {
  const delta = (show.position - j) * stepAngle
  const angle = catchAngle + delta
  const p = pathAt(angle)
  const distance = Math.abs(Math.atan2(Math.sin(delta), Math.cos(delta))) / stepAngle
  const near = 1 - curve(distance / 0.89)
  const grip = 1 - curve(distance / 0.55)
  const scale = 0.098 - 0.008 * Math.sin(angle) + 0.071 * near
  const palmY = Math.min(0.215, Math.max(0.094, hand.y + 0.218))
  const palmX = Math.min(0.465, Math.max(0.443, hand.x + 0.073))
  return {
    x: mix(p.x, palmX, grip),
    y: mix(p.y, palmY, grip),
    z: mix(p.z, Math.max(0.32, hand.z + 0.11), grip),
    near,
    scale,
    angle,
  }
}

export function brandControls(listen, state = newRotation()) {
  const links = [...document.querySelectorAll('a[data-brand-hit]')]
  const next = document.querySelector('.orbit-next')
  const pause = document.querySelector('.orbit-pause')
  const label = document.querySelector('.current-brand')
  const targets = label ? [...links, label] : links
  let pointed
  // A stationary cursor should not stop autoplay as a badge passes beneath it.
  // Pause on actual pointer intent, and let native touch scrolling cancel it.
  for (const target of targets) {
    const pin = () => {
      pointed = target
    }
    const release = () => {
      if (pointed === target) pointed = null
    }
    listen(target, 'pointermove', pin)
    listen(target, 'pointerdown', pin)
    listen(target, 'pointerleave', release)
    listen(target, 'pointercancel', release)
    listen(target, 'pointerup', (event) => {
      if (event.pointerType !== 'mouse') release()
    })
  }
  if (next)
    listen(next, 'click', () => {
      const pending = state.age > hold + pass / 2 ? 1 : 0
      state.manual = Math.min(2, Math.max(state.manual, pending) + 1)
    })
  let index = -1
  return (dt, weight, quiet) => {
    const held = weight > 0 && (!!pointed || targets.includes(document.activeElement))
    const show = advanceBrands(
      state,
      dt,
      weight,
      pause ? pause.dataset.paused === 'true' : quiet,
      quiet,
      held,
    )
    if (!show) {
      pointed = null
      return null
    }
    show.links = links
    if (label && index !== show.index) {
      index = show.index
      label.textContent = clients[index].name
      if (links[index]) label.setAttribute('href', links[index].getAttribute('href'))
    }
    if (label) label.style.opacity = held ? '1' : (1 - 0.8 * Math.sin(Math.PI * show.phase) ** 4).toFixed(2)
    return show
  }
}
