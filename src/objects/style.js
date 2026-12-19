import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// All motion lives under the prop so the astronaut owns the world transform.
// Materials and geometry caches belong to one miniature, never to the page.
const { PI, cos, sin } = Math,
  tau = 2 * PI
const ivory = 0xfff1db,
  navy = 0x192245,
  gold = 0xe8a14d,
  honey = 0xffb525,
  mint = 0x5ad8be,
  rose = 0xff7190
const step = (a, b, p) => T.MathUtils.smoothstep(p, a, b)
const beat = (a, b, p) => sin(PI * step(a, b, p))
const mix = T.MathUtils.lerp
const both = [-1, 1]
function place(parent, o, x, y, z) {
  o.position.set(x, y, z)
  parent.add(o)
  return o
}
function group(parent, x = 0, y = 0, z = 0) {
  return place(parent, new T.Group(), x, y, z)
}
function paint(color, roughness = 0.4, metalness = 0.03) {
  return new T.MeshStandardMaterial({ color, roughness, metalness })
}
function studio() {
  const tones = new Map(),
    shapes = new Map()
  const geo = (key, make) => {
    if (!shapes.has(key)) shapes.set(key, make())
    return shapes.get(key)
  }
  const mesh = (o, g, c, x = 0, y = 0, z = 0) => {
    if (!c.isMaterial) {
      if (!tones.has(c)) tones.set(c, c === gold ? paint(c, 0.26, 0.48) : paint(c))
      c = tones.get(c)
    }
    g.clearGroups()
    return place(o, new T.Mesh(g, c), x, y, z)
  }
  const box = (o, c, x, y, z, w, h, d, r = 0.055) =>
    mesh(
      o,
      geo('box' + [w, h, d, r], () => new RoundedBoxGeometry(w, h, d, 2, r)),
      c,
      x,
      y,
      z,
    )
  const orb = (o, c, x, y, z, w, h = w, d = w) => {
    const m = mesh(
      o,
      geo('s', () => new T.SphereGeometry(1, 18, 12)),
      c,
      x,
      y,
      z,
    )
    m.scale.set(w, h, d)
    return m
  }
  const drum = (o, c, x, y, z, r, h, top = r, n = 28) =>
    mesh(
      o,
      geo('c' + [r, h, top, n], () => new T.CylinderGeometry(top, r, h, n)),
      c,
      x,
      y,
      z,
    )
  const rim = (o, c, x, y, z, r, t, flat = false) => {
    const m = mesh(
      o,
      geo('r' + [r, t], () => new T.TorusGeometry(r, t, 8, 36)),
      c,
      x,
      y,
      z,
    )
    if (flat) m.rotation.x = PI / 2
    return m
  }
  const line = (o, c, points, r, segments = 18) => {
    const curve = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
    return mesh(o, new T.TubeGeometry(curve, segments, r, 7, false), c)
  }
  const rod = (o, c, a, b, r, top = r) => {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b)
    const dir = end.clone().sub(start),
      m = drum(o, c, 0, 0, 0, r, dir.length(), top, 12)
    m.position.lerpVectors(start, end, 0.5)
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize())
    return m
  }
  const turn = (o, c, profile, n = 40) =>
    mesh(
      o,
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        n,
      ),
      c,
    )
  const star = (o, x, y, z, r, c = ivory) => {
    const path = new T.Shape()
    path.moveTo(0, 1)
    for (let i = 0; i < 4; i++) path.quadraticCurveTo(0, 0, sin(((i + 1) * PI) / 2), cos(((i + 1) * PI) / 2))
    const m = mesh(
      o,
      geo('star', () => new T.ExtrudeGeometry(path, { curveSegments: 5, depth: 0.08, bevelEnabled: false })),
      c,
      x,
      y,
      z,
    )
    m.scale.setScalar(r)
    return m
  }
  return { mesh, orb, box, drum, rim, line, rod, turn, star }
}

// Cool Tejidos — needles cross, the wound ball rolls and a curl of yarn unspools.
function cool(o, { orb, rod, rim, line }) {
  const ball = group(o, -0.08, -0.19)
  orb(ball, 0x594099, 0, 0, 0, 0.736)
  const wraps = [
    [0.75, 0.32, 0x8564e9],
    [-0.87, 0.5, 0xba98ff],
    [0.46, -0.48, 0x9870f4],
  ]
  wraps.forEach(([angle, tilt, c], j) => {
    const wind = group(ball)
    wind.rotation.set(tilt, 0.1, angle, 'ZXY')
    for (let i = -4; i <= 4; i++) {
      const y = 0.097 * i
      const ring = rim(wind, c, 0, y, 0, Math.sqrt((0.742 + j * 0.025) ** 2 - y * y), 0.052, true)
      ring.rotation.y = i * 0.024
    }
  })
  const pins = both.map((s) => {
    const pin = group(o, 0.08 * s, -0.11, 0.14 * s)
    rod(pin, 0xffd494, [0, 0, 0], [0, 1.2, 0], 0.026, 0.039)
    rod(pin, gold, [0, 1.14, 0], [0, 1.21, 0], 0.054)
    orb(pin, s === 1 ? rose : mint, 0, 1.264, 0, 0.093)
    return pin
  })
  const curl = line(
    o,
    0xb28aff,
    [
      [0.1, -0.88, 0.3],
      [0.47, -0.92, 0.49],
      [0.92, -0.7, 0.55],
      [0.97, -0.42, 0.55],
      [0.75, -0.38, 0.53],
      [0.69, -0.62, 0.61],
      [1.1, -0.84, 0.69],
    ],
    0.045,
    48,
  )
  return (p) => {
    ball.rotation.set(0.3 * sin(tau * p), -1.95 * step(0.2, 0.77, p), 0.29 * sin(PI * p))
    pins.forEach((pin, i) => {
      pin.rotation.z = (i ? 1 : -1) * (0.42 - 0.58 * beat(0, 0.52, p) + 0.19 * beat(0.38, 0.87, p))
    })
    curl.geometry.setDrawRange(0, 42 * Math.floor(48 * (0.34 + 0.66 * step(0.49, 0.94, p))))
  }
}

// Valencio Atelier — sunglasses unfold, pivot to the sun and catch two reflections.
function atelier(o, { box, line, orb, star, mesh }) {
  const pair = group(o, 0, 0, 0.26),
    pearl = paint(0xffecd1, 0.2, 0.15),
    glass = paint(0x322345, 0.15, 0.2)
  const lens = (w, h, r, d) => {
    const shape = new T.Shape()
    shape.moveTo(-w + r, -h)
    shape.lineTo(w - r, -h)
    shape.quadraticCurveTo(w, -h, w, -h + r)
    shape.lineTo(w, h - r)
    shape.quadraticCurveTo(w, h, w - r, h)
    shape.lineTo(-w + r, h)
    shape.quadraticCurveTo(-w, h, -w, h - r)
    shape.lineTo(-w, -h + r)
    shape.quadraticCurveTo(-w, -h, -w + r, -h)
    return new T.ExtrudeGeometry(shape, {
      depth: d,
      curveSegments: 7,
      bevelSize: 0.026,
      bevelThickness: 0.026,
      bevelSegments: 3,
    }).center()
  }
  const acetate = lens(0.414, 0.333, 0.168, 0.112),
    tint = lens(0.358, 0.273, 0.132, 0.145)
  line(
    pair,
    gold,
    [
      [-0.155, 0.103, 0],
      [0, 0.18, 0.039],
      [0.155, 0.103, 0],
    ],
    0.047,
  )
  const parts = both.map((s) => {
    const frame = group(pair, 0.53 * s)
    frame.rotation.z = 0.16 * s
    mesh(frame, acetate, pearl)
    mesh(frame, tint, glass)
    orb(frame, gold, 0.363 * s, 0.215, 0.092, 0.034)
    const temple = group(frame, s * 0.4, 0.17, -0.085)
    box(frame, gold, s * 0.389, 0.17, -0.135, 0.072, 0.112, 0.202, 0.026)
    line(
      temple,
      navy,
      [
        [0, 0, 0],
        [0, 0, -0.46],
        [0, -0.025, -0.85],
        [0, -0.19, -1.06],
      ],
      0.049,
    )
    box(temple, gold, 0, 0, -0.115, 0.105, 0.11, 0.21, 0.035)
    orb(temple, navy, 0, -0.19, -1.06, 0.057)
    const glint = star(frame, -0.2, 0.13, 0.116, 0.09)
    const shine = box(frame, 0x998cc1, 0.02, 0.02, 0.103, 0.041, 0.363, 0.012, 0.006)
    shine.rotation.z = -0.53
    return { temple, glint, shine }
  })
  return (p) => {
    const swing = beat(0.1, 0.94, p)
    pair.rotation.set(
      -0.17 + 0.7 * swing,
      0.15 - 0.84 * beat(0.27, 0.98, p),
      -0.13 + 0.24 * step(0.48, 0.96, p),
      'YXZ',
    )
    pair.position.z = 0.24 + 0.2 * swing
    parts.forEach(({ temple, glint, shine }, i) => {
      temple.rotation.y = both[i] * (1.34 - 0.96 * step(0.03 + i * 0.12, 0.46 + i * 0.12, p))
      temple.position.z = -0.119 - i * 0.105 * (1 - step(0.1, 0.58, p))
      glint.scale.setScalar(0.063 + 0.107 * beat(0.49 + i * 0.1, 0.88 + i * 0.1, p))
      shine.position.x = -0.11 + 0.28 * step(0.36, 0.93, p)
    })
  }
}

// Valencio Noche — a pleated gown twirls on its gold stand and turns burgundy.
function valencio(o, { turn, orb, drum, rim, star, line }) {
  const fabric = paint(0x2443a4, 0.28, 0.12),
    blue = new T.Color(0x2443a4),
    wine = new T.Color(0x961640)
  const dress = group(o)
  const skirt = turn(
    dress,
    fabric,
    [
      [0, -0.788],
      [0.608, -0.788],
      [0.646, -0.763],
      [0.65, -0.737],
      [0.56, -0.589],
      [0.406, -0.284],
      [0.299, 0.003],
      [0.222, 0.222],
      [0.245, 0.36],
      [0.319, 0.537],
      [0.305, 0.585],
      [0.117, 0.62],
      [0, 0.62],
    ],
    96,
  )
  const pos = skirt.geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i),
      theta = Math.atan2(pos.getZ(i), pos.getX(i))
    const flutes = 1 - step(-0.8, 0.21, y),
      wave = cos(theta * 12 + 1.1 * y) * flutes
    const scale = 1 + 0.074 * wave
    pos.setXYZ(
      i,
      pos.getX(i) * scale,
      y + 0.022 * wave,
      pos.getZ(i) * scale * (1 - 0.28 * step(-0.5, 0.32, y)),
    )
  }
  skirt.geometry.computeVertexNormals()
  const bodice = group(dress, 0, 0.528)
  for (const s of both) {
    orb(bodice, fabric, 0.14 * s, 0.026, 0, 0.184, 0.144, 0.201).rotation.z = s * 0.39
    line(
      bodice,
      gold,
      [
        [s * 0.23, 0.04, 0.118],
        [s * 0.214, 0.228, 0],
        [s * 0.23, 0.04, -0.118],
      ],
      0.019,
    )
  }
  drum(dress, gold, 0, 0.225, 0, 0.247, 0.078, 0.24).scale.z = 0.73
  star(dress, 0, 0.225, 0.193, 0.105)
  drum(o, gold, 0, -0.89, 0, 0.436, 0.084, 0.382)
  drum(o, gold, 0, -0.805, 0, 0.044, 0.224)
  drum(o, gold, 0, 0.751, 0, 0.055, 0.365)
  orb(o, gold, 0, 0.953, 0, 0.082)
  rim(o, ivory, 0, -0.865, 0, 0.39, 0.022, true)
  return (p) => {
    const swish = beat(0.09, 0.91, p)
    dress.rotation.y = tau * step(0.08, 0.88, p) + 0.14 * sin(tau * p)
    dress.scale.set(1 + 0.38 * swish, 1 - 0.092 * swish, 1 + 0.38 * swish)
    fabric.color.copy(blue).lerp(wine, step(0.28, 0.75, p))
  }
}

// Susana Gatti — fabric stretches inside the hoop, a gold needle stitches a flower.
function gatti(o, { drum, rim, box, orb, line, rod }) {
  const hoop = group(o, 0, -0.077)
  const pink = 0xd5366d
  drum(hoop, 0xffe9d8, 0, 0, 0, 0.85, 0.092).rotation.x = PI / 2
  rim(hoop, 0xbc7137, 0, 0, 0, 0.881, 0.078)
  rim(hoop, gold, 0, 0, 0.057, 0.863, 0.026)
  for (const s of both) box(hoop, gold, 0.098 * s, 0.938, 0, 0.104, 0.183, 0.145, 0.033)
  rod(hoop, gold, [-0.205, 0.987, 0], [0.216, 0.987, 0], 0.039)
  orb(hoop, 0xbd663c, 0.221, 0.987, 0, 0.048, 0.084, 0.072)
  line(
    hoop,
    0x268f75,
    [
      [0.08, -0.664, 0.08],
      [-0.036, -0.357, 0.08],
      [0, 0.121, 0.08],
    ],
    0.031,
  )
  for (const s of both)
    orb(hoop, 0x4baa88, 0.159 * s, -0.368 + s * 0.085, 0.088, 0.098, 0.224, 0.037).rotation.z = -s * 0.94
  const petals = []
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8
    const petal = group(hoop, 0, 0.142, 0.09)
    petal.rotation.z = -a
    orb(petal, i % 2 ? rose : pink, 0, 0.285, 0, 0.096, 0.222, 0.049)
    line(
      petal,
      0xffb5ac,
      [
        [0, 0.147, 0.037],
        [0, 0.314, 0.051],
        [0, 0.437, 0.031],
      ],
      0.013,
      6,
    )
    petals.push(petal)
  }
  orb(hoop, honey, 0, 0.142, 0.151, 0.133, 0.133, 0.059)
  const needle = group(hoop)
  rod(needle, gold, [0, 0, 0], [0.42, 0.477, 0.13], 0.003, 0.026)
  rim(needle, gold, 0.453, 0.515, 0.14, 0.048, 0.017)
  line(
    needle,
    rose,
    [
      [0.46, 0.504, 0.141],
      [0.695, 0.499, 0.151],
      [0.774, 0.284, 0.173],
      [0.62, 0.207, 0.17],
    ],
    0.017,
  )
  return (p) => {
    hoop.rotation.z = -0.18 + 0.31 * step(0, 0.4, p) - 0.18 * step(0.56, 1, p)
    const t = step(0.06, 0.91, p)
    petals.forEach((v, i) => v.scale.setScalar(0.55 + 0.45 * step(i / 9, (i + 2) / 9, t)))
    needle.position.set(
      0.466 * sin(t * tau),
      0.142 + 0.466 * cos(t * tau),
      0.113 + 0.136 * (1 - cos(8 * tau * t)) * 0.5,
    )
    needle.rotation.z = 0.33 * sin(t * tau * 2)
  }
}

// Vía Trillini — the arcade bicycle rolls in, then flowers bloom in the basket.
function trillini(o, { rim, rod, line, box, orb, drum }) {
  const bike = group(o, 0, -0.081)
  const red = 0xe54860,
    green = 0x15866b
  const wheels = both.map((s) => {
    const wheel = group(bike, s * 0.644, -0.327)
    rim(wheel, navy, 0, 0, 0, 0.37, 0.053)
    rim(wheel, ivory, 0, 0, 0, 0.333, 0.026)
    for (let i = 0; i < 5; i++) {
      const a = (i * PI) / 5,
        x = 0.34 * cos(a),
        y = 0.34 * sin(a)
      rod(wheel, 0xbab1cd, [-x, -y, 0], [x, y, 0], 0.011)
    }
    orb(wheel, gold, 0, 0, 0, 0.07)
    return wheel
  })
  const hub = [-0.105, -0.308, 0.084],
    seat = [-0.313, 0.315, 0.084],
    back = [-0.644, -0.327, 0.084]
  for (const [a, b] of [
    [hub, seat],
    [hub, back],
    [back, seat],
    [
      [0.644, -0.327, 0.083],
      [0.343, 0.558, 0.083],
    ],
  ])
    rod(bike, red, a, b, 0.037)
  line(bike, red, [hub, [0.148, -0.213, 0.084], [0.414, 0.303, 0.084]], 0.049)
  line(
    bike,
    red,
    [
      [-0.272, 0.168, 0.084],
      [0.015, 0.002, 0.084],
      [0.425, 0.269, 0.084],
    ],
    0.028,
  )
  line(
    bike,
    navy,
    [
      [0.362, 0.426, 0.08],
      [0.314, 0.641, 0.08],
      [0.128, 0.658, 0.123],
    ],
    0.035,
  )
  orb(bike, navy, -0.299, 0.341, 0.084, 0.185, 0.066, 0.106)
  rim(bike, gold, hub[0], hub[1], 0.152, 0.128, 0.024)
  const pedals = group(bike, hub[0], hub[1], 0.182)
  for (const s of both) {
    rod(pedals, gold, [0, 0, 0], [s * 0.17, 0, 0], 0.023)
    box(pedals, navy, s * 0.17, 0, 0.046, 0.079, 0.056, 0.139, 0.02)
  }
  const basket = group(bike, 0.702, 0.283, 0.108)
  rod(bike, gold, [0.372, 0.426, 0.085], [0.684, 0.297, 0.084], 0.032)
  rod(bike, red, [0.644, -0.327, 0.083], [0.674, 0.169, 0.08], 0.021)
  drum(basket, 0xd68645, 0, 0, 0, 0.165, 0.32, 0.252, 16)
  for (let i = 0; i < 3; i++)
    rim(basket, i === 2 ? ivory : gold, 0, -0.093 + 0.12 * i, 0, 0.19 + i * 0.033, 0.022, true)
  const blooms = [
    [-0.17, 0.27, ivory],
    [0.12, 0.319, rose],
    [-0.03, 0.446, honey],
  ].map(([x, y, c]) => {
    rod(basket, green, [0, 0.105, 0], [x, y, 0], 0.021)
    const head = group(basket, x, y, 0.024)
    for (let i = 0; i < 5; i++) orb(head, c, 0.083 * cos((i * tau) / 5), 0.083 * sin((i * tau) / 5), 0, 0.067)
    orb(head, 0xf77935, 0, 0, 0.043, 0.063)
    return head
  })
  for (const s of both) orb(basket, green, 0.214 * s, 0.212, 0, 0.141, 0.052, 0.062).rotation.z = s * 0.82
  return (p) => {
    const miles = step(0, 0.74, p)
    for (const w of wheels) w.rotation.z = -8.9 * miles
    pedals.rotation.z = -5.8 * miles
    bike.rotation.z = 0.24 * beat(0.08, 0.63, p)
    bike.rotation.y = 0.24 - 0.48 * step(0.02, 0.66, p)
    blooms.forEach((flower, i) => {
      flower.scale.setScalar(0.405 + 0.595 * step(0.28 + i * 0.144, 0.69 + i * 0.142, p))
      flower.rotation.z = 1.44 * sin(p * PI + i * 0.4)
    })
  }
}

// Bee Nature Market — a wooden dipper rises, stretching a strand of honey as a bee circles.
function bee(o, { turn, rim, orb, drum, rod, line }) {
  const amber = paint(0xef7e12, 0.2, 0.15),
    wood = 0xb76326
  const pot = group(o, 0, -0.32)
  turn(pot, amber, [
    [0, -0.574],
    [0.49, -0.574],
    [0.606, -0.53],
    [0.687, -0.406],
    [0.708, -0.09],
    [0.69, 0.208],
    [0.586, 0.36],
    [0.491, 0.41],
    [0.498, 0.498],
    [0.439, 0.5],
    [0.42, 0.398],
    [0, 0.389],
  ])
  rim(pot, gold, 0, 0.476, 0, 0.495, 0.064, true)
  drum(pot, honey, 0, 0.425, 0, 0.452, 0.03)
  // Glazed label, inset wooden rim and honey beads.
  orb(pot, ivory, 0, -0.067, 0.657, 0.389, 0.313, 0.091)
  for (const [x, y] of [
    [-0.117, 0],
    [0.11, 0],
    [0, -0.184],
  ]) {
    const hex = drum(pot, 0xffab1c, x, y, 0.742, 0.119, 0.037, 0.119, 6)
    hex.rotation.x = PI / 2
  }
  line(
    pot,
    0xffbf40,
    [
      [-0.46, 0.36, 0.368],
      [-0.555, 0.29, 0.4],
      [-0.584, 0.137, 0.394],
    ],
    0.053,
  )
  orb(pot, 0xffbf40, -0.584, 0.123, 0.394, 0.064, 0.095, 0.069)
  const stick = group(o)
  rod(stick, wood, [0, -0.21, 0], [0, 0.77, 0], 0.049, 0.062)
  orb(stick, wood, 0, 0.785, 0, 0.073)
  for (let i = -2; i < 3; i++) {
    const r = 0.224 - 0.014 * i * i
    orb(stick, i < 1 ? honey : 0xe49648, 0, i * 0.1, 0, r, 0.063, r)
  }
  const syrup = drum(o, honey, 0, 0, 0, 0.046, 1, 0.062, 12)
  const flyer = group(o)
  orb(flyer, navy, 0, 0, 0, 0.189, 0.131, 0.132)
  for (const x of [-0.068, 0.064]) orb(flyer, honey, x, 0, 0, 0.049, 0.133, 0.135)
  orb(flyer, navy, -0.169, 0.03, 0.012, 0.089)
  orb(flyer, ivory, -0.2, 0.066, 0.084, 0.018)
  const wings = both.map((s) => orb(flyer, 0xb9edff, s * 0.079, 0.156, 0, 0.08, 0.113, 0.056))
  const axis = new T.Vector3(0, 1, 0),
    vector = new T.Vector3()
  return (p) => {
    const lift = beat(0.012, 0.973, p),
      a = -0.37 - 0.47 * lift,
      x = 0.04 + 0.105 * lift,
      y = 0.234 + 0.424 * lift
    stick.position.set(x, y, 0.021)
    stick.rotation.z = a
    vector.set(x + 0.197 * sin(a), y - 0.197 * cos(a) - 0.099, 0.021)
    const length = vector.length()
    syrup.position.copy(vector).multiplyScalar(0.5)
    syrup.position.y += 0.099
    syrup.quaternion.setFromUnitVectors(axis, vector.normalize())
    syrup.scale.set(1 - 0.56 * lift, length + 0.018, 1 - 0.56 * lift)
    flyer.position.set(-0.69 + 0.27 * sin(tau * p), 0.41 + 0.25 * sin(PI * p), 0.445 * cos(tau * p))
    flyer.rotation.z = 0.18 * sin(tau * 2 * p)
    wings.forEach((w, i) => (w.rotation.z = both[i] * (0.62 + 0.48 * sin(14 * tau * p))))
  }
}

// Fiambres González — a smoked loin lifts and three cut slices fan across the board.
function fiambres(o, { box, rim, orb, drum, line, rod }) {
  const board = group(o)
  const bark = 0x87422a,
    wood = 0xc57d44
  box(board, wood, -0.132, 0, 0, 1.687, 1.446, 0.202, 0.102)
  box(board, wood, 0.824, 0.018, 0, 0.575, 0.463, 0.198, 0.098)
  rim(board, bark, 0.956, 0.018, 0.104, 0.081, 0.024)
  for (const y of [-0.55, -0.28, 0.024, 0.34, 0.581]) {
    line(
      board,
      0xad5e32,
      [
        [-0.866, y, 0.101],
        [-0.57, y + 0.012, 0.101],
        [-0.239, y - 0.026, 0.101],
        [0.619, y, 0.101],
      ],
      0.009,
    )
  }
  const loin = group(board, -0.195, 0.308, 0.35)
  const meat = 0xdd755c
  drum(loin, bark, 0, 0, 0, 0.276, 0.935).rotation.z = PI / 2
  for (const s of both) orb(loin, bark, 0.452 * s, 0, 0, 0.109, 0.277, 0.277)
  for (let i = -3; i <= 3; i++) rim(loin, 0xe49348, 0.135 * i, 0, 0, 0.275, 0.012).rotation.y = PI / 2
  drum(loin, 0xffb492, 0.534, 0, 0, 0.217, 0.016).rotation.z = PI / 2
  const slices = Array.from({ length: 4 }, (_, i) => {
    const slice = group(board)
    drum(slice, bark, 0, 0, 0, 0.291, 0.068).rotation.x = PI / 2
    drum(slice, 0xffbd94, 0, 0, 0.028, 0.269, 0.03).rotation.x = PI / 2
    drum(slice, i % 2 === 0 ? 0xec8c74 : meat, 0, 0, 0.04, 0.242, 0.022).rotation.x = PI / 2
    for (let k = 0; k < 3; k++) {
      const phi = k * 2.298 + i
      orb(slice, 0xffd8b8, 0.136 * cos(phi), 0.127 * sin(phi), 0.053, 0.052, 0.022, 0.008).rotation.z = phi
    }
    return slice
  })
  const herb = group(board, 0.583, 0.165, 0.242)
  rod(herb, 0x26643b, [0, -0.233, 0], [0, 0.322, 0], 0.017)
  for (let i = 0; i < 4; i++)
    for (const s of both) {
      orb(
        herb,
        i % 2 ? 0x467e33 : 0x6b9d46,
        0.064 * s,
        -0.119 + i * 0.11,
        0,
        0.034,
        0.122,
        0.034,
      ).rotation.z = -s * 0.71
    }
  return (p) => {
    board.rotation.set(-0.34 + 0.22 * step(0.42, 0.96, p), -0.24 + 0.45 * step(0.06, 0.84, p), 0.12)
    loin.rotation.set(0.11, -0.437 - 0.37 * beat(0.016, 0.58, p), -0.114)
    loin.position.z = 0.414 + 0.165 * beat(0.016, 0.58, p)
    slices.forEach((s, i) => {
      const spread = step(0.19 + i * 0.113, 0.622 + i * 0.117, p)
      const arc = beat(0.19 + i * 0.113, 0.622 + i * 0.117, p)
      s.position.set(
        -0.514 + i * (0.131 + 0.192 * spread),
        -0.246 - 0.09 * spread + 0.026 * i,
        0.16 + i * 0.079 + 0.156 * arc,
      )
      s.rotation.set(0.069, 0.12 * arc, 0.09 * i + 0.93 * spread)
    })
    herb.rotation.z = -0.32 - 1.11 * step(0.632, 0.993, p)
  }
}

// Vespucio — wheels roll under a chilled box. The hatch flips and a cheese wedge rises.
function vespucio(o, { box, orb, drum, rim, rod, mesh }) {
  const van = group(o, 0, -0.168)
  const blue = 0x147d91,
    aqua = 0xa5ebf1
  box(van, navy, 0.015, -0.296, 0, 1.947, 0.187, 0.8)
  box(van, blue, 0.589, 0.046, 0, 0.757, 0.858, 0.861, 0.154)
  box(van, blue, 0.901, -0.122, 0, 0.354, 0.335, 0.855, 0.084)
  box(van, aqua, 0.644, 0.205, 0, 0.675, 0.37, 0.825, 0.104)
  box(van, ivory, 0.589, 0.486, 0, 0.633, 0.083, 0.828, 0.041)
  box(van, ivory, -0.393, 0.168, 0, 1.164, 1.005, 0.912, 0.095)
  box(van, blue, -0.395, -0.206, 0, 1.161, 0.147, 0.926, 0.03)
  box(van, navy, 1.081, -0.316, 0, 0.132, 0.119, 0.9)
  const hatch = group(van, -0.388, 0.651, -0.439)
  box(hatch, blue, 0, 0, 0.437, 1.123, 0.088, 0.907, 0.042)
  const wheels = []
  for (const s of both) {
    box(van, aqua, 0.592, 0.209, 0.426 * s, 0.457, 0.338, 0.044, 0.02)
    box(van, navy, 0.522, -0.072, 0.437 * s, 0.156, 0.039, 0.044, 0.014)
    box(van, gold, 1.065, -0.132, 0.307 * s, 0.069, 0.116, 0.167, 0.032)
    for (const x of [-0.658, 0.629]) {
      const w = group(van, x, -0.394, 0.407 * s)
      drum(w, navy, 0, 0, 0, 0.235, 0.17).rotation.x = PI / 2
      rim(w, 0x323952, 0, 0, 0.053 * s, 0.189, 0.049)
      drum(w, ivory, 0, 0, 0.083 * s, 0.123, 0.051).rotation.x = PI / 2
      orb(w, blue, 0, 0, 0.112 * s, 0.052)
      orb(w, gold, 0.073, 0, 0.117 * s, 0.019)
      wheels.push(w)
    }
  }
  const cheese = (parent, r) => {
    const g = group(parent)
    const wedge = new T.Shape()
    wedge.moveTo(-0.39, -0.138)
    wedge.lineTo(0.32, -0.138)
    wedge.lineTo(0.32, 0.25)
    wedge.lineTo(-0.39, -0.089)
    wedge.closePath()
    mesh(
      g,
      new T.ExtrudeGeometry(wedge, {
        depth: 0.216,
        curveSegments: 5,
        bevelSize: 0.03,
        bevelThickness: 0.03,
        bevelSegments: 3,
      }),
      honey,
      0,
      0,
      -0.108,
    )
    for (const [x, y, rad] of [
      [0.149, 0.074, 0.063],
      [-0.064, -0.052, 0.046],
      [0.236, -0.07, 0.041],
    ]) {
      orb(g, 0xe77a1e, x, y, 0.14, rad, rad, 0.008)
    }
    g.scale.setScalar(r)
    return g
  }
  const logo = cheese(van, 0.906)
  logo.position.set(-0.388, 0.228, 0.486)
  const cargo = cheese(van, 1.22)
  return (p) => {
    van.rotation.set(0.09, -0.485 + 0.33 * step(0.11, 0.742, p), 0.085 * beat(0.02, 0.39, p))
    wheels.forEach((w) => (w.rotation.z = -11 * step(0.01, 0.54, p)))
    const lift = beat(0.27, 0.995, p)
    hatch.rotation.x = -1.895 * Math.min(1, lift * 1.64)
    cargo.position.set(-0.366, 0.46 + 0.735 * lift, 0.03)
    cargo.rotation.y = 0.26 - 0.64 * step(0.386, 0.904, p)
    cargo.scale.setScalar(1.2 * step(0.304, 0.514, p) * (1 - step(0.766, 0.987, p)))
    cargo.visible = cargo.scale.x > 0.001
  }
}

// NRG — the bulbs switch on in sequence. A floating brush sweeps past the mirror.
function nrg(o, { box, orb, drum, turn, rim, star }) {
  const mirror = group(o, -0.114, 0.144, -0.143)
  const brass = paint(0xd69258, 0.28, 0.41),
    face = paint(0x9ad4ea, 0.125, 0.16)
  box(mirror, 0x9f455e, 0, 0, 0, 1.42, 1.417, 0.173, 0.086)
  box(mirror, brass, 0, 0, 0.087, 1.359, 1.352, 0.08, 0.039)
  box(mirror, face, 0, 0, 0.123, 1.121, 1.122, 0.042, 0.021)
  const shine = group(mirror, 0, 0, 0.157)
  for (const x of [-0.104, 0.038])
    box(shine, 0xe0f8ff, x, 0, 0, x > 0 ? 0.044 : 0.139, 0.744, 0.013, 0.006).rotation.z = -0.52
  const bulbs = []
  for (let i = 0; i < 16; i++) {
    const a = (tau * i) / 16,
      r = 0.594 / Math.max(Math.abs(cos(a)), Math.abs(sin(a)))
    const light = paint(0xffecd6, 0.16)
    light.emissive.setHex(0xffcc84)
    orb(mirror, light, r * cos(a), r * sin(a), 0.166, 0.084)
    bulbs.push(light)
  }
  box(o, 0xe37b95, -0.114, -0.632, 0.008, 1.612, 0.23, 0.71, 0.096)
  box(o, brass, -0.114, -0.736, 0.008, 1.521, 0.046, 0.65, 0.022)
  const blush = group(o, -0.492, -0.497, 0.191)
  drum(blush, brass, 0, 0, 0, 0.184, 0.073)
  drum(blush, rose, 0, 0.048, 0, 0.16, 0.033)
  const brush = group(o)
  turn(brush, 0x732347, [
    [0, -0.645],
    [0.057, -0.63],
    [0.083, -0.531],
    [0.093, 0.068],
    [0, 0.069],
  ])
  drum(brush, brass, 0, 0.16, 0, 0.101, 0.244, 0.13)
  rim(brush, gold, 0, 0.101, 0, 0.107, 0.015, true)
  turn(brush, 0xca6652, [
    [0, 0.244],
    [0.121, 0.248],
    [0.192, 0.449],
    [0.19, 0.509],
    [0.165, 0.575],
    [0.099, 0.612],
    [0, 0.618],
  ])
  orb(brush, 0xff9e99, 0, 0.555, 0, 0.176, 0.103, 0.176)
  const flash = star(mirror, 0.27, 0.272, 0.186, 0.117)
  return (p) => {
    const sweep = beat(0.135, 0.912, p)
    mirror.rotation.y = 0.2 - 0.39 * step(0.23, 0.947, p)
    shine.position.x = -0.21 + 0.37 * step(0.156, 0.869, p)
    brush.position.set(0.713 - 0.765 * sweep, -0.152 + 0.24 * sweep, 0.561)
    brush.rotation.z = -0.216 + 1.255 * sweep
    flash.scale.setScalar(0.068 + 0.196 * beat(0.59, 0.971, p))
    bulbs.forEach((light, i) => {
      light.emissiveIntensity = 0.09 + 0.99 * step(i * 0.025, 0.121 + i * 0.025, p)
    })
  }
}

// Laura Ybarra — the signature lotus unfolds from a pearl base and catches the light.
function laura(o, { orb, turn, rim, star }) {
  const bud = group(o, 0, -0.52)
  const shell = paint(0xfa8bac, 0.21, 0.18)
  turn(bud, shell, [
    [0, -0.155],
    [0.404, -0.155],
    [0.516, -0.119],
    [0.67, -0.011],
    [0.689, 0.045],
    [0.621, 0.078],
    [0, 0.078],
  ])
  rim(bud, gold, 0, 0.054, 0, 0.644, 0.033, true)
  rim(bud, ivory, 0, -0.129, 0, 0.417, 0.041, true)
  const layers = [0x982556, 0xd83576, 0xf26499, 0xff9dc0, 0xffd0da]
  const petals = []
  // A custom teardrop mesh broadens below the point and arches away from the centre.
  const geometry = new T.SphereGeometry(1, 22, 20),
    attr = geometry.attributes.position
  for (let i = 0; i < attr.count; i++) {
    const h = (attr.getY(i) + 1) / 2
    attr.setXYZ(i, attr.getX(i) * (0.36 - 0.18 * h) * (1 - h ** 6), h, attr.getZ(i) * 0.153 - 0.192 * h * h)
  }
  geometry.computeVertexNormals()
  const mats = layers.map((c) => paint(c, 0.305, 0.074))
  const center = new T.Mesh(geometry, mats[0])
  center.scale.y = 1.449
  bud.add(center)
  for (const s of both)
    for (let i = 1; i <= 4; i++) {
      const hinge = group(bud, s * 0.026 * i, 0.039, 0.097 * i)
      const leaf = new T.Mesh(geometry, mats[i])
      leaf.scale.y = 1.454 - 0.112 * i
      hinge.add(leaf)
      petals.push({ s, i, hinge })
    }
  orb(bud, gold, 0, 0.18, 0.46, 0.115)
  const sparks = [
    [-0.796, 0.697],
    [-0.468, 0.934],
    [0.67, 0.771],
    [0.926, 0.427],
  ].map(([x, y]) => star(o, x, y, 0.13, 0.07, gold))
  return (p) => {
    bud.rotation.y = -0.226 + 0.471 * step(0.08, 0.852, p)
    petals.forEach(({ s, i, hinge }) => {
      const open = step(0.065 * (4 - i), 0.813 - 0.069 * i, p)
      hinge.rotation.z = -s * i * (0.137 + 0.197 * open)
      hinge.rotation.x = 0.094 * i * open
    })
    sparks.forEach((spark, i) => {
      const glow = beat(0.304 + 0.102 * i, 0.673 + 0.108 * i, p)
      spark.rotation.z = p * 1.58
      spark.scale.setScalar(0.034 + 0.116 * glow)
    })
  }
}

const build = { cool, atelier, valencio, gatti, trillini, bee, fiambres, vespucio, nrg, laura }
export function style(id) {
  const root = new T.Group()
  root.name = 'style-' + id
  if (!Object.hasOwn(build, id)) return root
  const update = build[id](root, studio())
  root.userData.animate = (p, time) => update(T.MathUtils.clamp(p, 0, 1), time)
  root.userData.animate(0, 0)
  return root
}

export const styleCues = {
  cool: [
    ['Las agujas', 'The needles'],
    ['Gira el ovillo', 'The ball rolls'],
    ['Se suelta el hilo', 'The yarn unwinds'],
  ],
  atelier: [
    ['Los anteojos', 'The sunglasses'],
    ['Se abren las patillas', 'The temples unfold'],
    ['Un reflejo de sol', 'A glint of sun'],
  ],
  valencio: [
    ['Azul de noche', 'Midnight blue'],
    ['El vuelo de la falda', 'The skirt flares'],
    ['Un giro al bordó', 'A turn to burgundy'],
  ],
  gatti: [
    ['El bastidor', 'The hoop'],
    ['Pétalo por pétalo', 'Petal by petal'],
    ['La última puntada', 'The final stitch'],
  ],
  trillini: [
    ['La bici arranca', 'The bike rolls'],
    ['Giran los pedales', 'The pedals turn'],
    ['Florece el canasto', 'The basket blooms'],
  ],
  bee: [
    ['El frasco de miel', 'The honey pot'],
    ['Un hilo de miel', 'A strand of honey'],
    ['Vuelve la abeja', 'The bee returns'],
  ],
  fiambres: [
    ['La pieza entera', 'The whole cut'],
    ['Feta por feta', 'Slice by slice'],
    ['La tabla servida', 'Ready to serve'],
  ],
  vespucio: [
    ['Sale el reparto', 'Out for delivery'],
    ['Se abre el techo', 'The roof opens'],
    ['El queso vuelve a bordo', 'Cheese back on board'],
  ],
  nrg: [
    ['Luces de tocador', 'Vanity lights'],
    ['Pasa la brocha', 'The brush sweeps'],
    ['Brilla el espejo', 'The mirror shines'],
  ],
  laura: [
    ['El capullo', 'The bud'],
    ['Se abre la flor', 'The flower opens'],
    ['Destellos dorados', 'Golden glints'],
  ],
}
