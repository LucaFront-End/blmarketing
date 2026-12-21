import { pickupState } from './performance.js'
import { curve } from './timeline.js'

// The home dock is inside a translated chapter. Its center is measured once
// per layout, then follows the same pixel offset as the links below it.
export function footerFlight(point, offset, width, height, quiet) {
  const dock = point.footer
  const narrow = width <= 740
  const distance = Math.max(1, Math.min(point.extra, height * 0.53, narrow ? 375 : 500))
  const t = Math.min(1, Math.max(0, offset / distance))
  const u = curve(t)
  const bend = quiet ? 0 : Math.sin(Math.PI * u)
  return {
    x: point.x + (dock.x - point.x) * u + bend * Math.min(width * 0.075, 86),
    y: point.y + (dock.y - point.y) * u - offset,
    size: point.size + (dock.size - point.size) * curve(t * 1.18),
    receiver: 1 - curve(t / 0.42),
    landing: curve((t - 0.24) / 0.76),
    bend,
  }
}

function greeting(age, quiet) {
  return !quiet && age > 0 && age < 1.55 ? Math.sin((Math.PI * age) / 1.55) ** 2 : 0
}

export function footerPose(time, age, quiet) {
  const t = quiet ? 0 : time
  const pulse = greeting(age, quiet)
  const wave = pulse ? pulse * Math.sin(13 * age) : 0
  const drift = Math.sin(t * 1.62)
  return {
    time: t,
    still: quiet,
    blink: quiet ? 1 : Math.max(0.02, Math.min(1, Math.abs((t % 5.3) - 3.1) * 12)),
    yaw: 0.02 + 0.19 * pulse,
    roll: 0.14 + 0.035 * drift - 0.1 * pulse + 0.03 * wave,
    look: -0.48 + 0.57 * pulse,
    lookY: -0.04 - 0.18 * pulse,
    greet: 0.29 + 0.1 * drift + 0.3 * pulse + 0.72 * wave,
    energy: 0.05 + 0.13 * pulse,
  }
}

// Coordinates are relative to the viewport, like the shared flight canvas.
export function footerFrame(rect, time, age, quiet = false) {
  const t = quiet ? 0 : time
  const side = Math.min(rect.width, rect.height)
  const take = pickupState()
  const pulse = greeting(age, quiet)
  const drift = Math.sin(t * 1.62)
  const pose = { ...footerPose(time, age, quiet), task: take }
  return {
    x: rect.left + rect.width * 0.5 + side * 0.011 * Math.sin(t),
    y: rect.top + rect.height * 0.5 + side * (0.022 * drift - 0.04 * pulse),
    size: side * 0.9,
    pose,
    take,
    t,
    still: quiet,
  }
}
