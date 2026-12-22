import { createReader, readLetter } from './readMail.js'
import { curve } from './timeline.js'

const skies = [
  [218, 203, 255],
  [255, 223, 193],
  [181, 239, 223],
  [194, 218, 255],
  [255, 205, 207],
  [176, 228, 249],
]
// Reserve more space per postcard under a finger than under a mouse wheel.
// Additional reading room is outside this budget for larger text.
export function reviewTrack(unit, count, extra, touch = false) {
  const budget = touch
    ? Math.max(2400, Math.min(4200, 4.2 * unit))
    : Math.max(1900, Math.min(3200, 2.9 * unit))
  const gap = Math.min(460, Math.max(240, 0.42 * unit), budget / Math.max(1, count - 1))
  const step = Math.round(gap) + extra
  return { step, count, hold: step * (count - 1) }
}

// Wind up, send the star across to the quote, stamp it and catch it again.
export function delivery(p) {
  const throwTo = curve((p - 0.11) / 0.34)
  const catchAt = curve((p - 0.56) / 0.44)
  const stamp = throwTo - catchAt
  const hit = curve((p - 0.32) / 0.13) * (1 - curve((p - 0.56) / 0.22))
  const toss = Math.sin(Math.PI * curve(p / 0.45))
  const wrist = -0.17 * Math.sin(Math.PI * curve(p / 0.13)) + 0.35 * toss - 0.11 * Math.sin(Math.PI * catchAt)
  return { stamp, hit, wrist, arc: 4 * stamp * (1 - stamp), returning: p > 0.55 }
}

export function postOffice(section) {
  const tint = skies[0].slice()
  const reader = createReader()
  let index = -1,
    phase = 1,
    direction = 1,
    pending = false,
    sweep = 0
  function select(next) {
    if (index === next) return
    direction = next < index ? -1 : 1
    index = next
    // Finish the throw already in progress instead of teleporting the star
    // when the reader skips rapidly through multiple letters.
    if (phase > 0.05 && phase < 0.88) pending = phase > 0.54
    else phase = 0
  }
  function leave() {
    if (phase < 1) {
      section.style.setProperty('--reaction', '0')
      section.style.setProperty('--imprint', '0')
      phase = 1
      pending = false
    }
    reader.clear()
  }
  function reset() {
    index = -1
    leave()
    phase = 1
    pending = false
  }
  function move(dt, pose, actor, stop, over, mobile, quiet, progress) {
    const star = pose.exhibit
    const mail = reader.step(index, dt, progress, star?.id === 'star' ? star.weight : 0, quiet)
    if (!star || star.id !== 'star' || !mail) return
    if (star.open < 0.65) {
      readLetter(pose, mail, actor, stop, over, mobile)
      return
    }
    if (phase < 1) {
      phase = Math.min(1, phase + Math.min(0.064, dt) / (quiet ? 0.88 : 1.15))
      if (phase === 1 && pending) {
        phase = 0
        pending = false
      }
    }
    const { stamp, hit, wrist, arc, returning } = delivery(phase)
    const response = 1 - Math.exp(-dt * 7)
    const pos = index + progress - 0.5
    sweep += (pos - sweep) * response
    const scale = quiet ? 0.29 : 1
    const wave = quiet ? 0 : Math.sin((sweep + 0.25) * 1.6)
    const reach = stamp * star.weight
    const small = actor.size < 95
    const canLand = !small && stop.sealY - over > stop.ceiling
    if (canLand && !quiet && stamp > 0) {
      star.post = {
        reach,
        arc,
        returning,
        direction,
        x: (stop.sealX - actor.x) / actor.size,
        y: (stop.sealY - over - actor.y) / actor.size,
        size: stop.diameter / actor.size,
        mobile,
      }
    }
    star.lift += wrist * scale
    star.flash += hit * 0.63 + 0.46 * Math.max(0, wrist)
    star.turn += wave * 0.26
    star.pop += wave * 0.04 + hit * (quiet ? 0.12 : 0)
    pose.look += 0.34 * reach
    pose.yaw += 0.27 * reach * scale
    pose.roll += (-0.23 * wrist + 0.093 * wave) * scale
    pose.lookY += ((mobile ? 0.44 : -0.61) * reach - 0.4 * arc) * scale
    pose.bank += wrist * 0.29 * scale
    readLetter(pose, mail, actor, stop, over, mobile)
    section.style.setProperty('--reaction', hit.toFixed(3))
    section.style.setProperty('--imprint', (quiet ? hit : 0).toFixed(3))
    // The orbit is designed for a five-step arc. Swing back for later cards.
    const orbit = 2.5 * (1 - Math.cos((sweep * Math.PI) / 5))
    section.style.setProperty('--mail-phase', (quiet ? 0 : orbit).toFixed(3))
  }
  function light(dt) {
    const target = skies[index % skies.length] || skies[0]
    for (let k = 0; k < 3; k++) tint[k] += (target[k] - tint[k]) * (1 - Math.exp(-dt * 5))
    return tint
  }
  return { select, reset, move, light, leave }
}
