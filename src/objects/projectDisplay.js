import * as T from 'three'
import { planModel } from './planModels.js'
import { makeOrbit } from './planOrbit.js'
import { createCinema } from './cinema.js'
import { createReviewStar, makePostmark } from './reviewStar.js'
import { createKeepsake } from './keepsakes.js'

const { sin, cos, PI } = Math
const settings = {
  rocket: { plan: true, size: 1.1, tilt: 0.046, height: 1.49, angle: -0.2, light: 0xffaa50 },
  satellite: { plan: true, size: 0.92, tilt: 0.115, height: 1.15, angle: -0.21, light: 0x6bdcf6 },
  system: { plan: true, size: 0.98, tilt: 0.17, height: 1.29, angle: -0.3, light: 0x68b5ff },
  cinema: { size: 0.925, tilt: 0.087, height: 1.02, angle: -0.04, light: 0xffac51 },
  star: { size: 0.87, tilt: 0.153, height: 1.15, angle: -0.07, light: 0xffcd4e },
  cho: { size: 0.89, tilt: 0.61, height: 0.91, angle: -0.2, light: 0x61efdb },
  vel: { size: 0.75, tilt: 0.21, height: 1.06, angle: -0.45, light: 0xffc674 },
  gao: { size: 0.91, tilt: 0.39, height: 0.8, angle: 0.3, light: 0xff9753 },
  rut: { size: 0.82, tilt: 0.15, height: 1.08, angle: -0.21, light: 0x73ccff },
}

// Tiny light source at the open palm, with an optically soft edge. The model
// and the light share the pilot's camera and depth buffer, including in reverse.
function bloom() {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { tint: { value: new T.Color() }, brightness: { value: 0 } },
    vertexShader: `varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;uniform vec3 tint;uniform float brightness;
    void main(){
     float glow=max(0.,1.-length(v));
     vec3 light=mix(tint,vec3(1.),smoothstep(.35,.9,glow));
     gl_FragColor=vec4(light,glow*glow*brightness);
     #include <colorspace_fragment>
    }`,
  })
  return new T.Mesh(new T.PlaneGeometry(1, 1), material)
}

export function createProjectDisplay(scene, glove, camera) {
  const base = new T.Group()
  scene.add(base)
  let postmark
  const light = bloom()
  base.add(light)
  const orbit = new T.Group()
  base.add(orbit)
  const line = new T.MeshBasicMaterial({
    color: 0xfffff7,
    transparent: true,
    toneMapped: false,
    depthWrite: false,
  })
  for (let j = 0; j < 3; j++) {
    const strip = new T.Mesh(
      new T.TorusGeometry(
        0.57 + j * 0.14,
        0.012 - j * 0.001,
        6,
        80,
        j === 0 ? PI * 2 : PI * (j === 1 ? 1.32 : 0.83),
      ),
      line,
    )
    strip.position.y = j * 0.045
    strip.rotation.x = PI * 0.5
    strip.rotation.z = j * PI * 0.79
    orbit.add(strip)
  }
  const dust = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), line, 17)
  dust.frustumCulled = false
  base.add(dust)
  const matrix = new T.Matrix4(),
    palm = new T.Vector3()
  const cache = new Map()
  let model = null,
    fly = null
  return function display(show, t) {
    base.visible = !!show && show.open > 0.002
    if (!base.visible) return
    const { id, open, pop, turn, quiet, flash } = show
    const custom = !!show.factory
    const spec = custom ? { size: 1, angle: 0, tilt: show.tilt, height: 1, light: show.glow } : settings[id]
    if (!cache.has(id)) {
      // Keep the current and previous prop for cross-page flights.
      if (custom) {
        const models = Array.from(cache.keys()).filter((k) => k.startsWith('story-') || k.startsWith('site-'))
        if (models.length >= 2) {
          const previous = cache.get(models[0])
          base.remove(previous)
          const resources = new Set()
          previous.traverse((node) => {
            if (node.geometry) resources.add(node.geometry)
            if (node.material)
              for (const m of [node.material].flat()) {
                if (m.map) resources.add(m.map)
                resources.add(m)
              }
          })
          resources.forEach((r) => r.dispose())
          cache.delete(models[0])
        }
      }
      const next = custom
        ? show.factory(id.slice(id.indexOf('-') + 1))
        : spec.plan
          ? planModel(id)
          : id === 'cinema'
            ? createCinema()
            : id === 'star'
              ? createReviewStar()
              : createKeepsake(id)
      cache.set(id, next)
      base.add(next)
    }
    if (model) model.visible = false
    model = cache.get(id)
    model.visible = true
    glove.getWorldPosition(palm)
    const phase = quiet ? t * 0.43 : t
    // Keep the object beyond the right rim of the visor as the shoulder turns.
    base.position.set(Math.max(2.62, palm.x + 0.54), palm.y + 0.24, Math.max(0.16, palm.z))
    // Once both hands hold the card, the star becomes a small companion.
    const reading = id === 'star' ? show.reading || 0 : 0
    if (reading) {
      base.position.set(2.08 + 0.11 * sin(t), 0.23 + 0.09 * sin(t * 1.7), 0.05)
    }
    orbit.position.x = (palm.x - base.position.x) * 0.49 * (1 - reading)
    const spin = 0.31 * sin(phase * 1.38) + turn
    const radius = spec.size * open * (1 - 0.49 * reading)
    model.position.set(0.055 * sin(phase * 0.99), open * (spec.height + 0.08 * sin(phase * 1.9) + pop), 0)
    model.scale.setScalar(radius * (1 + 0.42 * pop))
    model.rotation.set(
      spec.tilt + 0.058 * cos(phase * 1.41),
      spec.angle + spin,
      0.04 * sin(phase * 1.63) + 0.19 * pop,
      'XYZ',
    )
    if (custom) {
      base.position.set(Math.max(2.46, palm.x + 0.45), palm.y + 0.19, Math.min(0.82, Math.max(0.25, palm.z)))
      orbit.position.x = (palm.x - base.position.x) * 0.7
      const thrust = show.thrust || 0
      model.position.set(
        show.pan + 0.032 * sin(phase * 1.3) + thrust * 0.15,
        open * (show.zoom + 0.012 + show.air + 0.06 * sin(phase * 1.8) + thrust * 0.12),
        0.03 + 0.95 * thrust,
      )
      model.scale.setScalar(radius * show.zoom * (1 + 0.26 * thrust))
      model.rotation.set(
        spec.tilt + 0.032 * cos(phase),
        turn + 0.1 * sin(phase * 1.4),
        show.lean + 0.02 * sin(1.54 * phase),
        'XYZ',
      )
      model.userData.animate(show.progress, t)
    }
    if (id === 'star' && show.post) postmark ??= makePostmark(base, camera)
    if (postmark) postmark(model, id === 'star' ? show.post : null)
    if (spec.plan) {
      if (!fly) fly = makeOrbit(base)
      if (id === 'rocket') model.rotation.z -= 0.22
      fly(model, show, t, base.position)
    } else if (fly) fly(null, { ...show, id: null }, t, base.position)
    if (id === 'cinema') {
      model.rotation.y = spec.angle + spin * 0.077
      model.rotation.z = 0.02 * sin(phase * 1.63) + 0.1 * pop
      model.userData.animate(t, open, quiet)
    }
    orbit.rotation.set(0.34, phase * 0.77, 0.035 * sin(phase * 1.5))
    orbit.scale.setScalar((0.91 + 0.28 * flash) * open)
    line.opacity = open * 0.92 * (1 - 0.86 * reading)
    light.material.uniforms.tint.value.setHex(spec.light)
    light.material.uniforms.brightness.value = (0.83 + 0.48 * flash) * (1 - 0.86 * reading)
    light.position.set(orbit.position.x, 0.09, -0.11)
    light.scale.set((2.35 + flash) * open, (1.03 + 0.47 * flash) * open, 1)
    for (let j = 0; j < dust.count; j++) {
      const u = (j * 0.618 + phase * 0.38) % 1
      const a = j * 2.4 + phase * 1.14
      const r = (0.56 + 0.56 * u + 0.13 * sin(j * 9.25)) * open
      const s = (0.021 + 0.017 * (j % 3)) * sin(PI * u) * open
      matrix.makeScale(s, s, s)
      matrix.setPosition(cos(a) * r, 1.77 * u * open, sin(a) * r)
      dust.setMatrixAt(j, matrix)
    }
    dust.instanceMatrix.needsUpdate = true
    return model.userData.lens
  }
}
