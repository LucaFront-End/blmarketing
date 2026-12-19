import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const { PI, sin, cos } = Math
const tau = PI * 2
const coat = (color, metalness = 0.17, roughness = 0.28) =>
  new T.MeshStandardMaterial({ color, metalness, roughness })
const bright = (color) => new T.MeshBasicMaterial({ color, toneMapped: false })
function part(root, geo, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, mat)
  m.position.set(x, y, z)
  root.add(m)
  return m
}
const disk = (g, m, r, h, y, z = 0, x = 0) => part(g, new T.CylinderGeometry(r, r, h, 40), m, x, y, z)
const bead = (g, m, r, x, y, z) => part(g, new T.SphereGeometry(r, 32, 20), m, x, y, z)
function hull(root, mat, profile) {
  const shape = new T.LatheGeometry(
    profile.map(([r, y]) => new T.Vector2(r, y)),
    48,
  )
  return part(root, shape, mat)
}
function lens(root, x, y, z, r, metal, glass) {
  const ring = part(root, new T.TorusGeometry(r, r * 0.19, 10, 48), metal, x, y, z)
  bead(root, glass, r * 0.91, x, y, z).scale.z = 0.42
  bead(root, bright(0xfffdf5), r * 0.175, x - r * 0.32, y + r * 0.32, z + 0.35 * r).scale.z = 0.34
  return ring
}
// The rocket is built around its thrust axis. Its cap, porthole, fins and
// combustion plume rotate as one assembly when it banks around the pilot.
function rocket(g, p) {
  hull(g, p.ivory, [
    [0, -0.68],
    [0.29, -0.68],
    [0.34, -0.54],
    [0.414, -0.27],
    [0.433, 0.01],
    [0.398, 0.27],
    [0.339, 0.47],
    [0.286, 0.58],
    [0, 0.58],
  ])
  hull(g, p.orange, [
    [0, 0.563],
    [0.297, 0.563],
    [0.26, 0.65],
    [0.2, 0.755],
    [0.128, 0.864],
    [0.052, 0.942],
    [0, 0.967],
  ])
  disk(g, p.chrome, 0.308, 0.032, 0.561)
  disk(g, p.orange, 0.355, 0.073, -0.519)
  disk(g, p.ink, 0.302, 0.063, -0.656)
  hull(g, p.steel, [
    [0.13, -0.69],
    [0.205, -0.69],
    [0.258, -0.84],
    [0.23, -0.879],
    [0, -0.88],
  ])
  disk(g, p.ink, 0.254, 0.032, -0.849)
  disk(g, p.sun, 0.203, 0.04, -0.878)
  lens(g, 0, 0.095, 0.417, 0.196, p.gold, p.glass)
  part(g, new T.TorusGeometry(0.236, 0.016, 8, 40), p.ink, 0, 0.095, 0.401)
  for (const side of [-1, 1]) {
    const wing = new T.Shape()
    wing.moveTo(0.31, -0.074)
    wing.bezierCurveTo(0.57, -0.074, 0.685, -0.42, 0.669, -0.817)
    wing.quadraticCurveTo(0.65, -0.935, 0.58, -0.809)
    wing.bezierCurveTo(0.525, -0.66, 0.365, -0.61, 0.291, -0.607)
    wing.closePath()
    const fin = part(
      g,
      new T.ExtrudeGeometry(wing, {
        depth: 0.07,
        bevelSize: 0.034,
        bevelThickness: 0.045,
        bevelSegments: 4,
        curveSegments: 10,
      }),
      p.orange,
      0,
      0,
      -0.034,
    )
    fin.scale.x = side
  }
  const fire = new T.Group()
  g.add(fire)
  fire.position.y = -0.88
  hull(fire, p.amber, [
    [0, -0.56],
    [0.122, -0.28],
    [0.154, -0.165],
    [0.146, -0.08],
    [0.125, 0],
    [0, 0],
  ])
  hull(fire, p.sun, [
    [0, -0.348],
    [0.066, -0.2],
    [0.067, 0],
    [0, 0],
  ]).position.z = 0.098
  return (time, flight, quiet) => {
    fire.scale.y = quiet ? 0.54 : 0.58 + 0.14 * sin(time * 23) + 0.11 * sin(time * 9) + 0.72 * flight
    fire.scale.x = 1 + 0.18 * flight
  }
}
function satellite(g, p) {
  const box = (parent, w, h, d, r, m, x = 0, y = 0, z = 0) =>
    part(parent, new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z)
  box(g, 0.83, 1, 0.72, 0.18, p.ivory)
  disk(g, p.gold, 0.36, 0.13, 0.47)
  disk(g, p.steel, 0.299, 0.16, -0.54)
  disk(g, p.ink, 0.22, 0.09, -0.64)
  lens(g, 0, 0, 0.38, 0.264, p.steel, p.glass)
  disk(g, p.ink, 0.025, 0.28, 0.655)
  bead(g, p.orange, 0.088, 0, 0.81, 0)
  const panels = []
  for (const side of [-1, 1]) {
    const joint = new T.Group()
    joint.position.x = side * 0.4
    g.add(joint)
    panels.push(joint)
    box(joint, 0.29, 0.08, 0.08, 0.03, p.gold, side * 0.09)
    box(joint, 0.67, 0.78, 0.085, 0.048, p.steel, side * 0.516)
    for (let col = 0; col < 2; col++)
      for (let row = 0; row < 3; row++)
        box(
          joint,
          0.258,
          0.2,
          0.104,
          0.022,
          p.cells[(col + row) % 2],
          side * (0.366 + 0.3 * col),
          0.24 * (row - 1),
        )
  }
  return (time, flight, quiet, open) => {
    for (const [i, wing] of panels.entries()) {
      wing.rotation.y = (i ? 1 : -1) * (0.86 * (1 - open) + 0.23)
      wing.rotation.x = quiet ? 0.13 : 0.25 * sin(time * 1.6 + i * 2.5)
    }
  }
}
function system(g, p) {
  const world = bead(g, p.water, 0.76, 0, 0, 0)
  // Stripes spiral into the blue gas giant. Vertex colors use latitude so
  // the surface stays continuous across the sphere seam.
  const geo = world.geometry,
    pos = geo.attributes.position
  const color = new T.Color(),
    surface = []
  for (let i = 0; i < pos.count; i++) {
    const n = pos.getY(i) + 0.072 * sin(pos.getX(i) * 5 + pos.getZ(i) * 2)
    color.setHex(
      n < -0.34
        ? 0x3557bb
        : n < -0.21
          ? 0x77b5fb
          : n < 0.04
            ? 0x4f8de9
            : n < 0.22
              ? 0x66b2f1
              : n < 0.33
                ? 0x97e3ee
                : 0x60a6ed,
    )
    surface.push(color.r, color.g, color.b)
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(surface, 3))
  const plane = new T.Group()
  g.add(plane)
  plane.rotation.set(1.17, -0.29, 0.2)
  for (const [r, width, m] of [
    [0.984, 0.061, p.gold],
    [1.096, 0.03, p.ivory],
    [1.22, 0.017, p.gold],
  ]) {
    const ring = part(plane, new T.TorusGeometry(r, width, 6, 80), m)
    ring.scale.z = 0.47
  }
  const moon = bead(plane, p.orange, 0.139, 0, 0, 0)
  const satellite = bead(plane, p.ivory, 0.074, 0, 0, 0)
  return (time, flight, quiet) => {
    const a = quiet ? 0.48 : time * 0.97
    moon.position.set(1.325 * cos(a), 1.325 * sin(a), 0.09)
    satellite.position.set(-1.203 * cos(a), -1.203 * sin(a), 0.021)
    world.rotation.y = a * 0.51
  }
}
export function planModel(id) {
  const root = new T.Group()
  const p = {
    ivory: coat(0xfff6e5),
    orange: coat(0xff611b, 0.28, 0.22),
    ink: coat(0x163344, 0.36),
    chrome: coat(0xf1e7d5, 0.68, 0.19),
    steel: coat(0x345573, 0.63),
    gold: coat(0xffad3b, 0.53, 0.24),
    glass: coat(0x166494, 0.64, 0.145),
    sun: bright(0xfffaca),
    amber: bright(0xff952b),
    cells: [coat(0x3264cf, 0.35), coat(0x172e76, 0.44)],
    water: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.38 }),
  }
  root.userData.animate = { satellite, rocket, system }[id](root, p)
  return root
}
