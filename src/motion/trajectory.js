// Follow the scrollbar without hijacking the native document. Exact exponential
// response is independent of refresh rate. Bound the displacement after a big
// wheel event, a trackpad fling, a link jump or a long frame.
export function follow(value, target, seconds, limit, response = 16) {
  if (!Number.isFinite(value)) return target
  const d = target - value
  if (Math.abs(d) < 0.035) return target
  const dt = Math.min(1 / 30, Math.max(0, seconds))
  const step = Math.abs(d) * -Math.expm1(-response * dt)
  return value + Math.sign(d) * Math.min(step, limit * dt)
}

export function interpolate(track, y) {
  let i = 1
  while (i < track.length - 1 && y > track[i].at) i++
  const a = track[i - 1],
    b = track[i]
  const length = Math.max(1, b.at - a.at)
  const offset = y - a.at
  const p = Math.max(0, Math.min(1, offset / length))
  // Reserve enough of each interval for actual movement. The astronaut
  // follows the prop for a short distance while holding a contact.
  const leave = Math.min(a.pad, 0.155 * length)
  const enter = Math.min(b.pad, a.id < 0 && b.id === 1 ? 0.33 * length : 0.145 * length)
  const f = Math.max(0, Math.min(1, (offset - leave) / (length - leave - enter)))
  const q = f * f * (3 - 2 * f)
  const id = q < 0.025 ? a.id : q > 0.975 ? b.id : -1
  return { a, b, p, q, id }
}
