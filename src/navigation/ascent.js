import { ease } from './arc.js'
import { pickupState } from '../motion/performance.js'

const mix = (a, b, f) => a + (b - a) * f
const step = (p, a, b) => ease((p - a) / (b - a))
const pulse = (p, a, b) => Math.sin(Math.PI * step(p, a, b))
const angle = (r) => Math.atan2(Math.sin(r || 0), Math.cos(r || 0))
const joints = ['yaw', 'roll', 'lookY', 'look', 'tilt', 'bank', 'energy', 'drift', 'reach', 'tiltHand', 'turn', 'greet', 'blink']

// The first and last bit of scroll are in viewport units. Long pages spend
// the same time in the fast part of the climb as a short case study.
export function ascentScroll(p, start, h) {
  if (p <= 0.13) return start
  if (p >= 0.75) return 0
  const near = Math.min(start / 3, h * 0.38)
  return near * (1 - step(p, 0.13, 0.41))
    + (start - near * 2) * (1 - step(p, 0.32, 0.64))
    + near * (1 - step(p, 0.55, 0.75))
}

export function burnProfile(p) {
  return {
    thrust: step(p, 0.044, 0.178) * (1 - step(p, 0.55, 0.79)),
    boost: step(p, 0.005, 0.24) * (1 - step(p, 0.59, 0.86)),
    speed: step(p, 0.12, 0.42) * (1 - step(p, 0.57, 0.86)),
    sky: step(p, 0.165, 0.32) * (1 - step(p, 0.64, 0.835)),
  }
}

// Use the measured departure and destination poses. The shared WebGL camera
// overtakes the pilot after ignition, then falls in behind the hero camera.
export function ascentFrame(from, to, p, w, h, duration, quiet = false) {
  if (p <= 0) return from
  if (p >= 1) return to
  const { thrust, boost, speed } = burnProfile(p)
  const lift = step(p, 0.115, 0.48)
  const dock = step(p, 0.68, 0.992)
  const crouch = pulse(p, 0, 0.185)
  const kick = pulse(p, 0.113, 0.415)
  const bank = (quiet ? 0.27 : 1) * Math.sin(Math.PI * 2 * step(p, 0.12, 0.8))
  const turn = step(p, 0.323, 0.692)
  const close = Math.min(w * 0.82, h * 0.57, 635) * (quiet ? 0.83 : 1)
  const swell = quiet ? 0 : pulse(p, 0.31, 0.77)
  const center = quiet ? w * 0.56 : w * (0.51 + 0.04 * Math.cos(2 * Math.PI * lift)) + close * 0.135 * bank
  const x = mix(mix(from.x, center, lift), to.x, dock)
  const margin = Math.min(76, h * 0.095)
  const rise = Math.max(0, Math.min(h * (quiet ? 0.078 : 0.162), from.y - from.size * 0.46 - margin))
  const base = mix(from.y, h * 0.408, lift) + crouch * from.size * 0.095 - kick * rise
  const y = mix(base - close * 0.029 * swell, to.y, dock) + pulse(p, 0.83, 1) * to.size * 0.028
  const size = mix(mix(from.size * (1 - crouch * 0.068), close, lift) * (1 + 0.12 * swell), to.size, dock)
  const source = p < 0.5 ? from : to
  const free = p < 0.5 ? step(p, 0, 0.23) : 1 - dock
  const clock = (from.pose.time || 0) + p * duration / 1000
  const take = pickupState()
  const pose = {
    task: take,
    time: mix(clock, to.pose.time ?? clock, dock),
    boost,
    thrust,
    yaw: 0.66 - 0.28 * bank,
    roll: 0.23 * bank - 0.13 * speed,
    lookY: -0.78 + turn * 0.32,
    look: -0.44 * bank,
    tilt: -0.125,
    bank: 0.36 * bank,
    energy: 0.93,
    drift: -0.095,
    reach: 0,
    tiltHand: 0,
    turn: 0,
    greet: 0,
    blink: 1,
  }
  for (const key of joints) {
    pose[key] = mix(source.pose[key] ?? (key === 'blink' ? 1 : 0), pose[key], free)
  }
  pose.spin = (quiet ? 0 : turn * Math.PI * 2) + angle(source.pose.spin) * (1 - free)
  // Keep an internal page's hero prop attached as control returns to its director.
  if (dock > 0) {
    Object.assign(take, to.take)
    for (const key of ['approach', 'grasp', 'lift', 'use', 'flash', 'impulse', 'key']) take[key] *= dock
    for (const key of ['exhibit', 'brands', 'call', 'mail']) {
      const prop = to.pose[key]
      if (prop) pose[key] = { ...prop, weight: (prop.weight ?? 1) * dock, open: (prop.open ?? 1) * dock }
    }
    pose.greet += 0.48 * pulse(p, 0.72, 0.97)
  }
  return { x, y, size, pose, take, lens: (to.lens || 0) * dock, t: pose.time, still: false }
}
