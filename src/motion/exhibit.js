import { curve } from './timeline.js'
const mix = (a, b, p) => a + (b - a) * p
const colors = {
  satellite: [184, 223, 255],
  rocket: [182, 239, 217],
  system: [211, 207, 255],
  cinema: [253, 221, 171],
  star: [224, 214, 255],
  cho: [255, 218, 209],
  vel: [199, 233, 218],
  gao: [255, 209, 163],
  rut: [183, 215, 255],
}

// Keep the glove in the remaining space between the sticky header and
// the four choices as a short phone scrolls through the project copy.
export function fitExhibit(pt, shifted) {
  const bottom = shifted + pt.size * 0.45
  const size = Math.max(0, Math.min(pt.size, (bottom - pt.ceiling) / 0.9))
  return { x: pt.x + (pt.size - size) * 0.155, y: bottom - size * 0.45, size: Math.max(1, size) }
}

export function burn(age, quiet = false) {
  if (quiet) return 0
  const cycle = age % 12.8
  if (cycle < 1.68 || cycle > 5.22) return 0
  return curve((cycle - 1.68) / 3.54)
}
export function newExhibit() {
  return {
    shown: null,
    wanted: 'cho',
    elapsed: 0,
    age: 0,
    open: 0,
    exit: 0,
    tint: [...colors.cho],
    target: 0,
    tilt: 0,
    scrollTurn: 0,
    view: 0,
    rotation: 0,
    angle: 0,
    dragging: false,
  }
}

// Capture only horizontal movement. Vertical swipes still belong to the page.
export function bindExhibit(button, state, listen) {
  let start = null,
    blockTap = false
  listen(button, 'pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary) return
    blockTap = false
    start = { id: e.pointerId, x: e.clientX, y: e.clientY, initial: state.angle, width: button.clientWidth }
    button.setPointerCapture(e.pointerId)
  })
  listen(button, 'pointermove', (e) => {
    if (!e.isPrimary) return
    if (!start) {
      if (e.pointerType === 'mouse') state.target = (e.offsetX / button.clientWidth - 0.5) * 1.14
      return
    }
    if (start.id !== e.pointerId) return
    const delta = e.clientX - start.x
    if (!state.dragging && (Math.abs(delta) < 7 || Math.abs(delta) < Math.abs(e.clientY - start.y))) return
    blockTap = state.dragging = true
    state.rotation = start.initial + (delta / Math.max(130, start.width * 0.65)) * Math.PI * 2
  })
  const release = (e) => {
    if (start?.id !== e.pointerId) return
    start = null
    state.dragging = false
    state.rotation = Math.round(state.rotation / (2 * Math.PI)) * 2 * Math.PI
  }
  listen(button, 'lostpointercapture', release)
  listen(button, 'pointercancel', release)
  listen(button, 'pointerup', release)
  listen(button, 'pointerleave', () => {
    state.target = 0
  })
  listen(
    button,
    'click',
    (e) => {
      if (blockTap && e.detail > 0) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
      blockTap = false
    },
    { capture: true },
  )
}

// A single reusable stage folds the current miniature into the glove before
// launching the next. Rapid changes replace the pending choice, not the pose.
export function updateExhibit(state, choice, weight, dt, quiet) {
  const step = Math.min(0.12, dt)
  if (weight <= 0.001) {
    if (!state.shown && state.rest === choice) return null
    state.rest = choice
    state.shown = null
    state.elapsed = 0
    state.open = state.age = state.exit = state.tilt = 0
    state.target = state.scrollTurn = state.view = 0
    state.angle = state.rotation = 0
    if (choice !== 'cinema' && choice !== 'star') state.tint = [...colors[choice]]
    return null
  }
  if (!state.shown) state.shown = choice
  const pending = state.shown !== choice
  if (pending) {
    state.exit = Math.min(1, state.exit + step / (quiet ? 0.14 : 0.2))
    if (state.exit >= 1) {
      state.shown = choice
      state.age = state.exit = 0
      state.elapsed = 0
    }
  } else state.exit = Math.max(0, state.exit - step / 0.12)
  state.age = Math.min(1, state.age + step / (quiet ? 0.64 : 0.94))
  state.elapsed = (state.elapsed || 0) + step
  const u = state.age
  const rise = curve((u - 0.025) / 0.54)
  const spring = Math.sin(Math.PI * curve((u - 0.17) / 0.69))
  const dip = curve(state.exit)
  const spark = Math.sin(Math.PI * curve(u / 0.59))
  const response = 1 - Math.exp(-dt * 6.7)
  if (choice !== 'cinema' && choice !== 'star')
    for (let k = 0; k < 3; k++) state.tint[k] = mix(state.tint[k], colors[choice][k], response)
  state.tilt = mix(state.tilt, state.target, 1 - Math.exp(-dt * 9))
  state.scrollTurn = mix(state.scrollTurn, quiet ? 0 : state.view, 1 - Math.exp(-dt * 9))
  state.angle = mix(state.angle, state.rotation, 1 - Math.exp(-dt * (state.dragging ? 32 : 7)))
  state.open = weight * (1 - dip) * rise
  return {
    id: state.shown,
    elapsed: state.elapsed,
    weight,
    open: state.open,
    quiet,
    pop: (spring * 0.32 - dip * 0.14) * (quiet ? 0.42 : 1),
    turn:
      (1 - curve(u / 0.79)) * (quiet ? -0.63 : -3.26) +
      dip * (quiet ? 0.22 : 1.12) +
      state.tilt +
      state.scrollTurn +
      state.angle,
    lift: (spring * 0.24 - 0.14 * dip - 0.14 * (1 - rise)) * (quiet ? 0.58 : 1),
    flash: weight * spark,
    blink: 1 - 0.92 * Math.sin(Math.PI * curve((u - 0.16) / 0.18)),
  }
}
