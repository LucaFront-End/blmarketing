import { burnProfile } from './ascent.js'
import { ease } from './arc.js'

const tau = Math.PI * 2
const fraction = (v) => v - Math.floor(v)
function image(name) {
  const asset = new Image()
  asset.src = '/assets/' + name
  return asset
}

// One short-lived, low-resolution effects layer behind the real model.
// Everything here is sampled from the flight clock, including on slow frames.
export function launchSky(quiet) {
  const canvas = document.createElement('canvas')
  canvas.className = 'bl-launch-sky'
  canvas.setAttribute('aria-hidden', 'true')
  const c = canvas.getContext('2d')
  const cloud = image('cloud-s.webp')
  const amber = image('amber-planet.svg')
  const ice = image('ice-moon.svg')
  const stars = Array.from({ length: 112 }, (_, i) => ({
    x: fraction(i * 0.618 + 0.152),
    y: fraction(i * 0.3777 + Math.sin(i * 13)),
    z: fraction(i * 0.7843),
  }))
  let poster, backdrop, width, height, clouds
  document.body.append(canvas)

  // The sky photograph has opaque edges. Feather it once, before moving
  // through the viewport, so it blends into the atmosphere on both sides.
  function cloudLayer() {
    if (clouds || !cloud.naturalWidth) return clouds
    const layer = document.createElement('canvas')
    layer.width = cloud.naturalWidth
    layer.height = cloud.naturalHeight
    const ctx = layer.getContext('2d')
    if (!ctx) return
    ctx.drawImage(cloud, 0, 0)
    ctx.globalCompositeOperation = 'destination-in'
    const fade = ctx.createLinearGradient(0, 0, 0, layer.height)
    fade.addColorStop(0, 'transparent')
    fade.addColorStop(0.35, 'transparent')
    fade.addColorStop(0.68, '#fff')
    fade.addColorStop(0.82, '#fff')
    fade.addColorStop(1, 'transparent')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, layer.width, layer.height)
    clouds = layer
    return clouds
  }
  function resize(w, h) {
    const density = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1600000 / (w * h)))
    canvas.width = Math.round(w * density)
    canvas.height = Math.round(h * density)
    c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0)
    backdrop = c.createLinearGradient(0, 0, 0, h)
    backdrop.addColorStop(0, '#83bfff')
    backdrop.addColorStop(0.58, '#b8e2ff')
    backdrop.addColorStop(1, '#edfaff')
    width = w
    height = h
  }
  function glow(x, y, radius, tint) {
    const glow = c.createRadialGradient(x, y, 0, x, y, radius)
    glow.addColorStop(0, tint)
    glow.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = glow
    c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius)
  }
  function draw(frame, p, w, h, origin, model) {
    if (!model) {
      if (!poster) {
        poster = image('orbit/hero-s.webp')
        poster.className = 'bl-launch-poster'
        poster.alt = ''
        document.body.append(poster)
      }
      poster.style.transform = 'translate3d(' + frame.x + 'px,' + frame.y + 'px,0) rotate(' +
        -(frame.pose.roll || 0) + 'rad) scale(' + (frame.size / 480) + ')'
    }
    if (!c) return
    if (width !== w || height !== h) resize(w, h)
    c.clearRect(0, 0, w, h)
    const { sky, speed, thrust } = burnProfile(p)
    const { x, y, size } = frame
    const short = Math.min(w, h)
    const travel = quiet ? 0.31 + 0.18 * p : ease((p - 0.12) / 0.72)
    if (sky > 0) {
      c.globalAlpha = sky
      c.fillStyle = backdrop
      c.fillRect(0, 0, w, h)
      glow(w * 0.17, h * (0.16 + travel), w * 0.71, '#d8fff6')
      glow(x, y, 0.55 * short, '#f7fcff')
      const moon = (asset, cx, cy, radius) => {
        if (!asset.naturalWidth) return
        c.globalAlpha = sky * 0.87
        c.drawImage(asset, cx - radius, cy - radius, radius * 2, radius * 2)
      }
      moon(amber, w * 0.128, h * (-0.23 + travel * 1.93), short * 0.095)
      moon(ice, w * 0.91, h * (-0.91 + travel * 1.86), short * 0.163)
      const layer = cloudLayer()
      if (layer) {
        c.globalAlpha = sky * 0.94
        const band = Math.max(w, h * 1.6)
        c.drawImage(layer, (w - band) / 2, (travel * 2.25 - 0.95) * h, band, h * 1.35)
      }
    }
    if (speed > 0) {
      c.lineCap = 'round'
      for (const star of stars) {
        const depth = 0.22 + star.z * 0.78
        const sx = star.x * w + (x - w * 0.5) * depth * -0.13
        const sy = (fraction(star.y + travel * (1.1 + depth * 2.6)) * 1.32 - 0.16) * h
        const len = 1 + h * (quiet ? 0.024 : 0.152) * depth ** 4 * speed
        c.strokeStyle = star.z > 0.95 ? '#fff3ce' : '#fff'
        c.lineWidth = 0.51 + depth * depth * 1.74
        c.globalAlpha = speed * (0.26 + 0.57 * depth)
        c.beginPath()
        c.moveTo(sx, sy)
        c.lineTo(sx + (star.x - 0.5) * len * 0.29, sy + len)
        c.stroke()
      }
    }
    // An expanding pressure ring stays at the point of ignition.
    const ring = (p - 0.06) / 0.25
    if (!quiet && ring > 0 && ring < 1) {
      const radius = origin.size * (0.13 + ring * 1.38)
      const base = origin.y + origin.size * 0.32 + h * 0.15 * ring ** 2
      c.globalAlpha = 0.92 * Math.sin(Math.PI * Math.sqrt(ring))
      glow(origin.x, base, radius * 0.82, '#fff2bb')
      c.lineWidth = 3.5 - 3 * ring
      c.strokeStyle = '#fff'
      c.beginPath()
      c.ellipse(origin.x, base, radius, radius * 0.28, -0.08, 0, tau)
      c.stroke()
    }
    if (thrust > 0) {
      const burn = size * 0.37
      c.globalAlpha = 0.86 * thrust
      glow(x, y + burn, burn * 0.98, '#ffe8b9')
      for (let i = 0; i < 25; i++) {
        const { x: spread, z } = stars[i]
        const age = fraction(z + 6.5 * p)
        const vx = (spread - 0.5) * (0.38 + age * 0.34)
        c.globalAlpha = thrust * (1 - age)
        c.fillStyle = i % 3 ? '#fff' : '#ffac63'
        c.beginPath()
        c.ellipse(x + size * vx, y + burn + age * size * 0.71, 1 + z, 2 + 7 * z, -vx, 0, tau)
        c.fill()
      }
      if (!model) {
        for (const side of [-1, 1]) {
          const jet = x + side * size * 0.105
          const len = burn * (0.97 + 0.15 * Math.sin(p * 86)) * thrust
          c.globalAlpha = thrust
          c.fillStyle = '#ffac57'
          c.beginPath()
          c.moveTo(jet - size * 0.04, y + burn * 0.44)
          c.lineTo(jet + size * 0.04, y + burn * 0.44)
          c.lineTo(jet, y + burn + len)
          c.fill()
        }
      }
    }
    c.globalAlpha = 1
  }
  return { draw, close() { canvas.remove(); poster?.remove() } }
}
