import * as T from 'three'
import { filmCamera } from './filmCamera.js'
import { megaphone } from './megaphone.js'
import { computer } from './computer.js'

const mix = (a, b, u) => a + (b - a) * u
const smooth = (x) => {
  const q = Math.min(1, Math.max(0, x))
  return q * q * (3 - 2 * q)
}
const units = 5.68
const half = units / 2
const restAngles = [0.07, -0.12, 0.114]

// Support of the actual mesh along a separating plane in actor space. Move
// the normal into mesh space once instead of transforming every vertex.
// Light pulses and flash rays are effects, not physical surfaces.
function support(group, nx, ny, skip) {
  let bound = -Infinity
  group.traverseVisible((mesh) => {
    if (
      !mesh.isMesh ||
      mesh.material.transparent ||
      (skip && (mesh.parent === skip || mesh.parent.parent === skip))
    )
      return
    const m = mesh.matrixWorld.elements
    const a = nx * m[0] + ny * m[1],
      b = nx * m[4] + ny * m[5],
      c = nx * m[8] + ny * m[9]
    const origin = nx * m[12] + ny * m[13]
    const v = mesh.geometry.attributes.position.array
    let furthest = bound - origin
    for (let k = 0; k < v.length; k += 3) {
      const d = a * v[k] + b * v[k + 1] + c * v[k + 2]
      if (d > furthest) furthest = d
    }
    bound = Math.max(bound, origin + furthest)
  })
  return bound
}

// The viewfinder and mouthpiece fit below the curved visor. The monitor
// remains upright. A separate plane keeps handles off the chest.
export function clearSuit(model, head, pack, i, keyboard) {
  const side = i === 1 ? 1 : -1
  const slope = [0.59, 0.56, 0][i]
  const chest = support(pack, side, 0) + support(model, -side, 0)
  // The keyboard projects below the visor, separately from the display.
  const visor = support(head, side, -slope) + support(model, -side, slope, keyboard)
  const board = keyboard ? support(head, side, -1.3) + support(keyboard, -side, 1.3) : -Infinity
  const travel = Math.max(0, chest + 0.055, visor + 0.045, board + 0.045)
  if (travel > 0) {
    model.position.x += side * travel
    model.updateMatrixWorld(true)
  }
}

// All actors use one WebGL context, one environment and the same depth buffer.
// The prop and fingers are measured in the same 3D coordinate system.
export function serviceStage({ renderer, scene, root, camera, arms, head, pack }) {
  const slots = [filmCamera(), megaphone(), computer()]
  // Camera trigger and megaphone switch face the viewer. The far hand
  // wraps around the handle, leaving the near one free to press them.
  slots[0].grip.position.set(-0.006, -0.97, 0.292)
  slots[1].grip.position.set(-1.076, -1.298, 0.365)
  for (const prop of slots) {
    prop.root.visible = false
    scene.add(prop.root)
  }
  const perspective = camera.projectionMatrix.clone()
  const orthographic = new T.OrthographicCamera(-half, half, half, -half, 0.1, 30)
  orthographic.position.z = camera.position.z
  orthographic.updateMatrixWorld()
  // A remapped copy preserves the pilot lens and its exact depth values,
  // while extending the viewport to fit props outside the pilot square.
  const wide = camera.clone()
  const remap = new T.Matrix4()
  let width = 0,
    height = 0
  renderer.autoClear = false
  let low = false
  function resize(W, H, compact = false) {
    if (width === W && height === H && low === compact) return
    low = compact
    width = W
    height = H
    const dpr = Math.min(
      devicePixelRatio * (W > 740 ? 1.14 : 1),
      low ? (W > 740 ? 1 : 1.35) : W > 740 ? 1.5 : 2,
      Math.sqrt((low ? 1200000 : 2600000) / (W * H)),
    )
    renderer.setPixelRatio(dpr)
    renderer.setSize(W, H, true)
  }
  // Match the projected size of the hero before moving into the work area.
  function lens(weight) {
    const a = perspective.elements,
      b = orthographic.projectionMatrix.elements,
      out = camera.projectionMatrix.elements
    for (let i = 0; i < 16; i++) out[i] = mix(a[i] / camera.position.z, b[i], weight)
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  }
  function renderObject(i, state) {
    const o = slots[i]
    const { t, take } = state
    if (take.approach < 0.001) return
    const { approach, grasp, lift: hold, use, flash, impulse: push, key } = take
    const tension = grasp
    const grip = smooth((approach - 0.26) / 0.74)
    const shift = smooth((grasp - 0.25) / 0.75)
    const action = i === 0 ? flash : use
    const phase = t * 1.4 + i * 1.9
    const spin = Math.sin(phase)
    // The prop coasts into reach in actor coordinates, without a card edge.
    const appear = smooth(approach / 0.55)
    const originX = (i === 1 ? 1 : -1) * (2.58 - 0.28 * appear)
    const originY = -1.12 + 0.51 * appear + spin * 0.086
    const rocking = 0.041 * Math.sin(phase + 0.27)
    const restingZ = 0.23,
      datum = grip,
      motion = 1
    const model = o.root
    // First catch the object with the gloves, then raise it towards the face.
    // The inverse sequence brings the handle back before unfolding fingers.
    const catchX = [-1.78, 1.88, -2.33][i]
    const catchY = [-0.53, -0.36, 0.015][i]
    const targetX = [-1.81, 2.12, -2.34][i]
    const targetY = [-0.235, 0.185, 0.365][i]
    const raise = mix(catchY, targetY, hold) + hold * (spin * 0.042 + 0.032 * push)
    const inward = mix(catchX, targetX, hold) + hold * (rocking * 0.93 + (i === 1 ? 0.04 : -0.037) * push)
    const unitScale = 0.49 * appear
    const picked = [0.466, 0.5, 0.646][i]
    const reachSize = mix(unitScale, picked * 1.03, datum)
    model.scale.setScalar(mix(reachSize, picked, shift))
    const z = mix(restingZ, [-0.046, 0.292, -0.455][i], datum)
    model.position.set(mix(originX, inward, datum), mix(originY, raise, datum), z)
    model.rotation.set(
      -0.036 + rocking * 0.74 + hold * [-0.097, 0.102, 0.082][i],
      0.2 * spin * motion * (1 - 0.62 * datum) + hold * [0.05, 0.129, -0.18][i] + 0.047 * push,
      restAngles[i] + rocking + hold * [-0.118, -0.135, -0.145][i] + push * 0.038,
      'YXZ',
    )
    o.update(t, action, hold)
    model.visible = true
    model.updateMatrixWorld(true)
    root.updateMatrixWorld(true)
    clearSuit(model, head, pack, i, i === 2 ? o.grip.parent : undefined)
    if (grip > 0.001) {
      const curl = smooth(tension)
      const work = grip * smooth(approach)
      if (i === 0) {
        arms[0].hold(o.grip, grip, curl, false, 1.95, 0.81)
        arms[1].hold(o.action, work, curl, true, 1.33, flash)
      } else if (i === 1) {
        arms[1].hold(o.grip, grip, curl, false, -1.77, 1)
        arms[0].hold(o.action, work, curl * 0.82, false, -1.28, 1)
      } else {
        arms[1].hold(o.grip, grip, curl, false, 1.91, 0.88)
        arms[0].hold(o.action, work, curl, true, 2.24, key)
      }
    }
    return model
  }
  function draw(state) {
    const { x, y, size, take } = state
    renderer.setScissorTest(false)
    renderer.setViewport(0, 0, width, height)
    renderer.clear()
    const model = take.index >= 0 && !state.still && renderObject(take.index, state)
    remap.set(
      size / width,
      0,
      0,
      (2 * x) / width - 1,
      0,
      size / height,
      0,
      1 - (2 * y) / height,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
    )
    wide.projectionMatrix.multiplyMatrices(remap, camera.projectionMatrix)
    wide.projectionMatrixInverse.copy(wide.projectionMatrix).invert()
    renderer.render(scene, wide)
    if (model) model.visible = false
  }
  return { resize, lens, draw }
}
