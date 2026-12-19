import { curve } from './timeline.js'

const { sin, cos, PI, min, max, abs } = Math
const mix = (a, b, t) => a + (b - a) * t

// Positions belong to the camera, not to the astronaut's local orbit.
// Each row is [center X, center Y, diameter in short edges, opacity].
// Hidden waypoints let a planet return on the next approach without a cut.
const moon = [
  [0.139, 0.609, 0.119, 0.91],
  [-0.024, 0.48, 0.224, 0.41],
  [0.078, 0.185, 0.063, 0.42],
  [0.04, 0.76, 0.11, 0.3],
  [-0.087, 0.52, 0.191, 0],
  [0.047, 0.84, 0.127, 0.28],
  [0.058, 0.261, 0.073, 0.28],
  [0.085, 0.772, 0.12, 0.36],
  [-0.041, 0.475, 0.188, 0.2],
  [0.062, 0.22, 0.088, 0.41],
  [0.117, 0.49, 0.163, 0.58],
]
const amber = [
  [0.838, 0.222, 0.061, 0.78],
  [0.89, 0.17, 0.083, 0.53],
  [1.026, 0.718, 0.227, 0.49],
  [0.855, 0.197, 0.083, 0.54],
  [0.966, 0.316, 0.109, 0.56],
  [1.091, 0.75, 0.14, 0],
  [0.966, 0.835, 0.134, 0.38],
  [1.025, 0.415, 0.18, 0.24],
  [0.89, 0.16, 0.061, 0.47],
  [1.03, 0.57, 0.179, 0.35],
  [0.915, 0.288, 0.083, 0.61],
]
// More negative or positive values move the horizon away from the pilot.
const wind = [0.012, -0.069, 0.052, -0.047, 0.078, -0.055, 0.044, -0.017, -0.059, 0.071, -0.006]
const clouds = [1, 0.39, 0.3, 0.32, 0.37, 0.19, 0.17, 0.37, 0.18, 0.32, 0.94]
const elevation = [0.002, 0.102, 0.062, 0.13, 0.076, 0.147, 0.049, 0.081, 0.117, 0.091, 0.005]
const roll = [0, -7, 3, -4, 6, -3, 8, 1, -4, 1, 6]

export function skyFrame({ lo, hi, p, width, height, time = 0, quiet = false }) {
  const mobile = width <= 740
  const u = curve((p - 0.024) / 0.952)
  const sample = (arr) => mix(arr[lo], arr[hi], u)
  const arc = 4 * u * (1 - u)
  const boost = arc * arc
  const power = quiet ? 0.53 : 1
  const drift = quiet ? 0 : sin(0.156 * time) * 0.008
  const shift = power * (sample(wind) + drift)
  const altitude = sample(elevation) * power
  const start = mix(Number(lo === 0), Number(hi === 0), u)
  const end = moon.length - 1
  const home = start + mix(Number(lo === end), Number(hi === end), u)
  const haze = sample(clouds)
  const angle = ((sample(roll) * PI) / 180) * power
  const unit = min(width, height)
  function planet(route, side) {
    const a = route[lo],
      b = route[hi]
    const at = (k) => mix(a[k], b[k], u)
    const large = (lo % 2 === 0) === side < 0
    const flyby = power * boost
    const lift = side < 0 ? -0.106 : 0.135
    const size = at(2) + (large ? 0.126 : 0.044) * flyby
    let x = at(0) - shift * 0.22 + side * (large ? 0.013 : -0.052) * flyby
    let y = at(1) + lift * flyby
    let opacity = at(3) * (1 - 0.14 * boost) + 0.195 * boost
    if (mobile) {
      // The copy is below the character on phones. Fly along the outer
      // edges, coming into view only while the text is out of the way.
      const margin = mix(0.027, 0.068, home)
      const edge = side < 0 ? margin : 1 - margin
      x = mix(edge, x, 0.13 + 0.56 * boost)
      const restY = side < 0 ? 0.241 : 0.338
      y = mix(mix(restY, side < 0 ? 0.243 : 0.579, start), y, 0.12 * (1 - start) + 0.71 * boost)
      opacity *= mix(0.48, 0.9, home) + 0.29 * boost
      const toolSide = side < 0 ? [3] : [2, 4]
      const tool = mix(Number(toolSide.includes(lo)), Number(toolSide.includes(hi)), u)
      opacity *= 1 - 0.7 * (1 - boost) * tool
    }
    const still = quiet ? 0 : time
    const dx = quiet ? 0 : unit * 0.006 * sin(still * 0.21 + side)
    const dy = quiet ? 0 : unit * 0.011 * cos(still * 0.32 + side * 1.4)
    return {
      x: width * x + dx,
      y: height * y + dy,
      scale: size * 4,
      tilt: angle * 92 + side * 11 * power * arc + drift * 330,
      opacity,
    }
  }
  return {
    moon: planet(moon, -1),
    amber: planet(amber, 1),
    // The mirrored foreground bank is a closer layer, with more parallax.
    mist: {
      x: shift * width,
      y: height * (altitude + power * arc * 0.047),
      scale: 1 + 0.056 * arc * power,
      opacity: haze,
    },
    bank: {
      x: shift * width * 1.93,
      y: height * (altitude * 1.38 + power * arc * 0.088),
      scale: 1 + 0.16 * arc * power,
      opacity: 0.29 + 0.5 * haze,
    },
    wash: 0.1 + 0.13 * home + 0.47 * boost * power,
    stars: { lo, hi, u, shift: sample(wind) * power, angle, boost, home, power, quiet, mobile },
  }
}

// Fixed coordinates keep the same stars in view in reverse and on resize.
export function starCatalog(count) {
  let state = 9173
  const random = () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296
  return Array.from({ length: count }, () => ({
    x: random() * 1.35 - 0.675,
    y: random() * 1.35 - 0.675,
    z: random(),
    size: 0.83 + 1.32 * random() ** 2,
    bright: 0.66 + 0.34 * random(),
  }))
}

export function starCamera({ lo, hi, u, shift, angle, boost, home, power, quiet, mobile }, w, h) {
  const skip = abs(hi - lo) > 1
  // A jump via the menu is one traversal, even across distant scenes.
  const progress = skip ? (u < 0.5 ? lo : hi) : mix(lo, hi, u)
  const blend = skip ? 1 - curve(boost * 1.06) : 1
  return {
    w,
    h,
    ca: cos(angle),
    sa: sin(angle),
    dx: shift * w * 0.44,
    depth: progress * 0.218 * power,
    trail: quiet || skip ? 0 : boost,
    light: blend * (0.74 + home * 0.28 + boost * 0.39) * (mobile ? 0.98 : 1),
  }
}

export function projectStar(s, c) {
  const distance = s.z - c.depth
  const z = distance - Math.floor(distance)
  const scale = 1.54 / (0.89 + z)
  const dx = s.x * c.w * scale,
    dy = s.y * c.h * scale
  const x = c.w * 0.5 + dx * c.ca - dy * c.sa + c.dx
  const y = c.h * 0.47 + dy * c.ca + dx * c.sa
  const opacity =
    c.light *
    s.bright *
    curve(z / 0.12) *
    curve((1 - z) / 0.14) *
    curve((y / c.h - 0.06) / 0.1) *
    curve((0.92 - y / c.h) / 0.3)
  return { x, y, r: s.size * scale, alpha: min(1, opacity), tail: c.trail * (1 - z) ** 2 }
}

function createStars(canvas) {
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return () => {}
  let width,
    height,
    density,
    list,
    lastKey = ''
  return (state, w, h) => {
    const dpr = min(window.devicePixelRatio || 1, 1.5, 1800 / max(w, h))
    if (w !== width || h !== height || density !== dpr) {
      width = w
      height = h
      density = dpr
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      list = starCatalog(min(320, max(98, Math.round((w * h) / 4720))))
      lastKey = ''
    }
    // Freeze the star canvas at a landing. The clouds and small planets
    // keep drifting on compositor layers without repainting these points.
    const key = [state.lo, state.hi, state.u.toFixed(4), state.quiet].join('/')
    if (key === lastKey) return
    lastKey = key
    const c = starCamera(state, w, h)
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#fff'
    ctx.strokeStyle = '#fff'
    ctx.lineCap = 'round'
    for (const star of list) {
      const { x, y, r, alpha, tail } = projectStar(star, c)
      if (x < -6 || y < -6 || x > w + 6 || y > h + 6 || alpha < 0.012) continue
      if (r > 1.75) {
        ctx.globalAlpha = alpha * 0.23
        ctx.beginPath()
        ctx.arc(x, y, r * 2.72, 0, 2 * PI)
        ctx.fill()
        ctx.globalAlpha = alpha * 0.29
        ctx.beginPath()
        ctx.arc(x, y, r * 1.64, 0, 2 * PI)
        ctx.fill()
      }
      if (tail > 0.056) {
        ctx.globalAlpha = alpha * 0.57
        ctx.lineWidth = min(2, r)
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + (w * 0.5 - x) * tail * 0.112, y + (h * 0.47 - y) * tail * 0.112)
        ctx.stroke()
      }
      ctx.globalAlpha = alpha
      ctx.beginPath()
      ctx.arc(x, y, r, 0, 2 * PI)
      ctx.fill()
    }
  }
}

function place(node, pose, planet = false, mirror = false) {
  const { x, y, opacity, scale, tilt } = pose
  const center = planet ? ' translate(-50%,-50%) rotate(' + tilt.toFixed(2) + 'deg)' : ''
  const move = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)'
  const size = ' scale(' + (mirror ? '-' : '') + scale.toFixed(4) + ',' + scale.toFixed(4) + ')'
  node.style.transform = move + center + size
  node.style.opacity = opacity.toFixed(3)
}

export function createSky(world) {
  const mist = world.querySelector('.mist')
  const bank = world.querySelector('.cloud-bank')
  const moon = world.querySelector('.ice-moon')
  const amber = world.querySelector('.amber-planet')
  const wash = world.querySelector('.upper-sky')
  const stars = createStars(world.querySelector('.starfield'))
  return (input) => {
    const frame = skyFrame(input)
    place(moon, frame.moon, true)
    place(amber, frame.amber, true)
    place(mist, frame.mist)
    place(bank, frame.bank, false, true)
    wash.style.opacity = frame.wash.toFixed(3)
    stars(frame.stars, input.width, input.height)
  }
}
