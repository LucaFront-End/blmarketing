import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Each set of materials and geometries belongs to a single model. No textures,
// external fonts or global clock. A jump in either scroll direction is safe.
const pi = Math.PI
const turn = pi * 2
const ink = 0x243253,
  dark = 0x17243a,
  ivory = 0xfff7e5,
  white = 0xfafcff
const coral = 0xff6156,
  golden = 0xffba38,
  blue = 0x475eed,
  sky = 0x83d9fc
const green = 0x139f84,
  mint = 0x9bebcb,
  leaf = 0x9fcd48,
  oak = 0xd08c59
const smooth = (a, b, p) => T.MathUtils.smoothstep(p, a, b)
const lift = (p, a, b, c, d) => smooth(a, b, p) * (1 - smooth(c, d, p))
const wave = (p) => Math.sin(pi * p)
const pair = [-1, 1]

function kit(root) {
  const colours = new Map()
  const solids = new Map()
  const material = (color, properties = {}) =>
    new T.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.025, ...properties })
  const gold = material(0xf4b65e, { roughness: 0.23, metalness: 0.49 })
  const silver = material(0xc8d9ef, { roughness: 0.24, metalness: 0.55 })
  const glass = material(0x69dbef, { transparent: true, opacity: 0.32, depthWrite: false, roughness: 0.18 })
  function paint(c) {
    if (c.isMaterial) return c
    if (!colours.has(c)) colours.set(c, material(c))
    return colours.get(c)
  }
  function solid(key, factory) {
    if (!solids.has(key)) solids.set(key, factory())
    return solids.get(key)
  }
  function at(g, m, x, y, z) {
    m.position.set(x, y, z)
    g.add(m)
    return m
  }
  const group = (g, x = 0, y = 0, z = 0) => at(g, new T.Group(), x, y, z)
  const mesh = (g, geo, c, x, y, z) => at(g, new T.Mesh(geo, paint(c)), x, y, z)
  function box(g, c, x, y, z, w, h, d, r = 0.035) {
    const geo = solid(['b', w, h, d, r].join(), () =>
      r > 0 ? new RoundedBoxGeometry(w, h, d, r > 0.05 ? 2 : 1, r) : new T.BoxGeometry(w, h, d),
    )
    return mesh(g, geo, c, x, y, z)
  }
  function ball(g, c, x, y, z, rx, ry = rx, rz = rx) {
    const m = mesh(
      g,
      solid('s', () => new T.SphereGeometry(1, 20, 14)),
      c,
      x,
      y,
      z,
    )
    m.scale.set(rx, ry, rz)
    return m
  }
  function cyl(g, c, x, y, z, r, h, base = r) {
    const geo = solid(['c', r, h, base].join(), () => new T.CylinderGeometry(r, base, h, 24))
    return mesh(g, geo, c, x, y, z)
  }
  function disk(g, c, x, y, z, r, h) {
    const m = cyl(g, c, x, y, z, r, h)
    m.rotation.x = pi / 2
    return m
  }
  function ring(g, c, x, y, z, r, wire) {
    const geo = solid(['r', r, wire].join(), () => new T.TorusGeometry(r, wire, 10, 36))
    return mesh(g, geo, c, x, y, z)
  }
  function tube(g, c, points, radius, angular = false) {
    const vs = points.map((pt) => new T.Vector3(...pt))
    const path = angular ? new T.CurvePath() : new T.CatmullRomCurve3(vs)
    if (angular) for (let i = 1; i < vs.length; i++) path.add(new T.LineCurve3(vs[i - 1], vs[i]))
    return mesh(g, new T.TubeGeometry(path, points.length * 5, radius, 8, false), c, 0, 0, 0)
  }
  function cut(g, c, x, y, z, shape, d, bevel = 0.025) {
    if (Array.isArray(shape)) shape = new T.Shape(shape.map((pt) => new T.Vector2(...pt)))
    const geo = new T.ExtrudeGeometry(shape, {
      depth: d,
      curveSegments: 14,
      steps: 1,
      bevelSegments: 3,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelEnabled: bevel > 0,
    })
    geo.translate(0, 0, -d / 2)
    return mesh(g, geo, c, x, y, z)
  }
  const scene = group(root)
  return { scene, group, box, cyl, disk, ball, ring, tube, cut, material, gold, silver, glass }
}

// Nazaret · El cuarzo se separa de la base, la grifería gira y los cajones
// salen escalonados antes de que la isla vuelva a quedar lista para usar.
function nazaret({ scene: g, group, box, cyl, tube, gold, silver }) {
  g.rotation.set(0.31, -0.37, 0)
  box(g, ink, 0, -0.65, 0, 1.7, 0.16, 0.77)
  box(g, 0x3f6368, 0, -0.19, 0, 1.78, 0.86, 0.86, 0.05)
  for (let i = 0; i < 9; i++) {
    box(g, i % 2 ? oak : 0xedb17a, -0.79 + i * 0.096, -0.18, 0.45, 0.081, 0.78, 0.06, 0.025)
  }
  const drawers = pair.map((s) => {
    const unit = group(g, 0.47, -0.18 + 0.198 * s, 0.455)
    box(unit, 0x75afa5, 0, 0, 0, 0.79, 0.365, 0.07, 0.032)
    box(unit, gold, 0, 0.06, 0.05, 0.3, 0.035, 0.05)
    box(unit, 0x477679, 0, -0.06, -0.268, 0.72, 0.18, 0.51, 0.014)
    box(unit, ivory, 0, 0.034, -0.25, 0.64, 0.018, 0.4, 0.007)
    return unit
  })
  const top = group(g)
  box(top, ivory, 0, 0.29, 0, 2, 0.14, 1.06, 0.055)
  for (const s of pair) box(top, ivory, s * 0.947, -0.185, 0, 0.106, 0.94, 1.054, 0.042)
  box(top, silver, -0.32, 0.363, 0.03, 0.76, 0.02, 0.56)
  box(top, ink, -0.32, 0.375, 0.03, 0.68, 0.016, 0.47)
  box(top, 0x7bafba, -0.32, 0.384, 0.03, 0.61, 0.01, 0.4)
  cyl(top, silver, -0.32, 0.395, 0.03, 0.049, 0.02)
  const tap = group(top, -0.32, 0.37, -0.335)
  cyl(tap, gold, 0, 0.055, 0, 0.066, 0.11)
  tube(
    tap,
    gold,
    [
      [0, 0.06, 0],
      [0, 0.37, 0],
      [0, 0.5, 0.065],
      [0, 0.52, 0.19],
      [0, 0.45, 0.31],
      [0, 0.33, 0.31],
    ],
    0.032,
  )
  cyl(tap, gold, 0, 0.316, 0.31, 0.042, 0.086)
  box(top, oak, 0.53, 0.395, 0, 0.47, 0.065, 0.65, 0.03).rotation.y = -0.15
  return (p) => {
    top.position.y = 0.34 * lift(p, 0.02, 0.3, 0.47, 0.7)
    tap.rotation.y = -0.4 + 1.45 * lift(p, 0.21, 0.52, 0.65, 0.94)
    drawers.forEach((u, i) => {
      u.position.z =
        0.455 + 0.32 * lift(p, 0.39 + i * 0.12, 0.62 + i * 0.11, 0.78 + i * 0.06, 0.94 + i * 0.06)
    })
    g.rotation.y = -0.37 + 0.65 * wave(p)
  }
}

// San José · Un muestrario de piedras veteadas abre un abanico alrededor
// de un remache de bronce. La muestra oscura pasa al frente y se recoge.
function sanjose({ scene: g, group, box, ring, disk, tube, gold }) {
  g.rotation.x = 0.14
  const colours = [0x496585, 0xd6b591, 0x8aaca1, 0xfff8dc, 0x243044]
  const hub = group(g, 0, -0.67, 0)
  g.scale.setScalar(1.04)
  const chips = colours.map((c, i) => {
    const chip = group(hub, 0, 0, (i - 2) * 0.106)
    box(chip, c, 0, 0.57, 0, 0.64, 1.68, 0.1, 0.049)
    const vein = i === 3 ? 0xa99784 : i === 4 ? 0xf4cd90 : 0xefe6cb
    const y = 0.37 + i * 0.096
    tube(
      chip,
      vein,
      [
        [-0.3, y - 0.19, 0.05],
        [-0.09, y + 0.045, 0.05],
        [0.037, y + 0.07, 0.05],
        [0.22, y + 0.31, 0.05],
        [0.3, y + 0.37, 0.05],
      ],
      0.009,
    )
    tube(
      chip,
      vein,
      [
        [0.025, y + 0.07, 0.05],
        [-0.005, y + 0.23, 0.05],
        [0.07, y + 0.43, 0.05],
        [-0.022, 1.365, 0.05],
      ],
      0.005,
    )
    tube(
      chip,
      vein,
      [
        [-0.29, 1.15, 0.05],
        [-0.22, 1.19, 0.05],
        [-0.145, 1.365, 0.05],
      ],
      0.007,
    )
    if (i === 4) {
      box(chip, gold, 0.04, 0.27, 0.056, 0.36, 0.025, 0.012)
      box(chip, gold, 0.105, 0.34, 0.056, 0.23, 0.023, 0.012)
    }
    return chip
  })
  disk(hub, gold, 0, 0, 0, 0.104, 0.62)
  ring(hub, gold, 0, 0, 0.297, 0.154, 0.024)
  disk(hub, ink, 0, 0, 0.314, 0.048, 0.014)
  return (p) => {
    g.rotation.y = -0.28 + 0.57 * wave(p)
    hub.position.y = -0.67 + 0.23 * wave(p)
    chips.forEach((chip, i) => {
      const k = (i - 2) * 0.5
      const open = lift(p, 0.04 * i, 0.37 + 0.04 * i, 0.57 + i * 0.055, 0.81 + 0.047 * i)
      chip.rotation.z = k * (0.45 + open * 0.54) - 0.095 * wave(p * 2)
      chip.position.z = (i - 2) * 0.106 + (i === 4 ? 0.025 * open : 0)
    })
  }
}

// El Vidriero · Cuatro hojas articuladas se pliegan en acordeón hacia el
// espectador y dejan al descubierto un jardín en miniatura.
function vidriero({ scene: g, group, box, cyl, ball, tube, glass, gold }) {
  g.rotation.set(0.15, -0.19, 0)
  box(g, 0xe1c0a8, 0, -0.59, 0, 2.04, 0.2, 1.29, 0.08)
  box(g, 0x86d79d, 0, -0.49, -0.34, 1.98, 0.065, 0.57)
  box(g, 0x4ebfc9, -0.09, -0.451, -0.355, 0.86, 0.025, 0.37)
  for (const [x, y, r] of [
    [-0.72, -0.03, 0.18],
    [0.62, 0.12, 0.22],
    [0.34, -0.15, 0.135],
  ]) {
    cyl(g, oak, x, -0.27, -0.4, 0.035, 0.37)
    ball(g, x > 0 ? green : leaf, x, y, -0.4, r, r * 1.72, r)
  }
  for (const side of pair) {
    box(g, ink, 0.972 * side, 0.09, 0.052, 0.07, 1.19, 0.13)
    box(g, ink, 0, 0.09 + side * 0.577, 0.052, 2, 0.08, 0.14)
  }
  const parts = Array.from({ length: 4 }, (_, i) => {
    const m = group(g)
    box(m, glass, 0, 0, 0, 0.444, 1, 0.03, 0.012)
    for (const s of pair) {
      box(m, 0x457188, 0.219 * s, 0, 0, 0.022, 1.03, 0.041)
      box(m, ink, 0, 0.511 * s, 0, 0.456, 0.048, 0.054)
    }
    for (const offset of [0, 0.09]) {
      tube(
        m,
        white,
        [
          [-0.14 + offset, 0.062, 0.017],
          [0.043 + offset, 0.34, 0.017],
        ],
        0.009,
      )
    }
    if (i === 3) box(m, gold, 0.139, -0.05, 0.056, 0.032, 0.219, 0.062)
    return m
  })
  return (p) => {
    let x = -0.934
    for (let i = 0; i < 4; i += 2) {
      const f = lift(p, 0.04 + 0.106 * i, 0.38 + 0.106 * i, 0.74 - i * 0.057, 1 - i * 0.056)
      const a = 0.07 + 1.28 * f
      const dx = 0.466 * Math.cos(a)
      for (let j = 0; j < 2; j++) {
        const panel = parts[i + j]
        panel.rotation.y = j ? a : -a
        panel.position.set(x + dx / 2, 0.09, 0.052 + 0.233 * Math.sin(a))
        x += dx
      }
    }
    g.rotation.y = -0.19 + 0.48 * wave(p)
  }
}

// Ecogom · La mancuerna despega, gira y rebota sobre la superficie de goma.
function ecogom({ scene: g, group, box, cyl, ring, silver }) {
  g.rotation.set(0.34, -0.24, 0)
  const pad = group(g, 0, -0.52, 0)
  box(pad, dark, 0, -0.05, 0, 1.96, 0.25, 1.26, 0.084)
  box(pad, 0x48536c, 0, 0.07, 0.19, 1.91, 0.097, 0.845)
  box(pad, green, 0, 0.071, -0.423, 1.91, 0.1, 0.385)
  box(pad, leaf, 0, 0.133, -0.423, 1.89, 0.06, 0.38)
  for (let j = 0; j < 22; j++) {
    const x = ((j * 0.671) % 1) * 1.72 - 0.85
    const z = ((j * 0.37) % 1) * 0.725 - 0.18
    box(pad, j % 3 ? 0x8395af : mint, x, 0.119, z, 0.045, 0.009, 0.019).rotation.y = j
  }
  const weight = group(g)
  const axle = (target, c, x, r, w) => {
    const m = cyl(target, c, x, 0, 0, r, w)
    m.rotation.z = pi / 2
  }
  axle(weight, silver, 0, 0.08, 1.47)
  axle(weight, ink, 0, 0.095, 0.59)
  for (let j = -3; j <= 3; j++) axle(weight, 0x738298, j * 0.08, 0.1, 0.02)
  for (const s of pair) {
    axle(weight, mint, s * 0.402, 0.157, 0.1)
    box(weight, ink, s * 0.605, 0, 0, 0.33, 0.62, 0.59, 0.116)
    box(weight, 0x344563, s * 0.62, 0, 0, 0.096, 0.632, 0.606, 0.044)
    ring(weight, leaf, s * 0.772, 0, 0, 0.195, 0.024).rotation.y = pi / 2
    axle(weight, silver, s * 0.776, 0.114, 0.025)
    axle(weight, ink, s * 0.794, 0.065, 0.026)
  }
  return (p) => {
    const jump = lift(p, 0.01, 0.36, 0.48, 0.7)
    const bounce = lift(p, 0.7, 0.797, 0.8, 0.917)
    const squash = lift(p, 0.645, 0.7, 0.701, 0.769)
    g.position.y = 0.137 - jump * 0.368
    weight.position.set(0, -0.085 + jump * 0.923 + bounce * 0.24 - 0.075 * squash, 0.13)
    weight.rotation.set(0, -0.38 * jump, turn * smooth(0.12, 0.635, p))
    pad.scale.y = 1 - 0.37 * squash
    pad.position.y = -0.52 - 0.038 * squash
    g.rotation.y = -0.24 + 0.65 * wave(p)
  }
}

// El Calafate · La cubierta flota sobre el volumen de ladrillo, la marquesina
// avanza y la puerta gira sobre el marco para dar paso a la luz.
function calafate({ scene: g, group, box, ball, gold }) {
  g.rotation.set(0.21, -0.37, 0)
  g.scale.setScalar(0.93)
  box(g, green, 0, -0.535, 0, 2, 0.18, 1.55, 0.08)
  box(g, 0xbce88e, 0, -0.448, 0, 1.978, 0.068, 1.54)
  box(g, ivory, 0.31, -0.387, 0.45, 1.01, 0.07, 0.615)
  box(g, 0xc46249, -0.074, -0.017, -0.16, 1.55, 0.827, 0.99, 0.046)
  for (let i = 0; i < 5; i++) {
    box(g, 0xe88c60, -0.5, -0.318 + i * 0.158, 0.34, 0.675, 0.018, 0.012, 0.005)
    box(g, 0xe88c60, -0.4 - (i % 2) * 0.31, -0.243 + i * 0.158, 0.34, 0.018, 0.145, 0.012, 0.005)
  }
  box(g, dark, -0.516, -0.017, 0.36, 0.452, 0.5, 0.063)
  box(g, sky, -0.516, -0.017, 0.398, 0.372, 0.424, 0.024)
  box(g, ink, -0.516, -0.017, 0.416, 0.023, 0.43, 0.019)
  box(g, dark, 0.204, -0.031, 0.362, 0.482, 0.706, 0.061)
  box(g, 0xffc96a, 0.204, -0.039, 0.392, 0.414, 0.66, 0.014)
  const door = group(g, -0.003, -0.044, 0.41)
  box(door, oak, 0.207, 0, 0, 0.414, 0.624, 0.045)
  for (let i = 0; i < 4; i++) box(door, 0xad6349, 0.075 + i * 0.086, 0, 0.023, 0.015, 0.58, 0.009)
  box(door, gold, 0.35, 0, 0.049, 0.024, 0.185, 0.046)
  const roof = group(g)
  box(roof, ink, -0.074, 0.449, -0.16, 1.693, 0.136, 1.144, 0.048)
  box(roof, 0x495879, -0.074, 0.521, -0.16, 1.529, 0.037, 1.023)
  const porch = group(g, 0, 0, 0.326)
  box(porch, dark, 0.307, 0.324, 0.219, 0.949, 0.093, 0.455)
  for (const x of [-0.114, 0.708]) box(porch, ink, x, -0.027, 0.413, 0.059, 0.677, 0.059)
  for (const [x, size] of [
    [-0.83, 0.129],
    [-0.61, 0.154],
    [-0.398, 0.111],
  ]) {
    ball(g, x < -0.7 ? leaf : green, x, -0.322, 0.55, size, 1.24 * size, size)
  }
  return (p) => {
    roof.position.y = 0.57 * lift(p, 0, 0.28, 0.44, 0.705)
    g.rotation.y = -0.37 + 0.66 * wave(p)
    porch.scale.z = 1 + 0.54 * lift(p, 0.28, 0.52, 0.765, 0.99)
    door.rotation.y = -1.08 * lift(p, 0.48, 0.704, 0.8, 1)
  }
}

// Yestravel · El avión sube entre las nubes, inclina las alas y aterriza
// visualmente en la misma formación que lo recibió.
function yestravel({ scene: g, group, box, cyl, cut, ball, silver }) {
  const plane = group(g)
  g.scale.setScalar(1.067)
  ball(plane, white, 0, 0, 0, 0.97, 0.246, 0.251)
  ball(plane, 0x344881, 0.623, 0.087, 0, 0.254, 0.113, 0.173)
  cut(
    plane,
    blue,
    -0.664,
    0.065,
    0,
    [
      [-0.227, 0],
      [-0.26, 0.438],
      [-0.134, 0.438],
      [0.138, 0],
    ],
    0.092,
    0.025,
  )
  for (const s of pair) {
    const side = group(plane)
    side.rotation.x = (s * pi) / 2
    cut(
      side,
      0xb8cdff,
      0,
      0,
      0.035 * s,
      [
        [0.247, 0.11],
        [-0.174, 0.93],
        [-0.38, 0.93],
        [-0.185, 0.11],
      ],
      0.054,
      0.027,
    )
    cut(
      side,
      blue,
      0,
      0,
      0,
      [
        [-0.603, 0],
        [-0.82, 0.41],
        [-0.965, 0.41],
        [-0.848, 0],
      ],
      0.043,
      0.019,
    )
    box(plane, golden, -0.27, 0.015, 0.918 * s, 0.22, 0.16, 0.052).rotation.z = -0.13
    for (let i = 0; i < 6; i++) {
      const x = -0.53 + i * 0.167
      const z = Math.sqrt(1 - (x / 0.97) ** 2 - 0.074) * 0.251
      ball(plane, ink, x, 0.07, s * z, 0.044, 0.055, 0.021)
    }
    for (const [x, r, d, c] of [
      [0.097, 0.119, 0.33, blue],
      [0.26, 0.114, 0.04, silver],
      [0.282, 0.084, 0.017, dark],
      [0.298, 0.033, 0.014, silver],
    ]) {
      cyl(plane, c, x, -0.167, 0.556 * s, r, d).rotation.z = -pi / 2
    }
    ball(plane, golden, -0.839, 0.36, s * 0.077, 0.054, 0.054, 0.013)
  }
  const clouds = pair.map((s, i) => {
    const cloud = group(g)
    for (const [x, r] of [
      [-0.2, 0.124],
      [0, 0.202],
      [0.21, 0.14],
    ]) {
      ball(cloud, i ? 0xd1ecff : white, x, r * 0.38, 0, r * 1.16, r, r)
    }
    return cloud
  })
  return (p) => {
    plane.position.y = 0.04 + 0.37 * wave(p)
    plane.rotation.set(0.35 + 0.59 * wave(p * 2), -0.44 - 0.44 * wave(p), 0.11 + 0.28 * wave(2 * p))
    clouds.forEach((cloud, i) => {
      const a = turn * p + i * pi
      cloud.position.set(0.725 * Math.cos(a), -0.467 - 0.064 * Math.cos(a), -0.16 + 0.438 * Math.sin(a))
    })
  }
}

// Miguel · La llave de bronce gira media vuelta y la casa de esmalte
// se balancea en la argolla antes de volver a su posición inicial.
function miguel({ scene: g, group, box, cut, ring, disk, gold, silver }) {
  g.rotation.set(0.06, 0.076, 0.225)
  g.scale.setScalar(1.06)
  const key = group(g, -0.454, 0.169, 0)
  ring(key, gold, 0, 0, 0, 0.293, 0.087)
  ring(key, 0xffdb79, 0, 0, 0.067, 0.292, 0.017)
  box(key, gold, 0.834, 0, 0, 1.186, 0.205, 0.129, 0.052)
  box(key, 0xffdd83, 0.88, 0.03, 0.067, 0.998, 0.031, 0.022)
  for (const [x, h] of [
    [0.817, 0.183],
    [1.028, 0.127],
    [1.26, 0.223],
  ]) {
    box(key, gold, x, -0.069 - h / 2, 0, 0.154, h, 0.125)
  }
  const fob = group(g, -0.774, 0.169, 0)
  ring(fob, silver, 0, -0.132, 0, 0.182, 0.034).rotation.y = 0.62
  const house = group(fob, 0, -0.252, 0.124)
  cut(
    house,
    white,
    0,
    0,
    0,
    [
      [0, 0],
      [-0.294, -0.242],
      [-0.294, -0.6],
      [0.294, -0.6],
      [0.294, -0.242],
    ],
    0.112,
    0.034,
  )
  for (const side of pair)
    box(house, coral, side * 0.16, -0.118, 0.05, 0.47, 0.097, 0.139).rotation.z = -side * 0.68
  box(house, blue, -0.085, -0.463, 0.085, 0.187, 0.311, 0.047)
  disk(house, gold, -0.036, -0.465, 0.112, 0.021, 0.013)
  disk(house, sky, 0.144, -0.357, 0.089, 0.078, 0.02)
  ring(house, blue, 0.144, -0.357, 0.098, 0.075, 0.015)
  return (p) => {
    key.rotation.x = pi * lift(p, 0.135, 0.46, 0.601, 0.96)
    fob.rotation.z = 0.225 + 0.58 * wave(2 * p) * wave(p)
    house.rotation.y = -0.16 + 0.63 * wave(2 * p)
    g.rotation.z = 0.225 - 0.44 * wave(p)
    g.position.x = 0.055 + 0.092 * wave(p)
  }
}

// Envíos Flex · La caja abre dos tapas articuladas. Una etiqueta de
// transporte emerge de la boca y vuelve adentro cuando las tapas cierran.
function envios({ scene: g, group, box, cut, ball }) {
  g.rotation.set(0.255, -0.375, 0)
  const kraft = 0xe29c54
  box(g, 0x956039, 0, -0.604, 0, 1.644, 0.112, 1.2)
  for (const s of pair) {
    box(g, kraft, 0, -0.138, s * 0.57, 1.671, 1.014, 0.094)
    box(g, 0xcd773c, s * 0.795, -0.139, 0, 0.087, 1.017, 1.08)
    box(g, 0xffd689, s * 0.703, -0.139, 0.62, 0.065, 1, 0.017)
  }
  const lids = pair.map((side) => {
    const hinge = group(g, 0, 0.371, side * 0.568)
    box(hinge, kraft, 0, 0, -0.284 * side, 1.637, 0.073, 0.566)
    box(hinge, ivory, 0, 0.038, -0.284 * side, 0.264, 0.014, 0.56)
    return hinge
  })
  box(g, green, 0, -0.13, 0.641, 0.848, 0.579, 0.063, 0.03)
  for (const x of [-0.15, 0.09]) {
    cut(
      g,
      white,
      x,
      -0.13,
      0.681,
      [
        [-0.08, 0.145],
        [0, 0.145],
        [0.126, 0],
        [0, -0.145],
        [-0.08, -0.145],
        [0.047, 0],
      ],
      0.019,
      0.009,
    )
  }
  const label = group(g)
  box(label, ivory, 0, 0, 0, 0.984, 0.687, 0.074)
  box(label, ink, -0.163, 0.184, 0.049, 0.444, 0.07, 0.019)
  box(label, green, -0.209, 0.059, 0.049, 0.351, 0.037, 0.019)
  for (let i = 0; i < 16; i++)
    box(label, ink, -0.367 + i * 0.049, -0.157, 0.045, i % 3 ? 0.017 : 0.036, 0.167, 0.014)
  ball(label, coral, 0.302, 0.15, 0.05, 0.115, 0.115, 0.026)
  return (p) => {
    const open = lift(p, 0, 0.29, 0.74, 1)
    const rise = lift(p, 0.23, 0.5, 0.595, 0.79)
    lids.forEach((l, i) => {
      l.rotation.x = pair[i] * 2.09 * open
    })
    label.position.y = -0.16 + 1.061 * rise
    label.rotation.set(-0.155, 0.3 * rise, -0.12 * rise)
    g.rotation.y = -0.375 + 0.56 * wave(p)
    g.position.y = -0.19 * rise
  }
}

// Logística Flex · El utilitario avanza con ruedas en rotación. Las dos
// puertas de atrás se abren, aparece un bulto y el furgón retoma viaje.
function logistica({ scene: g, group, box, disk, ring, cut, silver }) {
  g.rotation.x = 0.182
  g.scale.setScalar(0.97)
  box(g, dark, 0, -0.319, 0, 1.867, 0.177, 0.816)
  box(g, white, 0.518, -0.081, 0, 0.943, 0.573, 0.88, 0.12)
  box(g, white, 0.403, 0.217, 0, 0.677, 0.608, 0.867, 0.111)
  box(g, ink, 0.711, 0.29, 0, 0.142, 0.345, 0.74, 0.06).rotation.z = 0.19
  box(g, golden, -0.376, 0.558, 0, 1.148, 0.143, 0.971, 0.062)
  box(g, 0xe58b29, 0.12, 0.096, 0, 0.122, 0.91, 0.928)
  const wheels = []
  const doors = []
  for (const s of pair) {
    box(g, golden, -0.372, 0.085, s * 0.431, 1.15, 0.942, 0.112, 0.055)
    box(g, ink, 0.423, 0.292, s * 0.435, 0.389, 0.302, 0.046)
    box(g, sky, 0.423, 0.293, s * 0.46, 0.339, 0.255, 0.02)
    box(g, ink, 0.309, 0.035, s * 0.452, 0.101, 0.032, 0.028)
    box(g, ivory, 0.979, 0.018, s * 0.283, 0.044, 0.094, 0.197)
    cut(
      g,
      ink,
      -0.37,
      0.113,
      s * 0.486,
      [
        [0.103, 0.305],
        [-0.201, -0.026],
        [-0.036, -0.026],
        [-0.117, -0.291],
        [0.231, 0.064],
        [0.042, 0.064],
      ],
      0.019,
      0.009,
    )
    const door = group(g, -0.945, 0.084, s * 0.441)
    box(door, 0xffb436, 0, 0, -s * 0.221, 0.069, 0.847, 0.432)
    box(door, coral, -0.038, -0.239, -s * 0.088, 0.029, 0.161, 0.081)
    box(door, ink, -0.047, -0.043, -s * 0.359, 0.039, 0.159, 0.041)
    doors.push(door)
    for (const x of [-0.618, 0.617]) {
      const wheel = group(g, x, -0.362, 0.469 * s)
      disk(wheel, dark, 0, 0, 0, 0.231, 0.153)
      ring(wheel, ink, 0, 0, 0.064 * s, 0.186, 0.036)
      disk(wheel, silver, 0, 0, 0.089 * s, 0.133, 0.043)
      disk(wheel, ink, 0, 0, 0.12 * s, 0.052, 0.027)
      for (let j = 0; j < 3; j++) {
        const a = (turn * j) / 3
        disk(wheel, ink, 0.091 * Math.cos(a), 0.091 * Math.sin(a), 0.114 * s, 0.014, 0.017)
      }
      wheels.push(wheel)
    }
  }
  box(g, ink, 0.976, -0.156, 0, 0.063, 0.142, 0.449)
  const parcel = group(g)
  box(parcel, coral, 0, -0.023, 0, 0.48, 0.401, 0.57)
  box(parcel, ivory, 0, -0.023, 0, 0.491, 0.411, 0.097)
  return (p) => {
    const open = lift(p, 0.235, 0.418, 0.73, 0.875)
    const slide = lift(p, 0.391, 0.545, 0.623, 0.738)
    g.rotation.y = 0.29 + 0.69 * open
    g.position.x = -0.126 * wave(2 * p) + 0.108 * slide
    wheels.forEach((w) => {
      w.rotation.z = -turn * (smooth(0, 0.3, p) + smooth(0.749, 1, p))
    })
    doors.forEach((d, i) => {
      d.rotation.y = pair[i] * 1.66 * open
    })
    parcel.position.x = -0.58 - 0.642 * slide
  }
}

// Lo de Lourdes · La pelota baja por el tobogán siguiendo su curva real,
// rebota dos veces sobre la alfombra y vuelve al punto de partida.
function lourdes({ scene: g, box, ball, group, ring, tube }) {
  g.rotation.set(0.139, -0.305, 0)
  box(g, mint, 0, -0.588, 0, 1.975, 0.179, 1.05, 0.087)
  for (const [x, c] of [
    [-0.622, 0xffc737],
    [0, 0xff8d77],
    [0.622, 0x81baff],
  ]) {
    box(g, c, x, -0.48, 0, 0.61, 0.063, 0.936)
  }
  const route = [
    [-0.66, 0.404],
    [-0.416, 0.399],
    [-0.211, 0.207],
    [0.018, -0.086],
    [0.275, -0.299],
    [0.561, -0.335],
  ]
  const path = new T.CatmullRomCurve3(route.map(([x, y]) => new T.Vector3(x, y, 0)))
  for (const s of pair) {
    tube(
      g,
      0x219ed9,
      route.map(([x, y]) => [x, y, s * 0.249]),
      0.075,
    )
    tube(
      g,
      green,
      [
        [-0.86, -0.419, s * 0.223],
        [-0.753, 0.338, s * 0.223],
        [-0.679, 0.587, s * 0.223],
        [-0.504, 0.583, s * 0.223],
        [-0.402, 0.353, s * 0.223],
        [-0.396, -0.42, s * 0.223],
      ],
      0.044,
    )
  }
  for (let i = 0; i < 4; i++) box(g, ivory, -0.836 + i * 0.031, -0.284 + i * 0.177, 0, 0.134, 0.062, 0.481)
  for (let i = 0; i < 18; i++) {
    const a = path.getPointAt(i / 18),
      b = path.getPointAt((i + 1) / 18)
    box(
      g,
      sky,
      (a.x + b.x) / 2,
      (a.y + b.y) / 2 - 0.042,
      0,
      a.distanceTo(b) + 0.025,
      0.089,
      0.495,
      0.012,
    ).rotation.z = Math.atan2(b.y - a.y, b.x - a.x)
  }
  const toy = group(g)
  ball(toy, coral, 0, 0, 0, 0.159)
  ring(toy, ivory, 0, 0, 0, 0.147, 0.02).rotation.y = pi / 2
  ring(toy, golden, 0, 0, 0, 0.147, 0.019).rotation.x = pi / 2
  return (p) => {
    const s = smooth(0.06, 0.533, p)
    path.getPointAt(s, toy.position)
    toy.position.y += 0.16
    const hop = smooth(0.533, 0.797, p)
    toy.position.x += 0.225 * hop
    toy.position.y += 0.273 * Math.abs(wave(2 * hop)) * (1 - 0.51 * hop) - 0.097 * hop
    const reset = smooth(0.797, 1, p)
    toy.position.x -= 1.446 * reset
    toy.position.y += 0.831 * reset + 0.67 * wave(reset)
    toy.rotation.z = -turn * (2 * s + hop + reset)
    g.rotation.y = -0.305 + 0.572 * wave(p)
  }
}

// Loyola · La lámpara se inclina, se enciende, gira el sillón y el
// almohadón vuelve a acomodarse en el respaldo.
function loyola({ scene: g, group, box, ball, cyl, ring, material, gold }) {
  g.rotation.set(0.16, 0.124, 0)
  cyl(g, 0xefb980, 0, -0.65, 0, 1, 0.116)
  cyl(g, ivory, 0, -0.59, 0, 0.938, 0.04)
  ring(g, 0xdd9273, 0, -0.565, 0, 0.894, 0.016).rotation.x = pi / 2
  const chair = group(g, 0.217, 0, 0.051)
  const jade = 0x55b4a5
  for (const s of pair) {
    for (const z of [-0.256, 0.273])
      cyl(chair, oak, 0.368 * s, -0.438, z, 0.054, 0.263, 0.039).rotation.z = 0.157 * s
    box(chair, jade, 0.488 * s, -0.067, 0.012, 0.193, 0.512, 0.828, 0.096)
  }
  box(chair, green, 0, -0.267, 0, 1.064, 0.223, 0.846, 0.1)
  box(chair, 0x86dacc, 0, -0.09, 0.084, 0.859, 0.204, 0.722, 0.093)
  box(chair, jade, 0, 0.18, -0.298, 1.134, 0.925, 0.311, 0.149).rotation.x = -0.119
  for (const x of [-0.288, 0, 0.288]) ball(chair, green, x, 0.392, -0.165, 0.03)
  const pillow = group(chair, 0, 0.214, 0.027)
  box(pillow, 0xff996d, 0, 0, 0, 0.442, 0.411, 0.24, 0.113)
  ball(pillow, coral, 0, 0, 0.12, 0.031, 0.031, 0.012)
  cyl(g, gold, -0.661, -0.533, -0.133, 0.193, 0.057)
  cyl(g, gold, -0.661, -0.009, -0.133, 0.023, 1.083)
  const lamp = group(g, -0.661, 0.481, -0.133)
  const cloth = material(0xffd490, { emissive: 0xff8a2c, emissiveIntensity: 0 })
  const glow = material(0xfffecc, { emissive: 0xffcb60, emissiveIntensity: 0 })
  cyl(lamp, cloth, 0, 0.088, 0, 0.161, 0.312, 0.279)
  ring(lamp, gold, 0, -0.066, 0, 0.272, 0.012).rotation.x = pi / 2
  ball(lamp, glow, 0, -0.063, 0, 0.084)
  cyl(lamp, gold, 0, 0.256, 0, 0.039, 0.052)
  return (p) => {
    const on = lift(p, 0.037, 0.19, 0.791, 0.991)
    lamp.rotation.z = 0.312 * on
    cloth.emissiveIntensity = 0.625 * on
    glow.emissiveIntensity = 1.63 * on
    chair.rotation.y = -0.344 + 0.678 * lift(p, 0.195, 0.506, 0.68, 1)
    const hover = lift(p, 0.407, 0.615, 0.661, 0.878)
    pillow.position.set(0.091 * wave(p * 2), 0.237 + 0.494 * hover, 0.041 + 0.187 * hover)
    pillow.rotation.set(-0.247, 0, -0.173 + 0.528 * hover)
  }
}

// Cardios · Un corazón esmaltado late dos veces mientras una pequeña esfera
// traza el pulso por el frente y el aro exterior gira alrededor de la pieza.
function cardios({ scene: g, group, cut, tube, ball, ring, gold }) {
  const heart = group(g)
  const path = new T.Shape()
  path.moveTo(0, 0.364)
  path.bezierCurveTo(-0.29, 0.854, -0.902, 0.611, -0.737, 0.082)
  path.bezierCurveTo(-0.644, -0.263, -0.167, -0.592, 0, -0.694)
  path.bezierCurveTo(0.167, -0.592, 0.644, -0.263, 0.737, 0.082)
  path.bezierCurveTo(0.902, 0.611, 0.29, 0.854, 0, 0.364)
  cut(heart, 0xf63a58, 0, 0, 0, path, 0.295, 0.133)
  const pts = [
    [-0.644, 0.06],
    [-0.371, 0.06],
    [-0.254, 0.213],
    [-0.119, -0.253],
    [0.068, 0.326],
    [0.207, -0.103],
    [0.312, 0.06],
    [0.631, 0.06],
  ]
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i]
    ball(heart, white, x, y, 0.299, 0.034)
    if (i)
      tube(
        heart,
        white,
        [
          [...pts[i - 1], 0.299],
          [x, y, 0.299],
        ],
        0.033,
        true,
      )
  }
  const cursor = ball(heart, golden, 0, 0, 0.326, 0.067)
  const orbit = group(g)
  ring(orbit, gold, 0, 0, 0, 1.018, 0.025)
  ball(orbit, mint, 1.018, 0, 0, 0.091)
  ball(orbit, golden, -1.018, 0, 0, 0.059)
  return (p) => {
    const t = smooth(0.102, 0.93, p) * (pts.length - 1)
    const j = Math.min(pts.length - 2, Math.floor(t))
    const k = t - j
    cursor.position.set(
      pts[j][0] * (1 - k) + pts[j + 1][0] * k,
      pts[j][1] * (1 - k) + pts[j + 1][1] * k,
      0.326,
    )
    cursor.scale.setScalar(0.063 + 0.025 * wave(p))
    heart.scale.setScalar(0.966 + 0.109 * Math.pow(wave(2 * p), 8))
    heart.rotation.y = -0.22 + 0.33 * wave(2 * p)
    orbit.rotation.set(0.77, -0.261, -0.643 + turn * p)
  }
}

export const placesCues = {
  nazaret: [
    ['Sube la mesada', 'Worktop lifts'],
    ['Gira la grifería', 'Tap turns'],
    ['Cajones en movimiento', 'Drawers in motion'],
  ],
  sanjose: [
    ['Las primeras vetas', 'First stone veins'],
    ['El abanico abierto', 'Samples fan out'],
    ['Cierra el muestrario', 'Samples fold together'],
  ],
  vidriero: [
    ['Cede la primera hoja', 'First pane folds'],
    ['Aparece el jardín', 'Garden revealed'],
    ['Se cierra la galería', 'Panels close'],
  ],
  ecogom: [
    ['Arriba la mancuerna', 'Lift the weight'],
    ['Giro en el aire', 'Midair spin'],
    ['El rebote', 'The rebound'],
  ],
  calafate: [
    ['Se eleva el techo', 'Roof lifts'],
    ['Avanza la galería', 'Porch extends'],
    ['Se abre la puerta', 'Door opens'],
  ],
  yestravel: [
    ['Despegue', 'Takeoff'],
    ['Entre las nubes', 'Above the clouds'],
    ['Aproximación', 'Final approach'],
  ],
  miguel: [
    ['La llave', 'The key'],
    ['Media vuelta', 'Half a turn'],
    ['El llavero oscila', 'A swinging keyring'],
  ],
  envios: [
    ['Se abre la caja', 'Box opens'],
    ['Sale la etiqueta', 'Label rises'],
    ['Listo para despachar', 'Ready to ship'],
  ],
  logistica: [
    ['Llega el furgón', 'Van arrives'],
    ['Abren las puertas', 'Doors open'],
    ['Vuelve al reparto', 'Back on the road'],
  ],
  lourdes: [
    ['En el tobogán', 'On the slide'],
    ['La pelota baja', 'Ball rolls down'],
    ['Rebote y vuelta', 'Bounce and return'],
  ],
  loyola: [
    ['Se enciende la luz', 'Lamp lights up'],
    ['Gira el sillón', 'Chair turns'],
    ['Cae el almohadón', 'Cushion settles'],
  ],
  cardios: [
    ['Primer latido', 'First beat'],
    ['Seguí el pulso', 'Follow the pulse'],
    ['Otro latido', 'Another beat'],
  ],
}

// Tigre · the jib unfurls as the boat leaves the dock, then luffs on the way back.
function tigre({ scene: g, group, cut, cyl, disk, ball, tube, ring, silver }) {
  const hull = group(g)
  const orange = 0xff763f
  cut(
    hull,
    ink,
    0,
    0,
    0,
    [
      [-0.94, -0.28],
      [0.97, -0.28],
      [0.66, -0.62],
      [-0.67, -0.62],
    ],
    0.5,
    0.055,
  )
  cut(
    hull,
    ivory,
    0,
    0,
    0,
    [
      [-0.98, -0.19],
      [1, -0.19],
      [0.94, -0.3],
      [-0.92, -0.3],
    ],
    0.54,
    0.033,
  )
  for (const side of pair) {
    for (const x of [-0.42, -0.12, 0.18]) disk(hull, sky, x, -0.445, 0.262 * side, 0.061, 0.034)
    ring(hull, orange, 0.54, -0.32, 0.31 * side, 0.12, 0.041)
  }
  cyl(hull, silver, 0.035, 0.46, 0, 0.025, 1.44)
  ball(hull, golden, 0.035, 1.18, 0, 0.054)
  const main = group(hull, 0, -0.1, 0)
  const cloth = new T.Shape()
  cloth.moveTo(0, 0)
  cloth.lineTo(0, 1.16)
  cloth.quadraticCurveTo(-0.62, 0.67, -0.78, 0.03)
  cloth.quadraticCurveTo(-0.34, -0.055, 0, 0)
  cut(main, ivory, 0, 0, 0, cloth, 0.055)
  for (const side of pair)
    tube(
      main,
      orange,
      [
        [-0.64, 0.15, 0.034 * side],
        [-0.39, 0.12, 0.034 * side],
        [-0.03, 0.14, 0.034 * side],
      ],
      0.035,
    )
  const jib = group(hull, 0.12, -0.1, 0)
  cut(
    jib,
    orange,
    0,
    0,
    0,
    [
      [0, 0],
      [0, 1.02],
      [0.67, 0.025],
    ],
    0.045,
  )
  const flag = group(hull, 0.03, 1.1, 0)
  cut(
    flag,
    blue,
    0,
    0,
    0,
    [
      [0, 0.035],
      [-0.4, 0],
      [0, -0.095],
    ],
    0.032,
    0.01,
  )
  return (p, t) => {
    main.rotation.y = 0.23 + 0.33 * wave(p)
    jib.scale.x = 0.65 + 0.35 * smooth(0.04, 0.43, p) - 0.45 * smooth(0.68, 0.99, p)
    jib.rotation.y = -0.32 + 0.29 * Math.cos(turn * p)
    flag.rotation.y = 0.38 * Math.sin(t * 3.25)
    hull.rotation.z = 0.06 * Math.sin(t * 1.63) + 0.12 * Math.sin(turn * p)
    hull.position.y = -0.13 + 0.035 * Math.cos(t * 1.63)
  }
}

const builders = {
  tigre,
  nazaret,
  sanjose,
  vidriero,
  ecogom,
  calafate,
  yestravel,
  miguel,
  envios,
  logistica,
  lourdes,
  loyola,
  cardios,
}
export function places(id) {
  if (!Object.hasOwn(builders, id)) return null
  const root = new T.Group()
  root.name = 'places-' + id
  const pose = builders[id](kit(root))
  root.userData.animate = (p, time) => pose(T.MathUtils.clamp(p, 0, 1), time)
  root.userData.animate(0, 0)
  return root
}
