import * as T from 'three'
import { burn } from '../motion/exhibit.js'
import { curve } from '../motion/timeline.js'

// Behind the helmet, then across the foreground below the visor.
// The centre line and every bead follow the same curve in world space.
const circle = 2 * Math.PI
export function orbitPoint(angle, out) {
  const s = Math.sin(angle),
    c = Math.cos(angle)
  return out.set(2.53 * c + 0.085, 0.56 + 1.77 * s - 0.22 * s * s, 0.18 - 3.18 * s)
}
export function makeOrbit(parent) {
  const point = new T.Vector3(),
    matrix = new T.Matrix4()
  const trail = new T.InstancedMesh(
    new T.SphereGeometry(1, 8, 6),
    new T.MeshBasicMaterial({ color: 0xfff7d2, toneMapped: false }),
    38,
  )
  trail.frustumCulled = false
  parent.add(trail)
  return (model, show, t, origin) => {
    const { id, open, quiet } = show
    const phase = id === 'rocket' ? burn(show.elapsed, quiet) : 0
    const a = phase * circle
    const spread = curve(Math.min(phase, 1 - phase) / 0.118)
    trail.visible = spread > 0
    if (trail.visible) {
      const anchor = orbitPoint(a, point).sub(origin)
      model.position.lerp(anchor, spread)
      model.rotation.z += a
      model.rotation.y *= 1 - spread * 0.88
      model.scale.multiplyScalar(1 - 0.42 * spread)
      const fwd = 0.6 * (1 - Math.cos(a))
      for (let i = 0; i < trail.count; i++) {
        const u = (i + 0.45) / trail.count
        orbitPoint(a - u * (0.78 + fwd), point).sub(origin)
        const rad = spread * (0.07 - 0.055 * u) * (i % 3 === 0 ? 1.2 : 0.74) * open
        point.y += Math.sin(u * 44 + t * 5) * u * 0.065
        matrix.makeScale(rad, rad, rad)
        matrix.setPosition(point)
        trail.setMatrixAt(i, matrix)
      }
      trail.instanceMatrix.needsUpdate = true
    }
    model?.userData.animate(t, spread, quiet, open)
  }
}
