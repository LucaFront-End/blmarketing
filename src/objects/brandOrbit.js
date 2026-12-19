import * as T from 'three'
import { clients, logoURL } from '../components/clients.js'
import { brandPoint, pathAt } from '../motion/brandFlight.js'

const tau = Math.PI * 2
const porcelain = (color, metalness, roughness) => new T.MeshStandardMaterial({ color, roughness, metalness })
const flat = (color, options) => new T.MeshBasicMaterial({ color, toneMapped: false, ...options })

// Draw the original artwork once at its native aspect ratio. All eight
// textures share the same lighting-independent face and a lit ceramic edge.
function faceMap(brand, image) {
  const size = 512
  const surface = document.createElement('canvas')
  surface.width = surface.height = size
  const ctx = surface.getContext('2d')
  ctx.fillStyle = brand.base ?? '#fff'
  ctx.fillRect(0, 0, size, size)
  const map = new T.CanvasTexture(surface)
  map.colorSpace = T.SRGBColorSpace
  const draw = () => {
    const [x, y, w, h] = brand.crop ?? [0, 0, 1, 1]
    const iw = image.naturalWidth,
      ih = image.naturalHeight
    const W = size * brand.width,
      H = W / brand.ratio
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(image, x * iw, y * ih, w * iw, h * ih, (size - W) / 2, (size - H) / 2, W, H)
    map.needsUpdate = true
  }
  if (image.complete && image.naturalWidth) draw()
  else image.addEventListener('load', draw, { once: true })
  return map
}

function createBadges(parent) {
  const points = [
    [0, -0.1],
    [0.89, -0.1],
    [0.942, -0.091],
    [0.98, -0.066],
    [1, -0.02],
    [1, 0.028],
    [0.98, 0.073],
    [0.942, 0.1],
    [0.89, 0.103],
    [0, 0.103],
  ]
  const shell = new T.LatheGeometry(
    points.map((p) => new T.Vector2(...p)),
    64,
  )
  shell.rotateX(Math.PI / 2)
  const ring = new T.TorusGeometry(0.997, 0.016, 6, 64)
  const face = new T.CircleGeometry(0.912, 64)
  const ceramic = porcelain(0xfffefa, 0.12, 0.21)
  const metal = porcelain(0xffb87e, 0.48, 0.17)
  return clients.map((brand) => {
    const g = new T.Group()
    const image = document.querySelector('img[src="' + logoURL(brand) + '"]')
    const front = new T.Mesh(face, flat(0xffffff, { map: faceMap(brand, image) }))
    front.position.z = 0.106
    g.add(new T.Mesh(shell, ceramic), new T.Mesh(ring, metal), front)
    parent.add(g)
    return g
  })
}

// stage.draw remaps the camera square to a CSS-pixel center and span. Project
// the same normalized badge coordinates onto the links, with a single layout
// read for their shared containing block, independent of WebGL resolution.
const pixels = (value) => Math.round(value * 10) / 10 + 'px'
function placeLink(link, box, frame, x, y, radius) {
  const style = link.style
  const left = pixels(frame.x + frame.size * x - box.left)
  const top = pixels(frame.y - frame.size * y - box.top)
  const diameter = pixels(frame.size * 2 * radius)
  if (style.left !== left) style.left = left
  if (style.top !== top) style.top = top
  if (style.width !== diameter) style.width = style.height = diameter
}

export function createBrandOrbit(scene, glove, camera) {
  const orbit = new T.Group()
  scene.add(orbit)
  const hand = new T.Vector3(),
    projected = new T.Vector3()
  const target = { x: 0, y: 0, z: 0 }
  let marks, thread, track, light, trace, comet
  // Invert the projected size of a unit at a given depth. This also works
  // during the lens transition between the agency and the first service.
  const widthAt = (z) => {
    const m = camera.projectionMatrix.elements
    return (2 * (m[11] * (z - camera.position.z) + m[15])) / m[0]
  }
  function init() {
    marks = createBadges(orbit)
    const orbitPath = new T.BufferGeometry().setFromPoints(
      Array.from({ length: 160 }, (_, j) => {
        const p = pathAt((tau * j) / 160)
        // Push the guide behind all the badges, without changing its projection.
        const d = widthAt(-3.8)
        return new T.Vector3(p.x * d, p.y * d, -3.8)
      }),
    )
    thread = new T.LineLoop(
      orbitPath,
      new T.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    orbit.add(thread)
    track = new T.Group()
    orbit.add(track)
    light = flat(0xfffefa, { transparent: true, depthWrite: false })
    for (let j = 0; j < 2; j++) {
      const rim = new T.Mesh(new T.TorusGeometry(0.51 + 0.19 * j, 0.014, 6, 56), light)
      rim.rotation.x = 1.21
      rim.position.y = j * 0.055
      track.add(rim)
    }
    trace = new T.Group()
    orbit.add(trace)
    const dot = new T.SphereGeometry(1, 10, 8)
    const amber = flat(0xff934f)
    for (let j = 0; j < 9; j++) trace.add(new T.Mesh(dot, j % 3 ? light : amber))
    comet = new T.Mesh(dot, amber)
    orbit.add(comet)
  }
  let active
  return (show, t, frame) => {
    orbit.visible = !!show && show.open > 0.001
    // Projection-only pose probes have no frame and must not move the links.
    const links = frame && show?.open > 0.52 ? show.links : undefined
    if (frame && links !== active) {
      if (active)
        for (const link of active) {
          link.dataset.on = 'false'
          link.style.left = link.style.top = link.style.width = link.style.height = ''
        }
      active = links
      if (active)
        for (const link of active) {
          link.dataset.on = 'true'
          link.removeAttribute('tabindex')
        }
    }
    if (!orbit.visible) return
    if (!marks) init()
    const box = links?.[0]?.offsetParent?.getBoundingClientRect()
    const { open, quiet, flick, drop, position } = show
    const time = t * (quiet ? 0.28 : 1)
    glove.getWorldPosition(hand)
    projected.copy(hand).project(camera)
    target.x = projected.x * 0.5
    target.y = projected.y * 0.5
    target.z = hand.z
    thread.material.opacity = 0.88 * open
    track.position.copy(hand)
    track.position.x += 0.18
    track.position.y += 0.102
    track.position.z -= 0.48
    track.scale.setScalar((0.74 + flick * 0.28 + drop * 0.14) * open)
    light.opacity = (0.84 + 0.16 * Math.cos(time * 2.2)) * open
    trace.position.copy(track.position)
    trace.children.forEach((m, j) => {
      const f = (j * 0.424 + time * 0.47) % 1
      const a = j * 4.1 + f * 0.85
      const radius = 0.47 + f * 0.41
      m.position.set(Math.cos(a) * radius, f * 0.78, Math.sin(a) * radius)
      m.scale.setScalar((0.026 + 0.029 * flick) * Math.sin(Math.PI * f) * open)
    })
    const p = pathAt((position * tau) / marks.length + 0.78)
    const d = widthAt(-3.6)
    comet.position.set(p.x * d, p.y * d, -3.6)
    comet.scale.setScalar(0.05 * open)
    for (let j = 0; j < marks.length; j++) {
      const m = marks[j],
        badge = brandPoint(j, show, target)
      const { near, angle, x, y, z, scale } = badge
      const w = widthAt(z)
      const hover = Math.sin(time * 1.65 + j * 2.6)
      const centerY = y + 0.005 * hover
      m.position.set(x * w, centerY * w, z)
      m.scale.setScalar(w * scale * open)
      if (box && links[j]) placeLink(links[j], box, frame, x, centerY, scale * open)
      m.lookAt(camera.position)
      m.rotateY(-0.25 * Math.cos(angle) + 0.095 * hover + near * (0.24 * flick - 0.26 * drop))
      m.rotateX(0.12 * Math.sin(angle + time * 0.68) + near * 0.13 * flick)
      m.rotateZ(0.085 * Math.sin(time * 0.7 + angle) + 0.2 * near * (flick - drop))
    }
  }
}
