import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const pi = Math.PI
const material = (color, roughness = 0.4, metalness = 0) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })

function mesh(parent, geometry, finish, x = 0, y = 0, z = 0) {
  const object = new T.Mesh(geometry, finish)
  object.position.set(x, y, z)
  parent.add(object)
  return object
}

function soft(parent, finish, x, y, z, w, h, d, radius) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, 2, radius), finish, x, y, z)
}

function oval(parent, finish, x, y, z, rx, ry, rz) {
  const object = mesh(parent, new T.SphereGeometry(1, 20, 12), finish, x, y, z)
  object.scale.set(rx, ry, rz)
  return object
}

function tube(parent, finish, points, radius) {
  const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)))
  return mesh(parent, new T.TubeGeometry(path, 20, radius, 8, false), finish)
}

function pottery(parent, finish, profile) {
  const crossSection = profile.map(([r, h]) => new T.Vector2(r, h))
  return mesh(parent, new T.LatheGeometry(crossSection, 40), finish)
}

function coffee(parent) {
  const glaze = material(0x009882, 0.18, 0.12)
  const jade = material(0x066259, 0.23)
  const gold = material(0xf5ac4c, 0.23, 0.62)
  const foam = new T.MeshBasicMaterial({ color: 0xfff6db, toneMapped: false })
  const rim = (y, r, tubeRadius, finish) => {
    const edge = mesh(parent, new T.TorusGeometry(r, tubeRadius, 8, 40), finish, 0, y)
    edge.rotation.x = pi / 2
  }

  pottery(parent, glaze, [
    [0, -0.56],
    [0.43, -0.56],
    [0.64, -0.53],
    [0.94, -0.435],
    [1, -0.388],
    [1, -0.363],
    [0.962, -0.35],
    [0.68, -0.436],
    [0.45, -0.453],
    [0, -0.453],
  ])
  rim(-0.36, 0.985, 0.018, gold)
  rim(-0.416, 0.356, 0.067, jade)
  pottery(parent, glaze, [
    [0, -0.397],
    [0.305, -0.397],
    [0.415, -0.352],
    [0.535, -0.247],
    [0.622, -0.083],
    [0.684, 0.133],
    [0.703, 0.385],
    [0.693, 0.446],
    [0.644, 0.445],
    [0.615, 0.25],
    [0, 0.228],
  ])
  rim(0.442, 0.674, 0.026, gold)
  tube(
    parent,
    glaze,
    [
      [0.64, 0.302, 0],
      [0.944, 0.33, 0],
      [1.065, 0.204, 0],
      [1.038, 0.03, 0],
      [0.906, -0.12, 0],
      [0.552, -0.212, 0],
    ],
    0.087,
  )
  mesh(
    parent,
    new T.CylinderGeometry(0.65, 0.62, 0.089, 40),
    new T.MeshBasicMaterial({ color: 0x99512c, toneMapped: false }),
    0,
    0.355,
  )
  rim(0.4, 0.593, 0.026, material(0xe29b58))

  const heart = new T.Shape()
  heart.moveTo(0, -0.387)
  heart.bezierCurveTo(-0.87, 0.117, -0.27, 0.575, 0, 0.255)
  heart.bezierCurveTo(0.27, 0.575, 0.87, 0.117, 0, -0.387)
  mesh(parent, new T.ShapeGeometry(heart, 14), foam, 0, 0.404).rotation.x = -pi / 2
}

function armchair(parent) {
  const linen = material(0x057663, 0.84)
  const shade = material(0x03483e, 0.79)
  const teal = material(0x168977, 0.87)
  const oak = material(0xb76432, 0.4)
  const piping = material(0xffeac9, 0.73)

  for (const side of [-1, 1]) {
    for (const front of [-1, 1]) {
      const leg = mesh(
        parent,
        new T.CylinderGeometry(0.093, 0.053, 0.495, 12),
        oak,
        side * 0.642,
        -0.69,
        front * 0.545,
      )
      leg.rotation.z = side * 0.22
      leg.rotation.x = -front * 0.17
    }
    soft(parent, linen, side * 0.77, -0.085, 0.016, 0.398, 0.945, 1.52, 0.194).rotation.x = -0.077
    soft(parent, teal, side * 0.782, 0.23, 0.036, 0.425, 0.375, 1.49, 0.185).rotation.x = -0.08
  }
  soft(parent, shade, 0, -0.404, 0, 1.65, 0.336, 1.45, 0.15)
  soft(parent, linen, 0, 0.34, -0.526, 1.77, 1.35, 0.55, 0.27).rotation.x = -0.145
  soft(parent, teal, 0, -0.145, 0.142, 1.31, 0.384, 1.31, 0.18)
  for (const x of [-0.33, 0.33]) oval(parent, shade, x, 0.65, -0.286, 0.047, 0.047, 0.033)

  const cushion = new T.Group()
  parent.add(cushion)
  cushion.position.set(-0.105, 0.344, 0.077)
  cushion.rotation.set(-0.27, 0.08, 0.205)
  soft(cushion, piping, 0, 0, 0, 0.739, 0.688, 0.246, 0.12)
  soft(cushion, material(0xfa683b, 0.78), 0, 0, 0.047, 0.692, 0.64, 0.324, 0.16)
  oval(cushion, piping, 0, 0, 0.21, 0.055, 0.055, 0.028)
}

// Sweep a rounded slice across the fish. The pale fat lines curve with the cut
// on the upper surface and continue over the sides, even when seen edge-on.
function fillet() {
  const n = 22
  const positions = [],
    colors = [],
    faces = []
  const lean = new T.Color(0xff531e),
    fat = new T.Color(0xffd4a3)
  const rounded = (k) => Math.sign(k) * Math.abs(k) ** 0.67
  const cuts = [-1, -0.992, -0.968, -0.933, -0.89]
  for (let i = -3; i <= 3; i++) {
    for (const t of [-0.037, -0.019, 0.019, 0.037]) cuts.push(i * 0.246 + t)
  }
  cuts.push(0.89, 0.933, 0.968, 0.992, 1)
  cuts.forEach((u, row) => {
    const span = (1 - u ** 12) ** 0.43
    const color = Math.abs(u) < 0.8 && Math.abs(u - Math.round(u / 0.246) * 0.246) < 0.024 ? fat : lean
    for (let j = 0; j < n; j++) {
      const phi = (j / n) * pi * 2
      const y = rounded(Math.cos(phi)),
        z = rounded(Math.sin(phi))
      positions.push(
        u + (0.123 * y - 0.111 * Math.abs(z)) * (1 - u * u),
        0.228 - 0.208 * u ** 4 + 0.202 * span * y,
        0.51 * span * z,
      )
      colors.push(color.r, color.g, color.b)
      if (row === 0) continue
      const a = row * n + j,
        b = row * n + ((j + 1) % n)
      if (row > 1) faces.push(a - n, b - n, a)
      if (row < cuts.length - 1) faces.push(b - n, b, a)
    }
  })
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  return geometry
}

function nigiri(parent) {
  const rice = material(0xffefd2, 0.64)
  soft(parent, rice, 0, -0.169, 0, 1.78, 0.598, 0.887, 0.269)
  // One instanced draw keeps the irregular grains inexpensive at phone sizes.
  const grains = new T.InstancedMesh(new T.SphereGeometry(1, 8, 5), rice, 64)
  const grain = new T.Object3D()
  let index = 0
  for (const side of [-1, 1])
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 16; i++) {
        const x = 0.228 + (i % 4) * 0.163 + 0.041 * Math.cos(i * 3.1)
        const y = -0.38 + Math.floor(i / 4) * 0.117
        grain.position.set(
          x * side,
          y,
          sign * (0.408 - 0.045 * Math.pow(x / 0.744, 5) - 0.72 * (y + 0.166) ** 2),
        )
        grain.rotation.z = i * 2.41
        grain.scale.set(0.119, 0.078, 0.082)
        grain.updateMatrix()
        grains.setMatrixAt(index++, grain.matrix)
      }
    }
  parent.add(grains)
  const salmon = material(0xffffff, 0.33)
  salmon.vertexColors = true
  mesh(parent, fillet(), salmon)
  soft(parent, material(0x102d28, 0.4), 0, -0.006, 0, 0.323, 0.909, 1.071, 0.12)
}

function shrine(parent) {
  const vermilion = material(0xe73f11, 0.31)
  const charcoal = material(0x16283b, 0.39)
  const brass = material(0xf6b049, 0.25, 0.47)
  const jade = material(0x147767, 0.69)
  const moss = material(0x5bb780, 0.74)
  const sun = material(0xffbf53)
  sun.emissive.setHex(0xff9d13)
  sun.emissiveIntensity = 0.52
  oval(parent, sun, 0, 0.074, -0.308, 0.46, 0.46, 0.066)
  for (const side of [-1, 1]) {
    const x = 0.509 * side
    mesh(parent, new T.CylinderGeometry(0.079, 0.107, 1.265, 18), vermilion, x, 0.056, 0).rotation.z =
      0.065 * side
    mesh(parent, new T.CylinderGeometry(0.124, 0.14, 0.23, 18), charcoal, 0.545 * side, -0.46, 0)
    mesh(parent, new T.CylinderGeometry(0.13, 0.13, 0.046, 18), brass, 0.536 * side, -0.344, 0)
    soft(parent, charcoal, 0.473 * side, 0.517, 0, 0.249, 0.077, 0.266, 0.026)
  }
  soft(parent, vermilion, 0, 0.265, 0, 1.575, 0.117, 0.155, 0.021)
  soft(parent, vermilion, 0, 0.477, 0, 0.162, 0.358, 0.127, 0.023)
  soft(parent, brass, 0, 0.434, 0.101, 0.134, 0.195, 0.045, 0.012)
  // Sweep both eaves upward with the same curve. The gold fascia sits
  // just proud of the lacquered timber beam beneath the roof.
  function eave(finish, w, h, d, y) {
    const geo = new T.BoxGeometry(w, h, d, 24)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, pos.getY(i) + 0.125 * pos.getX(i) ** 4)
    }
    geo.computeVertexNormals()
    mesh(parent, geo, finish, 0, y, 0)
  }
  eave(vermilion, 1.695, 0.132, 0.233, 0.605)
  eave(brass, 1.797, 0.032, 0.275, 0.678)
  eave(charcoal, 1.941, 0.121, 0.384, 0.75)
  mesh(parent, new T.CylinderGeometry(0.798, 0.42, 0.31, 9), jade, 0, -0.762, 0).scale.z = 0.704
  oval(parent, moss, 0, -0.611, 0, 0.83, 0.111, 0.567)
  oval(parent, jade, -0.323, -0.888, 0.044, 0.286, 0.142, 0.214)
  oval(parent, jade, 0.278, -0.865, -0.004, 0.253, 0.114, 0.321)
  oval(parent, moss, 0.647, -0.53, 0.144, 0.218, 0.154, 0.195)
  oval(parent, jade, -0.695, -0.576, 0.117, 0.182, 0.119, 0.148)
}

const models = { cho: coffee, vel: armchair, gao: nigiri, rut: shrine }

export function createKeepsake(id) {
  const anchor = new T.Group()
  const model = new T.Group()
  models[id](model)
  const bounds = new T.Box3().setFromObject(model)
  const extent = bounds.getSize(new T.Vector3())
  const scale = 2 / Math.max(extent.x, extent.y, extent.z)
  model.scale.setScalar(scale)
  bounds.getCenter(model.position).multiplyScalar(-scale)
  anchor.add(model)
  return anchor
}
