import { curve } from './timeline.js'

const { PI, sin, cos, abs, min, max, exp } = Math
const clamp = (x, a, b) => max(a, min(b, x))
const mix = (a, b, u) => a + (b - a) * u
const TAU = 2 * PI
const bell = (p, a, b) => sin(PI * clamp((p - a) / (b - a), 0, 1)) ** 2

// Choose the axis in camera space. A fixed axis per crossing makes the
// return trip retrace the turn, even after a reversal at the apex.
const roll = [0.21, -0.34, 0.917]
const loop = [0.878, -0.23, 0.42]
export function axisFor(lo, hi) {
  if (hi !== lo + 1) return null
  if (lo === 0) return roll
  if (lo === 5) return loop
  return null
}

export function newGlide() {
  return { cursor: NaN, speed: 0, jump: null }
}

// Integrate the velocity independently of the browser's wheel event cadence.
// A trackpad reversal brakes the existing motion before changing direction.
export function advance(g, wanted, initial, last, dt, quiet = false) {
  if (!Number.isFinite(g.cursor)) g.cursor = initial
  const start = g.cursor
  const stop = Math.round(start),
    dest = Math.round(wanted)
  if (!g.jump && abs(start - stop) < 0.042 && abs(dest - stop) > 1 && abs(wanted - start) > 1.55) {
    g.jump = { from: stop, to: dest, phase: 0 }
    g.speed = 0
  }
  if (g.jump) {
    const j = g.jump
    j.phase = min(1, j.phase + min(0.29, dt) / 1.15)
    g.cursor = mix(j.from, j.to, j.phase)
    if (j.phase === 1) g.jump = null
    return { lo: j.from, hi: j.to, p: j.phase, pace: Math.sign(j.to - j.from) }
  }
  const startLeg = clamp(Math.floor(start), 0, last - 1)
  const onTurn = axisFor(startLeg, startLeg + 1) || axisFor(Math.floor(wanted), Math.floor(wanted) + 1)
  const elapsed = min(dt, onTurn ? 0.273 : 0.42)
  const steps = max(1, Math.ceil(elapsed * 120))
  const h = elapsed / steps
  for (let k = 0; k < steps; k++) {
    const difference = wanted - g.cursor
    const gap = abs(difference)
    const leg = clamp(Math.floor(g.cursor + (difference < 0 ? -1e-8 : 0)), 0, last - 1)
    const acrobatic = axisFor(leg, leg + 1)
    const hurry = clamp((gap - 1.01) * 1.75, 0, 1)
    const limit = acrobatic ? (quiet ? 0.595 : 0.69) + 0.32 * hurry : 0.974 + 0.88 * hurry
    const target = clamp(difference * 9.5, -limit, limit)
    const tau = mix(0.042, 0.089, curve(gap / 0.23))
    g.speed = mix(g.speed, target, 1 - exp(-h / tau))
    const before = g.cursor
    g.cursor = clamp(g.cursor + h * g.speed, 0, last)
    // A large flick may cross an entire waypoint between two drawn frames.
    // Finish the current turn there before taking the shortcut on the next frame.
    if (gap > 1.55 && Math.floor(before) !== Math.floor(g.cursor) && !Number.isInteger(before)) {
      g.cursor = Math.round(g.cursor)
      g.speed = 0
      break
    }
    if (gap < 0.00008 && abs(g.speed) < 0.002) {
      g.cursor = wanted
      g.speed = 0
      break
    }
  }
  const lo = clamp(Math.floor(g.cursor), 0, last - 1)
  return { lo, hi: lo + 1, p: clamp(g.cursor - lo, 0, 1), pace: clamp(g.speed, -1, 1) }
}

// Motion at the hands leads the hips. The feet and the pack keep
// moving a little longer as the pilot opens up again to brake.
export function maneuver(lo, hi, p, pace) {
  const axis = axisFor(lo, hi)
  const d = abs(p - 0.5)
  const air = curve((0.436 - d) / 0.27)
  const phase = curve((p - 0.088) / 0.824)
  const turn = axis ? TAU * phase - 0.082 * bell(p, 0, 0.15) + 0.082 * bell(p, 0.85, 1) : 0
  const tuck = axis ? bell(p, 0.123, 0.877) : 0
  const trail = axis ? bell(p - pace * 0.058, 0.12, 0.88) : 0
  return { axis, turn, tuck, trail, air, pace, loop: axis === loop }
}

// Low-frequency drift in three directions. Apply after layout and arrival
// detection to keep the text and mouse targets completely still.
export function floatOffset(t, span, air, home, tool, quiet = false) {
  const free = (1 - 0.74 * air) * (1 - 0.64 * tool) * (quiet ? 0.36 : 1)
  const amp = min(span, 680) * free
  const sway = sin(t * 0.69) * 0.69 + sin(1.27 * t + 0.34) * 0.31
  const rise = sin(t * 0.93 + 0.38) * 0.76 + sin(t * 0.46) * 0.24
  return {
    x: amp * (home ? 0.009 : 0.014) * sway,
    y: -amp * (home ? 0.021 : 0.023) * rise,
    scale: 1 + 0.012 * free * sin(0.63 * t - 0.46),
    roll: 0.068 * free * sin(0.754 * t - 0.81),
    yaw: (home ? 0.155 : 0.12) * free * sin(0.81 * t + 0.24),
    tilt: 0.081 * free * cos(0.88 * t + 0.72),
  }
}

// Per-leg waypoints describe a smooth arc through a point above or below
// center. A foreshortened approach alternates with a pass near the lens.
const height = [0.47, 0.6, 0.42, 0.59, 0.46, 0.54, 0.57, 0.41, 0.56, 0.47]
const depth = [1.13, 0.89, 1.09, 0.87, 1.01, 1.21, 0.91, 0.98, 1.07, 0.95]
export function arcPoint(from, to, lo, hi, q, w, h, mobile, quiet = false) {
  const a = sin(PI * q)
  const crest = a * a
  const leg = hi === lo + 1 ? lo : -1
  const sign = lo % 2 === 0 ? -1 : 1
  const cx = mix(from.x, to.x, q),
    cy = mix(from.y, to.y, q)
  const base = mix(from.size, to.size, q)
  const cameraScale = min(w * (mobile ? 0.978 : 0.563), h * (mobile ? 0.605 : 0.79))
  const cameraFloor = min(w * (mobile ? 0.82 : 0.41), h * 0.605)
  const close = clamp(base * (depth[leg] ?? 1), cameraFloor, cameraScale)
  const size = mix(base, close, mix(crest, a, curve((cameraFloor - base) / (0.4 * cameraFloor))))
  const swing = (mobile ? 0.078 : 0.038) * sign * (quiet ? 0.49 : 1)
  const across = mix(cx, w * (0.5 + swing), crest * (mobile ? 0.94 : 0.53))
  const through = mix(cy, h * (height[leg] ?? 0.5), a * (quiet ? 0.78 : 1))
  const margin = min(0.485 * w, 0.45 * size)
  const ceiling = min(h * 0.495, max(h * 0.12, 68) + size * 0.41)
  const ground = max(0.51 * h, h - 0.46 * size)
  return {
    x: mix(across, clamp(across, margin, w - margin), curve(a * 2.1)),
    y: mix(through, clamp(through, ceiling, ground), curve(a * 1.8)),
    size,
  }
}
