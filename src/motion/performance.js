// Reversible choreography in scroll space. Ease the stages separately so
// the shoulders lead the wrist, the hand closes before lifting and opens last.
const ease = (x) => {
  const u = Math.max(0, Math.min(1, x))
  return u * u * (3 - 2 * u)
}
export function pickupState() {
  return { index: -1, approach: 0, grasp: 0, lift: 0, use: 0, age: 0, impulse: 0, flash: 0, key: 0 }
}
export function direct(take, index, proximity, dt, now, still = false) {
  if (still) {
    Object.assign(take, pickupState())
    return
  }
  if (index !== take.index && take.approach < 0.058) {
    Object.assign(take, pickupState())
    take.index = index
  }
  const p = index === take.index && index >= 0 ? proximity : 0
  const travel = (start, end) => ease((p - start) / (end - start))
  const move = (key, value, rate) => {
    take[key] += (value - take[key]) * -Math.expm1(-Math.min(0.045, dt) * rate)
    if (Math.abs(take[key] - value) < 0.0005) take[key] = value
  }
  move('approach', Math.max(travel(0.035, 0.68), take.grasp * 0.9), p > 0.5 ? 17 : 15)
  move('grasp', Math.max(travel(0.45, 0.84), 0.73 * take.lift), 17)
  move('lift', travel(0.64, 0.98) * ease(take.grasp / 0.9), 11)
  move('use', travel(0.76, 0.96) * ease((take.lift - 0.42) / 0.5), 14)
  if (take.use < 0.02) take.age = 0
  else take.age += dt
  const a = take.age
  const shutter = ((a + 1.17) % 3.05) - 1.56
  take.flash = take.use * Math.exp(-Math.pow(shutter / 0.125, 2))
  take.key = take.use * (0.5 + 0.5 * Math.cos(now * 14)) ** 2
  take.impulse =
    take.use *
    (index === 1 ? Math.sin(a * 11) * 0.56 + Math.sin(a * 18) * 0.28 : index === 2 ? take.key : take.flash)
  return take
}
