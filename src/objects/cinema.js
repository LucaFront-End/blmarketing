import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const tau = 2 * Math.PI
const enamel = (color, roughness = 0.28, metalness = 0.12) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })

// The cutouts expose the dark spool underneath. A shallow bevel catches
// the studio lights as the take-up and supply reels turn.
function filmPlate() {
  const plate = new T.Shape()
  plate.absarc(0, 0, 0.43, 0, tau, false)
  for (let i = 0; i < 5; i++) {
    const a = (tau * i) / 5
    const cut = new T.Path()
    cut.absarc(Math.sin(a) * 0.257, Math.cos(a) * 0.257, 0.105, 0, tau, true)
    plate.holes.push(cut)
  }
  return new T.ExtrudeGeometry(plate, {
    curveSegments: 10,
    depth: 0.045,
    bevelSegments: 1,
    bevelSize: 0.009,
    bevelThickness: 0.01,
  })
}

export function createCinema() {
  const root = new T.Group()
  root.name = 'BL · Cinema'
  const model = new T.Group()
  root.add(model)
  const cream = enamel(0xfff0d5)
  const mint = enamel(0x23bfa9)
  const ink = enamel(0x13333e, 0.31, 0.28)
  const orange = enamel(0xff641d)
  const alloy = enamel(0xe3dccc, 0.21, 0.76)
  const glass = enamel(0x164a59, 0.13, 0.46)
  glass.emissive.setHex(0xffde88)

  // Turn the projection axis slightly toward the viewer. Bake the pose
  // into the casing so it takes one draw per finish, including the trim.
  const yaw = -0.57
  const byFinish = new Map()
  function add(finish, geometry, x, y, z) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry
    g.translate(x, y, z).rotateY(yaw)
    if (!byFinish.has(finish)) byFinish.set(finish, [])
    byFinish.get(finish).push(g)
  }
  const box = (finish, x, y, z, w, h, d, r) => add(finish, new RoundedBoxGeometry(w, h, d, 1, r), x, y, z)
  const disc = (finish, x, y, z, radius, depth) =>
    add(finish, new T.CylinderGeometry(radius, radius, depth, 32).rotateX(tau / 4), x, y, z)

  // Cast housing, two rubber feet, fan grille and a raised focus wheel.
  box(mint, -0.1, -0.42, 0, 1.58, 0.9, 0.79, 0.15)
  box(cream, -0.1, -0.42, 0.351, 1.45, 0.75, 0.159, 0.075)
  box(ink, -0.1, -0.884, 0, 1.21, 0.105, 0.608, 0.047)
  for (const x of [-0.584, 0.384]) box(ink, x, -0.95, 0, 0.249, 0.105, 0.649, 0.038)
  for (let i = 0; i < 5; i++) {
    box(ink, -0.663 + i * 0.126, -0.423, 0.424, 0.068, 0.388, 0.062, 0.03)
  }
  disc(ink, 0.246, -0.42, 0.45, 0.239, 0.052)
  disc(alloy, 0.246, -0.42, 0.485, 0.203, 0.035)
  disc(orange, 0.246, -0.42, 0.526, 0.172, 0.072)
  box(cream, 0.246, -0.34, 0.56, 0.037, 0.123, 0.034, 0.015)

  const reels = new T.InstancedMesh(filmPlate(), orange, 2)
  const xPositions = [-0.591, 0.344]
  const hubY = 0.391
  for (const x of xPositions) {
    box(ink, x, 0.185, -0.182, 0.17, 0.53, 0.139, 0.064)
    disc(orange, x, hubY, -0.118, 0.441, 0.053)
    disc(ink, x, hubY, 0.01, 0.409, 0.205)
    disc(ink, x, hubY, 0.19, 0.111, 0.045)
    disc(cream, x, hubY, 0.22, 0.071, 0.025)
    add(alloy, new T.TorusGeometry(0.429, 0.015, 6, 36), x, hubY, 0.169)
  }
  model.add(reels)
  const transforms = xPositions.map((x) =>
    new T.Matrix4().makeRotationY(yaw).multiply(new T.Matrix4().makeTranslation(x, hubY, 0.121)),
  )
  const rotor = new T.Matrix4()
  function turn(angle) {
    for (let i = 0; i < 2; i++) {
      rotor.makeRotationZ(i === 0 ? angle : angle * 1.22 + 0.46)
      reels.setMatrixAt(i, rotor.premultiply(transforms[i]))
    }
    reels.instanceMatrix.needsUpdate = true
  }
  turn(0)
  // Bound the swept circles independently of the current plate angles.
  reels.boundingBox = new T.Box3(
    new T.Vector3(xPositions[0] - 0.442, hubY - 0.442, 0.111),
    new T.Vector3(xPositions[1] + 0.442, hubY + 0.442, 0.176),
  ).applyMatrix4(new T.Matrix4().makeRotationY(yaw))
  reels.boundingSphere = reels.boundingBox.getBoundingSphere(new T.Sphere())

  // Tapered objective, focus rings and a convex glass face.
  const axis = -0.399
  const barrel = (finish, x, rear, front, depth) =>
    add(finish, new T.CylinderGeometry(front, rear, depth, 32).rotateZ(-tau / 4), x, axis, 0)
  barrel(ink, 0.74, 0.276, 0.276, 0.22)
  barrel(alloy, 0.86, 0.281, 0.281, 0.059)
  barrel(ink, 1.067, 0.241, 0.351, 0.371)
  barrel(orange, 1.196, 0.348, 0.36, 0.068)
  barrel(ink, 1.285, 0.366, 0.366, 0.117)
  add(cream, new T.TorusGeometry(0.322, 0.033, 8, 32).rotateY(tau / 4), 1.341, axis, 0)
  add(glass, new T.SphereGeometry(1, 24, 12).scale(0.1, 0.291, 0.291), 1.34, axis, 0)
  for (const [finish, parts] of byFinish) {
    model.add(new T.Mesh(parts.length === 1 ? parts[0] : mergeGeometries(parts), finish))
  }
  const lens = new T.Object3D()
  lens.position.set(1.44, axis, 0).applyAxisAngle(new T.Vector3(0, 1, 0), yaw)
  model.add(lens)
  const bounds = new T.Box3().setFromObject(model)
  const scale = 2 / (bounds.max.x - bounds.min.x)
  model.scale.setScalar(scale)
  bounds.getCenter(model.position).multiplyScalar(-scale)
  root.userData.lens = lens
  root.userData.animate = (time, energy = 1, quiet = false) => {
    if (!quiet) turn(-time * 1.68)
    const shimmer = quiet ? 1 : 1 + 0.038 * Math.sin(time * 7.6) + 0.022 * Math.cos(time * 15.7)
    glass.emissiveIntensity = 0.06 + 3.5 * T.MathUtils.clamp(energy, 0, 1) * shimmer
  }
  return root
}
