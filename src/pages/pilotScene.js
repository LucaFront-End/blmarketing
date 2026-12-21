import { modelFactory } from './directions.js'
import { playCase } from './playCase.js'
import { camera, props, track, visualProgress, performanceAt } from './flight.js'
import { acquireRig } from '../navigation/voyage.js'
import { ease } from '../navigation/arc.js'
import { direct, pickupState } from '../motion/performance.js'
import { newExhibit, updateExhibit, burn } from '../motion/exhibit.js'
import { newRotation, brandControls } from '../motion/brandFlight.js'
import { footerFrame } from '../motion/footerPilot.js'
import { curve } from '../motion/timeline.js'

const tools = { pilar: 0, mexico: 2, film: 0, contenido: 0, meta: 1, web: 2 }
const stories = {
  services: ['satellite', 'rocket', 'system'],
  social: ['cinema'],
  seo: ['satellite'],
  work: ['cho', 'gao', 'vel', 'rut'],
  plans: ['rocket', 'system', 'satellite'],
  google: ['satellite'],
  captacion: ['rocket'],
  escala: ['system'],
  cho: ['cho'],
  gao: ['gao'],
  vel: ['vel'],
  rut: ['rut'],
}
export async function showPilot(host, id, ready) {
  const canvas = document.querySelector('.studio-ship')
  const studio = document.querySelector('.studio')
  const dock = studio.querySelector('.studio-dock')
  const pin = studio.firstElementChild
  const page = studio.dataset.studio
  const local = studio.contains(host)
  const variant = studio.dataset.side === 'left' ? -1 : 1
  const active = new Set()
  const sequence = props[page]
  const subjectID = page.startsWith('story-') ? page.slice(6) : null
  const screen = page.startsWith('site-')
  const [rig, factory, localModel] = await Promise.all([
    acquireRig(canvas),
    screen
      ? import('../objects/showcase.js').then((m) => m.showcase)
      : subjectID
        ? modelFactory(subjectID)
        : null,
    page === 'gastro' ? modelFactory('tarento') : page === 'tigre' ? modelFactory('tigre') : null,
  ])
  if (!rig || !host.isConnected || host.dataset.scene !== id) return () => {}
  const footerDock = document.querySelector('[data-footer-dock]')
  const launch = footerDock?.closest('[data-footer-launch]') || footerDock
  const cover = studio.previousElementSibling?.querySelector(
    '.bk-tea, .bk-sushi, .bk-salon, .bk-places, .pc-anchor',
  )
  const chapter = host.closest('[data-journey]')
  const gallery = host.closest('[data-project]')
  const exhibit = newExhibit(),
    take = pickupState(),
    brands = newRotation()
  const controls = id === 'about' ? new AbortController() : null
  const updateBrands =
    controls &&
    brandControls(
      (element, type, fn) => element.addEventListener(type, fn, { signal: controls.signal }),
      brands,
    )
  const tool = page === 'plans' ? -1 : (tools[id] ?? -1),
    choices =
      page === 'plans'
        ? [id === 'contenido' ? 'cinema' : id === 'escala' ? 'system' : 'rocket']
        : stories[id],
    phone = id === 'contact'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let time = 0,
    last = 0,
    raf = 0,
    first = true,
    visible = true,
    index = 0,
    passed = 0,
    action = 9,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    settle = 0,
    previous = -1,
    offset = 0
  let greetingAt = null
  function greet(event) {
    if (reduced.matches || event.pointerType === 'touch') return
    if (greetingAt === null || time - greetingAt > 1.4) greetingAt = time
    restart()
  }
  function leaveFooter() {
    greetingAt = null
    if (footerDock?.dataset.ready === 'true') delete footerDock.dataset.ready
  }
  function draw(W, H, frame) {
    rig.stage.resize(W, H, W > 740)
    rig.stage.lens(curve(frame.take.approach * 1.45))
    rig.pose(frame.pose)
    rig.stage.draw(frame)
    if (canvas.style.visibility !== 'visible') canvas.style.visibility = 'visible'
    if (first) {
      ready()
      first = false
    }
  }
  function render(now) {
    raf = 0
    if (!visible || document.hidden || !host.isConnected) return
    const W = document.documentElement.clientWidth,
      H = window.innerHeight
    if (W < 5 || H < 5) return
    const dt = last ? Math.max(0, Math.min(0.085, (now - last) * 0.001)) : 0.025
    last = now
    const quiet = reduced.matches
    time += dt
    if (footerDock && (first || active.has(footerDock))) {
      const bounds = footerDock.getBoundingClientRect()
      if (bounds.width && bounds.height && bounds.top < H && bounds.bottom > 0) {
        if (greetingAt === null && bounds.top + bounds.height * 0.45 < H) greetingAt = time
        draw(W, H, footerFrame(bounds, time, greetingAt === null ? -1 : time - greetingAt, quiet))
        if (footerDock.dataset.ready !== 'true') footerDock.dataset.ready = 'true'
        if (!quiet) raf = requestAnimationFrame(render)
        return
      }
      leaveFooter()
      // Inside the observer's margin, wait for scroll rather than drawing offscreen.
      if (!first && active.size === 1) {
        canvas.style.visibility = 'hidden'
        return
      }
    }
    passed += dt
    action += dt
    const damp = 1 - Math.exp(-dt * 6)
    x += (tx - x) * damp
    y += (ty - y) * damp
    const rect = host.getBoundingClientRect()
    offset += (Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height))) - offset) * damp
    const box = studio.getBoundingClientRect()
    const h = pin.offsetHeight
    const current = track(box.top, box.height - h, h, +studio.dataset.step)
    const entry = local ? 1 : current.entry
    const p = visualProgress.get(studio) ?? current.p
    const step = Math.min(2, Math.floor(p * 3))
    const beat = p * 3 - step
    const cue = performanceAt(page.startsWith('story-') ? id : page, p, quiet)
    const inStudio = entry > 0.6
    const subject = inStudio ? step : -1
    if (previous !== subject) {
      previous = subject
      settle = 1.3
    }
    settle = Math.max(0, settle - dt)
    const plane = camera(rect, dock.getBoundingClientRect(), box.top, h, entry, p, quiet, local, variant)
    // The case cover used to have its pilot below the fold. Approach
    // the scrolling artboard from the outer edge of the cover image.
    if (cover && box.top > 0) {
      const panel = cover.getBoundingClientRect()
      const k = ease(box.top / Math.max(1, Math.min(0.92 * h, box.top + scrollY)))
      const anchor = cover.matches('.pc-anchor')
      const span = anchor ? panel.width : Math.min(panel.width * 0.4, panel.height * 0.53, H * 0.32, 278)
      const corner = anchor ? panel.right : Math.min(W, panel.right + span * 0.18)
      const baseline = anchor ? panel.bottom - span * 0.11 : Math.min(panel.bottom + span * 0.035, H - 14)
      plane.x += (corner - span - plane.x) * k
      plane.y += (baseline - span * 0.89 - plane.y) * k
      plane.size += (span - plane.size) * k
    }
    const handoff = quiet || local ? 0 : Math.sin(entry * Math.PI)
    const sweep = Math.sin(beat * Math.PI)
    const speed = quiet ? 0 : 1
    const lean = cue.bank * entry
    const travel = chapter ? Number(chapter.style.getPropertyValue('--p') || 0) : 0
    const arc = Math.sin(travel * Math.PI)
    const t = time * speed
    const pulse = Math.sin(curve(action / 0.96) * Math.PI)
    const pose = {
      time: t,
      blink: Math.max(0.02, Math.min(1, Math.abs((time % 5.3) - 3.1) * 12)),
      yaw: 0.11 + x * 0.31,
      roll: 0.18 + 0.08 * Math.sin(t * 1.21),
      look: x * 0.75,
      lookY: y * 0.76,
      task: take,
      tilt: offset * -0.33,
      bank: x * 0.13,
      energy: 0.15,
    }
    const gesture = Math.sin(t * 1.6)
    let size = 0.9,
      cx = 0.5
    if (screen) {
      const actionBeat = Math.sin(Math.PI * curve(action / 2.26)) ** 2
      const progress = p + (0.92 - 1.67 * p) * actionBeat
      const up = Math.sin(Math.PI * progress)
      const spin = Math.sin(Math.PI * progress * 2)
      pose.exhibit = {
        factory,
        id: page,
        weight: 1,
        open: 1,
        progress,
        quiet,
        pan: 0.13,
        zoom: 1.13 + 0.1 * up,
        air: 0.04 * up,
        lean: 0.049 * spin,
        brace: 0.61 * up,
        tilt: 0.22,
        turn: 0.05 + 0.4 * spin + 0.25 * x,
        glow: 0x98dfea,
        flash: actionBeat,
        lift: 0.29 * up,
        pop: 0,
      }
      pose.look = 0.71 + 0.2 * x
      pose.lookY = 0.12 - 0.66 * up
      pose.bank = -0.27 * spin
      pose.roll = 0.1 + 0.15 * spin
      pose.yaw = 0.52 + 0.1 * up
      size = 0.91
      cx = 0.32 + 0.025 * spin
    } else if (factory) {
      // Tapping the glove performs the prop's actual action, even at the top of a case.
      // Stay tied to the current scroll position so the return is continuous.
      const preview = Math.sin(Math.PI * curve(action / 2.25)) ** 2
      const demo = p + (0.84 - 1.5 * p) * preview
      const motion = playCase(subjectID, factory, demo, quiet, t, 0.3 * pulse, x, y, 0)
      // Keep the miniature and open glove inside narrow screens.
      const compactCase = W <= 760 || (W <= 970 && H > W)
      if (compactCase) motion.dx *= 0.47
      const pass =
        Math.pow(Math.sin(Math.PI * curve((p - 0.16) / 0.24)), 2) +
        Math.pow(Math.sin(Math.PI * curve((p - 0.535) / 0.23)), 2)
      const thrust = pass * (quiet ? 0.24 : 1)
      motion.pose.exhibit.thrust = thrust
      motion.pose.exhibit.brace += 0.4 * thrust * (1 - motion.pose.exhibit.brace)
      motion.pose.yaw += thrust * 0.22
      motion.pose.roll -= thrust * 0.15
      motion.pose.exhibit.lift += 0.13 * thrust
      motion.pose.lookY -= 0.12 * thrust
      Object.assign(pose, motion.pose)
      size = motion.size
      cx = 0.29 + motion.dx * 0.83 - thrust * (compactCase ? 0.019 : 0.07)
      plane.y += motion.dy * plane.size * 0.81
    } else if (tool >= 0) {
      const grab = action >= 2 ? 1 : 1 - Math.sin(Math.PI * curve(action / 1.85))
      const hold = (1 - handoff * 0.91) * (1 + entry * (cue.grip - 1))
      direct(take, tool, grab * (1 - 0.88 * arc * arc) * hold, dt, t)
      pose.yaw = tool === 1 ? 0.8 : -0.48
      pose.look = tool === 1 ? 0.56 : -0.48
      pose.lookY = 0.4
      pose.roll = tool === 1 ? -0.085 : 0.11
      cx = tool === 1 ? 0.44 : tool === 2 ? 0.595 : 0.56
      size = tool === 2 ? 0.855 : 0.94
    } else if (choices || (sequence && inStudio)) {
      if (gallery) index = Math.max(0, choices.indexOf(gallery.dataset.project))
      else if (choices?.length > 1 && passed > 5.75 && !inStudio) {
        index = (index + 1) % choices.length
        passed = 0
      }
      const item = inStudio && sequence ? sequence[step] : choices[index]
      const show = updateExhibit(exhibit, item, 1 - handoff * 0.9, dt, quiet && action > 5.2)
      if (inStudio && !quiet) {
        show.turn += (local ? 1.55 : 0.83) * Math.sin(2 * Math.PI * beat)
        show.lift += 0.14 * sweep
        if (show.id === 'rocket') show.elapsed = 1.68 + 3.54 * beat
      }
      if (page === 'tigre' && localModel) {
        Object.assign(show, {
          id: 'story-tigre',
          factory: localModel,
          progress: p,
          glow: 0x91defa,
          turn: 0.36 * Math.cos(Math.PI * p) + 0.14 * sweep,
          tilt: 0.19,
          pan: 0.08 * sweep,
          zoom: 0.93,
          air: 0.16 * pulse,
          lean: 0.04 * sweep,
        })
      } else if (localModel && show.id === 'star') {
        const scoop = playCase('tarento', localModel, curve((p - 2 / 3) * 3), quiet, t, pulse, x, y, 0)
        // Retain the handoff envelope while changing to Tarento's actual case miniature.
        Object.assign(show, scoop.pose.exhibit, { open: show.open })
      }
      pose.exhibit = show
      show.turn += 0.18 * x
      if (choices?.length === 1 && show.id !== 'rocket') show.turn += Math.PI * 2 * curve(action / 1.04)
      show.lift += 0.15 * pulse
      pose.yaw = 0.58 + 0.09 * x - 0.15 * show.flash
      pose.look = 0.71 + 0.18 * x
      pose.lookY = 0.26 - 1.65 * show.lift + 0.16 * y
      pose.roll = 0.115 + show.lift * 0.3
      if (show.id === 'rocket') {
        const progress = burn(show.elapsed, show.quiet) * 2 * Math.PI
        const left = (1 - Math.cos(progress)) * 0.5,
          up = Math.sin(progress)
        pose.yaw -= left * 0.81
        pose.look -= left * 1.34
        pose.lookY -= up
        pose.roll += up * 0.14
        show.lift += up * 0.16
      }
      size = 0.81
      cx = 0.427
    } else if (phone) {
      const age = Math.max(
        0,
        Math.min(2.15, time, action, quiet ? 2.15 : 2.15 * (1 - handoff) + p * 1.8 - 0.9 * entry * (1 - p)),
      )
      const talk = curve((age - 0.73) / 1.14)
      pose.call = { age, talk, weight: 1, quiet }
      pose.yaw = -0.18 + talk * 0.26
      pose.roll = 0.12 - 0.18 * talk
      pose.look = -0.69 + 0.76 * talk
      pose.lookY = 0.86 - 0.72 * talk
      cx = 0.59
      size = 0.84
    } else if (id === 'about') {
      const show = updateBrands(dt, 1 - 0.98 * handoff, quiet)
      pose.brands = show
      pose.yaw = 0.56 - 0.13 * show.flick + 0.1 * show.drop
      pose.roll = 0.084 + 0.38 * show.lift
      pose.look = 0.82 - 0.58 * show.flick + 0.14 * show.drop
      pose.lookY = 0.08 - 0.91 * show.flick + 0.98 * show.drop
      size = 0.69
    } else {
      pose.spin = curve(action / 1.4) * Math.PI * 2
      pose.greet = 0.34 + 0.22 * gesture + pulse * 0.5
    }

    if (chapter) {
      pose.bank += arc * (id === 'escala' ? 0.88 : 0.61)
      pose.energy += arc * 0.82
      pose.tilt -= arc * 0.3
      pose.look -= travel * 0.55
      pose.roll += arc * 0.23
      if (!quiet && (id === 'contenido' || id === 'escala'))
        pose.spin = 2 * Math.PI * curve((travel - 0.12) / 0.76)
      else pose.yaw -= travel * 0.84
    }
    const flightOffset = offset * (1 - entry)
    pose.tilt *= 1 - entry
    pose.bank += variant * (0.59 * handoff + 0.24 * lean)
    pose.energy += 0.8 * handoff + 0.19 * Math.abs(lean)
    pose.roll += 0.36 * handoff + 0.18 * lean
    pose.lookY -= 0.28 * lean
    if (inStudio && !factory) {
      pose.roll += cue.roll
      pose.look += cue.look
      pose.spin = (pose.spin || 0) + cue.spin
      pose.energy += Math.abs(cue.bank) * 0.32
      pose.lookY += (step - 1) * 0.18
      if (pose.exhibit && quiet) {
        pose.exhibit.turn += 0.48 * (beat - 0.5)
        pose.exhibit.lift += 0.1 * sweep
      }
    }
    if (!phone && !quiet && ['about', 'services', 'plans'].includes(page) && tool < 0)
      pose.spin = (pose.spin || 0) + Math.PI * 2 * variant * curve(entry)
    if (chapter) {
      pose.yaw += travel * 0.84 * entry * (id === 'captacion' || id === 'about' ? 1 : 0)
      pose.look += travel * 0.55 * entry
    }
    const dim = plane.size
    draw(W, H, {
      pose,
      x: plane.x + cx * dim + dim * 0.009 * Math.sin(t),
      y: plane.y + dim * (0.507 + 0.011 * gesture) + dim * 0.18 * flightOffset * speed,
      size: dim * size * (1 - 0.09 * flightOffset * speed),
      take,
      t,
      still: false,
    })
    if (!quiet || time < 2.6 || action < 2.6 || settle > 0) raf = requestAnimationFrame(render)
  }
  function restart() {
    if (visible && !document.hidden && !raf) {
      last = 0
      raf = requestAnimationFrame(render)
    }
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.add(entry.target)
        else {
          active.delete(entry.target)
          if (entry.target === footerDock) leaveFooter()
        }
      }
      visible = !!active.size
      if (!first && !visible) canvas.style.visibility = 'hidden'
      restart()
    },
    { rootMargin: '160px' },
  )
  if (cover) observer.observe(studio.previousElementSibling)
  observer.observe(host)
  observer.observe(studio)
  const resize = new ResizeObserver(restart)
  resize.observe(host)
  resize.observe(pin)
  resize.observe(canvas)
  if (footerDock) {
    observer.observe(footerDock)
    resize.observe(footerDock)
    launch.addEventListener('pointerenter', greet)
    launch.addEventListener('focus', greet)
  }
  window.addEventListener('scroll', restart, { passive: true })
  reduced.addEventListener('change', restart)
  const update = new MutationObserver(() => {
    if (gallery) action = 0
    restart()
  })
  update.observe(studio, { attributes: true, attributeFilter: ['data-step'] })
  if (gallery) update.observe(gallery, { attributes: true, attributeFilter: ['data-project'] })
  if (chapter && reduced.matches) update.observe(chapter, { attributes: true, attributeFilter: ['style'] })
  const point = (e) => {
    if (e.pointerType === 'touch') return
    const b = e.currentTarget.getBoundingClientRect()
    tx = ((e.clientX - b.left) / b.width) * 2 - 1
    ty = ((e.clientY - b.top) / b.height) * 2 - 1
  }
  function leave() {
    tx = ty = 0
  }
  function trigger() {
    if (action < (factory ? 2.22 : 0.9)) return
    action = 0
    restart()
    if (id === 'about') brands.manual = 1
    if (!gallery && choices?.length > 1) {
      index = (index + 1) % choices.length
      passed = 0
    } else if (exhibit.shown === 'rocket') exhibit.elapsed = 1.56
  }
  if (!local) {
    dock.addEventListener('pointermove', point)
    dock.addEventListener('pointerleave', leave)
    dock.addEventListener('click', trigger)
  }
  host.addEventListener('pointermove', point)
  host.addEventListener('pointerleave', leave)
  host.addEventListener('click', trigger)
  document.addEventListener('visibilitychange', restart)
  render(performance.now())
  return () => {
    cancelAnimationFrame(raf)
    controls?.abort()
    launch?.removeEventListener('pointerenter', greet)
    launch?.removeEventListener('focus', greet)
    leaveFooter()
    window.removeEventListener('scroll', restart)
    reduced.removeEventListener('change', restart)
    observer.disconnect()
    update.disconnect()
    resize.disconnect()
    dock.removeEventListener('pointermove', point)
    dock.removeEventListener('pointerleave', leave)
    dock.removeEventListener('click', trigger)
    host.removeEventListener('pointermove', point)
    host.removeEventListener('pointerleave', leave)
    host.removeEventListener('click', trigger)
    document.removeEventListener('visibilitychange', restart)
  }
}
