// The camera catches up with the pilot at mid-flight. Match position and
// velocity there and preserve both measured landing poses exactly.
const clamp = (v) => Math.min(1, Math.max(0, v))
export const ease = (v) => clamp(v) ** 2 * (3 - 2 * clamp(v))
const mix = (a, b, t) => a + (b - a) * t
const angle = (r) => Math.atan2(Math.sin(r || 0), Math.cos(r || 0))
const neutral = {
  yaw: 0,
  roll: 0.213,
  tilt: 0,
  look: 0,
  lookY: 0,
  reach: 0,
  bank: 0,
  greet: 0,
  tiltHand: 0,
  blink: 1,
  energy: 0,
  drift: 0,
  turn: 0,
  wake: 0,
}
export const pivot = 0.5

export function frameCopy(frame) {
  const pose = { ...frame.pose }
  for (const key of ['move', 'call', 'exhibit', 'brands', 'mail']) if (pose[key]) pose[key] = { ...pose[key] }
  const take = { ...frame.take }
  pose.task = take
  return { ...frame, pose, take }
}

// Bank into the arriving page even when leaving a right-hand scene.
export const bearing = (backwards) => (backwards ? -1 : 1)

export function resting(w, h, side = 1) {
  const size = Math.min(w * 0.28, h * 0.21, 200)
  return {
    x: side === 1 ? w - size * 0.54 : size * 0.54,
    y: h - size * 0.57,
    size,
    take: { index: -1, approach: 0 },
    t: 0,
    pose: { yaw: -side * 0.28, look: -side * 0.45 },
  }
}

function gesture(source, u, p, dir, time, quiet, flip) {
  const a = source.pose,
    weight = 1 - u
  const d = dir * (quiet ? 0.14 : 1)
  const mid = {
    yaw: 0.18 + 0.68 * d,
    roll: -0.39 * d,
    tilt: -0.16,
    look: 0.91 * d,
    lookY: -0.14 + (p - 0.45) * 1.5,
    bank: 0.59 * d,
    energy: quiet ? 0.06 : 0.88,
    turn: d * 0.52,
    drift: 0.06,
  }
  const pose = { time }
  for (const key of Object.keys(neutral)) pose[key] = mix(a[key] ?? neutral[key], mid[key] ?? neutral[key], u)
  pose.spin = angle(a.spin) * weight
  const take = { ...source.take },
    hold = ease((weight - 0.16) / 0.84)
  for (const key of ['approach', 'grasp', 'lift', 'use', 'flash', 'impulse', 'key'])
    take[key] = (take[key] || 0) * hold
  pose.task = take
  if (hold > 0) {
    for (const key of ['exhibit', 'brands']) if (a[key]) pose[key] = { ...a[key], open: a[key].open * hold }
    if (pose.exhibit?.post) pose.exhibit.post = { ...pose.exhibit.post, fade: hold }
    if (a.mail)
      pose.mail = {
        ...a.mail,
        weight: a.mail.weight * hold,
        exit: mix(a.mail.exit, 1, 1 - hold),
        grip: a.mail.grip * hold ** 4,
        reach: a.mail.reach * hold,
      }
    if (a.call) pose.call = { ...a.call, weight: a.call.weight * hold }
  }
  const move = a.move || {}
  const tumble = flip && !quiet
  if (tumble) pose.spin += dir * Math.PI * 2 * ease((p - 0.17) / 0.58)
  pose.move = {
    axis: move.axis,
    turn: angle(move.turn) * weight,
    tuck: mix(move.tuck || 0, tumble ? 0.63 : 0.21, u),
    air: mix(move.air || 0, quiet ? 0 : 1, u),
    pace: mix(move.pace || 0, d, u),
    trail: mix(move.trail || 0, 0.72, u),
    loop: move.loop,
  }
  return { pose, take }
}

export function passage(from, to, p, w, h, dir, quiet, flip = false) {
  if (p <= 0) return from
  if (p >= 1) return to
  const out = p < pivot,
    source = out ? from : to
  const local = out ? p / pivot : (1 - p) / (1 - pivot)
  const u = ease(local)
  const tangent = (out ? -pivot : 1 - pivot) * local ** 2 * (1 - local)
  const flyBy = Math.min(w * (w < 760 ? 0.88 : 0.49), h * 0.71)
  const middle = quiet ? Math.min(flyBy, from.size) : flyBy
  const size = mix(source.size, middle, u)
  const x = mix(source.x, w * 0.5, u) + tangent * Math.min(w, h * 1.9) * dir * (quiet ? 0.13 : 0.58)
  const y = mix(source.y, h * (quiet ? 0.51 : 0.475), u) + tangent * h * (quiet ? 0 : 0.29)
  const clock = (from.pose.time || 0) + p * (quiet ? 0 : 1.14)
  const t = out ? clock : mix(to.pose.time || 0, clock, u)
  const { pose, take } = gesture(source, u, p, dir, t, quiet, flip)
  return { x, y, size, t, pose, take, still: false, lens: ease(take.approach * 1.45) }
}
