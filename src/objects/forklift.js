import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Left-handed forks, twin-stage mast, separate pallet and a sprung cab.
export function forklift() {
  const scene = new T.Group()
  function group(parent, x = 0, y = 0, z = 0) {
    const obj = new T.Group()
    obj.position.set(x, y, z)
    parent.add(obj)
    return obj
  }
  const rig = group(scene),
    body = group(rig),
    carriage = group(rig),
    load = group(scene)
  const paint = (color, metalness = 0, roughness = 0.43) =>
    new T.MeshStandardMaterial({ color, metalness, roughness })
  const red = paint(0xf23a1e, 0.23, 0.28),
    black = paint(0x1b2330, 0.32),
    steel = paint(0x798b99, 0.7),
    hub = paint(0xbcc5cc, 0.44),
    rubber = paint(0x20222b, 0, 0.84),
    leather = paint(0x3a4554),
    wood = paint(0xd19965),
    paper = paint(0xf7c382),
    label = paint(0xfffaf0),
    light = paint(0xff981a)
  const geo = new Map()
  const part = (p, g, m, x, y, z) => {
    const mesh = new T.Mesh(g, m)
    mesh.position.set(x, y, z)
    p.add(mesh)
    return mesh
  }
  function box(p, m, w, h, d, x, y, z, r = 0.014) {
    const key = [w, h, d, r].join('/')
    if (!geo.has(key)) geo.set(key, new RoundedBoxGeometry(w, h, d, 1, r))
    return part(p, geo.get(key), m, x, y, z)
  }
  function shaft(p, m, r, h, x, y, z) {
    const key = [r, h].join('/')
    if (!geo.has(key)) geo.set(key, new T.CylinderGeometry(r, r, h, 22))
    return part(p, geo.get(key), m, x, y, z)
  }
  box(body, red, 1.16, 0.35, 0.64, 0.28, -0.255, 0, 0.08)
  box(body, black, 1.14, 0.09, 0.6, 0.27, -0.415, 0)
  box(body, red, 0.54, 0.34, 0.66, 0.605, -0.068, 0, 0.084)
  box(body, leather, 0.51, 0.15, 0.625, 0.576, 0.108, 0, 0.042)
  box(body, black, 0.36, 0.081, 0.42, 0.09, -0.047, 0)
  box(body, leather, 0.32, 0.086, 0.39, 0.347, 0.205, 0, 0.043)
  box(body, black, 0.071, 0.29, 0.37, 0.496, 0.344, 0, 0.035).rotation.z = -0.11
  box(body, black, 0.062, 0.45, 0.074, 0.022, 0.116, 0).rotation.z = 0.26
  const steering = part(body, new T.TorusGeometry(0.123, 0.019, 7, 22), black, 0.085, 0.335, 0)
  steering.rotation.y = 1.55
  steering.rotation.z = 0.1
  steering.rotation.x = 0.0
  steering.rotateY(-1.03)
  steering.rotateX(1.47)
  box(body, black, 0.735, 0.064, 0.69, 0.314, 0.729, 0, 0.026)
  shaft(body, light, 0.05, 0.079, 0.581, 0.796, 0.203)
  const beacon = shaft(body, label, 0.052, 0.02, 0.581, 0.784, 0.203)
  const wheels = []
  for (const sign of [-1, 1]) {
    const z = sign * 0.284
    box(body, black, 0.059, 0.713, 0.06, 0.642, 0.372, z)
    box(body, black, 0.055, 0.836, 0.057, -0.121, 0.312, z).rotation.z = -0.226
    box(body, black, 0.425, 0.053, 0.181, -0.145, -0.049, z)
    box(body, label, 0.073, 0.056, 0.123, -0.062, 0.67, z)
    box(body, label, 0.123, 0.035, 0.012, 0.59, -0.063, sign * 0.334)
    for (const [x, r] of [
      [-0.176, 0.243],
      [0.637, 0.192],
    ]) {
      const wheel = group(rig, x, r - 0.615, sign * 0.301)
      wheels.push(wheel)
      const tire = shaft(wheel, rubber, r, 0.171, 0, 0, 0)
      tire.rotation.x = Math.PI / 2
      shaft(wheel, steel, r * 0.66, 0.016, 0, 0, sign * 0.087).rotation.x = Math.PI / 2
      shaft(wheel, hub, r * 0.38, 0.019, 0, 0, sign * 0.099).rotation.x = Math.PI / 2
      box(wheel, black, 0.036, 0.039, 0.02, 0, r * 0.506, sign * 0.105)
    }
    box(rig, black, 0.097, 1.33, 0.056, -0.415, 0.158, z)
    box(rig, steel, 0.045, 1.24, 0.04, -0.444, 0.16, z + sign * 0.017)
    box(carriage, black, 0.052, 0.532, 0.047, -0.519, 0.226, sign * 0.199)
    box(carriage, steel, 0.669, 0.045, 0.076, -0.825, 0.003, sign * 0.199)
    box(load, wood, 0.666, 0.086, 0.074, 0, 0.064, sign * 0.3)
    box(load, red, 0.049, 0.464, 0.632, sign * 0.196, 0.354, 0, 0.005)
  }
  box(rig, black, 0.1, 0.079, 0.627, -0.415, 0.789, 0)
  shaft(rig, steel, 0.041, 1.012, -0.42, 0.123, 0)
  box(carriage, black, 0.064, 0.096, 0.685, -0.506, 0.089, 0)
  box(carriage, black, 0.065, 0.061, 0.658, -0.514, 0.478, 0)
  box(load, wood, 0.652, 0.055, 0.698, 0, 0.1, 0)
  box(load, paper, 0.612, 0.446, 0.619, 0, 0.354, 0, 0.023)
  box(load, label, 0.184, 0.16, 0.014, 0.031, 0.373, 0.316)
  box(load, black, 0.11, 0.021, 0.015, 0.018, 0.403, 0.325)
  box(load, black, 0.06, 0.017, 0.015, -0.006, 0.355, 0.325)
  const smooth = (p, a, b) => T.MathUtils.smootherstep(p, a, b)
  scene.scale.setScalar(1)
  scene.userData.animate = (p, t) => {
    const approach = smooth(p, 0.02, 0.29),
      lift = smooth(p, 0.24, 0.72),
      depart = smooth(p, 0.72, 0.99)
    rig.position.set(0.263 - 0.297 * approach + 0.104 * depart, -0.073, 0)
    wheels.forEach((w) => (w.rotation.z = 1.33 * approach - 0.44 * depart))
    body.rotation.z = 0.024 * Math.sin(approach * Math.PI * 2) - 0.021 * Math.sin(lift * Math.PI)
    carriage.position.y = -0.557 + lift * 0.938 - depart * 0.199
    load.position.set(-0.866 + 0.104 * depart, rig.position.y + carriage.position.y - 0.056, 0)
    beacon.material = Math.cos(5 * t) > 0.46 ? light : label
  }
  scene.userData.animate(0, 0)
  return scene
}
