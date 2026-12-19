import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const tau = 2 * Math.PI
function at(parent, object, x, y, z) {
  parent.add(object)
  object.position.set(x, y, z)
  return object
}
const part = (p, x = 0, y = 0, z = 0) => at(p, new T.Group(), x, y, z)
const mesh = (p, m, geo, x, y, z) => at(p, new T.Mesh(geo, m), x, y, z)
const enamel = (color, roughness = 0.29, metalness = 0.08) =>
  new T.MeshStandardMaterial({ color, roughness, metalness })
const block = (p, m, x, y, z, w, h, d, r = 0.045, n = 2) =>
  mesh(p, m, new RoundedBoxGeometry(w, h, d, n, r), x, y, z)
function disc(p, m, x, y, z, r, d, rBack = r, n = 48) {
  const obj = mesh(p, m, new T.CylinderGeometry(r, rBack, d, n), x, y, z)
  obj.rotation.x = Math.PI / 2
  return obj
}
const ring = (p, m, x, y, z, r, thick, count = 48) =>
  mesh(p, m, new T.TorusGeometry(r, thick, 8, count), x, y, z)

function batch(p) {
  p.updateWorldMatrix(true, true)
  const inversed = p.matrixWorld.clone().invert()
  const batches = new Map()
  const tmp = new T.Matrix4()
  p.traverse((child) => {
    if (!child.isMesh) return
    const { material, geometry } = child
    const g = geometry.index ? geometry.toNonIndexed() : geometry
    g.applyMatrix4(tmp.multiplyMatrices(inversed, child.matrixWorld))
    if (!batches.has(material)) batches.set(material, [])
    batches.get(material).push(g)
  })
  p.clear()
  for (const [material, geos] of batches)
    mesh(p, material, geos.length === 1 ? geos[0] : mergeGeometries(geos), 0, 0, 0)
}

// The aperture, interference coatings and soft-box reflections live on a
// convex optical surface. Reflections follow the normal as the camera turns.
function optic() {
  return new T.ShaderMaterial({
    uniforms: { iris: { value: 0 }, fire: { value: 0 } },
    vertexShader: `
      varying vec3 n;
      varying vec2 lens;
      void main(){
        n=normalMatrix*normal;
        lens=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 n;
      varying vec2 lens;
      uniform float iris;
      uniform float fire;
      float hoop(float d,float r,float falloff){return exp(-abs(d-r)*falloff);}
      float strip(vec2 s,vec2 size,float spread){
        vec2 q=abs(s)-size;
        return 1.-smoothstep(-spread,spread,max(q.x,q.y));
      }
      void main(){
        vec3 N=normalize(n);
        vec3 R=reflect(vec3(0,0,-1),N);
        vec2 p=lens-vec2(.092,-.026);
        float d=length(p),a=atan(p.y,p.x)+iris*.28;
        float stop=d*cos(mod(a,.785398)-.392699);
        float mask=smoothstep(.29-.15*iris,.308-.15*iris,stop);
        vec3 ink=mix(vec3(.0006,.002,.006),vec3(.009,.015,.031),mask);
        ink+=vec3(.019,.028,.055)*mask*fract(1.27324*a+1.5*d);
        ink+=vec3(.025,.072,.15)*hoop(d,.55,12.);
        ink+=vec3(.25,.125,.058)*hoop(d,.635,77.)*(.6+.4*sin(a));
        ink+=vec3(.077,.15,.26)*(hoop(d,.74,43.)+hoop(d,.785,58.));
        ink+=vec3(.043,.022,.067)*hoop(d,.43,25.);
        vec2 q=R.xy+vec2(.17*R.y,-.18*R.x);
        float white=strip(q-vec2(-.77,.64),vec2(.21,.053),.035)
                   +.82*strip(q-vec2(-.74,.466),vec2(.157,.017),.014);
        float edge=strip(q-vec2(-.94,-.19),vec2(.039,.217),.03);
        ink+=vec3(.71,.9,1.)*(white+edge*.37);
        ink+=vec3(.04,.07,.13)*smoothstep(.0,.64,R.y);
        ink+=vec3(.32,.60,1.2)*exp(-45.*dot(p+vec2(.18,-.22),p+vec2(.18,-.22)));
        ink+=vec3(.53,.27,.10)*exp(-90.*dot(p-vec2(.27,-.23),p-vec2(.27,-.23)));
        ink+=vec3(.7,.84,1.)*fire*(.22+1.5*exp(-d*2.3));
        gl_FragColor=vec4(ink,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

// Raised BL monogram with enamel inlay.
function stamp(body, ink, orange) {
  const logo = part(body, -0.565, 1.185, 0.698)
  logo.rotation.x = Math.PI
  logo.scale.setScalar(0.00244)
  const b = new T.Shape()
  b.moveTo(14, 4)
  b.lineTo(36, 4)
  b.bezierCurveTo(68, 4, 74, 32, 57, 45)
  b.bezierCurveTo(81, 55, 71, 90, 39, 90)
  b.lineTo(14, 90)
  b.quadraticCurveTo(3, 90, 3, 79)
  b.lineTo(3, 15)
  b.quadraticCurveTo(3, 4, 14, 4)
  for (const [top, bottom, out, edge] of [
    [22, 38, 36, 49],
    [54, 72, 39, 53],
  ]) {
    const hole = new T.Path()
    hole.moveTo(25, top)
    hole.lineTo(25, bottom)
    hole.lineTo(out, bottom)
    hole.bezierCurveTo(edge, bottom, edge, top, out, top)
    hole.closePath()
    b.holes.push(hole)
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
  mesh(logo, ink, new T.ExtrudeGeometry([b, l], { depth: 4, bevelEnabled: false, curveSegments: 6 }), 0, 0, 0)
  disc(logo, orange, 123, 48, 2, 12, 4, 12, 20)
}

export function filmCamera() {
  const root = new T.Group()
  root.name = 'Super 8 · BL'
  const pose = part(root)
  pose.rotation.set(0.043, 0.685, 0.045, 'ZYX')
  const body = part(pose)
  const mint = enamel(0x94d6b7, 0.225, 0.2),
    moss = enamel(0x447962, 0.4, 0.1)
  const ivory = enamel(0xffe6ba, 0.26, 0.11),
    parchment = enamel(0xd9b586, 0.54, 0.09)
  const alloy = enamel(0xdededa, 0.19, 0.94),
    titanium = enamel(0x858786, 0.28, 0.88)
  const ink = enamel(0x101a23, 0.44, 0.17),
    rubber = enamel(0x28262b, 0.63, 0.06)
  const orange = enamel(0xff5006, 0.21, 0.18),
    charcoal = enamel(0x423d38, 0.36, 0.45)
  const clear = optic()

  // Mint cast chassis and removable cream film cartridge.
  block(body, mint, 0, 0.54, 0, 2.11, 1.895, 1.377, 0.303, 5)
  block(body, alloy, 0.43, 0.55, 0.622, 1.015, 1.53, 0.198, 0.084)
  block(body, ink, 0.43, 0.55, 0.64, 0.967, 1.483, 0.185, 0.086)
  for (const off of [-0.224, 0.224]) {
    block(body, parchment, 0.43 + off, 0.55, 0.705, 0.452, 1.422, 0.29, 0.135, 3)
    block(body, ivory, 0.43 + off, 0.55, 0.741, 0.428, 1.396, 0.278, 0.129, 3)
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      block(body, parchment, 0.43 + side * (0.114 + 0.047 * i), 0.55, 0.881, 0.011, 1.212, 0.009, 0.004, 1)
  }
  block(body, titanium, 0.43, 0.55, 0.888, 0.177, 0.199, 0.083, 0.036)
  for (let i = -2; i <= 2; i++)
    block(body, alloy, 0.43 + i * 0.03, 0.55, 0.931, 0.015, 0.155, 0.023, 0.007, 1)
  stamp(body, ink, orange)
  // Vented motor housing on top.
  block(body, alloy, 0.02, 1.435, -0.02, 1.545, 0.365, 0.9, 0.145, 3)
  block(body, ivory, 0.02, 1.49, -0.02, 1.493, 0.352, 0.872, 0.157, 3)
  for (let i = 0; i < 2; i++)
    block(body, ink, 0.02, 1.524 + i * 0.054, 0.412 - i * 0.019, 0.857, 0.031, 0.029, 0.014, 1)
  // Focus wheel, dial, fasteners and microphone grille.
  function dial(x, y, r) {
    disc(body, moss, x, y, 0.695, r * 1.16, 0.04)
    disc(body, titanium, x, y, 0.737, r, 0.105)
    ring(body, alloy, x, y, 0.792, r * 0.91, r * 0.086, 32)
    disc(body, alloy, x, y, 0.792, r * 0.86, 0.018)
    for (let i = 0; i < 20; i++) {
      const a = (i * tau) / 20
      mesh(
        body,
        i === 0 ? orange : charcoal,
        new T.BoxGeometry(0.008, r * 0.19, 0.011),
        x + Math.sin(a) * r * 0.64,
        y + Math.cos(a) * r * 0.64,
        0.802,
      ).rotation.z = -a
    }
  }
  dial(-0.282, 0.783, 0.164)
  dial(-0.241, -0.022, 0.086)
  block(body, alloy, -0.627, -0.008, 0.683, 0.316, 0.227, 0.065, 0.025)
  for (let i = -2; i <= 2; i++)
    block(body, ink, -0.627, -0.008 + i * 0.034, 0.715, 0.261, 0.018, 0.008, 0.004, 1)
  for (const x of [-0.142, 0.827]) disc(body, alloy, x, 1.278, 0.684, 0.032, 0.024, 0.032, 16)
  // Trigger with independent travel.
  const trigger = part(pose, -0.446, 0.365, 0.744)
  disc(body, ink, -0.446, 0.365, 0.688, 0.257, 0.061)
  ring(body, alloy, -0.446, 0.365, 0.729, 0.232, 0.021)
  disc(trigger, orange, 0, 0, 0.03, 0.194, 0.116)
  ring(trigger, orange, 0, 0, 0.087, 0.178, 0.016)
  const action = part(trigger, 0, 0, 0.102)
  const led = enamel(0xff4712, 0.18, 0.16)
  led.emissive.set(0xff4e0b)
  const lamp = part(pose, -0.752, 1.099, 0.683)
  disc(body, alloy, -0.752, 1.099, 0.682, 0.097, 0.058)
  disc(lamp, led, 0, 0, 0.045, 0.067, 0.039)

  // Finder cup on the far side.
  const finder = part(body, 0.88, 1.062, -0.054)
  finder.rotation.y = Math.PI / 2
  disc(finder, titanium, 0, 0, 0.115, 0.207, 0.222)
  disc(finder, ink, 0, 0, 0.377, 0.188, 0.353)
  disc(finder, rubber, 0, 0, 0.591, 0.356, 0.25, 0.19)
  ring(finder, rubber, 0, 0, 0.7, 0.345, 0.057)
  disc(finder, ink, 0, 0, 0.719, 0.211, 0.017)

  // Pistol handle. This anchor sits on the actual front of the curved grip.
  block(body, parchment, -0.056, -0.385, 0.015, 1.119, 0.204, 0.837, 0.098)
  block(body, ivory, -0.056, -0.434, 0.015, 1.018, 0.206, 0.765, 0.101)
  const handle = part(body, -0.035, -0.449, 0.014)
  handle.rotation.z = -0.217
  block(handle, ivory, 0, -0.695, 0, 0.65, 1.553, 0.641, 0.138, 3)
  block(handle, parchment, 0, -0.776, 0.309, 0.43, 1.089, 0.071, 0.035)
  for (let j = 0; j < 6; j++) {
    block(handle, ivory, 0, -1.19 + j * 0.067, 0.347, 0.327, 0.017, 0.011, 0.005, 1)
  }
  block(handle, titanium, 0, -1.454, 0, 0.603, 0.088, 0.597, 0.044)
  block(handle, alloy, 0, -1.472, 0, 0.581, 0.079, 0.572, 0.039)
  disc(handle, ink, 0, -1.507, 0, 0.134, 0.015).rotation.x = 0
  const grip = part(pose)
  grip.position
    .set(0.03, -0.693, 0.354)
    .applyAxisAngle(new T.Vector3(0, 0, 1), handle.rotation.z)
    .add(handle.position)

  // Nested machined rings and a moving focus throw along the optical axis.
  const socket = part(body, -0.903, 0.484, 0.026)
  socket.rotation.y = -Math.PI / 2
  disc(socket, ink, 0, 0, 0.089, 0.737, 0.188)
  disc(socket, alloy, 0, 0, 0.193, 0.753, 0.19)
  disc(socket, charcoal, 0, 0, 0.349, 0.725, 0.17)
  ring(socket, alloy, 0, 0, 0.251, 0.747, 0.017)
  ring(socket, titanium, 0, 0, 0.404, 0.715, 0.023)
  const optics = part(pose, -1.224, 0.484, 0.026)
  optics.rotation.y = -Math.PI / 2
  const barrel = part(optics)
  disc(barrel, alloy, 0, 0, 0.153, 0.789, 0.138)
  disc(barrel, rubber, 0, 0, 0.413, 0.786, 0.425)
  for (let i = 0; i < 84; i++) {
    const a = (i * tau) / 84
    mesh(
      barrel,
      ink,
      new T.BoxGeometry(0.028, 0.024, 0.363),
      Math.sin(a) * 0.79,
      Math.cos(a) * 0.79,
      0.407,
    ).rotation.z = -a
  }
  ring(barrel, ink, 0, 0, 0.341, 0.793, 0.011)
  ring(barrel, ink, 0, 0, 0.472, 0.793, 0.011)
  disc(barrel, titanium, 0, 0, 0.639, 0.817, 0.082)
  disc(barrel, ink, 0, 0, 0.688, 0.791, 0.066)
  ring(barrel, alloy, 0, 0, 0.686, 0.812, 0.019)
  ring(barrel, charcoal, 0, 0, 0.717, 0.738, 0.036)
  ring(barrel, rubber, 0, 0, 0.74, 0.712, 0.026)
  ring(barrel, titanium, 0, 0, 0.754, 0.68, 0.013)
  ring(barrel, ink, 0, 0, 0.745, 0.619, 0.035)
  mesh(optics, clear, new T.SphereGeometry(1, 48, 20), 0, 0, 0.713).scale.set(0.632, 0.632, 0.168)
  const flash = part(optics, 0, 0, 0.881)
  flash.name = 'Objective'
  // A short, lens-sized glint that travels with the focus barrel.
  const flare = part(flash, 0, 0, 0.12)
  const light = new T.MeshBasicMaterial({
    color: 0xfffce6,
    depthWrite: false,
    transparent: true,
    toneMapped: false,
  })
  const crystal = new T.OctahedronGeometry(1)
  for (let i = 0; i < 4; i++) {
    const beam = mesh(flare, light, crystal, 0, 0, 0)
    beam.rotation.z = (i * tau) / 8
    beam.scale.set(0.103, i % 2 ? 0.58 : 1.08, 0.14)
  }
  flare.rotation.y = 1.01
  grip.name = 'Grip'
  action.name = 'Record'
  batch(barrel)
  batch(body)

  const bounds = new T.Box3().setFromObject(pose, true)
  const size = bounds.getSize(new T.Vector3())
  const scale = 3.8 / Math.max(size.x, size.y)
  pose.scale.setScalar(scale)
  pose.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
  function update(t, use = 0, hold = 0) {
    flare.visible = use > 0.03
    flare.rotation.z = 0.12 + 0.42 * use
    flare.scale.setScalar(0.26 + use * 0.82)
    light.opacity = use * 0.94
    trigger.position.z = 0.744 - 0.038 * use
    optics.position.x = -1.224 - 0.074 * hold + 0.044 * use
    optics.rotation.x = -0.18 * hold - 0.117 * use
    clear.uniforms.iris.value = 0.35 * hold + use * 0.65
    clear.uniforms.fire.value = use ** 3
    led.emissiveIntensity = 0.07 + 0.54 * hold + use * (3.1 + 0.92 * Math.sin(16 * t))
  }
  return { root, grip, action, flash, update }
}
