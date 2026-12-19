import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const pi = Math.PI,
  tau = 2 * pi,
  sin = Math.sin,
  cos = Math.cos
const V = (...a) => new T.Vector3(...a)
function plastic(hex, roughness = 0.29, metalness = 0) {
  return new T.MeshStandardMaterial({ color: hex, roughness, metalness })
}
function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group()
  o.position.set(x, y, z)
  parent.add(o)
  return o
}
function mesh(p, g, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m)
  o.position.set(x, y, z)
  p.add(o)
  return o
}
function disc(p, r, h, m, y = 0, x = 0, z = 0) {
  return mesh(p, new T.CylinderGeometry(r, r, h, 40), m, x, y, z)
}
function rounded(p, s, m, x = 0, y = 0, z = 0) {
  return mesh(p, new RoundedBoxGeometry(s[0], s[1], s[2], 2, s[3]), m, x, y, z)
}
function revolve(p, points, m, y = 0) {
  return mesh(
    p,
    new T.LatheGeometry(
      points.map(([x, y]) => new T.Vector2(x, y)),
      40,
    ),
    m,
    0,
    y,
  )
}
function ring(p, r, tube, m, y) {
  const a = mesh(p, new T.TorusGeometry(r, tube, 6, 40), m, 0, y, 0)
  a.rotation.x = pi / 2
  return a
}
function loft(p, rings, m) {
  const verts = [],
    indices = [],
    n = rings[0].length
  rings.forEach((arr, j) =>
    arr.forEach((v, i) => {
      verts.push(...v)
      if (j === 0) return
      const a = (j - 1) * n + i,
        b = (j - 1) * n + ((i + 1) % n)
      indices.push(a, a + n, b, b, a + n, b + n)
    }),
  )
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return mesh(p, g, m)
}
function roundedRect(w, h, r, point) {
  const out = []
  for (let a = 0; a < 4; a++) {
    let x = w / 2 - r,
      z = h / 2 - r
    for (let k = 0; k <= 6; k++) {
      const th = ((a + k / 6) * pi) / 2
      out.push(point((a === 0 || a === 3 ? x : -x) + cos(th) * r, (a <= 1 ? z : -z) + sin(th) * r))
    }
  }
  return out
}
const mint = plastic(0x61d6b5, 0.21),
  mill = plastic(0x51bd9f, 0.25),
  sea = plastic(0x318b77, 0.27),
  shade = plastic(0x1e685d, 0.44)
const deep = plastic(0x103735, 0.39),
  graphite = plastic(0x112c30, 0.35),
  orange = plastic(0xff6128, 0.22),
  ivory = plastic(0xfff7dc, 0.32),
  cream = plastic(0xfffaee, 0.29)
const chrome = plastic(0xeef2f2, 0.18, 0.97),
  bronze = plastic(0xa75424, 0.35, 0.36)
function slab(p, w, h, corner, layers, m) {
  const verts = layers.map(([lift, scale, slope = 0]) =>
    roundedRect(w - scale * 2, h - scale * 2, Math.max(corner - scale, 0.015), (x, z) => [
      x,
      lift - slope * z,
      z,
    ]),
  )
  loft(p, verts, m)
}
function housing(body, front) {
  slab(
    body,
    3.8,
    3.25,
    0.68,
    [
      [0.02, 1.55],
      [0.02, 0.45],
      [0.02, 0.2],
      [0.04, 0.14],
      [0.1, 0.1],
      [0.15, 0.08],
    ],
    graphite,
  )
  slab(
    body,
    3.8,
    3.25,
    0.68,
    [
      [0.09, 0.1],
      [0.1, 0.06],
      [0.12, 0.03],
      [0.16, 0.005],
      [0.21, 0],
      [0.27, 0],
    ],
    mill,
  )
  slab(
    body,
    3.8,
    3.25,
    0.68,
    [
      [0.27, 0.01],
      [0.302, 0.01],
    ],
    shade,
  )
  slab(
    body,
    3.8,
    3.25,
    0.68,
    [
      [0.292, 0.021],
      [0.31, 0.006],
      [0.34, 0],
      [0.41, 0],
      [0.58, 0.02, 0.06],
      [1.08, 0.137, 0.345],
      [1.17, 0.17, 0.355],
      [1.244, 0.225, 0.355],
      [1.282, 0.295, 0.355],
      [1.3, 0.385, 0.355],
      [1.3, 0.47, 0.355],
      [1.3, 1.25, 0.355],
      [1.3, 1.624, 0.355],
    ],
    mint,
  )
  const top = mesh(body, new T.PlaneGeometry(2.6, 1.85), mint, 0, 1.3, 0)
  top.rotation.x = -pi / 2 + Math.atan(0.355)
  for (let side of [-1, 1]) {
    const holder = group(body, side * 0.96, 1.57, -0.94)
    const ao = group(front, side * 0.96, 0.005, -1.18)
    soft(ao, 0, 0.65, 1.56, 0.62)
    const rear = rounded(holder, [0.29, 0.57, 0.33, 0.14], mint, 0, 0.14, -0.28)
    rear.rotation.x = -0.22
    const prong = rounded(holder, [0.29, 0.52, 0.32, 0.136], mint, 0, 0.06, 0.29)
    prong.rotation.x = 0.23
    rounded(holder, [0.28, 0.2, 0.62, 0.075], mill, 0, 0.07, -0.022)
  }
}
function surface(p, size, y, map) {
  if (!map) return new T.Object3D()
  const mat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  const board = mesh(p, new T.PlaneGeometry(size, size), mat, 0, y, 0)
  board.rotation.x = -pi / 2
  return board
}
function tex(size, draw) {
  if (typeof document === 'undefined') return null
  const e = document.createElement('canvas')
  e.width = e.height = size
  const c = e.getContext('2d')
  if (!c) return null
  draw(c, size)
  const map = new T.CanvasTexture(e)
  map.anisotropy = 4
  map.colorSpace = T.SRGBColorSpace
  return map
}
function soft(p, y, w, h, density = 0.45) {
  const a = surface(
    p,
    1,
    y,
    tex(128, (c, n) => {
      const b = c.createRadialGradient(64, 64, 0, 64, 64, 64)
      b.addColorStop(0, 'rgba(6,38,28,' + density + ')')
      b.addColorStop(0.56, 'rgba(4,40,30,' + density * 0.67 + ')')
      b.addColorStop(1, 'rgba(5,42,31,0)')
      c.fillStyle = b
      c.fillRect(0, 0, n, n)
    }),
  )
  a.scale.set(w, h, 1)
  return a
}
function dial(front, brand) {
  const rotary = group(front)
  soft(front, 0.007, 3.21, 3.21, 0.59).position.z = 0.03
  soft(front, 0.006, 3.6, 1.18, 0.44).position.z = -1.16
  revolve(
    front,
    [
      [1.215, -0.01],
      [1.234, 0.014],
      [1.236, 0.074],
      [1.221, 0.104],
      [1.17, 0.153],
      [1.148, 0.157],
      [1.115, 0.155],
    ],
    sea,
  )
  ring(front, 1.191, 0.025, mill, 0.13)
  disc(front, 1.145, 0.083, ivory, 0.131)
  ring(front, 1.12, 0.032, cream, 0.163)
  const plate = new T.Shape()
  plate.absarc(0, 0, 1.018, 0, tau, false)
  let marks = []
  for (let i = 0; i < 10; i++) {
    let a = 0.27 + i * 0.505,
      x = 0.793 * cos(a),
      z = -0.793 * sin(a)
    const h = new T.Path()
    h.absarc(x, -z, 0.153, 0, tau, true)
    plate.holes.push(h)
    marks.push({ x, z, n: String((i + 1) % 10) })
  }
  const wheel = new T.ExtrudeGeometry(plate, {
    depth: 0.082,
    bevelEnabled: true,
    bevelSize: 0.021,
    bevelThickness: 0.023,
    bevelSegments: 2,
    curveSegments: 9,
  })
  const plateObj = mesh(rotary, wheel, orange, 0, 0.209)
  plateObj.rotation.x = -pi / 2
  const text = tex(512, (c) => {
    c.scale(0.5, 0.5)
    const n = 1024
    c.translate(n / 2, n / 2)
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold 91px Arial'
    for (const { x, z, n } of marks) {
      const a = c.createRadialGradient(x * 460, z * 460, 28, x * 460, z * 460, 73)
      a.addColorStop(0, '#fff7e9')
      a.addColorStop(0.62, '#f7e6cc')
      a.addColorStop(1, '#b16a3c')
      c.fillStyle = a
      c.beginPath()
      c.arc(x * 460, z * 460, 65, 0, tau)
      c.fill()
      c.fillStyle = '#102d32'
      c.fillText(n, x * 460, z * 460 + 5)
    }
  })
  surface(front, 1024 / 460, 0.25, text)
  ring(rotary, 0.535, 0.029, bronze, 0.315)
  ring(rotary, 0.502, 0.042, chrome, 0.323)
  disc(rotary, 0.471, 0.052, cream, 0.313)
  const logo = tex(256, (c) => {
    if (brand) c.drawImage(brand, 35, 65, 186, 125.5)
  })
  surface(rotary, 0.945, 0.342, logo)
  const stop = group(front, 0, 0, 0)
  stop.rotation.y = -0.74
  rounded(stop, [0.197, 0.278, 0.154, 0.04], chrome, 1.103, 0.245, 0)
  rounded(stop, [0.475, 0.095, 0.163, 0.045], chrome, 0.966, 0.397, 0)
}
function earpieces(hand) {
  const rings = []
  for (let k = 0; k <= 30; k++) {
    const u = (k - 15) / 15,
      f = Math.pow(u, 4),
      x = u * 1.65
    const w = 0.57 + f * 0.19,
      h = 0.39 + f * 0.12
    rings.push(roundedRect(w, h, 0.142, (v, d) => [x, 0.188 - 0.288 * u * u + d, v]))
  }
  loft(hand, rings, mint)
  for (let side of [-1, 1]) {
    const bell = group(hand, side * 1.65, -0.09, 0)
    bell.rotation.z = side * 0.24
    bell.scale.setScalar(1.085)
    revolve(
      bell,
      [
        [0.598, -0.432],
        [0.625, -0.401],
        [0.635, -0.34],
        [0.612, -0.302],
        [0.571, -0.265],
        [0.506, -0.15],
        [0.481, -0.051],
        [0.456, 0.074],
        [0.42, 0.145],
        [0.36, 0.194],
        [0.31, 0.219],
        [0.218, 0.235],
        [0, 0.242],
      ],
      mint,
    )
    ring(bell, 0.626, 0.013, shade, -0.382)
    revolve(
      bell,
      [
        [0.002, -0.599],
        [0.25, -0.598],
        [0.44, -0.595],
        [0.523, -0.579],
        [0.593, -0.546],
        [0.633, -0.495],
        [0.645, -0.431],
        [0.634, -0.393],
        [0.625, -0.39],
      ],
      mint,
    )
    disc(bell, 0.42, 0.009, mill, -0.6)
    ring(bell, 0.439, 0.014, mint, -0.599)
    const g = new T.CylinderGeometry(0.031, 0.031, 0.008, 10),
      num = 1 + 7 + 13 + 18
    const gr = new T.InstancedMesh(g, deep, num)
    let j = 0
    for (let n of [0, 1, 2, 3]) {
      const count = [1, 7, 13, 18][n]
      for (let l = 0; l < count; l++) {
        const a = (l * tau) / count
        gr.setMatrixAt(j++, new T.Matrix4().makeTranslation(n * 0.115 * cos(a), -0.606, n * 0.115 * sin(a)))
      }
    }
    bell.add(gr)
  }
}

// Casing and receiver begin at identity. Bake only rigid local geometry.
// The two perforated sound grilles retain their shared instance buffers.
function batch(root) {
  const batches = new Map()
  const instances = []
  root.updateMatrixWorld(true)
  root.traverse((node) => {
    if (!node.isMesh) return
    if (node.isInstancedMesh) {
      node.matrixWorld.decompose(node.position, node.quaternion, node.scale)
      instances.push(node)
      return
    }
    const { material, geometry } = node
    const g = geometry.index ? geometry.toNonIndexed() : geometry
    if (!material.map) g.deleteAttribute('uv')
    g.applyMatrix4(node.matrixWorld)
    if (!batches.has(material)) batches.set(material, [])
    batches.get(material).push(g)
  })
  root.clear()
  for (const [material, parts] of batches) {
    mesh(root, parts.length === 1 ? parts[0] : mergeGeometries(parts), material)
  }
  for (const node of instances) root.add(node)
}

// The left bell becomes the mouthpiece when the right one reaches the ear.
const handsetSocket = V(-2.49, -0.28, 0)
const bodySocket = V(-2.03, 0.55, -0.46)
function flexibleCord(base, receiver) {
  // Arc-length sampling separates the cable's gravity curve from the helix.
  // Keep the same turns, topology and GPU buffers throughout an entire call.
  const turns = 26
  const steps = turns * 9
  const sides = 6
  const geometry = new T.BufferGeometry()
  function attribute(name) {
    const buffer = new T.BufferAttribute(new Float32Array((steps + 1) * sides * 3), 3)
    buffer.setUsage(T.DynamicDrawUsage)
    geometry.setAttribute(name, buffer)
    return buffer
  }
  const vertices = attribute('position')
  const normals = attribute('normal')
  const indices = []
  for (let i = 0; i < steps; i++) {
    for (let k = 0; k < sides; k++) {
      const a = i * sides + k
      const b = i * sides + ((k + 1) % sides)
      indices.push(a, b, a + sides, b, b + sides, a + sides)
    }
  }
  geometry.setIndex(indices)
  const cord = new T.Mesh(geometry, plastic(0x55c9aa, 0.245))
  cord.frustumCulled = false
  const vectors = (n) => Array.from({ length: n }, () => V())
  const points = vectors(7)
  const path = new T.CatmullRomCurve3(points)
  const arc = vectors(73)
  const lengths = new Float32Array(arc.length)
  const centers = vectors(steps + 1)
  const offsets = vectors(steps + 1)
  const tangent = V(),
    normal = V(),
    binormal = V()
  const axisX = V(),
    arm = V(),
    socket = V(),
    guide = V(),
    inverse = new T.Matrix4()
  const circle = Array.from({ length: sides }, (_, i) => [cos((tau * i) / sides), sin((tau * i) / sides)])
  const spring = Array.from({ length: steps + 1 }, (_, i) => {
    const u = i / steps
    const phase = u * tau * turns
    return [cos(phase), sin(phase), Math.min(1, u * 14, (1 - u) * 14)]
  })
  function updateCord() {
    receiver.updateMatrix()
    base.updateMatrix()
    const unit = (Math.abs(base.scale.x) + Math.abs(receiver.scale.x)) * 0.5
    cord.visible = unit > 1e-6
    if (!cord.visible) return
    // All three siblings live in the same frame, with -Y pointing down.
    const [a, exit, left, sag, right, entry, b] = points
    a.copy(handsetSocket).applyMatrix4(receiver.matrix)
    b.copy(bodySocket).applyMatrix4(base.matrix)
    arm.set(-1, 0, 0).applyQuaternion(receiver.quaternion)
    axisX.set(1, 0, 0).applyQuaternion(base.quaternion)
    exit.copy(a).addScaledVector(arm, 0.54 * unit)
    entry.copy(b).addScaledVector(axisX, -0.65 * unit)
    const distance = a.distanceTo(b) / unit
    const drop = (0.88 + 1.13 / (1 + distance * 0.25)) * unit
    left.copy(exit).addScaledVector(arm, 0.21 * unit)
    left.y -= 0.65 * drop
    right.copy(entry).addScaledVector(axisX, -0.18 * unit)
    right.y -= 0.61 * drop
    sag.lerpVectors(exit, entry, 0.5)
    sag.y = Math.min(a.y, b.y) - drop
    // Route the raised mouthpiece around the front lip of the phone.
    // The guide points move with the housing instead of pulling a line
    // straight through its dial as the astronaut turns to speak.
    socket.copy(a).applyMatrix4(inverse.copy(base.matrix).invert())
    const crossed = T.MathUtils.smoothstep(arm.dot(axisX), -0.999, -0.85)
    if (crossed > 0) {
      const x = Math.min(2.14, socket.x + 0.43 - 0.62 * (1 - crossed))
      const front = Math.max(2.05, socket.z + 0.25)
      exit.lerp(guide.set(x, socket.y - 0.37, front).applyMatrix4(base.matrix), crossed)
      left.lerp(guide.set(x + 0.07, 0.36, front + 0.1).applyMatrix4(base.matrix), crossed)
      sag.lerp(guide.set((x - 2.28) / 2, -0.65, 1.74).applyMatrix4(base.matrix), crossed)
      right.lerp(guide.set(-2.35, -0.39, 1.24).applyMatrix4(base.matrix), crossed)
    }
    for (let i = 0; i < arc.length; i++) {
      path.getPoint(i / (arc.length - 1), arc[i])
      if (i) lengths[i] = lengths[i - 1] + arc[i].distanceTo(arc[i - 1])
    }
    const total = lengths[lengths.length - 1]
    let index = 1
    for (let i = 0; i <= steps; i++) {
      const distance = (total * i) / steps
      while (index < lengths.length - 1 && lengths[index] < distance) index++
      const section = Math.max(1e-9, lengths[index] - lengths[index - 1])
      centers[i].lerpVectors(arc[index - 1], arc[index], (distance - lengths[index - 1]) / section)
    }
    // Parallel transport keeps the loops continuous around the bend.
    normal.set(0, 0, 1)
    for (let i = 0; i <= steps; i++) {
      tangent.subVectors(centers[Math.min(i + 1, steps)], centers[Math.max(0, i - 1)]).normalize()
      if (Math.abs(normal.dot(tangent)) > 0.999) {
        if (Math.abs(tangent.x) < 0.8) normal.set(1, 0, 0)
        else normal.set(0, 1, 0)
      }
      binormal.crossVectors(tangent, normal).normalize()
      normal.crossVectors(binormal, tangent)
      const [x, y] = spring[i]
      offsets[i].copy(normal).multiplyScalar(x).addScaledVector(binormal, y)
    }
    for (let i = 0; i <= steps; i++) centers[i].addScaledVector(offsets[i], 0.137 * unit * spring[i][2])
    const radius = Math.min(0.067 * unit, (total / turns) * 0.43)
    for (let i = 0; i <= steps; i++) {
      const center = centers[i]
      tangent.subVectors(centers[Math.min(i + 1, steps)], centers[Math.max(0, i - 1)]).normalize()
      binormal.crossVectors(tangent, offsets[i]).normalize()
      normal.crossVectors(binormal, tangent)
      for (let k = 0; k < sides; k++) {
        const [u, v] = circle[k]
        const x = normal.x * u + binormal.x * v
        const y = normal.y * u + binormal.y * v
        const z = normal.z * u + binormal.z * v
        vertices.setXYZ(i * sides + k, center.x + radius * x, center.y + radius * y, center.z + radius * z)
        normals.setXYZ(i * sides + k, x, y, z)
      }
    }
    vertices.needsUpdate = normals.needsUpdate = true
    if (geometry.boundingBox) geometry.computeBoundingBox()
    if (geometry.boundingSphere) geometry.computeBoundingSphere()
  }
  updateCord()
  return { cord, updateCord }
}

// Same proportions, dial layout and profile sections as the contact phone.
// The caller owns both poses and supplies the shared BL monogram image.
export function createHandset(brand) {
  const base = new T.Group()
  const receiver = new T.Group()
  const front = group(base, 0, 1.3 - 0.355 * 0.225, 0.225)
  front.rotation.x = Math.atan(0.355)
  housing(base, front)
  dial(front, brand)
  earpieces(receiver)
  disc(receiver, 0.112, 0.295, mill, handsetSocket.y, -2.365, 0).rotation.z = pi / 2
  disc(base, 0.117, 0.27, shade, bodySocket.y, -1.92, bodySocket.z).rotation.z = pi / 2
  batch(base)
  batch(receiver)
  receiver.position.set(0, 2.91, -0.95)
  const grip = new T.Object3D()
  // Local X runs along the handle, Y points across it, Z into the palm.
  grip.position.set(0, 0.188, 0)
  grip.userData.receiver = true
  receiver.add(grip)
  const { cord, updateCord } = flexibleCord(base, receiver)
  return { base, receiver, grip, cord, updateCord }
}
