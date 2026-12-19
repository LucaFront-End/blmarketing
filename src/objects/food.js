import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Each prop owns its own resources. No texture requests or per-frame allocations.
const { PI, sin, cos } = Math
const TAU = 2 * PI
const milk = 0xfff4da,
  navy = 0x242541,
  teal = 0x187c82,
  gold = 0xffb642,
  pink = 0xff6988
const basil = 0x5aa646,
  red = 0xe84131,
  toast = 0xd97125,
  cocoa = 0x652d23,
  cheddar = 0xffc43f
const step = (p, a, b) => T.MathUtils.smoothstep(p, a, b)
const arc = (p, a, b, c, d) => step(p, a, b) * (1 - step(p, c, d))
const sides = [-1, 1]

function kit(root) {
  const materials = new Map(),
    unit = new T.SphereGeometry(1, 20, 12)
  function place(g, m, x = 0, y = 0, z = 0) {
    g.add(m)
    m.position.set(x, y, z)
    return m
  }
  const group = (g, ...args) => place(g, new T.Group(), ...args)
  function part(g, geo, color, ...args) {
    if (!materials.has(color)) {
      const metal = color === gold || color === 0xcde5ed
      materials.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: metal ? 0.25 : 0.39,
          metalness: metal ? 0.36 : 0.035,
        }),
      )
    }
    return place(g, new T.Mesh(geo, materials.get(color)), ...args)
  }
  function ball(g, c, x, y, z, a, b = a, d = a) {
    const m = part(g, unit, c, x, y, z)
    m.scale.set(a, b, d)
    return m
  }
  const box = (g, c, x, y, z, w, h, d, r = 0.05) => part(g, new RoundedBoxGeometry(w, h, d, 2, r), c, x, y, z)
  const lathe = (g, c, pts, x = 0, y = 0, z = 0) =>
    part(
      g,
      new T.LatheGeometry(
        pts.map((v) => new T.Vector2(...v)),
        40,
      ),
      c,
      x,
      y,
      z,
    )
  function disk(g, c, x, y, z, r, h, b = Math.min(0.035, h * 0.33, r * 0.18)) {
    const t = h / 2
    return lathe(
      g,
      c,
      [
        [0, -t],
        [r - b, -t],
        [r - 0.24 * b, b * 0.24 - t],
        [r, b - t],
        [r, t - b],
        [r - 0.24 * b, t - 0.24 * b],
        [r - b, t],
        [0, t],
      ],
      x,
      y,
      z,
    )
  }
  function ring(g, c, x, y, z, r, w, tilt = PI / 2) {
    const m = part(g, new T.TorusGeometry(r, w, 8, 36), c, x, y, z)
    m.rotation.x = tilt
    return m
  }
  function cord(g, c, w, pts, n = 20) {
    const line = new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v)))
    return part(g, new T.TubeGeometry(line, n, w, 8, false), c)
  }
  const base = group(root)
  return { base, part, group, ball, box, lathe, disk, ring, cord }
}

// Alma · The cup lifts off its saucer, tipping the rosetta towards the camera.
function alma({ base: g, group, lathe, disk, ring, ball, cord }) {
  const mug = group(g, -0.08, 0, 0)
  lathe(g, 0xf9b496, [
    [0, -0.39],
    [0.55, -0.39],
    [0.94, -0.31],
    [1, -0.26],
    [0.98, -0.22],
    [0.62, -0.31],
    [0, -0.32],
  ])
  ring(g, gold, 0, -0.237, 0, 0.96, 0.016)
  lathe(mug, 0x138e8c, [
    [0, -0.32],
    [0.31, -0.32],
    [0.47, -0.25],
    [0.6, -0.06],
    [0.66, 0.18],
    [0.66, 0.34],
    [0.63, 0.37],
    [0.57, 0.35],
    [0.52, 0.04],
    [0, 0],
  ])
  ring(mug, milk, 0, 0.35, 0, 0.617, 0.034)
  ring(mug, 0x138e8c, 0.667, 0.085, 0, 0.238, 0.072, 0)
  disk(mug, 0x904729, 0, 0.31, 0, 0.601, 0.041)
  ring(mug, 0xd89551, 0, 0.329, 0, 0.53, 0.041)
  const foam = group(mug, 0, 0.338, 0)
  for (let i = 0; i < 4; i++)
    for (const s of sides) {
      const m = ball(
        foam,
        milk,
        s * (0.125 - 0.013 * i),
        0,
        0.185 - i * 0.13,
        0.226 - i * 0.027,
        0.014,
        0.063,
      )
      m.rotation.y = -s * (0.32 + 0.11 * i)
    }
  ball(foam, milk, 0, 0, 0.04, 0.023, 0.014, 0.34)
  const steam = sides.map((s) => {
    const a = group(mug, 0.19 * s, 0.39, -0.4)
    cord(a, milk, 0.016, [
      [0, 0, 0],
      [0.035 * s, 0.13, 0],
      [-0.012 * s, 0.25, 0],
      [0.035 * s, 0.37, 0],
    ])
    return a
  })
  return (p) => {
    const lift = arc(p, 0.03, 0.28, 0.74, 0.98),
      tip = arc(p, 0.19, 0.46, 0.58, 0.84)
    g.rotation.x = 0.39 - 0.11 * lift
    mug.position.y = 0.23 * lift + 0.21 * tip
    mug.rotation.x = 0.79 * tip
    foam.rotation.y = 0.52 * sin(TAU * p)
    steam.forEach((a, i) => {
      a.scale.y = (0.8 + 0.18 * sin(TAU * p + i)) * (1 - 0.985 * tip)
    })
  }
}

// Tarento · Three scoops peel away in a fan, then stack in flavour order.
function tarento({ base: g, part, group, ball, cord, ring }) {
  const cone = group(g, 0, -1.05, 0)
  part(cone, new T.CylinderGeometry(0.389, 0.017, 1.09, 40), 0xd89043, 0, 0.545, 0)
  for (let i = 0; i < 12; i++)
    for (const s of sides) {
      const pts = Array.from({ length: 18 }, (_, j) => {
        const u = 0.055 + (0.945 * j) / 17,
          r = 0.016 + 0.372 * u,
          t = (i * TAU) / 12 + s * 2.98 * u
        return [r * cos(t), u * 1.09, r * sin(t)]
      })
      cord(cone, 0xffbc65, 0.011, pts, 25)
    }
  ring(cone, toast, 0, 1.092, 0, 0.384, 0.034)
  ring(cone, 0xffc775, 0, 1.048, 0, 0.377, 0.019)
  const scoops = [0x76ddba, 0xff81a4, 0xffdf95].map((c, i) => {
    const a = group(g)
    ball(a, c, 0, 0, 0, 0.31, 0.3, 0.31)
    for (let j = 0; j < 6; j++)
      ball(a, c, 0.217 * cos((j * PI) / 3), -0.131, 0.217 * sin((j * PI) / 3), 0.101, 0.084, 0.103)
    for (let j = 0; j < 5; j++) {
      const t = 1.12 * j + i,
        h = 0.05 + 0.145 * (j % 2),
        r = Math.sqrt(0.305 ** 2 - h * h)
      ball(a, i === 0 ? cocoa : i === 1 ? milk : 0xce6335, r * cos(t), h, r * sin(t), 0.037, 0.02, 0.034)
    }
    return a
  })
  ball(scoops[2], red, 0, 0.316, 0, 0.092)
  cord(scoops[2], basil, 0.013, [
    [0, 0.37, 0],
    [0.018, 0.45, 0],
    [0.088, 0.488, 0],
  ])
  return (p) => {
    cone.rotation.y = 0.85 * sin(TAU * p)
    scoops.forEach((a, i) => {
      const t = arc(p, 0.04 + 0.036 * (2 - i), 0.34, 0.4 + i * 0.159, 0.65 + i * 0.158)
      a.position.set(
        (i - 1) * 0.59 * t + [-0.212, 0.207, 0][i] * (1 - t),
        [0.17, 0.236, 0.649][i] + [0.35, 0.66, 0.4][i] * t,
        (i === 1 ? -0.5 : 0.1) * t,
      )
      a.rotation.z = (i - 1) * 0.72 * t
    })
  }
}

// Malbicho · A mint garnish stirs over the ice, then the glass tips for a toast.
function malbicho({ base: g, group, ball, disk, ring, lathe, box, cord }) {
  disk(g, 0xa1dbda, 0, -0.93, 0, 0.39, 0.083)
  ring(g, gold, 0, -0.902, 0, 0.34, 0.019)
  disk(g, 0xcde5ed, 0, -0.58, 0, 0.066, 0.69)
  lathe(g, 0xb01b4b, [
    [0, -0.32],
    [0.18, -0.29],
    [0.413, -0.17],
    [0.536, -0.017],
    [0.542, 0.13],
    [0.45, 0.58],
    [0.437, 0.618],
    [0, 0.62],
  ])
  ring(g, gold, 0, 0.612, 0, 0.432, 0.027)
  ring(g, 0xff5071, 0, 0.55, 0, 0.447, 0.021)
  cord(g, 0xffac9e, 0.018, [
    [-0.415, 0.01, 0.32],
    [-0.415, 0.13, 0.312],
    [-0.361, 0.4, 0.298],
  ])
  const mix = group(g, 0, 0.616, 0)
  for (let i = 0; i < 4; i++) {
    const t = (PI * i) / 2 + 0.38
    box(mix, 0xffad9d, 0.238 * cos(t), 0, 0.238 * sin(t), 0.196, 0.121, 0.19, 0.045).rotation.set(
      0.21,
      t,
      0.25,
    )
  }
  const sprig = group(mix, 0.146, 0, -0.081)
  for (let i = 0; i < 5; i++) {
    const t = (i * TAU) / 5
    const leaf = group(sprig)
    leaf.rotation.y = t
    ball(leaf, i % 2 ? 0x4a973f : 0x93c74a, 0.109, 0.15, 0, 0.199, 0.054, 0.097).rotation.z = 0.88
    cord(leaf, 0xb7d863, 0.009, [
      [0, 0.01, 0.024],
      [0.083, 0.17, 0.041],
      [0.189, 0.303, 0.027],
    ])
  }
  const bubbles = Array.from({ length: 8 }, (_, i) => ball(g, 0xffd482, 0, 0, 0, 0.026 + 0.009 * (i % 3)))
  return (p) => {
    const toast = arc(p, 0.41, 0.62, 0.72, 0.98)
    g.rotation.set(0.195 + 0.14 * toast, 0.1, -0.24 * toast)
    g.position.y = 0.14 * toast
    mix.rotation.y = TAU * step(p, 0.04, 0.65)
    sprig.position.y = 0.067 * sin(p * PI)
    bubbles.forEach((m, i) => {
      const t = (p * 1.95 + i * 0.37) % 1
      m.position.set(0.37 * cos(i * 2.9), 0.61 + 0.51 * t, 0.23 * sin(i * 2.9))
      m.scale.setScalar((0.046 + 0.012 * (i % 2)) * sin(t * PI))
    })
  }
}

// Varvarco · A hinged kraft box closes, opens and turns its platter toward the guest.
function varvarco({ base: g, group, disk, box, ball, ring }) {
  g.rotation.x = 0.68
  box(g, 0xb16935, 0, -0.21, 0, 1.91, 0.22, 1.53, 0.105)
  box(g, 0xffcb83, 0, -0.113, 0, 1.84, 0.075, 1.47, 0.05)
  box(g, cocoa, 0, -0.195, 0.763, 0.44, 0.157, 0.027)
  const lid = group(g, 0, -0.103, -0.755)
  box(lid, 0xe6a859, 0, 0.225, 0.755, 1.92, 0.113, 1.53, 0.05)
  box(lid, 0xffdb98, 0, 0.158, 0.755, 1.77, 0.045, 1.38, 0.02)
  for (const side of [-1, 1]) {
    disk(lid, cocoa, 0, 0.225 + side * 0.106, 0.755, 0.305, 0.026)
    ring(lid, gold, 0, 0.225 + side * 0.125, 0.755, 0.266, 0.013)
    for (const s of sides)
      box(lid, gold, 0.076 * s, 0.225 + side * 0.129, 0.755, 0.064, 0.022, 0.303).rotation.y = 0.53 * s
  }
  const food = group(g)
  disk(food, cocoa, 0, -0.061, 0, 0.687, 0.071)
  for (let i = 0; i < 22; i++) {
    const t = (i * TAU) / 22,
      x = 0.531 * cos(t),
      z = 0.531 * sin(t)
    const bite = group(food, x, 0.056, z)
    bite.rotation.y = -t
    if (i % 6 < 3) {
      disk(bite, i % 2 ? 0xdd5970 : 0xf27f71, 0, 0, 0, 0.139, 0.061).rotation.x = 1.11
      ball(bite, milk, 0.053, 0.078, 0.043, 0.021)
    } else box(bite, i % 2 ? cheddar : milk, 0, 0, 0, 0.24, 0.171, 0.127, 0.021)
  }
  disk(food, 0x752f27, 0, 0.018, 0, 0.286, 0.187)
  ring(food, toast, 0, 0.109, 0, 0.27, 0.024)
  for (let i = 0; i < 7; i++)
    ball(
      food,
      [0x609137, red, navy][i % 3],
      0.157 * cos(i * 0.9),
      0.122,
      0.157 * sin(i * 0.9),
      0.082,
      0.069,
      0.084,
    )
  ball(food, milk, 0, 0.146, 0, 0.095)
  return (p) => {
    const close = arc(p, 0.015, 0.225, 0.284, 0.56)
    lid.rotation.x = -1.23 * (1 - close)
    lid.position.y = -0.103 + 0.12 * close
    g.rotation.x = 0.68 + 0.27 * close
    food.rotation.y = PI * 0.58 * step(p, 0.48, 0.91)
    food.position.y = 0.171 * arc(p, 0.5, 0.68, 0.74, 0.97)
  }
}

// La Estación · A striped awning unfolds and the two brass-handled doors swing open.
function estacion({ base: g, group, box, ball, ring, disk }) {
  g.rotation.y = -0.13
  box(g, 0xfbd192, 0, -0.027, 0, 1.83, 1.48, 0.72, 0.077)
  box(g, navy, 0, -0.791, 0.093, 2, 0.129, 1.05)
  box(g, teal, 0, 0.661, 0, 1.95, 0.16, 0.859)
  box(g, 0xa84e34, 0, -0.212, 0.368, 0.746, 1.018, 0.049)
  const doors = []
  for (const s of sides) {
    const door = group(g, s * 0.339, -0.223, 0.426)
    doors.push(door)
    box(door, teal, -s * 0.166, 0, 0, 0.336, 0.986, 0.063)
    box(door, 0xc0e8ed, -s * 0.166, 0.132, 0.032, 0.246, 0.542, 0.026)
    box(door, 0x135158, -s * 0.166, -0.282, 0.035, 0.245, 0.2, 0.025)
    ball(door, gold, -s * 0.259, -0.102, 0.067, 0.039)
    box(g, teal, s * 0.622, -0.145, 0.361, 0.397, 0.732, 0.082)
    box(g, 0x8fced1, s * 0.622, -0.145, 0.41, 0.298, 0.634, 0.038)
    box(g, milk, s * 0.622, -0.117, 0.435, 0.31, 0.033, 0.022)
    box(g, toast, s * 0.624, -0.586, 0.485, 0.371, 0.213, 0.225)
    for (let k = -1; k <= 1; k++)
      ball(g, k ? basil : 0x8dc862, s * 0.624 + k * 0.1, -0.435, 0.519, 0.088, 0.109, 0.085)
  }
  const awning = group(g, 0, 0.509, 0.387)
  for (let i = -4; i < 5; i++) {
    const c = i % 2 ? red : milk
    box(awning, c, i * 0.203, 0, 0.212, 0.209, 0.064, 0.457, 0.027)
    ball(awning, c, i * 0.203, -0.039, 0.427, 0.104, 0.108, 0.05)
  }
  const clock = group(g, 0, 0.747, 0.398)
  disk(clock, milk, 0, 0, 0, 0.203, 0.069).rotation.x = PI / 2
  ring(clock, gold, 0, 0, 0.029, 0.208, 0.024, 0)
  const hand = group(clock, 0, 0, 0.058)
  box(hand, navy, 0, 0.062, 0, 0.023, 0.141, 0.013)
  box(clock, navy, 0.037, 0.022, 0.055, 0.11, 0.019, 0.019).rotation.z = 0.54
  ball(clock, red, 0, 0, 0.068, 0.029)
  return (p) => {
    awning.rotation.x = 0.58 - 0.41 * arc(p, 0.015, 0.289, 0.68, 0.98)
    hand.rotation.z = -TAU * step(p, 0.02, 0.48)
    doors.forEach((d, i) => {
      d.rotation.y = (2 * i - 1) * 1.37 * arc(p, 0.26, 0.54, 0.697, 0.962)
    })
    g.rotation.y = -0.13 + 0.28 * sin(TAU * p)
  }
}

// El Navegante · A lemon wedge turns above a sizzling milanesa on a handled board.
function navegante({ base: g, group, box, ring, ball, disk }) {
  g.rotation.set(0.66, -0.081, -0.09)
  box(g, 0xb06432, -0.139, -0.197, 0, 1.628, 0.166, 1.05, 0.12)
  box(g, 0xe29e54, 0.738, -0.197, 0, 0.605, 0.144, 0.342, 0.069)
  ring(g, cocoa, 0.896, -0.121, 0, 0.074, 0.021)
  for (let i = 0; i < 3; i++)
    box(g, 0xe29850, -0.14, -0.19, 0.529 - 0.005 * i, 1.4, 0.018, 0.012, 0.005).position.y += 0.034 * (i - 1)
  ball(g, toast, -0.148, -0.053, 0, 0.773, 0.143, 0.469)
  ball(g, red, -0.148, -0.001, 0, 0.711, 0.125, 0.422)
  ball(g, 0xffde87, -0.148, 0.026, 0, 0.664, 0.122, 0.391)
  for (let j = 0; j < 8; j++) {
    const t = (j * TAU) / 8
    ball(g, 0xffdd8a, -0.148 + 0.53 * cos(t), 0.072, 0.29 * sin(t), 0.12, 0.053, 0.101)
    ball(
      g,
      j % 2 ? 0xe47a4b : basil,
      -0.148 + 0.425 * cos(t),
      0.139,
      0.244 * sin(t),
      0.065,
      0.017,
      0.031,
    ).rotation.y = t
  }
  const lemon = group(g)
  disk(lemon, 0xffbd19, 0, 0, 0, 0.254, 0.118)
  disk(lemon, milk, 0, 0.062, 0, 0.231, 0.018)
  for (let k = 0; k < 8; k++) {
    const t = (k * PI) / 4
    ball(lemon, 0xffd12a, 0.115 * cos(t), 0.078, 0.115 * sin(t), 0.094, 0.013, 0.053).rotation.y = -t
  }
  const juice = [0, 1, 2].map(() => ball(g, 0xffd16d, 0, 0, 0, 0.04))
  return (p) => {
    const up = arc(p, 0.016, 0.321, 0.691, 0.965)
    lemon.position.set(0.564 - 0.84 * up, 0.133 + 0.655 * up, -0.161 + 0.139 * up)
    lemon.rotation.x = 0.4 + 0.86 * up
    lemon.rotation.z = up * 0.55
    juice.forEach((m, i) => {
      const t = step(p, 0.31 + 0.081 * i, 0.534 + 0.081 * i)
      m.position.set(-0.412 + 0.114 * i, 0.594 - 0.451 * t, 0.064)
      m.scale.set(0.032, 0.058, 0.032).multiplyScalar(sin(PI * t))
    })
    g.rotation.y = -0.081 + 0.39 * sin(TAU * p)
  }
}

// Lo de Charly · A fork raises a cut of black pasta, revealing its trout centre.
function charly({ base: g, group, disk, ball, ring, box, cord }) {
  const plate = group(g)
  disk(plate, milk, 0, -0.237, 0, 1, 0.14)
  ring(plate, 0x77bfc2, 0, -0.17, 0, 0.911, 0.024)
  ball(plate, 0xffdc98, 0, -0.131, 0, 0.813, 0.065, 0.692)
  for (let i = 0; i < 3; i++) {
    const z = (i - 1) * 0.382,
      len = i === 2 ? 0.77 : 1.226,
      x = i === 2 ? -0.223 : 0
    disk(plate, navy, x, 0.03, z, 0.183, len).rotation.z = PI / 2
    ball(plate, 0xffecb7, x, 0.177, z, len * 0.416, 0.059, 0.103)
    for (const s of sides) {
      disk(plate, 0xf38b61, x + s * len * 0.495, 0.03, z, 0.128, 0.018).rotation.z = PI / 2
      ball(plate, basil, x + s * 0.136, 0.227, z, 0.067, 0.024, 0.032).rotation.y = i + s
    }
  }
  const bite = group(plate, 0.396, 0.059, 0.382)
  disk(bite, navy, 0, 0, 0, 0.177, 0.381).rotation.z = PI / 2
  disk(bite, 0xf38169, 0.192, 0, 0, 0.132, 0.014).rotation.z = PI / 2
  for (let i = 0; i < 5; i++)
    ball(
      bite,
      i % 2 ? 0xffac76 : 0xed6950,
      0.198,
      0.073 * sin(i * 1.26),
      0.073 * cos(i * 1.26),
      0.024,
      0.044,
      0.044,
    )
  const fork = group(bite, -0.012, 0.071, 0),
    silver = 0xcde5ed
  for (let j = -1; j <= 1; j++) box(fork, silver, j * 0.066, 0.099, 0, 0.025, 0.218, 0.039)
  box(fork, silver, 0, 0.234, 0, 0.181, 0.114, 0.044)
  cord(fork, silver, 0.038, [
    [0, 0.243, 0],
    [0, 0.378, 0],
    [-0.093, 0.624, 0],
    [-0.158, 0.783, 0],
  ])
  ball(fork, teal, -0.164, 0.782, 0, 0.067, 0.178, 0.057).rotation.z = 0.29
  return (p) => {
    const a = arc(p, 0.065, 0.369, 0.68, 0.976),
      turn = arc(p, 0.28, 0.492, 0.612, 0.78)
    plate.rotation.set(0.47, -0.38 + 0.16 * a, 0)
    bite.position.set(0.396 - 0.282 * turn, 0.059 + 0.603 * a, 0.382 + 0.176 * a)
    bite.rotation.set(-0.313 * a, -1.015 * turn, 0.088 * a)
    fork.rotation.z = -0.35 + 0.18 * turn
  }
}

// Distrito · The burger separates into its ingredients and lands one layer at a time.
function distrito({ base: g, group, ball, box, disk, lathe }) {
  const ys = [-0.62, -0.438, -0.327, -0.184, -0.068, 0.041, 0.163, 0.28, 0.349]
  const layers = ys.map((y) => group(g, 0, y, 0))
  disk(layers[0], 0xe08a3f, 0, 0, 0, 0.803, 0.26, 0.115)
  for (let j = 0; j < 13; j++) {
    const t = (j * TAU) / 13
    ball(
      layers[1],
      j % 2 ? basil : 0x96c239,
      0.66 * cos(t),
      0.027 * sin(6 * t),
      0.66 * sin(t),
      0.209,
      0.084,
      0.213,
    )
  }
  disk(layers[2], red, 0, 0, 0, 0.772, 0.119)
  for (const i of [3, 5]) {
    disk(layers[i], 0x6d3025, 0, 0, 0, 0.811, 0.179, 0.069)
    for (let j = 0; j < 9; j++)
      ball(layers[i], 0x833925, 0.736 * cos(j * 0.698), 0, 0.736 * sin(j * 0.698), 0.102, 0.074, 0.105)
    box(layers[i + 1], cheddar, 0, 0, 0, 1.369, 0.081, 1.369, 0.042).rotation.y = i * 0.237
  }
  for (const s of sides) {
    box(layers[7], 0xb74332, 0, 0, 0.293 * s, 1.527, 0.093, 0.267).rotation.y = s * 0.19
    box(layers[7], 0xff9470, 0, 0.039, 0.295 * s, 1.398, 0.02, 0.044).rotation.y = s * 0.19
  }
  lathe(layers[8], 0xea8a32, [
    [0, -0.032],
    [0.71, -0.032],
    [0.811, 0.032],
    [0.813, 0.149],
    [0.727, 0.272],
    [0.561, 0.384],
    [0.291, 0.45],
    [0, 0.469],
  ])
  for (let i = 0; i < 18; i++) {
    const r = 0.623 * Math.sqrt((i + 0.5) / 18),
      a = 2.4 * i
    ball(layers[8], milk, r * cos(a), 0.47 - 0.309 * r * r, r * sin(a), 0.058, 0.023, 0.021).rotation.y =
      2 * i
  }
  return (p) => {
    g.rotation.x = 0.176
    g.rotation.y = TAU * step(p, 0.033, 0.948)
    layers.forEach((m, i) => {
      const a = arc(p, 0.04 + 0.007 * (8 - i), 0.352, 0.459 + 0.032 * i, 0.677 + 0.036 * i)
      m.position.y = ys[i] + 0.078 * (i - 3.68) * a
      m.rotation.y = 0.328 * ((i % 3) - 1) * a
    })
  }
}

// Pitburger · The bulldog on the wall pricks up its ears and winks over a carton of fries.
function pitburger({ base: g, group, box, ball, ring, cord }) {
  const face = group(g, 0, 0.081, 0)
  ball(face, 0x374457, 0, 0.023, 0, 0.766, 0.719, 0.622)
  ring(face, red, 0, -0.568, 0, 0.466, 0.099)
  ring(face, gold, 0, -0.678, 0.456, 0.124, 0.042, 0)
  const ears = [],
    eyes = []
  for (const s of sides) {
    const ear = group(face, s * 0.458, 0.413, -0.089)
    ears.push(ear)
    ball(ear, navy, 0, 0.177, 0, 0.235, 0.343, 0.177)
    ball(ear, 0xc77b76, 0, 0.217, 0.102, 0.129, 0.212, 0.077)
    const eye = group(face, s * 0.288, 0.132, 0.559)
    eyes.push(eye)
    ball(eye, milk, 0, 0, 0, 0.122, 0.117, 0.066)
    ball(eye, 0x222034, -0.016 * s, 0, 0.04, 0.082, 0.092, 0.057)
    ball(eye, 0xffffff, -0.037 * s, 0.033, 0.092, 0.022)
    ball(face, navy, s * 0.32, 0.282, 0.519, 0.186, 0.07, 0.069).rotation.z = 0.244 * s
    ball(face, 0xffdbac, s * 0.202, -0.216, 0.552, 0.281, 0.232, 0.212)
    for (let k = 0; k < 3; k++)
      ball(face, toast, s * (0.185 + k * 0.063), -0.21 + 0.044 * (k % 2), 0.758 - 0.012 * k, 0.016)
  }
  ball(face, navy, 0, -0.439, 0.468, 0.268, 0.162, 0.132)
  const tongue = ball(face, pink, 0, -0.459, 0.616, 0.139, 0.136, 0.067)
  ball(face, navy, 0, -0.069, 0.722, 0.203, 0.114, 0.102)
  ball(face, 0x59616d, -0.064, -0.027, 0.806, 0.055, 0.024, 0.017)
  const fries = group(g)
  for (let i = 0; i < 8; i++)
    box(
      fries,
      cheddar,
      (i - 3.5) * 0.055,
      0.287 + 0.034 * (i % 3),
      -0.038 * (i % 2),
      0.064,
      0.391,
      0.065,
      0.015,
    ).rotation.z = -(i - 3.5) * 0.083
  box(fries, red, 0, 0, 0, 0.512, 0.453, 0.201)
  cord(fries, gold, 0.026, [
    [-0.144, 0.051, 0.107],
    [0, -0.091, 0.107],
    [0.144, 0.051, 0.107],
  ])
  return (p) => {
    const snack = arc(p, 0.152, 0.415, 0.645, 0.922)
    face.rotation.z = -0.217 * snack
    face.rotation.y = 0.301 * snack
    ears.forEach((ear, i) => {
      ear.rotation.z = (1 - i * 2) * (0.408 - 0.39 * arc(p, 0.042, 0.251, 0.75, 0.94))
    })
    eyes[1].scale.y = 1 - 0.951 * arc(p, 0.417, 0.486, 0.53, 0.598)
    tongue.scale.y = 0.119 + 0.104 * snack
    fries.position.set(0.775, 0.007 - 0.367 * (1 - snack), 0.696)
    fries.scale.setScalar(0.001 + 0.999 * snack)
    fries.rotation.z = -0.199
  }
}

// Delva · A wedge lifts from the pie, stretching two thin threads of mozzarella.
function delva({ base: g, group, part, cord, ball, ring }) {
  const pie = group(g),
    slices = []
  for (let i = 0; i < 6; i++) {
    const slice = group(pie)
    slices.push(slice)
    const s = new T.Shape()
    s.moveTo(0, 0)
    s.lineTo(0.864, -0.484)
    s.absarc(0, 0, 0.99, -0.508, 0.508, false)
    s.lineTo(0, 0)
    for (const [c, y, h] of [
      [0xdf8531, -0.102, 0.124],
      [red, 0.016, 0.058],
      [0xffdb76, 0.069, 0.048],
    ]) {
      part(
        slice,
        new T.ExtrudeGeometry(s, {
          depth: h,
          bevelThickness: 0.01,
          bevelSize: 0.01,
          bevelSegments: 2,
          curveSegments: 9,
        }),
        c,
        0,
        y,
        0,
      ).rotation.x = -PI / 2
    }
    cord(
      slice,
      0xee9d42,
      0.092,
      Array.from({ length: 9 }, (_, j) => [0.936 * cos((j - 4) * 0.12), 0.088, 0.936 * sin((j - 4) * 0.12)]),
    )
    for (const z of [-0.189, 0.189]) {
      ball(slice, red, 0.637, 0.128, z, 0.156, 0.03, 0.156)
      ring(slice, 0xff9564, 0.637, 0.158, z, 0.111, 0.014)
    }
    ring(slice, navy, 0.416, 0.153, 0, 0.064, 0.029)
    ball(slice, basil, 0.695, 0.166, 0.032, 0.138, 0.029, 0.064).rotation.y = 0.611
  }
  const cheese = sides.map((s) => ball(pie, milk, 0.142, 0.119, s * 0.092, 0.017, 0.017, 0.017))
  return (p) => {
    const up = arc(p, 0.144, 0.414, 0.638, 0.935)
    pie.rotation.set(0.758 + 0.287 * up, -0.023 - 0.511 * sin(TAU * p), 0)
    pie.position.x = -0.193 * up
    slices[0].position.set(0.43 * up, 0.533 * up, 0)
    slices[0].rotation.z = 0.074 * up
    for (let i = 0; i < 6; i++) slices[i].rotation.y = (i * PI) / 3
    cheese.forEach((m, i) => {
      m.position.set(0.142 + 0.218 * up, 0.106 + 0.261 * up, (2 * i - 1) * 0.093)
      m.scale.y = 0.014 + 0.368 * up
      m.rotation.z = -0.681
    })
  }
}

// Tredici · The wine bottle tilts at the neck, pours and withdraws for a toast.
function tredici({ base: g, group, lathe, disk, ring, ball, cord }) {
  const bottle = group(g)
  lathe(bottle, 0x303343, [
    [0, -1.537],
    [0.226, -1.537],
    [0.265, -1.51],
    [0.265, -0.596],
    [0.254, -0.535],
    [0.197, -0.46],
    [0.131, -0.418],
    [0.102, -0.331],
    [0.101, -0.035],
    [0, -0.035],
  ])
  disk(bottle, 0x9f2140, 0, -0.124, 0, 0.112, 0.233)
  ring(bottle, gold, 0, -0.047, 0, 0.109, 0.026)
  disk(bottle, milk, 0, -1.009, 0, 0.273, 0.546)
  for (const y of [-1.255, -0.764]) ring(bottle, gold, 0, y, 0, 0.276, 0.01)
  for (let i = 0; i < 6; i++)
    ball(
      bottle,
      0x963452,
      i < 3 ? (i - 1) * 0.089 : i === 5 ? 0 : (i - 3.5) * 0.089,
      -0.937 - (i < 3 ? 0 : i === 5 ? 0.149 : 0.075),
      0.274,
      0.05,
    )
  const cup = group(g, 0.559, -0.811, 0.059)
  disk(cup, gold, 0, 0.031, 0, 0.255, 0.062)
  disk(cup, 0xb5dcd9, 0, 0.28, 0, 0.034, 0.511)
  lathe(cup, 0x912149, [
    [0, 0.462],
    [0.127, 0.488],
    [0.256, 0.561],
    [0.305, 0.66],
    [0.322, 0.764],
    [0.291, 0.961],
    [0, 0.961],
  ])
  ring(cup, gold, 0, 0.956, 0, 0.287, 0.021)
  cord(cup, 0xfda3aa, 0.014, [
    [-0.207, 0.584, 0.138],
    [-0.238, 0.697, 0.191],
    [-0.219, 0.846, 0.21],
  ])
  const stream = group(g, 0.119, 0.347, 0)
  cord(stream, 0xb71f42, 0.032, [
    [0, 0, 0],
    [0.141, 0.03, 0.027],
    [0.25, -0.044, 0.044],
    [0.307, -0.21, 0.059],
  ])
  return (p) => {
    const pour = arc(p, 0.035, 0.331, 0.583, 0.841)
    bottle.position.set(-0.512 + 0.631 * pour + 0.19 * sin(PI * pour), 0.73 - 0.383 * pour, 0)
    bottle.scale.setScalar(1 - 0.164 * pour)
    g.position.x = 0.16 * pour + 0.077 * sin(PI * pour)
    bottle.rotation.z = -1.879 * pour
    const a = arc(p, 0.335, 0.406, 0.519, 0.582)
    stream.scale.setScalar(a + 0.0001)
    stream.visible = a > 0.001
    cup.rotation.z = 0.154 * arc(p, 0.709, 0.86, 0.914, 1)
    cup.position.y = -0.811 + 0.238 * arc(p, 0.699, 0.858, 0.923, 1)
    g.rotation.x = 0.117
  }
}

export const foodCues = {
  alma: [
    ['Café de barrio', 'Neighbourhood coffee'],
    ['La roseta', 'The rosetta'],
    ['A la mesa', 'Back to the table'],
  ],
  malbicho: [
    ['Hielo y menta', 'Ice and mint'],
    ['Una vuelta', 'A quick stir'],
    ['¡Salud!', 'Cheers!'],
  ],
  tarento: [
    ['El cucurucho', 'The cone'],
    ['Tres gustos en órbita', 'Three flavours in orbit'],
    ['La última bocha', 'The last scoop'],
  ],
  varvarco: [
    ['A la caja', 'Box it up'],
    ['Abrí la picada', 'Open the box'],
    ['Elegí tu bocado', 'Pick your bite'],
  ],
  estacion: [
    ['Se abre el toldo', 'Awning out'],
    ['Puertas abiertas', 'Doors open'],
    ['Hasta mañana', 'See you tomorrow'],
  ],
  navegante: [
    ['La milanesa', 'The milanesa'],
    ['Unas gotas de limón', 'A squeeze of lemon'],
    ['A compartir', 'Ready to share'],
  ],
  charly: [
    ['El primer corte', 'The first cut'],
    ['Trucha a la vista', 'Trout in sight'],
    ['Vuelve al plato', 'Back to the plate'],
  ],
  distrito: [
    ['Pan abierto', 'Lift the bun'],
    ['Capa por capa', 'Layer by layer'],
    ['Último toque', 'Finishing touch'],
  ],
  pitburger: [
    ['Orejas arriba', 'Ears up'],
    ['Un guiño', 'A wink'],
    ['¿Y las papas?', 'Where are the fries?'],
  ],
  delva: [
    ['Pizza entera', 'A whole pizza'],
    ['Se estira la muzza', 'Cheese pull'],
    ['Vuelve la porción', 'Slice slides back'],
  ],
  tredici: [
    ['Un tinto', 'A bottle of red'],
    ['Se sirve el vino', 'The pour'],
    ['Un brindis', 'A toast'],
  ],
}

const recipes = {
  alma,
  malbicho,
  tarento,
  varvarco,
  estacion,
  navegante,
  charly,
  distrito,
  pitburger,
  delva,
  tredici,
}
export function food(id) {
  const root = new T.Group()
  root.name = 'food-' + id
  if (!Object.hasOwn(recipes, id)) return root
  const stage = new T.Group()
  root.add(stage)
  const pose = recipes[id](kit(stage))
  root.userData.animate = (p, time) => pose(T.MathUtils.clamp(p, 0, 1))
  pose(0)
  const bounds = new T.Box3().setFromObject(stage, true)
  const size = bounds.getSize(new T.Vector3())
  const scale = 2 / Math.max(size.x, size.y, size.z)
  stage.scale.setScalar(scale)
  stage.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
  return root
}
