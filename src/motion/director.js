import { webStage, aimAtWeb, hangAtTip } from './webStage.js'
import { newGlide, advance, maneuver, arcPoint, floatOffset } from './glide.js'
import { readRail, transition, curve, resumeProgress, followElapsed, frameSlices } from './timeline.js'
import { direct } from './performance.js'
import { createSky } from './sky.js'
import { brandControls } from './brandFlight.js'
import { burn, newExhibit, updateExhibit, bindExhibit, fitExhibit } from './exhibit.js'
import { postOffice, reviewTrack } from './reviewFlight.js'
import { footerFlight, footerPose } from './footerPilot.js'
import { projectTrack, projectAnchor, projectAt } from './projectRail.js'
import { supportsTouchRail, syncTouchStops, touchFrame, touchMedia } from './touchRail.js'
const mix = (a, b, u) => a + (b - a) * u
const clamp = (n, low, high) => Math.min(high, Math.max(low, n))
const palette = [
  [173, 217, 255],
  [255, 237, 204],
  [166, 239, 218],
  [255, 201, 161],
  [191, 204, 255],
  [255, 216, 210],
  [253, 221, 171],
  [224, 214, 255],
  [195, 237, 217],
  [216, 210, 255],
  [161, 215, 255],
]
// Each pose faces the space where its copy will appear.
const keys = ['yaw', 'roll', 'look', 'reach', 'tiltHand', 'lookY']
const poses = [
  [0.14, 0.17, 0, 0, 0, 0],
  [0.88, -0.13, 0.61, 0.56, 0.17, 0.02],
  [-0.53, 0.11, -0.47, -0.38, 0.1, 0.4],
  [0.85, -0.13, 0.41, 0.38, 0.08, 0.37],
  [-0.54, 0.12, -0.48, -0.41, 0.16, 0.65],
  [0.92, -0.14, 0.48, 0.69, 0.04, 0.33],
  [0.58, -0.05, 0.58, 0.59, 0, 0.23],
  [0.48, 0.11, 0.44, 0.66, 0.02, 0.28],
  [0.91, -0.12, 0.49, 0.84, 0.11, 0.24],
  [-0.56, 0.12, -0.52, -0.55, -0.09, 0.16],
  [-0.54, 0.125, -0.54, -0.9, -0.34, 0.6],
]
function css(node, name, value) {
  if (node.style.getPropertyValue(name) !== value) node.style.setProperty(name, value)
}
export function createDirector(signal, listen) {
  const doc = document.documentElement
  const world = document.querySelector('.cosmos')
  const orbit = world.querySelector('.pathway')
  const sky = createSky(world)
  const updateClients = brandControls(listen)
  const exhibit = newExhibit()
  const display = document.querySelector('.project-stage')
  const telephone = document.querySelector('#answer')
  const launchLink = document.querySelector('[data-footer-launch]')
  let saluteAge = -1
  function salute(event) {
    if (event.pointerType !== 'touch' && saluteAge > 1.4) saluteAge = 0
  }
  listen(launchLink, 'pointerenter', salute)
  listen(launchLink, 'focus', salute)
  let callAge = 0,
    returning = false,
    replay = false
  listen(telephone, 'click', () => {
    if (returning) return
    returning = callAge > 0.05
    replay = true
  })
  bindExhibit(display, exhibit, listen)
  const studio = document.querySelector('.lab')
  const beam = world.querySelector('.beam')
  const review = document.querySelector('.reviews')
  const post = postOffice(review)
  const catalog = document.querySelector('#planes .catalog')
  const launchPlan = document.querySelector('.launch-plan')
  let wave = 0,
    requested = false,
    calm = false
  listen(launchPlan, 'click', () => {
    if (exhibit.shown !== catalog.dataset.mission || !exhibit.open || wave > 0) return
    if (exhibit.shown === 'rocket') {
      if (burn(exhibit.elapsed, calm && !requested)) return
      exhibit.elapsed = 1.4
    }
    requested = true
    wave = 1
  })
  const rails = new Map()
  // Shift the light from warm film to a pink ad, then to a blue browser.
  const lighting = [palette[6], [255, 206, 204], [181, 226, 251]]
  const projectorTint = palette[6].slice()
  let flash = 0
  listen(studio, 'bl-flash', () => {
    flash = 1
  })

  function connect(slot, group, selector) {
    const buttons = [...group.querySelectorAll(selector)]
    const rail = { current: -1, group, buttons }
    rails.set(slot, rail)
    listen(group, 'bl-select', ({ detail }) => {
      if (!doc.classList.contains('directed') || !points[slot]?.hold) return
      window.scrollTo({ top: projectAnchor(points[slot], detail), behavior: 'instant' })
    })
  }
  const webRoot = document.querySelector('.wf')
  const websites = webStage(webRoot)
  connect(4, webRoot, '[data-web-step]')
  connect(5, display.closest('.folio'), '.choose [data-switch]')
  connect(6, studio, '.film-cues button')
  connect(7, review, '[data-review]')
  function followRail(slot, sample) {
    const rail = rails.get(slot)
    const { index, progress } = sample
    const button = rail.buttons[index]
    if (rail.current !== index) {
      rail.current = index
      if (slot === 5) exhibit.wanted = button.dataset.switch.slice(6)
      else if (slot === 7) post.select(index)
      else if (slot === 6) flash = 1
      rail.group.dispatchEvent(new CustomEvent('bl-follow', { detail: button.dataset.switch ?? index }))
    }
    if (slot === 5) exhibit.view = (progress - 0.5) * 0.72
    css(button, '--through', progress.toFixed(4))
  }
  const header = document.querySelector('header')
  const steps = [...document.querySelectorAll('.atlas button')]
  const legs = [...document.querySelectorAll('.leg')].map((wrap) => ({
    wrap,
    pins: [],
    screen: wrap.querySelector('.act'),
    dock: wrap.querySelector('.dock'),
    offset: 0,
  }))
  let W,
    H,
    points = [],
    active = -1,
    glide = newGlide(),
    lastY = -1,
    stopped = 0,
    velocity = 0,
    bank = 0,
    drift = 0
  let x = NaN,
    y = NaN,
    span = NaN,
    rest = NaN
  const coarse = matchMedia(touchMedia)
  const canSnap = supportsTouchRail()
  let touch = false,
    followingFinger = false,
    previousUnit
  // Keep the longer flights for deliberate menu jumps. A swipe can take
  // over immediately, even while a link-triggered animation is in progress.
  listen(document, 'touchmove', (event) => {
    if (event.touches.length === 1) followingFinger = true
  }, { passive: true, capture: true })
  listen(document, 'click', (event) => {
    if (event.target.closest?.('a[href*="#"], .atlas button')) followingFinger = false
  }, { capture: true })
  function set(on) {
    if (doc.classList.contains('directed') === on) return
    doc.classList.toggle('directed', on)
    doc.classList.remove('touch-rail')
    touch = followingFinger = false
    glide = newGlide()
    Object.assign(exhibit, newExhibit())
    post.reset()
    websites.reset()
    for (const rail of rails.values()) rail.current = -1
    x = y = span = NaN
    active = -1
    velocity = bank = drift = 0
    lastY = -1
    stopped = 1
    rest = NaN
    for (const leg of legs) {
      syncTouchStops(leg, null)
      leg.screen.inert = false
      leg.wrap.classList.remove('present')
      leg.wrap.style.removeProperty('height')
      leg.screen.style.removeProperty('translate')
      leg.offset = 0
    }
    if (!on) {
      header.classList.remove('inside', 'passing')
      signal(-1)
    }
  }
  function layout(width, height) {
    const previous = points[active]
    touch = coarse.matches && canSnap
    doc.classList.toggle('touch-rail', touch)
    // The address bar changes innerHeight during a swipe. Keep the distances
    // in small viewport units and use the live height only for the camera.
    const unit = parseFloat(getComputedStyle(world).minHeight) || height
    const resized = width !== W || (touch ? unit !== previousUnit : height !== H)
    let location = -1
    if (resized && previous?.hold) {
      location = touch ? projectAt(previous, scrollY).index : (scrollY - previous.at) / previous.step
    }
    // Hold the reading position when earlier chapters reflow. The FAQ can
    // switch from inline to single-answer layout on a height change alone.
    const readingFAQ = legs[active]?.wrap.id === 'preguntas' && resized
    const largeResize = resized && (width !== W || Math.abs(height - H) > H * 0.25)
    // A second resize may arrive before the astronaut has settled and set
    // "readable" again. The previous frame still knows the exact anchor.
    const atFAQ = readingFAQ && (Math.abs(lastY - previous.at) < 2 || Math.abs(scrollY - previous.at) < 2)
    const keepScene =
      atFAQ ||
      ((readingFAQ || (largeResize && [0, 7, 9].includes(previous?.id))) &&
        legs[active].screen.classList.contains('readable'))
    const sceneDepth = keepScene && previous.extra ? clamp(legs[active].offset / previous.extra, 0, 1) : 0
    W = width
    H = height
    previousUnit = unit
    const gap = Math.round(clamp(0.93 * unit, touch ? 360 : 535, 1160))
    let mark = 0
    const rects = legs.map(({ screen, dock, offset }, i) => {
      const r = dock.getBoundingClientRect()
      let size = r.width,
        y = r.top + r.height * 0.5 + offset
      const extra = Math.max(0, screen.offsetHeight - (touch && i !== legs.length - 1 ? Math.round(unit) : H))
      const box = (selector) => screen.querySelector(selector).getBoundingClientRect()
      // Derive safe areas from the real typography and current locale.
      if (i === 1) {
        const slot = box('.brand-space')
        const parent = box('.agency .bounds')
        const centerX = (W - parent.width) / 2 + slot.left - parent.left + slot.width / 2
        const centerY = slot.top - screen.getBoundingClientRect().top + slot.height / 2
        size = Math.min(size, slot.width / 1.285, slot.height / 1.29)
        return { x: centerX - size * 0.012, y: centerY + 0.018 * size, size, extra }
      }
      if (i === 4) return {
        x: r.left + r.width / 2, y, size, extra,
        ...websites.measure(unit, W, H, extra, touch ? gap : 0),
      }
      if (i === 5) {
        const pad = box('.project-stage')
        // The entire button, including empty space over the palm, is a target.
        // Read absolute X from the centered column, independent of slide-in CSS.
        const folio = box('.folio')
        size = Math.min(pad.width * 0.978, pad.height * 1.065)
        const cx = (W - folio.width + pad.width) * 0.5
        y = pad.top + pad.height * 0.51 + offset
        return {
          x: cx - size * 0.155,
          y,
          size,
          extra,
          ceiling: header.offsetHeight + 6,
          ...projectTrack(unit, rails.get(i).buttons.length, extra),
        }
      }
      if (i === 6 || i === 7 || i === 10) {
        const pad = box(i === 6 ? '.projector-space' : i === 7 ? '.review-space' : '.sculpture')
        const parent = box(i === 6 ? '.campaign-grid' : i === 7 ? '.reviews' : '.contact .bounds')
        const origin = (W - parent.width) / 2 - parent.left
        const cx = pad.left + origin + pad.width * 0.5
        size =
          i === 10
            ? Math.min(pad.width * (W <= 740 ? 1.04 : 1.065), pad.height * 1.166)
            : Math.min(pad.width, pad.height * 1.07)
        y = pad.top - screen.getBoundingClientRect().top + pad.height * 0.5
        const pt = {
          x: cx - size * (i === 10 ? (W <= 740 ? -0.148 : -0.134) : 0.165),
          y,
          size,
          extra,
          ceiling: header.offsetHeight + 6,
        }
        if (i === 7) {
          const seal = box('.letter-seal')
          const paper = box('.review-pile')
          const stacked = pad.bottom <= paper.top + 1
          const top = screen.getBoundingClientRect().top
          return {
            ...pt,
            x: cx - size * 0.065,
            ...reviewTrack(unit, rails.get(7).buttons.length, extra, touch),
            stacked,
            paperX: paper.left + origin + paper.width * (stacked ? 0.83 : 0.025),
            paperY: paper.top - top + paper.height * (stacked ? 0.02 : 0.65),
            sealX: seal.left + origin + seal.width * 0.5,
            sealY: seal.top - screen.getBoundingClientRect().top + seal.height * 0.5,
            diameter: seal.width,
          }
        }
        if (i === 10) {
          const landing = box('[data-footer-dock]')
          pt.footer = {
            x: landing.left - box('.bl-footer').left + landing.width * 0.5,
            y: landing.top - screen.getBoundingClientRect().top + landing.height * 0.5,
            size: landing.width * 0.9,
          }
          return pt
        }
        const screenBox = box('.phone-frame')
        return {
          ...pt,
          ...projectTrack(unit, rails.get(i).buttons.length, extra),
          screenX: screenBox.left + origin + screenBox.width * 0.38,
          screenY: screenBox.top + offset + screenBox.height * 0.48,
          spread: screenBox.height * 0.79,
        }
      }
      if (i === 8) {
        // Read positions relative to the current frame even on a mid-scroll resize.
        const frameTop = screen.getBoundingClientRect().top
        const top = box('.chaptertop').bottom - frameTop + 12
        y = r.top - frameTop + r.height * 0.5
        if (W <= 740)
          return { x: W * 0.651, y, size: Math.min(size, W * 0.447), extra, ceiling: header.offsetHeight + 2 }
        const room = Math.max(130, H - top - 22)
        const col = box('.plans')
        const right = (W + col.width) / 2 - box('.catalog').width
        size = Math.min(room * 1.103, right * 0.773, 595)
        return { x: right * 0.463, y: top + room * 0.5, size, extra, ceiling: header.offsetHeight + 6 }
      }
      return { x: r.left + r.width * 0.5, y, size, extra }
    })
    points = rects.map((r, i) => {
      const at = mark
      const extent = r.extra + (r.hold || 0) + (i === legs.length - 1 ? H : gap)
      mark += extent
      css(legs[i].wrap, 'height', extent + 'px')
      const point = { ...r, at, id: i - 1 }
      syncTouchStops(legs[i], touch ? point : null, H)
      return point
    })
    // Keep the same project on rotation. Ordinary wheel and touch events
    // only read the native position and never capture or cancel scrolling.
    if (
      location >= 0 &&
      location <= previous.count - 1 &&
      (previous.step !== points[active].step || previous.at !== points[active].at)
    ) {
      const y = projectAnchor(points[active], location)
      if (Math.abs(y - scrollY) > 1) window.scrollTo({ top: y, behavior: 'instant' })
    }
    // Leave native scrolling alone when the address bar moves but the FAQ doesn't.
    const sameStart = readingFAQ && previous.at === points[active].at
    if (keepScene && !sameStart && !document.querySelector('dialog[open]')) {
      const target = points[active].at + sceneDepth * points[active].extra
      if (Math.abs(target - scrollY) > 1) window.scrollTo({ top: target, behavior: 'instant' })
    }
    return points
  }
  function select(i) {
    if (active === i) return
    active = i
    legs.forEach((leg, j) => {
      leg.wrap.classList.toggle('present', i === j)
      leg.screen.inert = i !== j
      if (i === j) steps[j].setAttribute('aria-current', 'step')
      else steps[j].removeAttribute('aria-current')
    })
    const target = i >= 2 && i <= 4 ? 'servicios' : legs[i].wrap.id
    header.classList.toggle('inside', i !== 0)
    doc.dataset.landing = target
  }
  listen(document, 'focusin', (e) => {
    if (
      !doc.classList.contains('directed') ||
      !e.target.matches(':focus-visible') ||
      !e.target.closest('.act')
    )
      return
    const point = points[active]
    if (!point?.extra) return
    const box = e.target.getBoundingClientRect()
    const shift = box.bottom > H - 22 ? box.bottom - H + 35 : Math.min(0, box.top - header.offsetHeight - 25)
    if (shift)
      window.scrollTo({
        top:
          (point.hold ? projectAnchor(point, rails.get(active).current) : point.at) +
          clamp(legs[active].offset + shift, 0, point.extra),
        behavior: 'instant',
      })
  })

  function run(dt, params, rig, take) {
    const { time, ox, oy, greeting, rotation, blink, touring, quiet } = params
    const read = readRail(points, scrollY)
    // During the rocket flight the middle of the page passes behind the sky.
    // Skip intermediate props and have the first pose ready before re-entry.
    const ascending = doc.hasAttribute('data-liftoff')
    const physical = ascending ? (scrollY > points[10].at / 2 ? 10 : 0) : read.index + read.phase
    if (ascending && glide.cursor !== physical) {
      glide = { cursor: physical, speed: 0, jump: null }
      x = y = span = NaN
      velocity = bank = drift = 0
    }
    stopped = Math.abs(scrollY - lastY) < 0.51 ? stopped + dt : 0
    lastY = scrollY
    const swiping = touch && followingFinger && !touring && !ascending
    // Mouse wheels can stop halfway. On touch the browser settles at the
    // actual stop, so a second timed landing would fight a slow drag.
    let wanted = physical
    if (swiping || ascending) rest = NaN
    else {
      if (touring || Math.floor(rest) !== read.index || read.phase < 0.01 || read.phase > 0.99) rest = NaN
      const progress = read.index + resumeProgress(read.phase, rest - read.index)
      if (!touring && stopped >= 0.405) rest = physical
      wanted = mix(progress, Math.round(physical), touring ? 0 : curve((stopped - 0.105) / 0.29))
    }
    const { lo, hi, p, pace } = swiping
      ? touchFrame(glide, physical, points.length - 1, dt)
      : advance(glide, wanted, Math.round(physical), points.length - 1, dt, quiet)
    const move = maneuver(lo, hi, p, pace)
    const a = points[lo],
      b = points[hi]
    const frame = transition(p, swiping),
      q = frame.travel
    const i = p < 0.5 ? lo : hi
    const leg = legs[i],
      item = i >= 2 && i <= 4 ? i - 2 : -1
    select(i)
    const sample = (pt) => projectAt(pt, scrollY, rails.get(pt.id + 1).current)
    if (rails.has(i)) followRail(i, sample(points[i]))
    const extra = (pt) => (pt.hold ? sample(pt).shift : clamp(scrollY - pt.at, 0, pt.extra))
    const over = extra(points[i])
    if (i === 10) {
      const depart = W <= 740 ? curve((over - 24) / Math.min(H * 0.21, 168)) : 0
      css(leg.screen, '--depart', depart.toFixed(3))
      leg.screen.toggleAttribute('data-at-footer', depart === 1)
    }
    const web =
      lo === 4 || hi === 4
        ? websites.update(
            points[4],
            dt,
            scrollY,
            i === 4,
            quiet,
            over,
            i === 4 && !touring && !swiping ? curve((stopped - 0.13) / 0.22) : 0,
            Math.max(0, rails.get(4).current),
          )
        : null
    header.classList.toggle('passing', over > 5 && !(i === 4 && web.open > 0.5))
    if (leg.offset !== over) {
      leg.offset = over
      leg.screen.style.translate = '0 ' + -over + 'px'
    }
    const arc = Math.sin(Math.PI * q)
    const side = Math.abs(b.x - a.x) > 0.02 * W ? Math.sign(b.x - a.x) : lo % 2 === 0 ? -1 : 1
    const damp = 1 - Math.exp(-dt * 6.3)
    velocity = mix(velocity, Math.abs(pace), damp)
    bank = mix(bank, side * pace * arc * Math.sign(hi - lo), damp)
    drift = mix(drift, pace * arc, damp)
    const launch = i === 0 ? frame.words : 0
    const descent = lo === 10 || hi === 10
      ? footerFlight(points[10], extra(points[10]), W, H, quiet)
      : null
    if (i !== 10 || descent.landing < 0.5) saluteAge = -1
    else if (saluteAge < 0 && descent.landing > 0.92 && frame.words > 0.85) saluteAge = 0
    else if (saluteAge >= 0) saluteAge += dt
    // On long phone scenes keep the character at the upper edge while
    // the rest of the copy continues to scroll beneath it.
    const flightPath = (pt) => {
      if (pt.footer) return descent
      const shifted = pt.y - extra(pt)
      if (pt.id === 3 && web)
        return {
          x: mix(pt.x, web.x, web.open),
          y: mix(shifted, web.y, web.open),
          size: mix(pt.size, web.size, web.open),
        }
      if (pt.id >= 4 && pt.id <= 7 && W <= 740) return fitExhibit(pt, shifted)
      if (pt.id === 7) return { x: pt.x, y: pt.y, size: pt.size }
      const tuck = pt.id === 8 && W <= 740 ? curve((130 - shifted) / 72) : 0
      return {
        x: mix(pt.x, W * 0.917, tuck),
        y: mix(shifted, 106, tuck),
        size: mix(pt.size, Math.min(62, W * 0.159), tuck),
      }
    }
    const from = flightPath(a),
      to = flightPath(b)
    const landing = p < 0.5 ? from : to
    const path = arcPoint(from, to, lo, hi, q, W, H, W <= 740, quiet)
    const tx = path.x + launch * ox * 10,
      ty = path.y + launch * oy * 7
    const s = path.size
    x = followElapsed(x, tx, dt, Math.max(1300, W * 2.55), 30)
    y = followElapsed(y, ty, dt, Math.max(1300, H * 2.2), 29)
    span = followElapsed(span, s, dt, Math.max(1250, H * 2.5), 30)
    // Both tools and hands share the same camera and shoulder frame.
    const n = frameSlices(dt)
    const grip = 1 - curve((Math.min(p, 1 - p) - 0.047) / 0.182)
    for (let k = 0; k < n; k++)
      direct(take, item, i === 4 ? grip * web.release : grip, dt / n, time - ((n - 1 - k) * dt) / n)
    const idle = floatOffset(time, span, move.air, i === 0, take.approach, quiet)
    const pose = { time, blink, task: take, move }
    keys.forEach((key, j) => {
      pose[key] = mix(poses[lo][j], poses[hi][j], frame.turn)
    })
    pose.greet = launch * greeting
    pose.spin = launch === 1 ? rotation : launch * Math.atan2(Math.sin(rotation), Math.cos(rotation))
    // The visor looks along the route first. The chest banks more slowly,
    // then the legs swing through as the pilot brakes near a destination.
    const lead = side * pace * move.air * Math.sign(hi - lo)
    const tilt = move.axis ? 0.38 : 1
    const float = quiet ? 0.46 : 1
    pose.yaw += ox * launch * 0.26 + idle.yaw + (bank * 0.53 + lead * 0.24) * tilt * float
    pose.roll += ox * launch * 0.07 + idle.roll + tilt * float * (-bank * 0.69 + 0.18 * arc + 0.16 * lead)
    pose.look += ox * launch * 0.82 + (lead * 0.61 - bank * 0.235) * float
    pose.lookY += oy * launch * 0.78 + (lo % 2 === 0 ? 1 : -1) * (q - 0.5) * move.air * 0.84
    pose.reach *= 1 - arc
    pose.bank = bank * 0.62 * tilt * float
    pose.energy = (arc * 0.435 + velocity * 0.38) * float
    pose.drift = drift * 0.51 * float
    pose.turn = bank * 0.51 * tilt * float
    pose.tilt = arc * (lo % 2 === 0 ? 0.235 : -0.19) * float + idle.tilt
    const presenting = i >= 5 && i <= 8
    const showing = presenting ? frame.words * (1 - take.approach) * curve((span - 54) / 73) : 0
    const prop = i === 6 ? 'cinema' : i === 7 ? 'star' : i === 8 ? catalog.dataset.mission : exhibit.wanted
    calm = quiet
    const exhibitPose = updateExhibit(exhibit, prop, showing, dt, quiet)
    // A visitor can request one full orbit even if auto motion is reduced.
    if (
      i !== 8 ||
      !exhibitPose ||
      prop !== exhibitPose.id ||
      (prop === 'rocket' ? exhibitPose.elapsed >= 5.22 : wave <= 0)
    )
      requested = false
    if (requested) exhibitPose.quiet = false
    if (i === 8 && exhibitPose?.id === 'rocket' && exhibitPose.quiet) {
      const lift = Math.sin(Math.PI * curve((exhibitPose.elapsed - 0.57) / 1.66))
      exhibitPose.pop += 0.235 * lift
      exhibitPose.lift += 0.064 * lift
      exhibitPose.flash += 0.41 * lift
    }
    if (i === 6) {
      const pulse = flash
      if (exhibitPose) {
        exhibitPose.flash += pulse
        exhibitPose.lift += 0.17 * pulse
      }
      flash *= Math.exp(-dt * 4.7)
    }
    if (i === 8 && exhibitPose && wave > 0) {
      wave = Math.max(0, wave - dt * 1.06)
      const glow = Math.sin(Math.PI * wave)
      if (!exhibitPose.quiet) {
        if (exhibitPose.id !== 'rocket') exhibitPose.turn -= curve(wave) * Math.PI * 2
        exhibitPose.lift += 0.17 * glow
      }
      exhibitPose.flash += glow * 0.85
    } else if (i !== 8) wave = 0
    if (exhibitPose) {
      const { weight, lift, flash } = exhibitPose
      pose.exhibit = exhibitPose
      pose.yaw = mix(pose.yaw, 0.64 - 0.34 * flash + 0.05 * Math.sin(time * 1.1), weight)
      pose.look = mix(pose.look, 0.56 + 0.13 * exhibit.tilt, weight)
      pose.lookY = mix(pose.lookY, 0.33 - lift * 1.8, weight)
      pose.roll = mix(pose.roll, 0.142 + lift * 0.29, weight)
      if (i === 8 && exhibitPose.id === 'rocket' && !exhibitPose.quiet) {
        const pass = burn(exhibitPose.elapsed) * Math.PI * 2
        const left = (1 - Math.cos(pass)) * 0.5 * weight,
          up = Math.sin(pass) * weight
        pose.yaw -= left * 0.8
        pose.look -= left * 1.36
        pose.lookY -= up * 1.02
        pose.roll += up * 0.14
        exhibitPose.lift += up * 0.15
      }
      pose.blink *= mix(1, exhibitPose.blink, weight)
    }
    const clients = updateClients(dt, i === 1 ? frame.words * (1 - take.approach) : 0, quiet)
    if (clients) {
      const { weight, flick, drop, lift } = clients
      pose.brands = clients
      pose.yaw = mix(pose.yaw, 0.56 - 0.13 * flick + 0.1 * drop, weight)
      pose.roll = mix(pose.roll, 0.084 + 0.38 * lift, weight)
      pose.look = mix(pose.look, 0.82 - 0.58 * flick + 0.14 * drop, weight)
      pose.lookY = mix(pose.lookY, 0.08 - 0.91 * flick + 0.98 * drop, weight)
    }
    if (i === 10 && frame.words > 0.01) {
      if (returning) {
        callAge = Math.max(0, callAge - dt * 1.65)
        if (!callAge) returning = false
      } else if (frame.words > 0.62) {
        if (replay) {
          document.querySelector('.sculpture').dispatchEvent(new Event('ring'))
          replay = false
        }
        callAge = Math.min(2.15, callAge + Math.min(dt, 0.12))
      }
      const talk = curve((callAge - 0.73) / 1.14)
      const weight = frame.words * descent.receiver
      pose.call = { age: callAge, weight, talk, quiet }
      pose.yaw = mix(pose.yaw, -0.18 + talk * 0.26, weight)
      pose.roll = mix(pose.roll, 0.12 - 0.18 * talk, weight)
      pose.look = mix(pose.look, -0.69 + 0.76 * talk, weight)
      pose.lookY = mix(pose.lookY, 0.86 - 0.72 * talk, weight)
      pose.tilt *= 1 - weight * 0.7
      if (descent.landing > 0) {
        const wave = footerPose(time, saluteAge, quiet)
        const blend = descent.landing * frame.words
        for (const key of [...keys, 'greet', 'energy']) pose[key] = mix(pose[key], wave[key] ?? 0, blend)
        pose.roll -= descent.bend * 0.38 * frame.words
        pose.yaw += descent.bend * 0.55 * frame.words
      }
    } else {
      callAge = 0
      returning = replay = false
    }
    const actor = { x: x + idle.x, y: y + idle.y, size: span * idle.scale }
    if (i === 7) post.move(dt, pose, actor, points[7], over, points[7].stacked, quiet, sample(points[7]).progress)
    else if (lo === 7 || hi === 7) post.leave()
    rig.stage.lens(curve(take.approach * 1.45))
    const pointer = i === 4 ? aimAtWeb(web, pose, frame.words, take) : 0
    rig.pose(pose)
    if (pointer > 0) hangAtTip(actor, web, rig.project(0), pointer)
    // Open the chapter only once the pilot has arrived and turned to face it.
    const reading = swiping && (p === 0 || p === 1)
    const arrived = reading || (i === 10 && over > 0)
      ? 1
      : 1 - curve((Math.abs(x - landing.x) / W + Math.abs(y - landing.y) / H - 0.026) / 0.118)
    // On touch the prop can finish settling while the reader sees the text.
    const engaged = swiping || item < 0 ? 1 : take.index === item ? curve((take.approach - 0.38) / 0.48) : 0
    const ready =
      frame.words * (i === 4 ? Math.max(arrived * engaged, curve(web.open * 9)) : arrived * engaged)
    css(leg.screen, '--show', ready.toFixed(3))
    css(leg.screen, '--read', (frame.detail * arrived * engaged).toFixed(3))
    leg.screen.classList.toggle('readable', ready > 0.68)
    if (ready > 0.78) signal(i - 1)
    else if (ready < 0.1) signal(-1)
    if (i === 8) {
      const region = points[8]
      css(launchPlan, '--scene-size', region.size.toFixed(1) + 'px')
      css(launchPlan, '--scene-x', region.x.toFixed(1) + 'px')
      css(launchPlan, '--scene-y', (region.y + (W > 740 ? over : 0)).toFixed(1) + 'px')
      const covered = W <= 740 && (over > region.size * 0.27 || span < 70)
      if (launchPlan.disabled !== covered) launchPlan.disabled = covered
    }
    if (i === 6 && rig.projection && exhibitPose?.open > 0.42) {
      const lens = rig.projection()
      if (lens) {
        const startX = actor.x + lens.x * actor.size,
          startY = actor.y + lens.y * actor.size
        const dx = points[6].screenX - startX,
          dy = points[6].screenY - over - startY
        const length = Math.max(1, Math.hypot(dx, dy))
        const spread = points[6].spread * (rails.get(6).current === 0 ? 0.94 : 0.65)
        beam.style.transform =
          'translate3d(' +
          startX.toFixed(1) +
          'px,' +
          (startY - spread / 2).toFixed(1) +
          'px,0) rotate(' +
          Math.atan2(dy, dx).toFixed(4) +
          'rad)'
        beam.style.width = length.toFixed(1) + 'px'
        beam.style.height = spread.toFixed(1) + 'px'
        beam.style.opacity = (curve((exhibitPose.open - 0.42) / 0.5) * (0.84 + 0.15 * flash)).toFixed(2)
      }
    } else beam.style.opacity = '0'
    const light = lighting[rails.get(6).current] || palette[6]
    for (let ch = 0; ch < 3; ch++)
      projectorTint[ch] = mix(projectorTint[ch], light[ch], 1 - Math.exp(-dt * 6))
    const postTint = post.light(dt)
    const tone = (j) =>
      j === 4 && web
        ? web.tint.map((n, k) => mix(palette[4][k], n, web.open))
        : j === 7
          ? postTint
          : j === 6
            ? projectorTint
            : (j === 8 || j === 5) && exhibit.shown !== 'cinema' && exhibit.shown !== 'star'
              ? exhibit.tint
              : palette[j]
    const color = tone(lo).map((n, k) => Math.round(mix(n, tone(hi)[k], q)))
    css(header, '--tone', 'rgb(' + color.join(' ') + ')')
    css(orbit, '--sat-x', mix(0.395, 0.175, curve((x / W - 0.55) / 0.23)).toFixed(3) + 'em')
    css(world, '--sky-tone', 'rgb(' + color.join(' ') + ')')
    sky({ lo, hi, p, width: W, height: H, time, quiet })
    const ring = mix(
      lo === 10 ? 0.29 : [5, 6, 7, 8, 9].includes(lo) ? 0.44 : 1,
      hi === 10 ? 0.29 : [5, 6, 7, 8, 9].includes(hi) ? 0.44 : 1,
      q,
    )
    css(
      orbit,
      '--strength',
      (ring * (1 - pointer * 0.95) * (1 - showing) * (1 - (clients?.weight ?? 0))).toFixed(3),
    )
    css(orbit, '--spin', (-21 + mix(lo, hi, q) * 28 + Math.sin(time * 0.14) * 11).toFixed(2) + 'deg')
    css(orbit, '--span', actor.size.toFixed(1) + 'px')
    orbit.style.transform = 'translate3d(' + actor.x.toFixed(1) + 'px,' + actor.y.toFixed(1) + 'px,0)'
    return actor
  }
  return { set, layout, run }
}
