import { follow } from './trajectory.js'
import { projectAt } from './projectRail.js'

const clamp = (x) => Math.min(1, Math.max(0, x))
export function curve(x) {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
// The native scroll distance includes any extra space the copy needs.
export function readRail(stops, pixels) {
  let index = 0
  while (index + 1 < stops.length && pixels >= stops[index + 1].at) index++
  const here = stops[index],
    next = stops[index + 1]
  const shift = here.hold
    ? projectAt(here, pixels).shift
    : Math.min(here.extra, Math.max(0, pixels - here.at))
  const departure = here.at + here.extra + (here.hold || 0)
  const phase = next ? clamp((pixels - departure) / Math.max(1, next.at - departure)) : 0
  return { index, shift, phase }
}
export function transition(phase, touch = false) {
  const p = clamp(phase),
    d = Math.min(p, 1 - p)
  const travel = curve((p - 0.135) / 0.73)
  return {
    travel,
    words: 1 - (touch ? curve((d - 0.09) / 0.245) : curve((d - 0.026) / 0.143)),
    detail: 1 - (touch ? curve((d - 0.06) / 0.215) : curve((d - 0.005) / 0.105)),
    scale: 1 + 0.148 * Math.sin(Math.PI * travel),
    turn: curve((p - 0.075) / 0.85),
    proximity: 1 - curve((d - 0.075) / 0.249),
  }
}
// A mouse wheel may pause halfway down a leg. Resume from the pose that
// actually landed, so the next wheel notch doesn't replay the departure.
export function resumeProgress(phase, restPhase) {
  const low = restPhase < 0.5 ? Math.max(0.122, restPhase) : 0.122
  const high = restPhase >= 0.5 ? Math.min(0.878, restPhase) : 0.878
  return curve((phase - low) / (high - low))
}

// Only update the numerical simulation in substeps. CSS, the rig, and WebGL
// are evaluated once per displayed frame, even after a missed frame.
export const maxElapsed = 0.48
export function frameSlices(dt) {
  return Math.max(1, Math.ceil(Math.min(maxElapsed, dt) * 30))
}
export function followElapsed(value, target, dt, limit, response) {
  const n = frameSlices(dt)
  for (let i = 0; i < n; i++) value = follow(value, target, dt / n, limit, response)
  return value
}
