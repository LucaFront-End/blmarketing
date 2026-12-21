import { bearing, frameCopy, passage, resting } from './arc.js'
import { changeView } from './skyway.js'
import { ascend } from './liftoff.js'

// This canvas lives outside React's per-route subtree. Both scroll directors
// write in CSS viewport pixels. The same rig renders the connecting flight.
let screen,
  raw,
  shared,
  current,
  trip,
  ascent,
  pose,
  lens,
  offset = 0
let width = 0,
  height = 0,
  compact = false
const viewport = () => [document.documentElement.clientWidth, window.innerHeight]

export function selectScene(id) {
  if (!screen) {
    screen = document.createElement('canvas')
    screen.setAttribute('aria-hidden', 'true')
    screen.width = screen.height = 1
    document.body.append(screen)
  }
  screen.id = id === 'home' ? 'traveler' : ''
  screen.className = id === 'home' ? '' : 'studio-ship'
  screen.style.removeProperty('visibility')
  screen.hidden = false
  if (trip) trip.to = null
  else current = null
  offset = null
}

function paint(frame) {
  if (!raw) return
  const { x, y, size, take, t, still } = frame
  raw.stage.resize(width, height, compact)
  raw.stage.lens(frame.lens ?? 0)
  raw.pose(frame.pose, frame)
  raw.stage.draw({ x, y, size, take, t, still })
  current = frame
}

// Most frames need exactly one skeletal solve. The home director can also
// request a glove or lens projection before committing the frame.
function project(method, args) {
  raw.stage.lens(lens)
  raw.pose(pose)
  return raw[method](...args)
}
function bridge() {
  return {
    pose(input) {
      if (offset === null) offset = trip ? (current?.pose.time || 0) - input.time : 0
      pose = { ...input, time: input.time + offset }
    },
    project(...args) {
      return project('project', args)
    },
    projection(...args) {
      return project('projection', args)
    },
    stage: {
      resize(w, h, low) {
        width = w
        height = h
        compact = low
      },
      lens(value) {
        lens = value
      },
      draw(state) {
        const frame = { ...state, pose, lens }
        if (ascent) ascent.target = frame
        else if (trip) {
          if (trip.swapped) trip.to = frame
        } else paint(frame)
      },
    },
  }
}
async function picture(url) {
  const image = new Image()
  image.src = url
  await image.decode()
  return image
}
async function load(canvas) {
  if (
    !window.WebGL2RenderingContext ||
    !canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance' })
  )
    return null
  const [module, cloud, brand] = await Promise.all([
    import('../pilot.js'),
    picture('/assets/cloud-s.webp'),
    picture('/assets/monograma.svg'),
  ])
  raw = module.astronaut(canvas, cloud, brand)
  if (trip) document.documentElement.setAttribute('data-sailing', 'model')
  canvas.addEventListener(
    'webglcontextlost',
    () => {
      raw = null
      shared = Promise.resolve(null)
      current = null
      if (trip) document.documentElement.setAttribute('data-sailing', 'poster')
      window.dispatchEvent(new Event('bl-context-lost'))
    },
    { once: true },
  )
  return bridge()
}

export function acquireRig(canvas) {
  return (shared ??= load(canvas).catch(() => null))
}

function inFrame(f, w, h) {
  const r = f?.size * 0.35
  return r > 1 && f.x > -r && f.x < w + r && f.y > -r && f.y < h + r
}
function poster(w, h) {
  const image = document.querySelector('.home-fallback') || document.querySelector('.pp-poster, .astro')
  const r = image?.getBoundingClientRect()
  if (r && r.bottom > 0 && r.top < h && r.width > 0)
    return {
      ...resting(w, h),
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      size: Math.min(r.width, r.height),
    }
}
function startPose(w, h) {
  if (trip && current) return frameCopy(current)
  if (!raw) {
    const origin = poster(w, h)
    if (origin) return origin
  }
  if (screen && !screen.hidden && screen.style.visibility !== 'hidden' && inFrame(current, w, h))
    return frameCopy(current)
  // Below the last sticky scene the pilot comes up from the edge of the sky.
  const start = resting(w, h)
  start.y = h + start.size * 0.46
  return start
}
function fly(now) {
  const flight = trip
  if (!flight) return
  const [w, h] = viewport()
  const wall = now - (flight.started ?? now)
  const elapsed = Math.max(wall - 120, flight.animation?.currentTime ?? wall)
  const p = Math.max(flight.progress, elapsed >= flight.duration - 0.01 ? 1 : elapsed / flight.duration)
  flight.progress = p
  const end = !raw ? poster(w, h) : flight.to
  const target = end && inFrame(end, w, h) ? end : resting(w, h, flight.dir)
  if (target !== end) target.y = h + target.size * 0.58
  const frame = passage(flight.from, target, p, w, h, flight.dir, flight.quiet, flight.flip)
  width = w
  height = h
  if (raw) paint(frame)
  else current = frame
  flight.view.draw(frame, p, !!raw)
  if (p < 1) {
    flight.raf = requestAnimationFrame(fly)
    return
  }
  trip = null
  if (raw && end && target !== end) paint(end)
  if (!raw) current = null
  flight.view.close()
  if (flight.next) crossTo(...flight.next)
}

export function crossTo(id, backwards, commit) {
  ascent?.cancel()
  // Coalesce taps before capture. Once underway, complete the current
  // arc faster and continue directly to the most recently chosen route.
  if (trip) {
    if (!trip.swapped) trip.commit = commit
    else {
      trip.next = [id, backwards, commit]
      trip.view.accelerate()
    }
    return
  }
  const [w, h] = viewport()
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches
  const from = startPose(w, h)
  const flip = ['work', 'escala', 'services', 'rut'].includes(id)
  const dir = bearing(backwards)
  const flight = (trip = {
    from,
    dir,
    quiet,
    commit,
    flip,
    backwards,
    model: !!raw,
    swapped: false,
    progress: 0,
    duration: quiet ? 600 : flip ? 1230 : 1060,
  })
  flight.view = changeView(
    flight,
    () => flight.commit(),
    (animation) => {
      if (trip !== flight) return
      flight.animation = animation
      if (flight.next) flight.view.accelerate()
      flight.started = performance.now()
      flight.raf = requestAnimationFrame(fly)
    },
  )
  flight.view.run()
  if (document.hidden) settleTravel()
}

export function settleTravel() {
  ascent?.cancel()
  if (!trip) return
  trip.view.mount()
  cancelAnimationFrame(trip.raf)
  trip.progress = 1
  fly(performance.now())
}

// While returning, the normal scroll directors keep measuring their exact
// destination pose. Only the ascent writes to the shared screen.
export function returnToTop(link, arrived) {
  if (ascent || trip) return
  const html = document.documentElement
  if (html.classList.contains('flight-calm') || scrollY < 16) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    arrived()
    return
  }
  const [w, h] = viewport()
  const dock = link.querySelector('[data-footer-dock]').getBoundingClientRect()
  const model = !!raw && !!current && !screen.hidden
  const from = model && inFrame(current, w, h) && screen.style.visibility !== 'hidden'
    ? frameCopy(current)
    : {
        ...resting(w, h),
        x: dock.left + dock.width / 2,
        y: dock.top + dock.height / 2,
        size: dock.width * 0.9,
      }
  ascent = ascend({
    from,
    model,
    viewport,
    target: (w, h) => model ? ascent.target : poster(w, h),
    render(frame, w, h) {
      width = w
      height = h
      if (model) paint(frame)
    },
    finish(complete) {
      const end = ascent.target
      ascent = null
      if (raw && end) paint(end)
      if (complete) arrived()
    },
  })
}
