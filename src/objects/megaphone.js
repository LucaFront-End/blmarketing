import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const pi = Math.PI,
  tau = 2 * pi
const vec = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
function mount(parent, x = 0, y = 0, z = 0, obj = new T.Group()) {
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
function finish(color, roughness = 0.24, metalness = 0.15) {
  return new T.MeshStandardMaterial({ color, roughness, metalness })
}
function part(group, geo, mat, x, y, z) {
  return mount(group, x, y, z, new T.Mesh(geo, mat))
}
function lathe(group, mat, points, n = 64) {
  const geo = new T.LatheGeometry(
    points.map(([x, r]) => new T.Vector2(r, x)),
    n,
  )
  return part(group, geo.rotateZ(-pi / 2), mat)
}
function round(group, mat, x, y, z, w, h, d, r = 0.035) {
  return part(group, new RoundedBoxGeometry(w, h, d, 2, r), mat, x, y, z)
}
function disc(group, mat, x, y, z, r, h, n = 24) {
  return part(group, new T.CylinderGeometry(r, r, h, n).rotateX(pi / 2), mat, x, y, z)
}
function rim(group, mat, x, r, tube) {
  return part(group, new T.TorusGeometry(r, tube, 10, 72).rotateY(pi / 2), mat, x)
}
function cable(group, mat, points, r, n) {
  const path = new T.CatmullRomCurve3(points)
  return part(group, new T.TubeGeometry(path, n, r, 9), mat)
}

// Batch the mouldings, grille perforations, chrome trim and fasteners by finish.
function batch(shell) {
  shell.updateMatrixWorld(true)
  const batches = new Map()
  shell.traverse((child) => {
    if (!child.isMesh) return
    const geo = child.geometry
    geo.applyMatrix4(child.matrixWorld)
    if (!geo.index) geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i))
    if (!batches.has(child.material)) batches.set(child.material, [])
    batches.get(child.material).push(geo)
  })
  shell.clear()
  for (const [mat, list] of batches) {
    part(shell, mergeGeometries(list), mat)
    list.forEach((g) => g.dispose())
  }
}

// Reproduce the BL monogram directly in the curvature of the enamel housing.
function badge(shell, ink, dot) {
  const b = new T.Shape()
  b.moveTo(14, 4)
  b.lineTo(36, 4)
  b.bezierCurveTo(68, 4, 74, 32, 57, 45)
  b.bezierCurveTo(81, 55, 71, 90, 39, 90)
  b.lineTo(14, 90)
  b.quadraticCurveTo(3, 90, 3, 79)
  b.lineTo(3, 15)
  b.quadraticCurveTo(3, 4, 14, 4)
  for (const [top, bottom, right] of [
    [22, 38, 36],
    [54, 72, 39],
  ]) {
    const h = new T.Path()
    h.moveTo(25, top)
    h.lineTo(25, bottom)
    h.lineTo(right, bottom)
    h.bezierCurveTo(right + 14, bottom, right + 14, top, right, top)
    h.closePath()
    b.holes.push(h)
  }
  const l = new T.Shape()
  l.moveTo(87, 4)
  l.quadraticCurveTo(98, 4, 98, 15)
  l.lineTo(98, 62)
  l.quadraticCurveTo(98, 70, 106, 70)
  l.lineTo(124, 70)
  l.quadraticCurveTo(135, 70, 135, 80)
  l.quadraticCurveTo(135, 90, 124, 90)
  l.lineTo(101, 90)
  l.quadraticCurveTo(76, 90, 76, 65)
  l.lineTo(76, 15)
  l.quadraticCurveTo(76, 4, 87, 4)
  const geo = new T.ShapeGeometry([b, l], 6).rotateX(pi)
  // The SVG artwork uses a downward Y axis. Face the lettering towards the viewer.
  const indices = geo.index.array
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i]
    indices[i] = indices[i + 1]
    indices[i + 1] = a
  }
  const pos = geo.attributes.position
  for (let j = 0; j < pos.count; j++) {
    const u = (pos.getX(j) - 69) * 0.0028,
      a = ((pos.getY(j) + 47) * 0.0028) / 0.62
    pos.setXYZ(j, u, 0.624 * Math.sin(a), 0.624 * Math.cos(a))
  }
  geo.computeVertexNormals()
  part(shell, geo, ink, -1.056)
  disc(shell, dot, -0.905, 0, 0.625, 0.032, 0.005)
}

export function megaphone() {
  const root = new T.Group(),
    pose = mount(root),
    shell = mount(pose)
  const orange = finish(0xff5a0b, 0.19, 0.2),
    warm = finish(0xd53c07, 0.24, 0.18),
    ivory = finish(0xffefd4, 0.25, 0.1),
    teal = finish(0x2f958e, 0.22, 0.22),
    bright = finish(0xe9edf1, 0.17, 0.96),
    steel = finish(0x9c9da0, 0.34, 0.79),
    dark = finish(0x182634, 0.49, 0.15),
    gasket = finish(0x763718, 0.43, 0.07)
  const grip = mount(pose, -1.035, -1.25, 0.27)
  const action = mount(pose, -1.755, -0.397, 0.4)
  const mouth = mount(pose, -2.211, 0, 0)

  // A continuously curved, hollow bell with an acoustic throat and rolled lip.
  const flare = (u) => 0.535 + 0.075 * u + 0.76 * u * u
  const outer = [],
    inner = []
  for (let i = 0; i <= 30; i++) {
    const u = i / 30,
      x = -0.6 + 2.14 * u
    outer.push([x, flare(u)])
    inner.unshift([x, flare(u) - 0.063])
  }
  lathe(shell, orange, outer, 80)
  lathe(shell, warm, inner, 80)
  rim(shell, bright, 1.545, 1.34, 0.052)
  rim(shell, gasket, 1.494, 1.321, 0.023)
  rim(shell, orange, 1.542, 1.298, 0.022)
  lathe(shell, orange, [
    [-0.67, 0.5],
    [-0.59, 0.39],
    [-0.35, 0.32],
    [0.5, 0.355],
    [0.76, 0.434],
    [0.97, 0.456],
    [1.045, 0.452],
    [1.07, 0.4],
    [1.07, 0],
  ])
  rim(shell, bright, 1.021, 0.435, 0.032)
  lathe(shell, ivory, [
    [1.007, 0.408],
    [1.043, 0.409],
    [1.075, 0.388],
    [1.11, 0.29],
    [1.115, 0],
  ])
  const piston = mount(pose, 1.1)
  const dome = part(piston, new T.SphereGeometry(0.245, 42, 22), ivory)
  dome.scale.x = 0.43
  rim(shell, steel, 1.1, 0.24, 0.012)
  for (const [radius, x, count] of [
    [0.278, 1.111, 24],
    [0.324, 1.099, 29],
    [0.37, 1.083, 34],
  ]) {
    for (let j = 0; j < count; j++) {
      const a = (j * tau) / count
      disc(shell, gasket, x, radius * Math.sin(a), radius * Math.cos(a), 0.014, 0.008, 8).rotation.y = pi / 2
    }
  }

  // Rear microphone, vented amplifier and polished retaining rings.
  lathe(shell, orange, [
    [-2.165, 0],
    [-2.165, 0.209],
    [-2.15, 0.287],
    [-2.127, 0.358],
    [-2.084, 0.435],
    [-2.026, 0.499],
    [-1.956, 0.537],
    [-1.884, 0.554],
    [-1.434, 0.565],
    [-1.434, 0],
  ])
  lathe(shell, dark, [
    [-2.2, 0],
    [-2.201, 0.193],
    [-2.153, 0.208],
    [-2.153, 0],
  ])
  rim(shell, steel, -2.168, 0.206, 0.022)
  lathe(shell, ivory, [
    [-1.52, 0],
    [-1.52, 0.559],
    [-1.51, 0.59],
    [-1.483, 0.612],
    [-1.445, 0.619],
    [-0.72, 0.619],
    [-0.679, 0.609],
    [-0.641, 0.579],
    [-0.604, 0.526],
    [-0.604, 0],
  ])
  lathe(shell, bright, [
    [-0.74, 0.603],
    [-0.723, 0.622],
    [-0.636, 0.622],
    [-0.612, 0.606],
    [-0.607, 0.537],
    [-0.589, 0.531],
  ])
  rim(shell, steel, -0.731, 0.615, 0.011)
  rim(shell, bright, -0.571, 0.541, 0.008)
  rim(shell, bright, -1.505, 0.585, 0.014)
  for (let i = -1.5; i < 2; i++) {
    const vent = mount(shell, -1.706)
    vent.rotation.x = i * 0.256
    round(vent, bright, 0, 0, 0.551, 0.39, 0.103, 0.042, 0.025)
    round(vent, gasket, 0, 0, 0.566, 0.337, 0.065, 0.029, 0.016)
    round(vent, dark, 0, 0.004, 0.576, 0.317, 0.047, 0.013, 0.006)
  }
  badge(shell, dark, orange)
  round(shell, steel, -1.211, 0.61, 0, 0.242, 0.048, 0.188, 0.024)
  round(shell, orange, -1.211, 0.637, 0, 0.195, 0.033, 0.144, 0.016)

  // Variable oval cross sections form the swept pistol grip.
  function mould(mat, sections) {
    const n = 40,
      v = [],
      uv = [],
      idx = []
    sections.forEach(([y, x, rx, rz], i) => {
      for (let j = 0; j < n; j++) {
        const angle = (j * tau) / n
        v.push(x + rx * Math.cos(angle), y, rz * Math.sin(angle))
        uv.push(j / n, i / sections.length)
        if (i) {
          const a = i * n + j,
            b = i * n + ((j + 1) % n)
          idx.push(a - n, a, b, b, b - n, a - n)
        }
      }
    })
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(v, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.setIndex(idx)
    g.computeVertexNormals()
    part(shell, g, mat)
  }
  mould(ivory, [
    [-0.715, -1.117, 0.405, 0.296],
    [-0.693, -1.117, 0.443, 0.324],
    [-0.623, -1.116, 0.448, 0.338],
    [-0.544, -1.11, 0.485, 0.364],
    [-0.399, -1.11, 0.45, 0.4],
  ])
  mould(teal, [
    [-2.112, -0.97, 0.354, 0.265],
    [-2.098, -0.97, 0.391, 0.288],
    [-2.066, -0.968, 0.405, 0.297],
    [-1.994, -0.968, 0.419, 0.304],
    [-1.841, -0.978, 0.397, 0.297],
    [-1.623, -1.014, 0.339, 0.274],
    [-1.395, -1.068, 0.298, 0.256],
    [-1.222, -1.106, 0.285, 0.249],
    [-0.995, -1.146, 0.282, 0.248],
    [-0.853, -1.165, 0.31, 0.269],
    [-0.765, -1.154, 0.352, 0.287],
    [-0.71, -1.12, 0.418, 0.304],
    [-0.683, -1.117, 0.428, 0.307],
  ])
  mould(bright, [
    [-2.154, -0.97, 0.342, 0.256],
    [-2.147, -0.97, 0.367, 0.274],
    [-2.104, -0.97, 0.368, 0.275],
    [-2.093, -0.97, 0.348, 0.26],
  ])
  mould(ivory, [
    [-2.164, -0.97, 0.001, 0.001],
    [-2.158, -0.97, 0.345, 0.256],
    [-2.15, -0.97, 0.35, 0.26],
  ])
  const trigger = mount(pose, -0.84, -0.902, 0)
  round(trigger, orange, 0.04, -0.018, 0, 0.253, 0.43, 0.346, 0.061)
  for (const [x, y, z] of [
    [-1.388, 0.361, 0.499],
    [-1.37, -0.45, 0.421],
    [-1.121, -1.904, 0.277],
  ]) {
    const screw = mount(shell, x, y, z)
    screw.rotation.x = y > -1 ? -Math.asin(y / 0.62) : 0
    disc(screw, steel, 0, 0, 0.001, 0.057, 0.017)
    disc(screw, bright, 0, 0, 0.02, 0.042, 0.025)
    round(screw, dark, 0, 0, 0.034, 0.052, 0.012, 0.006, 0.003).rotation.z = 0.33
    round(screw, dark, 0, 0, 0.034, 0.052, 0.012, 0.006, 0.003).rotation.z = 0.33 + pi / 2
  }

  // A single helical tube follows a U-shaped guide, with two strain reliefs.
  const jack = mount(shell, -1.755, -0.396, 0.395)
  jack.rotation.x = 0.74
  disc(jack, bright, 0, 0, 0.007, 0.115, 0.056)
  disc(jack, gasket, 0, 0, 0.048, 0.079, 0.038)
  cable(
    shell,
    orange,
    [
      vec(-1.755, -0.414, 0.42),
      vec(-1.89, -0.566, 0.489),
      vec(-2.034, -0.627, 0.304),
      vec(-2.08, -0.642, 0.06),
    ],
    0.042,
    21,
  )
  const guide = new T.CatmullRomCurve3([
    vec(-2.08, -0.642, 0.06),
    vec(-2.152, -0.967, 0.038),
    vec(-1.975, -1.251, 0.012),
    vec(-1.662, -1.288, 0),
    vec(-1.297, -1.148, 0),
  ])
  const turns = []
  for (let j = 0; j <= 180; j++) {
    const u = j / 180,
      a = tau * u * 10.5,
      p = guide.getPointAt(u),
      d = guide.getTangentAt(u)
    const r = 0.101 * Math.min(1, u * 12, (1 - u) * 12)
    turns.push(p.add(vec(-d.y * r * Math.cos(a), d.x * r * Math.cos(a), r * Math.sin(a))))
  }
  cable(shell, orange, turns, 0.047, 248)
  batch(shell)
  pose.rotation.set(0, -0.548, 0.272, 'ZYX')
  root.updateMatrixWorld(true)
  const bounds = new T.Box3().setFromObject(pose, true)
  const size = bounds.getSize(vec())
  const scale = 3.8 / Math.max(size.x, size.y)
  pose.scale.setScalar(scale)
  pose.position.copy(bounds.getCenter(vec())).multiplyScalar(-scale)

  const pulses = Array.from({ length: 3 }, () => {
    const mat = new T.MeshBasicMaterial({
      color: 0xfffff6,
      toneMapped: false,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
    const ring = rim(pose, mat, 1.57, 1, 0.037)
    ring.visible = false
    return ring
  })
  function update(t, use = 0, hold = 0) {
    trigger.position.x = -0.84 - 0.093 * use - 0.011 * hold
    trigger.rotation.z = 0.14 * use
    piston.position.x = 1.1 + 0.05 * use * Math.sin(t * 36)
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i],
        f = (t * 0.921 + i / 3) % 1
      p.visible = use > 0.01
      p.material.opacity = 0.85 * use * Math.sin(pi * f)
      p.position.x = 1.62 + 1.25 * f
      p.scale.setScalar(1.279 + 0.366 * f)
    }
  }
  root.updateMatrixWorld(true)
  return { root, grip, action, mouth, update }
}
