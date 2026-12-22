import { curve, followElapsed } from './timeline.js'
import { projectTrack } from './projectRail.js'
const mix = (a, b, t) => a + (b - a) * t
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
const colors = [
  [246, 227, 202],
  [218, 226, 255],
  [216, 241, 251],
  [255, 220, 196],
]
const ease = (a, b, x) => curve((x - a) / (b - a))
const prop = (el, key, n) => {
  const v = n.toFixed(4)
  if (el.style.getPropertyValue(key) !== v) el.style.setProperty(key, v)
}
// Keep the native scroll position reversible. At rest the pointer touches the browser.
// In transit it pulls back, rotates in the glove, and taps the next window into place.
export function webMoment(position, quiet = false) {
  const step = Math.floor(position),
    u = position - step
  const open = ease(0.12, 0.89, position)
  const cursor = position < 1 ? ease(0.46, 0.93, position) : 1
  const slide = ease(0.19, 0.81, u)
  const index = Math.max(0, step - 1 + slide)
  const arc = Math.sin(slide * Math.PI)
  const tap = (quiet ? 0 : 1) * Math.pow(arc, 5)
  const motion = quiet ? 0 : arc
  const tint = colors[Math.floor(index)].map((c, j) => mix(c, colors[Math.ceil(index)][j], index % 1))
  return { index, open, cursor, tap, motion, tint, release: 1 - ease(0.02, 0.3, position) }
}
export function webStage(root) {
  const screen = root.closest('.act')
  const intro = screen.querySelector('.service')
  const anchor = root.closest('.leg').querySelector('.wf-anchor')
  const slides = [...root.querySelectorAll('.wf-slide')]
  const pin = root.querySelector('.wf-target')
  let value = NaN,
    last = -1
  function measure(unit, W, H, extra, touchGap) {
    // Only the introduction has overflowing text. Each website then occupies
    // exactly one screen, independently of the length of the introduction.
    const track = touchGap
      ? { step: touchGap, hold: touchGap * slides.length, count: slides.length + 1, introOnly: true }
      : projectTrack(unit * 0.78, slides.length + 1, extra)
    anchor.style.top = track.step + (track.introOnly ? extra : 0) + 'px'
    // Measure layout independently of the parent's animated entrance scale.
    const surface = pin.parentElement
    const x = surface.parentElement.offsetLeft + surface.offsetLeft + pin.offsetLeft
    const vertical = matchMedia('(orientation:portrait)').matches
    const size = vertical ? Math.min(W * 0.568, H * 0.25) : Math.min(W * 0.332, H * 0.463)
    const y = Math.min(
      surface.offsetTop - surface.offsetHeight / 2 + pin.offsetTop,
      vertical ? H * 0.496 : H * 0.322,
    )
    return { ...track, web: { x, y, size, vertical } }
  }
  function reset() {
    intro.inert = false
    root.inert = false
    value = NaN
    last = -1
    screen.style.removeProperty('--wf-open')
    root.removeAttribute('style')
    anchor.style.removeProperty('top')
    for (const node of slides) node.removeAttribute('style')
  }
  function update(pt, dt, pixels, selected, quiet, over, settle, which) {
    const where = clamp((pixels - pt.at - pt.extra * (pt.introOnly ? 1 : 0.5)) / pt.step, 0, slides.length)
    // When a wheel tick ends at a handoff, finish that handoff without moving the page.
    const goal = mix(where, which, settle)
    value = Number.isFinite(value) ? followElapsed(value, goal, dt, 9, quiet ? 55 : 18) : goal
    if (Math.abs(value - goal) < 0.0003) value = goal
    const m = webMoment(value, quiet)
    const { open, tap, motion, index } = m
    if (selected) {
      prop(screen, '--wf-open', open)
      prop(root, '--wf-pop', tap)
      prop(root, '--wf-bend', motion)
      const shift = over.toFixed(1) + 'px'
      if (root.style.getPropertyValue('--wf-offset') !== shift) root.style.setProperty('--wf-offset', shift)
      const branch = open > 0.5 ? 1 : 0
      if (branch !== last) {
        root.inert = !branch
        intro.inert = !!branch
        last = branch
      }
      slides.forEach((slide, i) => {
        const d = clamp(i - index, -1, 1)
        const weight = 1 - Math.abs(d)
        prop(slide, '--wf-weight', weight)
        prop(slide, '--wf-distance', quiet ? 0 : d)
        const depth = String(1 + Math.round(weight * 10))
        if (slide.style.zIndex !== depth) slide.style.zIndex = depth
      })
    }
    const { x, y, size, vertical } = pt.web
    const sweep = quiet ? 0 : Math.sin(index * 2.5 + 0.1)
    const dx = size * (vertical ? 0.26 : 0.38)
    const dy = size * (vertical ? 0.46 : 0.128)
    return {
      ...m,
      sweep,
      size,
      x: x + dx,
      y: y + dy,
      vertical,
      pinX: x + size * ((vertical ? 0.093 : 0.117) - 0.076 * tap + (vertical ? 0.087 : 0.036) * sweep),
      pinY: y + size * ((vertical ? 0.154 : 0.115) - 0.062 * tap + (vertical ? 0.012 : 0.038) * sweep),
    }
  }
  return { measure, reset, update }
}
export function aimAtWeb(web, pose, words, take) {
  const w = web.cursor * words * curve((0.37 - take.approach) / 0.28)
  if (w <= 0.001) return 0
  const { vertical, tap, motion } = web
  const angle = (vertical ? -0.17 : 0.09) + web.sweep * 0.105
  pose.reach = mix(pose.reach, -1, w)
  pose.yaw = mix(pose.yaw, -0.31 - 0.19 * tap + web.sweep * 0.09, w)
  pose.tiltHand = mix(pose.tiltHand, (vertical ? 1.03 : 0.69) + 0.35 * motion, w)
  pose.roll = mix(pose.roll, angle - 0.33 * motion + 0.16 * tap, w)
  pose.look = mix(pose.look, -0.85, w)
  pose.lookY = mix(pose.lookY, vertical ? -0.91 : -0.32 + 0.32 * motion, w)
  pose.pointer = { weight: w, tap, motion, vertical }
  return w
}
export function hangAtTip(actor, web, hand, w) {
  actor.x = mix(actor.x, web.pinX - hand.x * actor.size, w)
  actor.y = mix(actor.y, web.pinY - hand.y * actor.size, w)
}
