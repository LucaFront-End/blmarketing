import * as T from 'three'

// A rounded, convex five-pointed enamel pin with a metallic bevel.
export function createReviewStar() {
  const root = new T.Group()
  const path = new T.Shape()
  const point = (i) => {
    const a = Math.PI / 2 + (i * Math.PI) / 5
    const r = i % 2 ? 0.51 : 1
    return new T.Vector2(Math.cos(a) * r, Math.sin(a) * r)
  }
  for (let i = 0; i < 10; i++) {
    const corner = point(i)
    const a = corner.clone().lerp(point(i - 1), 0.2)
    const b = corner.clone().lerp(point(i + 1), 0.2)
    if (i === 0) path.moveTo(a.x, a.y)
    else path.lineTo(a.x, a.y)
    path.quadraticCurveTo(corner.x, corner.y, b.x, b.y)
  }
  path.closePath()
  const geometry = new T.ExtrudeGeometry(path, {
    depth: 0.17,
    bevelSegments: 6,
    bevelSize: 0.09,
    bevelThickness: 0.11,
    curveSegments: 6,
  })
  geometry.center()
  const front = new T.MeshStandardMaterial({
    color: 0xffc039,
    roughness: 0.26,
    metalness: 0.25,
    emissive: 0xffaf18,
    emissiveIntensity: 0.2,
  })
  const edge = new T.MeshStandardMaterial({ color: 0xfb7e22, metalness: 0.48, roughness: 0.22 })
  root.add(new T.Mesh(geometry, [front, edge]))
  return root
}

// The star leaves the palm in world space. At the apex it comes closer to
// the camera. Its destination is a CSS-sized seal projected into that same
// camera, so a tall phone and a landscape monitor can use different arcs.
export function makePostmark(base, camera) {
  const world = new T.Vector3(),
    start = new T.Vector3(),
    p = new T.Vector3(),
    depth = new T.Vector3()
  const matrix = new T.Matrix4()
  const trail = new T.InstancedMesh(
    new T.SphereGeometry(1, 8, 6),
    new T.MeshBasicMaterial({
      color: 0xffda76,
      transparent: true,
      opacity: 0.91,
      depthWrite: false,
      toneMapped: false,
    }),
    13,
  )
  trail.frustumCulled = false
  base.add(trail)
  return function mark(model, flight) {
    trail.visible = !!flight
    if (!flight) return
    const { reach, arc, x, y, direction, mobile, returning, size, fade = 1 } = flight
    world.copy(model.position).add(base.position)
    start.copy(world).project(camera)
    const bow = (returning ? -0.56 : 1) * (direction === 1 ? 1 : 0.75)
    const z0 = world.z
    const getPosition = (u) => {
      const lift = 4 * u * (1 - u)
      const z = z0 * (1 - u) + 0.75 * u + lift * 1.14
      depth.set(0, 0, z).project(camera)
      p.set(
        start.x * (1 - u) + 2 * x * u + (mobile ? (returning ? 0.47 : 0.69) : 0.04 * bow) * lift,
        start.y * (1 - u) -
          2 * y * u +
          (mobile ? (returning ? -0.31 : -0.16) * (1 - u * 0.76) : 0.33 * bow) * lift,
        depth.z,
      )
        .unproject(camera)
        .sub(base.position)
      return p
    }
    model.position.copy(getPosition(reach))
    // stage.lens() normalises the perspective matrix and can blend it
    // with an orthographic lens. Measure a unit at the actual target depth.
    const radius = size / depth.set(1, 0, 0.75).project(camera).x
    model.scale.setScalar(model.scale.x * (1 - reach) + (radius * reach + 0.07 * arc) * fade)
    model.rotation.y = model.rotation.y * (1 - reach) + arc * 0.79 * direction
    model.rotation.z =
      model.rotation.z * (1 - reach) + reach * 0.085 + direction * arc * (returning ? -0.98 : 1.32)
    for (let i = 0; i < trail.count; i++) {
      const u = (i + 1) / trail.count
      const a = Math.max(0, Math.min(1, reach + (returning ? 1 : -1) * u * 0.56))
      const pt = getPosition(a)
      const s = (1 - u) * arc * fade * (i % 3 === 0 ? 0.072 : 0.041)
      matrix.makeScale(s, s, s)
      matrix.setPosition(pt.x + Math.cos(i * 3) * u * 0.12, pt.y + Math.sin(i * 4) * u * 0.14, pt.z)
      trail.setMatrixAt(i, matrix)
    }
    trail.instanceMatrix.needsUpdate = true
  }
}
