import { maxElapsed } from './timeline.js'
import { projectAnchor } from './projectRail.js'
import { createDirector } from './director.js'
import { direct, pickupState } from './performance.js'
import { follow, interpolate } from './trajectory.js'
import { acquireRig } from '../navigation/voyage.js'

// The flight controller uses the live positions of sticky sections. Each
// destination is a physical contact point on the page, including on mobile.
const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)]
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t))
const mix = (a, b, t) => a + (b - a) * t
const pi = Math.PI,
  tau = pi * 2
const rect = (o) => o.getBoundingClientRect(),
  center = (r, x = 0.5, y = 0.5) => [r.left + x * r.width, r.top + y * r.height]
const left = { yaw: -0.32, look: -0.38, roll: -0.25, reach: -1, tiltHand: -0.23, lookY: 0.58 }
const right = { yaw: 0.56, look: 0.5, roll: 0.26, reach: 1, tiltHand: -0.2, lookY: 0.62 }
const neutral = { yaw: 0, look: 0, roll: 0.213, reach: 0, tiltHand: 0, lookY: 0, tilt: 0, bank: 0 }
const stops = [
  {},
  left,
  right,
  { ...left, yaw: -0.28, roll: -0.33, lookY: 0.66, tiltHand: -0.24 },
  { ...right, yaw: 0.52, roll: 0.33, look: 0.48, lookY: 0.68, tiltHand: -0.3 },
  { ...left, yaw: -0.23, roll: -0.27, look: -0.65, lookY: 0.66, tiltHand: -0.24 },
]

// Mount once per visit. Only the traveler's WebGL stage outlives this page.
export function mountHomeFlight({ restore = false } = {}) {
  const controller = new AbortController()
  const { signal } = controller
  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, { ...options, signal })
  }
  const root = document.documentElement
  const traveler = $('#traveler')
  let canvas = traveler
  const pilot = $('.pilot'),
    hero = $('#portada'),
    scene = $('.galaxy'),
    fan = $('.fan')
  const articles = $$('.service'),
    targets = $$('.prop .pin')
  const places = $$('.point'),
    phone = $('.sculpture')
  let finger = null,
    rotation = 0,
    aim = 0,
    extra = 0,
    wave = -5,
    spun = -5,
    tx = 0,
    ty = 0,
    offsetX = 0,
    offsetY = 0
  let t = 0,
    last = 0,
    raf = 0,
    dirty = true,
    rig,
    ready = false,
    stamp = -20,
    react = -1,
    offline = false
  let viewport, track
  const selected = () => $('.selection:not([hidden]) .preview')
  const photo = () => $('.phone-frame')
  const reviews = $('#resenas .reviews')
  function active() {
    return !signal.aborted && !document.hidden && !$('dialog[open]')
  }
  const director = createDirector(touch, listen)
  const quietMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let cinematic = false
  function plan() {
    cinematic = Boolean(rig.stage) && !reduce.matches
    director.set(cinematic)
    if (cinematic) {
      const W = root.clientWidth,
        H = innerHeight
      track = director.layout(W, H)
      viewport = { W, H, m: W <= 740, maxY: Math.max(0, document.documentElement.scrollHeight - H) }
      return
    }
    const H = innerHeight,
      W = document.documentElement.clientWidth,
      m = W <= 740,
      S = scrollY
    const hh = rect($('header')).height
    const maxY = document.documentElement.scrollHeight - H,
      mid = (H + hh) / 2
    const bounds = rect(scene),
      agency = rect(fan),
      faq = rect($('#preguntas')),
      price = rect($('#planes .chaptertop'))
    const work = rect(selected()),
      lab = rect(photo()),
      end = rect($('#model'))
    const headBlock = rect($('.questions h2'))
    const sideX = m ? W * 0.93 : W * 0.927
    const section = rect($('#servicios'))
    const tiny = m ? clamp(W * 0.201, 69, 104) : Math.min(180, W * 0.128, H * 0.226)
    const out = []
    function add(at, x, y, size, frame, pose, id = -1, touch = null, pad = 0) {
      out.push({ at, x, y, size, frame, pose: { ...neutral, ...stops[frame], ...pose }, id, touch, pad })
    }
    // The first frame stays in the same place as the pre-rendered poster.
    const cx = bounds.left + bounds.width * 0.5,
      cy = bounds.top + bounds.height * 0.5 + S
    add(0, cx, cy, bounds.width * 1.186, 0, {}, -1, null, 0)
    if (reduce.matches) {
      track = out
      viewport = { W, H, m, maxY, mid }
      return
    }
    const agAt = Math.max(90, agency.top + S - H * 0.455 + agency.height * 0.5)
    const agSize = m ? W * 0.35 : Math.min(W * 0.187, H * 0.34, 328)
    const after = Math.max(agAt + 60, section.top + S - H * 0.51)
    add(agAt * 0.49, m ? W * 0.806 : W * 0.842, H * (m ? 0.455 : 0.51), m ? W * 0.381 : agSize * 1.44, 0, {
      roll: -0.29,
      bank: 0.36,
      tilt: 0.16,
      yaw: 0.43,
    })
    add(
      agAt,
      W * 0.82,
      H * 0.43,
      agSize,
      5,
      {},
      0,
      () => center(rect(fan), m ? 0.69 : 0.847, 0.24),
      H * 0.105,
    )
    add(after, W * (m ? 0.886 : 0.84), mid, m ? tiny : Math.min(W * 0.174, 260), 0, {
      yaw: -0.07,
      look: -0.31,
      lookY: 0.43,
      roll: -0.44,
      tilt: 0.08,
    })
    let prev = -1
    articles.forEach((el, i) => {
      const pos = rect(places[i]).top + S
      const art = rect($('.' + ['camera', 'ad', 'web'][i] + ' .art'))
      // Narrow cards stack art above the copy. Keep the hand on its mark
      // while the whole card is visible, even on a tall phone.
      const base = m
        ? pos - clamp(H * 0.2, hh + 30, hh + 89)
        : pos + Math.min(el.offsetHeight * 0.5, (H - hh) * 0.5) - mid
      if (i === 0) out[out.length - 1].at = clamp(after, agAt + 40, Math.max(agAt + 40, base - 190))
      const size = !rig.stage
        ? m
          ? Math.min(art.height * 0.852, W * 0.486)
          : Math.min(art.width * 0.748, el.offsetHeight * 0.6, H * 0.465)
        : m
          ? Math.min(art.height * 1.036, W * 0.656)
          : Math.min(art.width * 0.865, el.offsetHeight * 0.8, H * 0.577)
      const pad = Math.min(m ? H * 0.16 : H * 0.185, el.offsetHeight * 0.235)
      const hold = Math.max(prev < 0 ? out[out.length - 1].at + 50 : prev + 100, base)
      add(
        hold,
        W * (i === 1 ? 0.618 : 0.811),
        mid,
        size,
        i + 1,
        {},
        i + 1,
        () => center(rect(targets[i])),
        pad,
      )
      prev = hold
    })
    const gallery = work.top + S + work.height * 0.5 - mid
    const gallerySize = m ? W * 0.315 : Math.min(W * 0.166, H * 0.29)
    if (m) {
      add(prev + (gallery - prev) * 0.4, sideX, mid, tiny, 0, { yaw: -0.5, roll: -0.36, bank: 0.6 })
      add(prev + (gallery - prev) * 0.745, sideX, mid, tiny, 0, { yaw: -0.65, roll: -0.44 })
    }
    add(
      gallery,
      W * 0.84,
      mid,
      gallerySize,
      5,
      {},
      4,
      () => center(rect(selected()), m ? 0.72 : 0.83, m ? 0.097 : 0.03),
      H * 0.09,
    )
    const demo = lab.top + S + lab.height * 0.5 - mid
    const labSize = m ? W * 0.315 : Math.min(W * 0.172, H * 0.265)
    if (m) {
      add(mix(gallery, demo, 0.25), sideX, mid, tiny, 0, { yaw: -0.33, roll: 0.35 })
      add(mix(gallery, demo, 0.69), sideX, mid, tiny, 0, { yaw: -0.62, roll: -0.27, lookY: 0.42 })
    } else {
      // Cross on the broad sweep from portfolio to campaign, never in a narrow gap.
      add(mix(gallery, demo, 0.37), W * 0.835, H * 0.335, tiny * 1.14, 0, {
        yaw: -0.45,
        roll: -0.31,
        bank: -0.34,
      })
      add(mix(gallery, demo, 0.73), W * 0.265, H * 0.6, tiny * 1.14, 0, {
        yaw: -0.53,
        roll: -0.48,
        bank: -0.46,
        look: -0.38,
      })
    }
    add(
      demo,
      W * 0.44,
      mid,
      labSize,
      5,
      {},
      5,
      () => center(rect(photo()), m ? 0.736 : 0.827, m ? 0.108 : 0.035),
      H * 0.094,
    )
    const reviewBox = rect(reviews)
    const reviewAt = reviewBox.top + S + Math.min(reviewBox.height * 0.42, H * 0.32) - mid
    add(
      reviewAt,
      m ? sideX : W * 0.79,
      mid,
      m ? W * 0.21 : Math.min(250, W * 0.168, H * 0.29),
      0,
      { yaw: -0.54, look: -0.5, roll: -0.16, lookY: 0.38 },
      6,
      () => center(rect(reviews), m ? 0.89 : 0.85, 0.16),
      H * 0.09,
    )
    const plans = price.top + S + price.height * 0.44 - mid + H * (m ? 0.223 : 0.139)
    add(mix(reviewAt, plans, 0.5), m ? sideX : W * 0.218, H * 0.342, tiny, 0, { yaw: 0.55, roll: 0.32 })
    const pricing = () => center(rect($('#planes .chaptertop')), m ? 0.841 : 0.49, 0.39)
    add(
      plans,
      W * 0.48,
      mid,
      m ? Math.min(136, W * 0.295) : Math.min(230, W * 0.155),
      0,
      { yaw: 0.36, look: 0.39, roll: 0.27, lookY: 0.34 },
      7,
      pricing,
      H * 0.225,
    )
    const questions = faq.top + S + Math.min(faq.height * 0.36, 240) - mid
    add(mix(plans, questions, 0.48), m ? sideX : W * 0.277, mid, tiny, 0, {
      yaw: -0.62,
      roll: -0.49,
      bank: 0.58,
    })
    const faqAt = faq.top + S - mid + Math.min(faq.height * 0.4, 300)
    const faqAnchor = () =>
      m ? center(rect($('.questions h2')), 0.896, 0.58) : center(rect($('.questions h2')), 0.58, 1.81)
    add(
      m ? faq.top + S - mid + headBlock.height * 0.6 : faqAt,
      W * 0.23,
      mid,
      m ? W * 0.208 : Math.min(277, W * 0.185, faq.height * 0.52),
      0,
      { yaw: 0.66, look: 0.46, roll: 0.17, bank: 0.29 },
      8,
      faqAnchor,
      H * 0.073,
    )
    const phoneAt = Math.min(maxY, end.top + S + end.height * 0.53 - mid)
    if (!m)
      add(mix(faqAt, phoneAt, 0.54), W * 0.32, H * 0.55, Math.min(W * 0.123, 147), 0, {
        yaw: 0.78,
        roll: 0.72,
        bank: 0.65,
      })
    if (m) {
      add(mix(faqAt, phoneAt, 0.32), sideX, mid, tiny, 0, { yaw: -0.38, roll: -0.21 })
      add(mix(faqAt, phoneAt, 0.68), sideX, mid, tiny, 0, { yaw: -0.36, roll: -0.24 })
    }
    const dial = () => center(rect($('#model')), 0.412, 0.526)
    const endSize = m ? Math.min(W * 0.408, end.width * 0.405) : Math.min(W * 0.207, end.width * 0.482)
    add(phoneAt, m ? W * 0.57 : W * 0.63, mid, endSize, 4, {}, 9, dial, Math.min(H * 0.143, maxY * 0.05))
    const dock = $('[data-footer-dock]')
    const box = rect(dock)
    const dockAt = Math.min(maxY, box.top + S + box.height / 2 - mid)
    add(dockAt, box.left + box.width / 2, mid, box.width * 0.9, 0, {}, -1, () => center(rect(dock)))
    out.sort((a, b) => a.at - b.at)
    track = out
    viewport = { H, W, m, maxY, mid }
  }
  const touched = [
    fan,
    ...articles,
    $('.workstage'),
    $('.examples'),
    reviews,
    $('.plans'),
    $('.questions'),
    phone,
  ]
  function touch(id) {
    if (id === react) return
    const el = touched[react]
    if (el) el.classList.remove('encounter')
    react = id
    if (id < 0) return
    const target = touched[id]
    target.classList.add('encounter')
    if (id === 9) phone.dispatchEvent(new CustomEvent('pickup'))
    if (t - stamp > 0.38) document.dispatchEvent(new CustomEvent('flight-contact', { detail: id }))
    stamp = t
  }

  // One camera and one articulated figure for the entire page. Work in CSS
  // pixels so a change in DPR or zoom never changes the trajectory.
  const keys = Object.keys(neutral)
  const pose = { ...neutral }
  const take = pickupState()
  let verticalSpeed = 0,
    thrust = 0,
    turnRate = 0,
    prevX = NaN
  let cursor = NaN,
    screenX = NaN,
    screenY = NaN,
    span = NaN,
    buffer = 0
  function getFrame(dt, still) {
    const { W, H, m, maxY } = viewport
    const actual = clamp(scrollY, 0, maxY)
    const lag = Math.abs(actual - cursor)
    const before = cursor
    const rate = H * 2.12 + Math.max(0, lag - H) * 3.65
    cursor = still ? 0 : follow(cursor, actual, dt, rate, 16)
    const { a, b, q, id, p } = still
      ? { a: track[0], b: track[0], q: 0, id: -1, p: 0 }
      : interpolate(track, cursor)
    const arc = Math.sin(pi * q)
    const launch = a.at === 0 ? 1 - q : 0
    const lean = arc * (b.x < a.x ? -1 : 1)
    const response = still || !Number.isFinite(screenX) ? 1 : -Math.expm1(-dt * 22)
    for (const k of keys) {
      let dest = mix(a.pose[k], b.pose[k], q)
      if (k === 'roll') dest += lean * 0.287 + launch * 0.07 * offsetX
      if (k === 'yaw') dest += launch * offsetX * 0.21 + lean * 0.135
      if (k === 'look') dest += launch * offsetX * 0.91
      if (k === 'lookY') dest += launch * offsetY * 0.9
      if (k === 'bank') dest += lean * 0.36
      if (k === 'tilt') dest += arc * 0.126
      pose[k] = mix(pose[k], dest, response)
    }
    const turn = smooth((t - spun) / 1.52)
    pose.time = t
    pose.still = still
    // Keep completed turns out of the approach angle when leaving the hero.
    const currentSpin = rotation + tau * turn
    pose.spin = launch === 1 ? currentSpin : launch * Math.atan2(Math.sin(currentSpin), Math.cos(currentSpin))
    pose.greet =
      launch *
      (0.21 * Math.sin(t * 2.4) +
        Math.sin(8 * t) * smooth((Math.cos(0.98 * t - 1.17) - 0.55) / 0.44) * 0.94 +
        Math.sin(clamp((t - wave) / 1.46) * pi) * Math.sin(13 * (t - wave)) * 0.64)
    pose.blink = still ? 1 : clamp(Math.abs((t % 4.45) - 2.56) * 13, 0.01, 1)
    const sameCard = a.id > 0 && a.id <= 2 && b.id === a.id + 1
    const frame = q < 0.5 ? a.frame : b.frame
    const closest = q < 0.5 ? a : b
    const item = closest.id >= 1 && closest.id <= 3 ? closest.id - 1 : -1
    // Approach endpoints in both directions. Clamp the derivative when
    // navigation links or a device rotation change the scroll coordinate.
    const pace = Number.isFinite(before) && dt > 0 ? clamp((cursor - before) / dt / H, -1.8, 1.8) : 0
    const inertia = -Math.expm1(-dt * 6.4)
    verticalSpeed = mix(verticalSpeed, pace, inertia)
    thrust = mix(thrust, clamp(Math.abs(pace) * 0.72 + arc * 0.27), inertia)
    const bank =
      Number.isFinite(prevX) && Number.isFinite(screenX) && dt > 0
        ? clamp(((screenX - prevX) / dt / W) * 1.24, -1, 1)
        : 0
    turnRate = mix(turnRate, bank, -Math.expm1(-dt * 7.5))
    prevX = screenX
    pose.energy = still ? 0 : thrust
    pose.turn = still ? 0 : turnRate
    pose.drift = still ? 0 : verticalSpeed
    if (rig.stage) {
      const available = 1 - smooth((lag / H - 0.17) / 0.54)
      const nearness = (1 - 2 * Math.min(q, 1 - q)) * available
      direct(take, item, nearness, dt, t, still)
      pose.task = take
      rig.stage.lens(smooth(take.approach * 1.45))
    }
    rig.pose(pose, frame)
    let size = mix(a.size, b.size, q)
    let x = mix(a.x, b.x, q),
      y = mix(a.y, b.y, q)
    const stop = q < 0.5 ? a : b
    // A glove locks onto a real DOM point near each landing. Account for the
    // difference between the eased flight and instantaneous native scrolling.
    const grip = smooth(Math.abs(2 * q - 1))
    if (stop.touch && !still && grip > 0) {
      const [hotX, hotY] = stop.touch()
      const hand = stop.pose.reach ? rig.project(stop.pose.reach > 0 ? 1 : 0) : { x: 0, y: 0 }
      x = mix(x, hotX - hand.x * size, grip)
      y = mix(y, hotY - hand.y * size + clamp((actual - cursor) * 0.75, -H * 0.19, H * 0.19), grip)
    }
    if (a.at === 0) {
      x += launch * offsetX * 12
      y += launch * (offsetY * 9 - cursor * (m ? 0.39 : 0.18))
    }
    if (m && a.at !== 0) {
      // Keep the entire character in frame, including on the narrowest phones.
      // Move through the side margin in front of copy between service cards.
      const edge =
        sameCard && rig.stage
          ? smooth((arc - 0.48) / 0.51)
          : smooth(arc * 1.34) * (1 - (rig.stage ? smooth(take.approach * 1.38) : 0))
      size = mix(size, Math.min(size, Math.max(73, W * (sameCard ? 0.236 : 0.203))), edge)
      x = mix(x, W - size * 0.397, edge)
      y -= H * arc * 0.051
    } else if (!m) {
      y -= H * arc * (sameCard ? (rig.stage ? 0.019 : 0.11) : 0.048)
    }
    if (still) y -= scrollY
    else {
      x = clamp(x, size * 0.373, W - size * 0.385)
      if (stop !== track[track.length - 1] || q < 1)
        y = clamp(y, Math.min(0.3 * H, 69 + size * 0.355), H - size * 0.389)
    }
    // Smooth the screen-space result too. Sticky element positions can change
    // by a whole wheel notch even when the scroll parameter is continuous.
    if (still) {
      screenX = x
      screenY = y
      span = size
    } else {
      const arrival = grip > 0.84 && stop.touch ? 34 : sameCard ? 17 : 23
      screenX = follow(screenX, x, dt, Math.max(W * 1.58, 850), arrival)
      screenY = follow(screenY, y, dt, Math.max(H * 1.83, 850), arrival)
      span = follow(span, size, dt, Math.max(920, H * 1.34), 25)
    }
    if (id !== react && Math.abs(cursor - actual) < Math.max(85, H * 0.15)) {
      if (id >= 0 || (p > 0.22 && p < 0.78)) touch(id)
    }
    return (
      Math.abs(cursor - actual) > 0.03 ||
      Math.abs(x - screenX) + Math.abs(y - screenY) + Math.abs(size - span) > 0.06
    )
  }

  // Limit the cost of the drawing buffer on slower GPUs. Keep text at the
  // native screen resolution and render the character once per frame.
  let slowFrames = 0,
    compactBuffer = false
  function step(ms) {
    raf = 0
    if (!active() || !ready) return
    const elapsed = last ? clamp((ms - last) * 0.001, 0, maxElapsed) : 1 / 60
    const dt = Math.min(0.05, elapsed)
    const still = reduce.matches
    last = ms
    if (!still) t += cinematic ? Math.min(elapsed, 0.105) : dt
    const ease = -Math.expm1(-dt * 9.4)
    offsetX = still ? 0 : mix(offsetX, tx, ease)
    offsetY = still ? 0 : mix(offsetY, ty, ease)
    rotation = mix(rotation, aim, finger !== null ? 0.64 : ease)
    if (dirty) {
      plan()
      dirty = false
    }
    if (still && scrollY > hero.offsetHeight) {
      canvas.hidden = true
      return
    }
    canvas.hidden = false
    const { W, H, m } = viewport
    if (rig.stage) {
      if (!still && !compactBuffer && !document.hidden) {
        slowFrames = Math.max(0, slowFrames + (elapsed > 0.041 ? 1 : -2))
        if (slowFrames >= 14) compactBuffer = true
      }
      rig.stage.resize(W, H, compactBuffer)
    } else {
      const res =
        Math.round(clamp(W * (m ? 1.5 : 0.55) * Math.min(1.32, devicePixelRatio), 408, m ? 640 : 896) / 32) *
        32
      if (buffer !== res) {
        buffer = res
        rig.size(res)
        canvas.style.width = canvas.style.height = res + 'px'
        canvas.style.transformOrigin = '0 0'
      }
    }
    let moving = true
    if (cinematic) {
      const turn = smooth((t - spun) / 1.52)
      const greeting =
        0.23 * Math.sin(t * 2.4) +
        Math.sin(8 * t) * smooth((Math.cos(0.98 * t - 1.17) - 0.55) / 0.44) * 0.94 +
        Math.sin(clamp((t - wave) / 1.46) * pi) * Math.sin(13 * (t - wave)) * 0.64
      const roll = rotation + tau * turn
      const state = director.run(
        elapsed,
        {
          time: t,
          ox: offsetX,
          oy: offsetY,
          greeting,
          rotation: roll,
          blink: clamp(Math.abs((t % 4.45) - 2.56) * 13, 0.01, 1),
          touring: Boolean(tour),
          quiet: quietMotion.matches && !tour,
        },
        rig,
        take,
      )
      screenX = state.x
      screenY = state.y
      span = state.size
    } else moving = getFrame(dt, still)
    if (rig.stage) {
      rig.stage.draw({ x: screenX, y: screenY, size: span, t, take, still })
      if (!root.classList.contains('has-instruments')) root.classList.add('has-instruments')
    } else {
      canvas.style.transform =
        'translate3d(' +
        (screenX - span * 0.5) +
        'px,' +
        (screenY - span * 0.5) +
        'px,0) scale(' +
        span / buffer +
        ')'
      rig.draw()
    }
    if (!root.classList.contains('has-flight')) root.classList.add('has-flight')
    if (
      !still &&
      (!offline || moving || finger !== null || t - spun < 1.7 || Math.abs(rotation - aim) > 0.005)
    )
      kick()
  }
  function kick() {
    if (!signal.aborted && !raf) raf = requestAnimationFrame(step)
  }
  function invalidate() {
    dirty = true
    kick()
  }
  function spin() {
    if (reduce.matches || t - spun < 1.62) return
    spun = wave = t
    kick()
  }
  function released(e) {
    if (finger !== e.pointerId) return
    finger = null
    aim = tau * Math.round(aim / tau)
    if (reduce.matches) aim = rotation
    if (Math.abs(extra - e.clientX) > 7) {
      suppress = true
      clearTimeout(tapTimer)
      tapTimer = setTimeout(() => (suppress = false), 400)
    }
    kick()
  }
  let tapTimer,
    suppress = false,
    origin = 0
  listen(
    pilot,
    'click',
    (e) => {
      if (suppress) {
        e.stopImmediatePropagation()
        suppress = false
        return
      }
      if (reduce.matches) {
        rotation = aim = aim + pi / 2
        kick()
        return
      }
      spin()
    },
    { capture: true },
  )
  listen(pilot, 'pointerdown', (e) => {
    if (e.button !== 0) return
    finger = e.pointerId
    origin = rotation
    extra = e.clientX
    pilot.setPointerCapture(finger)
    kick()
  })
  listen(pilot, 'pointermove', (e) => {
    if (finger !== e.pointerId) return
    aim = origin + ((e.clientX - extra) / pilot.offsetWidth) * tau
    if (reduce.matches) rotation = aim
    kick()
  })
  listen(pilot, 'pointerup', released)
  listen(pilot, 'pointercancel', released)
  listen(pilot, 'keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) return
    e.preventDefault()
    aim = e.key === 'Home' ? 0 : aim + (e.key === 'ArrowLeft' ? -0.55 : 0.55)
    if (reduce.matches) rotation = aim
    kick()
  })
  listen(pilot, 'blur', () => {
    aim = tau * Math.round(aim / tau)
    kick()
  })
  listen(
    hero,
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || reduce.matches) return
      tx = clamp((e.clientX / innerWidth - 0.5) * 2, -1, 1)
      ty = clamp((e.clientY / innerHeight - 0.5) * 2, -1, 1)
      kick()
    },
    { passive: true },
  )
  listen(hero, 'pointerleave', () => {
    tx = ty = 0
    kick()
  })

  // The tour drives the page itself. A wheel step, touch or navigation key
  // stops it immediately. Native scrolling always stays available.
  const journey = $('#journey'),
    motion = $('#motion'),
    transport = $('#transport'),
    hold = $('#hold')
  const english = root.lang === 'en'
  const reduce = {
    get matches() {
      return !root.classList.contains('flight-on')
    },
  }
  let tour = null,
    flightTick = 0
  function mode(enabled) {
    cursor = screenX = screenY = span = prevX = NaN
    turnRate = verticalSpeed = thrust = 0
    Object.assign(take, pickupState())
    last = 0
    root.classList.toggle('flight-on', enabled)
    root.classList.toggle('flight-calm', !enabled)
    motion.setAttribute('aria-checked', String(enabled))
    if (!enabled) {
      rotation = aim = tx = ty = 0
      finger = null
      touch(-1)
    }
    document.dispatchEvent(new Event('flight-mode'))
    invalidate()
  }
  function interrupt() {
    if (!tour) return
    cancelAnimationFrame(flightTick)
    tour = null
    transport.hidden = true
    root.classList.remove('touring')
  }
  function pause(yes) {
    if (!tour) return
    tour.paused = yes
    transport.classList.toggle('rest', yes)
    hold.querySelector('span').textContent = yes
      ? english
        ? 'Resume'
        : 'Seguir'
      : english
        ? 'Pause'
        : 'Pausar'
    tour.last = 0
    cancelAnimationFrame(flightTick)
    if (!yes) flightTick = requestAnimationFrame(advance)
  }
  function advance(ms) {
    if (!tour || tour.paused) return
    if (!active()) return pause(true)
    const u = tour
    if (u.last) u.time += Math.min(maxElapsed * 1000, ms - u.last)
    u.last = ms
    if (dirty || !track) {
      plan()
      dirty = false
    }
    const [stop, msTravel, dwell, project = 0] = u.path[u.ix]
    const dest = track.find((a) => a.id === stop)
    if (!dest) return interrupt()
    const target = clamp(dest.hold ? projectAnchor(dest, project) : dest.at, 0, viewport.maxY)
    const f = clamp((u.time - u.start) / msTravel)
    const next = mix(u.y, target, smooth(f))
    if (Math.abs(next - scrollY) > 0.5) window.scrollTo({ top: next, behavior: 'instant' })
    transport.style.setProperty('--distance', clamp(u.time / u.duration))
    kick()
    if (u.time - u.start >= msTravel + dwell) {
      u.ix++
      u.y = target
      u.start = u.time
      if (u.ix === u.path.length) return interrupt()
    }
    flightTick = requestAnimationFrame(advance)
  }
  listen(journey, 'click', () => {
    if (!ready || tour) return
    mode(true)
    rotation = aim = 0
    wave = t
    const path = [
      [0, 2320, 5340],
      [1, 1740, 1930],
      [2, 1760, 1850],
      [3, 1770, 1960],
      ...Array.from({ length: rig.stage ? $('.wf-list button').length : 0 }, (_, i) => [
        3,
        1050,
        1680,
        i + 1,
      ]),
      [4, 1770, 1830],
      ...Array.from({ length: rig.stage ? $$('.folio .choose [data-switch]').length - 1 : 0 }, (_, i) => [
        4,
        860,
        1630,
        i + 1,
      ]),
      [5, 2340, 1770],
      ...(rig.stage
        ? [
            [5, 940, 1670, 1],
            [5, 940, 1670, 2],
          ]
        : []),
      [6, 1740, 2470],
      ...Array.from({ length: rig.stage ? $$('.reviews [data-review]').length - 1 : 0 }, (_, i) => [
        6,
        690,
        1800,
        i + 1,
      ]),
      [7, 1630, 5390],
      [8, 1700, 1450],
      [9, 1630, 3250],
    ]
    const duration = path.reduce((v, [, travel, dwell]) => v + travel + dwell, 1100)
    tour = { path, duration, time: 0, ix: 0, y: scrollY, last: 0, start: 1100 }
    transport.style.setProperty('--distance', 0)
    transport.hidden = false
    root.classList.add('touring')
    pause(false)
    hold.focus({ preventScroll: true })
  })
  listen(motion, 'click', () => {
    interrupt()
    mode(reduce.matches)
  })
  listen(hold, 'click', () => pause(!tour?.paused))
  listen($('#finish'), 'click', interrupt)
  listen(document, 'bl-liftoff', interrupt)
  listen(document, 'wheel', interrupt, { passive: true, capture: true })
  listen(
    document,
    'pointerdown',
    (e) => {
      if (!transport.contains(e.target)) interrupt()
    },
    { passive: true, capture: true },
  )
  listen(document, 'touchmove', interrupt, { passive: true, capture: true })
  listen(document, 'keydown', (e) => {
    if (!tour) return
    if (
      ['Escape', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', 'Tab'].includes(e.key) ||
      (e.key === ' ' && !transport.contains(e.target))
    )
      interrupt()
  })
  listen(document, 'visibilitychange', () => {
    if (document.hidden) pause(true)
  })
  // Scroll tracking is active at entry on every device. The system preference
  // still quiets decorative motion; the switch is an explicit off button.
  mode(true)
  const startOffset = scrollY
  function expose() {
    if (signal.aborted) return
    root.classList.add('flight-layout')
    if (!Number.isFinite(cursor) && Math.abs(scrollY - startOffset) < innerHeight) cursor = startOffset
    const anchor = location.hash.slice(1)
    // A previous scroll position can only be applied once the sticky
    // chapters have regained their final heights.
    const directed = rig.stage && !reduce.matches
    if (directed) plan()
    if (Number.isFinite(restore)) {
      window.scrollTo({ top: restore, behavior: 'instant' })
      cursor = scrollY
    } else if (!restore && directed && anchor) {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }
    ready = true
    journey.hidden = motion.hidden = false
    dirty = true
    cancelAnimationFrame(raf)
    step(performance.now())
  }

  listen(window, 'resize', invalidate)
  listen(window, 'scroll', kick, { passive: true })
  listen(document, 'bl-layout', invalidate)
  document.fonts?.ready.then(invalidate)
  listen(document, 'visibilitychange', () => {
    last = 0
    invalidate()
  })
  listen(document, 'click', invalidate)
  for (const d of $$('dialog')) listen(d, 'close', invalidate)
  const ro = new ResizeObserver(invalidate)
  for (const node of [
    ...$$('.act'),
    document.body,
    hero,
    ...articles,
    $('.folio'),
    $('.lab'),
    reviews,
    $('.questions'),
    $('.catalog'),
  ])
    ro.observe(node)
  // If WebGL is unavailable the same path uses genuine model renders at
  // thirty-two yaw angles plus the five contact poses.
  async function sequence() {
    root.classList.remove('has-instruments')
    root.classList.add('render-sequence')
    let idx = 0,
      shown = -1,
      frames = [],
      base = '/assets/orbit/'
    let from = -1,
      fadeAt = 0
    const poster = $('.astro')
    await poster.decode()
    if (signal.aborted) return
    frames[0] = poster
    let ctx = canvas.getContext('2d')
    if (!ctx) throw Error('2D display unavailable')
    function want(i) {
      if (!frames[i]) {
        const image = new Image()
        image.decoding = 'async'
        listen(
          image,
          'load',
          () => {
            if (idx === i) kick()
          },
          { once: true },
        )
        image.src = base + i + '.webp'
        frames[i] = image
      }
      return frames[i]
    }
    const coords = [
      [-0.332, -0.036, 0.378, 0.017],
      [-0.323, 0, 0.307, 0.18],
      [-0.25, -0.05, 0.348, -0.012],
      [-0.33, -0.025, 0.29, 0.207],
      [-0.262, -0.03, 0.359, -0.016],
      [-0.339, -0.007, 0.31, 0.19],
    ]
    let warming = false
    const warm = () => {
      if (!warming) {
        warming = true
        for (let i = 1; i < 38; i++) want(i)
      }
    }
    listen(window, 'scroll', warm, { once: true, passive: true })
    listen(pilot, 'pointerenter', warm, { once: true })
    if (scrollY > 40) warm()
    return {
      size(res) {
        canvas.width = canvas.height = res
        shown = -1
      },
      pose(p, f) {
        const angle = p.spin + p.yaw
        if (f && Math.abs(p.reach) > 0.66) idx = f
        else if (Math.abs(angle) < 0.121) idx = 0
        else idx = 6 + (((Math.round((angle / tau) * 32) % 32) + 32) % 32)
        want(idx)
      },
      project(hand) {
        const c = coords[idx] || coords[0]
        return { x: c[2 * hand], y: c[2 * hand + 1] }
      },
      draw() {
        const img = want(idx)
        if (!img.naturalWidth) {
          if (shown === -1) {
            ctx.drawImage(poster, 0, 0, canvas.width, canvas.height)
          }
          return
        }
        if (idx !== shown) {
          from = shown
          shown = idx
          fadeAt = t
        } else if (from < 0) return
        const weight = from < 0 || reduce.matches ? 1 : smooth((t - fadeAt) / 0.095)
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        if (weight < 1) {
          ctx.globalAlpha = 1 - weight
          ctx.drawImage(frames[from], 0, 0, canvas.width, canvas.height)
          ctx.globalCompositeOperation = 'lighter'
          ctx.globalAlpha = weight
          kick()
        } else from = -1
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
      },
    }
  }

  async function fallback() {
    if (signal.aborted || offline) return
    offline = true
    ready = false
    interrupt()
    director.set(false)
    root.classList.remove('has-flight', 'has-instruments')
    // A canvas with a WebGL context cannot also own a 2D context. Keep
    // the shared element in place so context loss never breaks navigation.
    canvas = document.createElement('canvas')
    canvas.className = 'home-fallback'
    canvas.setAttribute('aria-hidden', 'true')
    traveler.after(canvas)
    try {
      rig = await sequence()
      expose()
    } catch {
      if (!signal.aborted) {
        ready = false
        canvas.remove()
        root.classList.remove('flight-layout', 'render-sequence', 'has-flight')
      }
    }
  }

  async function boot() {
    const shared = await acquireRig(canvas)
    // Context loss may already have switched us to the fallback while loading.
    if (signal.aborted || offline) return
    if (!shared?.stage) return fallback()
    rig = shared
    expose()
  }
  listen(traveler, 'webglcontextlost', fallback)
  boot().catch(fallback)

  return () => {
    if (signal.aborted) return
    controller.abort()
    ready = false
    cancelAnimationFrame(raf)
    clearTimeout(tapTimer)
    ro.disconnect()
    interrupt()
    director.set(false)
    if (offline) canvas.remove()
    root.classList.remove(
      'flight-calm',
      'flight-on',
      'flight-layout',
      'has-flight',
      'has-instruments',
      'render-sequence',
      'touring',
    )
    delete root.dataset.landing
  }
}
