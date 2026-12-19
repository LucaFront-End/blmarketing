import { curve } from './timeline.js'

const mix = (a, b, u) => a + (b - a) * u
const segment = (t, a, b) => curve((t - a) / (b - a))

// One clock drives the paper, the pinch, the helmet and the gaze. Only the
// newest request survives a fast trackpad flick. No timers or scroll locks.
export function createReader() {
  let current = -1,
    old = -1,
    age = 0,
    direction = 1,
    skim = 0,
    lastLift = 0,
    scan = 0,
    lastScan = 0
  function clear() {
    current = old = -1
    age = skim = lastLift = scan = lastScan = 0
    direction = 1
  }
  function step(index, dt, progress, weight, quiet) {
    if (weight < 0.005 || index < 0) {
      clear()
      return null
    }
    if (current === -1) {
      current = index
      age = 0.215
    } else if (index !== current) {
      if (age < 0.32) current = index
      else if (age >= 0.75) {
        direction = index > current ? 1 : -1
        old = current
        current = index
        lastLift = segment(age, 0.62, 0.98)
        lastScan = scan
        age = 0
      }
    }
    const fast = index !== current ? 2.4 : 1
    age += Math.min(dt, 0.08) * fast * (quiet ? 1.32 : 1)
    skim = mix(skim, progress, 1 - Math.exp(-dt * 8))
    const depart = segment(age, 0.17, 0.71)
    const catchUp = segment(age, 0.215, 0.65)
    const lift = segment(age, 0.62, 0.98)
    const close = segment(age, 0.585, 0.72)
    const open = old === -1 ? 1 : segment(age, 0.012, 0.155)
    const passing = old !== -1 && age < 0.71
    // Release the last piece of mail when moving on to Plans, too.
    const leave = 1 - weight
    const grip = (1 - open + close) * segment(weight, 0.74, 0.97)
    const up = passing && age < 0.32 ? lastLift * (1 - segment(age, 0.015, 0.305)) : lift
    const read = up * weight
    const scanTime = Math.max(0, age - 0.78)
    const line = (scanTime / 1.28 + skim * 0.42) % 1
    const sweep = segment(line, 0.015, 0.78) - segment(line, 0.79, 0.99)
    scan = mix(lastScan, quiet ? (skim - 0.5) * 0.75 : sweep * 2 - 1, segment(age, 0, 0.38))
    const tilt = quiet ? 0.16 : 1
    return {
      index: current,
      old: passing ? old : -1,
      age,
      direction,
      quiet,
      weight,
      grip,
      lift: up,
      release: depart,
      arrive: catchUp,
      read,
      exit: segment(leave, 0.19, 1),
      scan,
      skim,
      tilt,
      // Hold both gloves out to receive the sheet. Curl only after it is seated.
      reach: (1 - 0.32 * open * (1 - segment(age, 0.265, 0.55))) * segment(weight, 0.32, 0.91),
      nod: Math.sin(Math.PI * segment(age, 0.74, 1.32)) * tilt,
      flip: Math.sin(Math.PI * segment(age, 0.055, 0.48)) * tilt,
      blink: Math.sin(Math.PI * segment(age, 0.59, 0.76)),
    }
  }
  return { clear, step }
}

export function readLetter(pose, mail, actor, stop, over, mobile) {
  const { weight, read, scan, nod, flip, blink, tilt, skim, direction } = mail
  const now = pose.time
  const drift = Math.sin(now * 1.56) * tilt
  // The hands solve in pilot space. The paper starts at the visible edge
  // of the full-size letter independently of the pilot's current tilt.
  mail.mobile = mobile
  mail.sourceX = (stop.paperX - actor.x) / actor.size
  mail.sourceY = (stop.paperY - over - actor.y) / actor.size
  pose.mail = mail
  pose.yaw = mix(pose.yaw, 0.43 - 0.11 * read + 0.046 * drift - 0.18 * flip * direction, weight)
  pose.look = mix(pose.look, 0.78 * (1 - read) + read * (0.48 * scan - 0.34) - 0.8 * flip * direction, weight)
  pose.lookY = mix(pose.lookY, 0.52 + 0.83 * read + 0.32 * nod + 0.09 * drift + 0.15 * (skim - 0.5), weight)
  pose.turn -= 0.055 * scan * read
  pose.roll = mix(pose.roll, 0.065 + 0.037 * drift + 0.16 * flip * direction, weight)
  pose.tilt = mix(pose.tilt, 0.035 + 0.08 * read + 0.058 * nod, weight)
  pose.blink *= 1 - 0.84 * blink * weight
  pose.exhibit.reading = weight
}
