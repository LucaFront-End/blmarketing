import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { srcFor, homeShot, webProjects } from '../pages/webWork.js'

// The two screen textures come from the same local artwork as the case.
// Only this floating device is brought into the existing flight rig.
export function showcase(slug) {
  const entry = webProjects['site-' + slug]
  const model = new T.Group(),
    hinge = new T.Group(),
    mobile = new T.Group()
  const graphite = new T.MeshStandardMaterial({ color: 0x142a3c, roughness: 0.31, metalness: 0.39 })
  const silver = new T.MeshStandardMaterial({ color: 0xced6de, roughness: 0.39, metalness: 0.36 })
  const glass = new T.MeshBasicMaterial({ color: 0xfcfcfc })
  function add(parent, geom, mat, x, y, z) {
    const obj = new T.Mesh(geom, mat)
    obj.position.set(x, y, z)
    parent.add(obj)
    return obj
  }
  function block(parent, w, h, d, r, mat, x, y, z) {
    return add(parent, new RoundedBoxGeometry(w, h, d, 2, r), mat, x, y, z)
  }
  function display(parent, i, w, h, x, y, z) {
    const map = new T.TextureLoader().load(i === 0 ? homeShot(entry, true) : srcFor(entry, i), (tex) => {
      const ratio = tex.image.width / tex.image.height
      const u = Math.min(1, w / h / ratio),
        v = Math.min(1, ratio / (w / h))
      tex.offset.set((1 - u) / 2, (1 - v) / 2)
      tex.repeat.set(u, v)
      tex.needsUpdate = true
    })
    map.colorSpace = T.SRGBColorSpace
    return add(
      parent,
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true, toneMapped: false }),
      x,
      y,
      z,
    )
  }
  const pad = new T.Group()
  model.add(hinge, pad, mobile)
  hinge.position.set(0, -0.47, -0.45)
  block(hinge, 1.92, 1.21, 0.088, 0.054, silver, 0, 0.594, 0)
  block(hinge, 1.889, 1.188, 0.073, 0.037, graphite, 0, 0.6, 0.015)
  add(hinge, new T.PlaneGeometry(1.795, 1.042), glass, 0, 0.61, 0.056)
  display(hinge, 0, 1.796, 1.04, 0, 0.61, 0.058)
  block(pad, 1.96, 0.088, 1.2, 0.047, silver, 0, -0.52, 0.091)
  block(pad, 1.708, 0.041, 0.56, 0.022, graphite, 0, -0.47, -0.046)
  block(pad, 0.625, 0.012, 0.35, 0.006, graphite, 0, -0.473, 0.444)
  block(pad, 0.601, 0.015, 0.33, 0.006, silver, 0, -0.473, 0.444)
  for (let i = 0; i < 4; i++) block(pad, 1.65, 0.006, 0.012, 0.002, silver, 0, -0.448, 0.134 - 0.11 * i)
  for (let i = 1; i < 13; i++) block(pad, 0.008, 0.006, 0.525, 0.003, silver, 0.13 * (i - 6.5), -0.448, -0.05)
  block(mobile, 0.62, 1.218, 0.098, 0.047, graphite, 0, 0, 0)
  add(mobile, new T.PlaneGeometry(0.553, 1.079), glass, 0, 0, 0.052)
  display(mobile, 1, 0.55, 1.072, 0, 0, 0.054)
  block(mobile, 0.161, 0.033, 0.022, 0.011, graphite, 0, 0.517, 0.056)
  const ease = (n, a, b) => T.MathUtils.smoothstep(n, a, b)
  model.userData.animate = (p, t) => {
    const rise = ease(p, 0.22, 0.64),
      close = ease(p, 0.52, 0.99)
    hinge.rotation.x = -0.16 - 0.16 * Math.sin(Math.PI * p) + close * 1.69
    const k = (1 - 0.38 * close) * (1 - 0.999 * ease(p, 0.75, 0.97))
    pad.position.y = hinge.position.y + 0.47 * k
    pad.visible = hinge.visible = k > 0.01
    pad.scale.setScalar(k)
    hinge.scale.setScalar(k)
    hinge.position.z = -0.45 * k
    mobile.visible = rise > 0.004
    mobile.scale.setScalar(Math.max(0.001, rise * (0.94 + 0.53 * close)))
    mobile.position.set(0.69 * rise - 0.67 * close, -0.51 + rise * 0.68, 0.79)
    mobile.rotation.set(-0.035, 0.29 * (1 - close), -0.16 * rise + 0.095 * close + 0.025 * Math.sin(t))
  }
  model.userData.animate(0, 0)
  return model
}
