import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const { sin, cos, PI } = Math
const ease = (p, a, b) => T.MathUtils.smootherstep(p, a, b)
const paint = (color, roughness = 0.46, metalness = 0.04) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })

function add(parent, node, x = 0, y = 0, z = 0) {
  parent.add(node)
  node.position.set(x, y, z)
  return node
}

function mesh(parent, geo, material, x, y, z) {
  geo.clearGroups()
  return add(parent, new T.Mesh(geo, material), x, y, z)
}

function box(parent, mat, x, y, z, width, height, depth, radius = 0.022) {
  return mesh(parent, new RoundedBoxGeometry(width, height, depth, 2, radius), mat, x, y, z)
}

function disc(parent, mat, x, y, z, radius, depth) {
  return mesh(parent, new T.CylinderGeometry(radius, radius, depth, 24), mat, x, y, z)
}

function plate(parent, mat, outline, depth, bevel, x, y, z) {
  const shape = new T.Shape(outline.map(([a, b]) => new T.Vector2(a, b)))
  const geometry = new T.ExtrudeGeometry(shape, {
    depth,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
  })
  return mesh(parent, geometry, mat, x, y, z)
}

// The highlights follow each bend of a satin strip, including the inside of the loop.
function bowLoop(lid, satin, side) {
  const line = new T.CatmullRomCurve3(
    [
      [0, 0, 0],
      [0.18, 0.115, -0.045],
      [0.37, 0.195, -0.09],
      [0.495, 0.116, -0.09],
      [0.431, 0.015, -0.04],
      [0.24, -0.02, 0.012],
      [0, 0, 0.015],
    ].map(([x, y, z]) => new T.Vector3(side * x, y, z)),
  )
  const points = [],
    triangles = []
  for (let j = 0; j <= 28; j++) {
    const v = line.getPoint(j / 28),
      tangent = line.getTangent(j / 28)
    for (let i = 0; i < 4; i++) {
      const across = (i - 1.5) / 1.5
      const fold = 0.018 * (1 - across * across) + 0.033 * across * cos((j * PI) / 14)
      points.push(v.x - tangent.y * side * fold, v.y + tangent.x * side * fold, v.z + 0.094 * across)
      if (j && i) {
        const n = j * 4 + i
        triangles.push(n - 5, n - 1, n, n - 5, n, n - 4)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  mesh(lid, geo, satin, 0, 0.174, 0)
}

function foldedShirt(parent) {
  const shirt = add(parent, new T.Group())
  const cloth = paint(0xfffdf6, 0.82),
    seam = paint(0xd9e0ea, 0.8)
  const thread = paint(0x334461),
    motherOfPearl = paint(0xb5c3d3, 0.2, 0.2)
  box(shirt, cloth, 0, 0, 0, 0.99, 1.11, 0.21, 0.092)
  box(shirt, seam, 0, -0.085, 0.11, 0.097, 0.91, 0.02)
  box(shirt, cloth, 0, -0.085, 0.119, 0.077, 0.91, 0.02)
  box(shirt, seam, 0.282, 0.069, 0.104, 0.255, 0.215, 0.026)
  box(shirt, cloth, 0.282, 0.073, 0.109, 0.238, 0.196, 0.028)
  box(shirt, seam, 0, 0.513, 0.005, 0.448, 0.278, 0.239, 0.058)
  plate(
    shirt,
    thread,
    [
      [-0.17, 0.58],
      [0.17, 0.58],
      [0, 0.242],
    ],
    0.012,
    0.012,
    0,
    0,
    0.122,
  )
  for (const side of [-1, 1]) {
    plate(
      shirt,
      cloth,
      [
        [0.161 * side, 0.605],
        [0.298 * side, 0.479],
        [0.213 * side, 0.202],
        [0.012 * side, 0.326],
      ],
      0.038,
      0.017,
      0,
      0,
      0.138,
    )
  }
  const cuff = add(shirt, new T.Group(), -0.2, -0.212, 0.156)
  cuff.rotation.z = -0.39
  box(cuff, cloth, 0, 0, 0, 0.596, 0.23, 0.095, 0.039)
  box(cuff, seam, 0.06, 0, 0.049, 0.018, 0.218, 0.01)
  const button = new T.CylinderGeometry(0.031, 0.031, 0.014, 12)
  for (const y of [0.208, 0.016, -0.176]) mesh(shirt, button, motherOfPearl, 0, y, 0.132).rotation.x = PI / 2
  mesh(cuff, button, thread, 0.204, 0, 0.051).rotation.x = PI / 2
  return shirt
}

// Devré. The lid clears the rim and swings to the side before the collar rises.
export function devre() {
  const scene = new T.Group(),
    boxSet = add(scene, new T.Group()),
    lid = add(boxSet, new T.Group())
  const olive = paint(0x46542c),
    leaf = paint(0x5d713e),
    lining = paint(0x263521)
  const gold = paint(0xffcf75, 0.32, 0.5),
    red = paint(0xba1229, 0.27, 0.14)
  const satin = paint(0xe11c36, 0.22, 0.21)
  satin.side = T.DoubleSide
  box(boxSet, lining, 0, -0.675, 0, 1.48, 0.085, 1.03)
  for (const s of [-1, 1]) {
    box(boxSet, olive, 0, -0.325, s * 0.497, 1.48, 0.726, 0.065)
    box(boxSet, olive, s * 0.707, -0.325, 0, 0.066, 0.726, 0.962)
    box(boxSet, red, 0, -0.325, s * 0.533, 0.17, 0.726, 0.018)
    box(boxSet, red, s * 0.744, -0.325, 0, 0.018, 0.726, 0.17)
    box(boxSet, gold, 0, -0.593, s * 0.531, 1.45, 0.019, 0.009)
    box(boxSet, gold, s * 0.741, -0.593, 0, 0.009, 0.019, 1.035)
    bowLoop(lid, satin, s)
  }
  box(lid, leaf, 0, 0, 0, 1.56, 0.205, 1.12, 0.037)
  box(lid, red, 0, 0, 0, 1.575, 0.219, 0.173)
  box(lid, red, 0, 0, 0, 0.175, 0.226, 1.144)
  box(lid, satin, 0, 0.198, 0, 0.217, 0.196, 0.255, 0.078)
  const shirt = foldedShirt(boxSet)
  scene.userData.animate = (p, t = 0) => {
    const up = ease(p, 0.075, 0.352),
      swing = ease(p, 0.255, 0.68)
    const settle = ease(p, 0.62, 0.91),
      reveal = ease(p, 0.319, 0.834)
    const airborne = up * (1 - settle)
    boxSet.position.x = -0.192 * swing
    lid.position.set(
      1.161 * swing,
      0.131 + 0.696 * up - 0.705 * settle + 0.028 * sin(t * 2) * airborne,
      -0.12 * swing,
    )
    lid.rotation.set(-0.1 * airborne, -0.074 * swing, -1.398 * swing + 0.025 * sin(t * 1.9) * swing)
    shirt.position.set(0, -0.324 + 0.797 * reveal, 0.09 * reveal)
    shirt.scale.setScalar(0.496 + 0.504 * reveal)
    shirt.rotation.set(-0.29 * (1 - reveal), 0.093 * reveal, -0.042 * reveal)
  }
  scene.userData.animate(0)
  return scene
}

// One belt length drives both tracks, the end wheels and the front roller.
// The shoes stay tangent as they round the sprockets, also when scrolling back.
function tracks(body, rubber, graphite, steel) {
  const r = 0.238,
    half = 0.472,
    arc = PI * r,
    flat = 2 * half
  const belt = 2 * (flat + arc),
    count = 38
  const shoe = new T.BoxGeometry(0.166, 0.022, (belt / count) * 0.76)
  const tread = new T.InstancedMesh(shoe, graphite, 2 * count)
  tread.frustumCulled = false
  body.add(tread)
  const stamp = new T.Object3D()
  const hubs = []
  for (const side of [-1, 1]) {
    const wheelbase = add(body, new T.Group(), 0.651 * side, -0.277, 0)
    for (const [size, material, x, depth] of [
      [r, rubber, 0, 0.15],
      [0.207, graphite, 0.079, 0.016],
    ]) {
      const path = new T.Shape()
      path.absarc(half, 0, size, -PI / 2, PI / 2, false)
      path.absarc(-half, 0, size, PI / 2, 1.5 * PI, false)
      const geo = new T.ExtrudeGeometry(path, {
        depth,
        bevelThickness: 0.006,
        bevelSize: 0.006,
        bevelSegments: 1,
        curveSegments: 10,
      })
      mesh(wheelbase, geo, material, side * x - depth * 0.5, 0, 0).rotation.y = PI / 2
    }
    for (const z of [-half, half]) {
      const hub = add(wheelbase, new T.Group(), side * 0.096, 0, z)
      hubs.push(hub)
      disc(hub, rubber, 0, 0, 0, 0.146, 0.012).rotation.z = PI / 2
      disc(hub, steel, side * 0.009, 0, 0, 0.064, 0.014).rotation.z = PI / 2
      box(hub, steel, side * 0.013, 0.09, 0, 0.012, 0.061, 0.036)
    }
  }

  const roller = add(body, new T.Group(), 0, -0.408, 0.558)
  disc(roller, rubber, 0, 0, 0, 0.119, 1.136).rotation.z = PI / 2
  const blade = new T.BoxGeometry(1.082, 0.066, 0.032)
  for (let j = 0; j < 10; j++) {
    const a = (j * PI) / 5
    mesh(roller, blade, graphite, 0, 0.119 * cos(a), 0.119 * sin(a)).rotation.x = a
  }
  return (distance) => {
    for (const hub of hubs) hub.rotation.x = distance / r
    roller.rotation.x = -distance / 0.137
    for (let i = 0; i < count; i++) {
      const d = ((i * belt) / count + distance) % belt
      let y, z, a
      if (d < flat) {
        y = r
        z = d - half
        a = 0
      } else if (d < flat + arc) {
        a = (d - flat) / r
        y = r * cos(a)
        z = half + r * sin(a)
      } else if (d < flat * 2 + arc) {
        a = PI
        y = -r
        z = half - d + flat + arc
      } else {
        a = PI + (d - flat * 2 - arc) / r
        y = r * cos(a)
        z = -half + r * sin(a)
      }
      stamp.rotation.x = a
      for (let j = 0; j < 2; j++) {
        stamp.position.set(j ? 0.651 : -0.651, y - 0.277, z)
        stamp.updateMatrix()
        tread.setMatrixAt(i + count * j, stamp.matrix)
      }
    }
    tread.instanceMatrix.needsUpdate = true
  }
}

function sonar(body) {
  const rings = [0, 1].map(() => {
    const mat = new T.MeshBasicMaterial({ color: 0x67f8ff, transparent: true, depthWrite: false })
    return mesh(body, new T.TorusGeometry(1, 0.032, 6, 40), mat, 0, -0.065, 0.7)
  })
  const film = new T.MeshStandardMaterial({
    color: 0x8beeff,
    roughness: 0.12,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
  })
  const pearl = new T.MeshBasicMaterial({ color: 0xffffff })
  const globe = new T.SphereGeometry(1, 14, 10)
  const air = Array.from({ length: 7 }, () => {
    const bubble = mesh(body, globe, film, 0, 0, 0)
    mesh(bubble, globe, pearl, -0.27, 0.43, 0.83).scale.setScalar(0.21)
    return bubble
  })
  return (p, t) => {
    const wave = p * 3 + t * 0.48
    rings.forEach((ring, i) => {
      const u = (wave + i * 0.5) % 1
      ring.scale.setScalar(0.087 + 0.408 * u)
      ring.position.z = 0.709 + 0.518 * u
      ring.material.opacity = 0.82 * sin(u * PI)
    })
    air.forEach((bubble, i) => {
      const u = (i * 0.618 + p * 1.37 + t * (0.28 + 0.026 * i)) % 1
      const sign = i % 2 ? 1 : -1
      bubble.position.set(
        sign * (0.69 + 0.128 * sin(i + u * 6)),
        -0.094 + 1.264 * u,
        -0.483 + 0.177 * cos(i * 2 + u * 4),
      )
      bubble.scale.setScalar((0.042 + 0.025 * (i % 3)) * sin(PI * u))
    })
  }
}

// Niya Sonar 60, with a lilac chassis, raised hatch and recessed forward sensor.
export function nataclor() {
  const scene = new T.Group(),
    body = add(scene, new T.Group())
  const rubber = paint(0x151421, 0.73),
    graphite = paint(0x33313f, 0.39, 0.19)
  const shell = paint(0x151421, 0.26, 0.11),
    steel = paint(0x777392, 0.33, 0.41)
  const lilac = paint(0xb689fa, 0.32),
    pale = paint(0xd4adff, 0.37),
    purple = paint(0x7c4bcf)
  const light = new T.MeshBasicMaterial({ color: 0x70fff5 })
  box(body, rubber, 0, -0.37, -0.05, 1.124, 0.25, 1.072, 0.095)
  box(body, lilac, 0, -0.177, 0, 1.204, 0.294, 1.324, 0.139)
  box(body, lilac, 0, 0.04, -0.021, 1.054, 0.562, 1.2, 0.119)
  box(body, shell, 0, 0.282, -0.104, 1.077, 0.221, 1.155, 0.105)
  box(body, graphite, 0, 0.365, 0.188, 0.714, 0.089, 0.552, 0.045)
  box(body, pale, 0, 0.389, 0.188, 0.681, 0.064, 0.521, 0.032)
  box(body, shell, 0, 0.424, 0.284, 0.447, 0.032, 0.177)
  for (let i = 0; i < 4; i++) box(body, light, -0.113 + i * 0.059, 0.442, 0.288, 0.032, 0.011, 0.047)
  disc(body, light, 0.164, 0.437, 0.284, 0.024, 0.014)
  for (let i = 0; i < 5; i++) box(body, lilac, 0, 0.419, 0.008 + i * 0.036, 0.54, 0.012, 0.015)
  box(body, purple, 0, 0.013, 0.56, 0.894, 0.374, 0.076, 0.038)
  box(body, lilac, 0, -0.009, 0.594, 0.852, 0.302, 0.092, 0.046)
  box(body, pale, 0, 0.154, 0.59, 0.824, 0.13, 0.15, 0.065)
  disc(body, purple, 0, -0.065, 0.641, 0.104, 0.037).rotation.x = PI / 2
  disc(body, shell, 0, -0.065, 0.665, 0.076, 0.033).rotation.x = PI / 2
  disc(body, light, 0, -0.065, 0.684, 0.038, 0.012).rotation.x = PI / 2
  const move = tracks(body, rubber, graphite, steel)
  const scan = sonar(body)
  scene.userData.animate = (p, t = 0) => {
    const turn = ease(p, 0.19, 0.67),
      dive = sin(PI * p)
    body.position.set(0.075 - 0.135 * turn, -0.072 + 0.044 * sin(t * 1.9 + 4 * p), 0)
    body.rotation.set(0.083 * sin(2 * PI * p), -0.612 + 0.271 * dive, -0.055 * sin(PI * p * 3))
    move(p * 4.36 + 0.138 * t)
    scan(p, t)
  }
  scene.userData.animate(0)
  return scene
}
