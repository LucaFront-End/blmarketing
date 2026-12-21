import * as T from 'three'
import { makePointer } from './objects/pointer.js'
import { serviceStage } from './objects/stage.js'
import { makeReader } from './objects/reader.js'
import { createCall } from './objects/call.js'
import { createProjectDisplay } from './objects/projectDisplay.js'
import { createBrandOrbit } from './objects/brandOrbit.js'
import { createThrusters } from './objects/thrusters.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const V = (...args) => new T.Vector3(...args),
  pi = Math.PI,
  tau = pi * 2
const { sin, cos, abs, pow } = Math
const mix = (a, b, t) => a + (b - a) * t
function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group()
  o.position.set(x, y, z)
  parent.add(o)
  return o
}
function mesh(parent, geo, material, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, material)
  o.position.set(x, y, z)
  parent.add(o)
  return o
}
function ball(p, m, x, y, z, a, b = a, c = a, seg = 24) {
  let o = mesh(p, new T.SphereGeometry(1, seg, Math.max(10, (seg * 0.6) | 0)), m, x, y, z)
  o.scale.set(a, b, c)
  return o
}
function block(p, m, x, y, z, w, h, d, r = 0.04, s = 2) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, s, r), m, x, y, z)
}
function round(p, m, x, y, z, r, d) {
  let o = mesh(p, new T.CylinderGeometry(r, r, d, 48), m, x, y, z)
  o.rotation.x = pi / 2
  return o
}
function loop(p, m, x, y, z, r, t, xy = false) {
  const o = mesh(p, new T.TorusGeometry(r, t, 8, 48), m, x, y, z)
  if (!xy) o.rotation.x = pi / 2
  return o
}
function pipe(p, m, pts, r, n = 24) {
  let path = new T.CatmullRomCurve3(pts.map((v) => V(...v)))
  return mesh(p, new T.TubeGeometry(path, n, r, 10, false), m)
}
function surface(p, m, n, h, point) {
  const v = [],
    uv = [],
    face = [],
    colors = []
  for (let j = 0; j <= h; j++) {
    for (let i = 0; i <= n; i++) {
      let [x, y, z, c = 1] = point((i / n) * tau, j / h)
      v.push(x, y, z)
      uv.push(i / n, j / h)
      colors.push(c, c, c)
      if (j && i) {
        const a = j * (n + 1) + i
        face.push(a - 1 - n - 1, a - n - 1, a - 1, a - 1, a - n - 1, a)
      }
    }
  }
  let g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(face)
  g.computeVertexNormals()
  const norm = g.attributes.normal
  for (let i = 0; i <= h; i++) {
    const a = i * (n + 1),
      b = a + n
    let q = V().fromBufferAttribute(norm, a).add(V().fromBufferAttribute(norm, b)).normalize()
    norm.setXYZ(a, q.x, q.y, q.z)
    norm.setXYZ(b, q.x, q.y, q.z)
  }
  return mesh(p, g, m)
}
function shaped(k, e) {
  return Math.sign(k) * Math.pow(Math.abs(k), e)
}
function fabricMap() {
  const data = new Uint8Array(128 * 128 * 4)
  for (let y = 0; y < 128; y++)
    for (let x = 0; x < 128; x++) {
      const i = (x + 128 * y) * 4,
        s = Math.sin((pi * (x + y)) / 4) * Math.cos((pi * (y - x)) / 4)
      data[i] = 128 + 28 * s
      data[i + 1] = 128 + 38 * Math.sin((pi * (y - x)) / 4)
      data[i + 2] = 246
      data[i + 3] = 255
    }
  const map = new T.DataTexture(data, 128, 128, T.RGBAFormat)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(16, 6)
  map.generateMipmaps = true
  map.minFilter = T.LinearMipMapLinearFilter
  map.magFilter = T.LinearFilter
  map.needsUpdate = true
  return map
}
function label(p, im, x, y, z, w, h) {
  const badge = document.createElement('canvas')
  badge.width = 282
  badge.height = 190
  badge.getContext('2d').drawImage(im, 0, 0, 282, 190)
  let map = new T.CanvasTexture(badge)
  map.needsUpdate = true
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mat = new T.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, depthWrite: false })
  return mesh(p, new T.PlaneGeometry(w, h), mat, x, y, z)
}
function material(color, roughness = 0.29, metalness = 0, options = {}) {
  return new T.MeshStandardMaterial({ color, roughness, metalness, ...options })
}
const porcelain = material(0xfff6e6, 0.205, 0.14),
  alabaster = material(0xf0ddc1, 0.45),
  ivory = material(0xfff3d9, 0.57),
  orange = material(0xff5507, 0.22, 0.26),
  rust = material(0xb13609, 0.42),
  zip = material(0xd24304, 0.68),
  gold = material(0xdd9252, 0.3, 0.63),
  titanium = material(0xe9eced, 0.22, 0.94),
  dark = material(0x142935, 0.22, 0.45),
  seam = material(0x482b1d, 0.45),
  sole = material(0x30282a, 0.68),
  teal = material(0x67d2ba, 0.36, 0.29),
  weave = fabricMap(),
  cloth = material(0xf55502, 0.66, 0.015, {
    vertexColors: true,
    normalMap: weave,
    normalScale: new T.Vector2(0.7, 0.7),
  }),
  light = material(0xfff9e9, 0.55, 0, { emissive: 0xfff6df, emissiveIntensity: 2.6 })
function studio(renderer, s) {
  const bg = new T.Scene()
  bg.background = new T.Color(0xaec9de)
  const box = (c, b, x, y, z, w, h) => {
    let o = mesh(
      bg,
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(b) }),
      x,
      y,
      z,
    )
    o.lookAt(0, 0, 0)
  }
  box(0x413633, 0.76, 0, -3, 0, 21, 21)
  box(0xffffff, 6.4, -3.8, 4.7, 3.5, 4.4, 5.2)
  box(0xffffff, 7.1, 5, 3, -3, 2, 6)
  box(0x171b21, 0.5, -4, 0.5, -2, 1, 8)
  box(0x432817, 0.5, 0, 0, 6, 10, 1.1)
  box(0xfffde8, 2, -4, 1, 0, 0.6, 6)
  box(0xffffff, 3.8, 3, 1, 5, 1.6, 6)
  const pm = new T.PMREMGenerator(renderer)
  s.environment = pm.fromScene(bg, 0.02, 0.1, 40, { size: 128 }).texture
  s.environmentIntensity = 0.48
  pm.dispose()
  bg.children.forEach((o) => {
    o.geometry.dispose()
    o.material.dispose()
  })
  const sun = (c, v, x, y, z) => {
    const l = new T.DirectionalLight(c, v)
    l.position.set(x, y, z)
    s.add(l)
    return l
  }
  sun(0xffeddb, 2.16, -4, 7, 4)
  sun(0xe0f2ff, 0.58, 4, 1, 3)
  sun(0xeffaff, 2.7, 2, 4, -6)
  s.add(new T.HemisphereLight(0xfff1dc, 0xffbb92, 0.42))
}
// A curved black glass faceplate. Reflect its world-space normal into the sky
// and the studio lights. Draw the expression on its curved local surface.
function mask(sky) {
  const im = new T.Texture(sky)
  im.colorSpace = T.SRGBColorSpace
  im.needsUpdate = true
  return new T.ShaderMaterial({
    uniforms: { sky: { value: im }, blink: { value: 1 }, eye: { value: new T.Vector2() } },
    vertexShader: `
 varying vec3 n;varying vec3 v;varying vec2 xy;
 void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  n=normalMatrix*normal;v=-mv.xyz;xy=position.xy;
  gl_Position=projectionMatrix*mv;
 }
 `,
    fragmentShader: `
 varying vec3 n;varying vec3 v;varying vec2 xy;
 uniform sampler2D sky;uniform float blink;uniform vec2 eye;
 float pill(vec2 p,vec2 ab,float r){vec2 q=abs(p)-ab;return length(max(q,0.0))+min(max(q.x,q.y),0.)-r;}
 void main(){
 vec3 N=normalize(n),V=normalize(v);
 vec3 R=reflect(-V,N);vec2 q=R.xy;
 float rim=pow(1.0-max(0.,dot(V,N)),2.15);
 vec2 uv=vec2(clamp(.5+q.x*.49,0.,1.),clamp(q.y*.57+.098,.0,1.));
 vec3 cloud=texture2D(sky,uv).rgb;
 float horizon=smoothstep(-.14,.32,q.y);
 vec3 glass=mix(vec3(.010,.019,.024),vec3(.012,.037,.073),horizon);
 glass+=cloud*(.052+.285*smoothstep(.16,1.,abs(q.x)))*smoothstep(-.24,.02,q.y)*smoothstep(.30,.84,abs(q.x));
 glass+=vec3(.035,.026,.021)*pow(max(0.,-q.y),4.);
 glass+=vec3(.18,.31,.52)*rim;
 vec2 strip=vec2(q.x+.18*q.y,q.y+.26*q.x+.10*q.x*q.x);
 float spec=min(pill(strip-vec2(.128,.77),vec2(.21,.018),.015),pill(strip-vec2(.208,.686),vec2(.14,.005),.012));
 spec=min(spec,pill(q-vec2(-.982,.085),vec2(.001,.112),.018));
 spec=min(spec,pill(q-vec2(.974,.115),vec2(.001,.10),.012));
 glass+=vec3(.81,.93,1.)*(1.-smoothstep(-.004,.008,spec))*.93*smoothstep(-.19,.21,R.z);
 glass+=vec3(1.,.71,.36)*.61*pow(max(dot(R,normalize(vec3(-.8,.47,.3))),0.),59.);
 vec2 p=xy-eye+vec2(.0,.045);
 p.x=abs(p.x);
 float d=pill(vec2(p.x-.34,p.y-.015),vec2(.0,.112*blink),.035+.025*blink);
 float shape=clamp((p.x)*4.9,0.,1.);
 float smile=length(vec2(max(p.x-.204,.0),p.y+.32-.071*shape*shape))-.038;
 d=min(d,smile);
 vec3 leds=vec3(1.,.97,.89);
 glass+=vec3(1.,.65,.31)*(.28*exp(-abs(d)*38.)+.08*exp(-abs(d)*9.1));
 gl_FragColor=vec4(mix(glass,leds,1.-smoothstep(-.006,.006,d)),1.);
 #include <colorspace_fragment>
 }
 `,
  })
}
function faceShape(theta, r) {
  return [shaped(cos(theta), 0.84) * 1.016 * r, shaped(sin(theta), 0.84) * 0.748 * r - 0.077]
}
function createHead(head, sky) {
  const glass = mask(sky)
  surface(head, porcelain, 64, 44, (a, t) => {
    const z = shaped(cos((t - 0.5) * pi), 0.93)
    return [
      1.14 * z * shaped(sin(a), 0.94),
      1.01 * shaped(sin((t - 0.5) * pi), 0.9),
      z * shaped(cos(a), 0.94) * (cos(a) > 0 ? 0.908 : 1),
    ]
  })
  const rim = (mat, pts) =>
    surface(head, mat, 96, pts.length - 1, (a, t) => {
      const [r, z] = pts[Math.round(t * (pts.length - 1))]
      return [...faceShape(a, r), z + 0.033 * sin(a) + 0.07]
    })
  rim(alabaster, [
    [1.103, 0.224],
    [1.094, 0.378],
    [1.075, 0.451],
    [1.044, 0.526],
  ])
  rim(orange, [
    [1.079, 0.438],
    [1.067, 0.504],
    [1.043, 0.559],
    [1.014, 0.607],
    [0.987, 0.624],
  ])
  rim(titanium, [
    [1.018, 0.602],
    [1.008, 0.625],
    [0.993, 0.636],
    [0.98, 0.626],
  ])
  rim(dark, [
    [0.996, 0.612],
    [0.983, 0.655],
    [0.972, 0.658],
    [0.947, 0.634],
  ])
  surface(head, glass, 88, 32, (a, t) => {
    let r = (1 - t) * 0.98 + 0.0001
    return [...faceShape(a, r), 1.194 - 0.286 * r * r - 0.21 * r ** 5 + 0.033 * sin(a) * r]
  })
  for (const s of [-1, 1]) {
    const ear = group(head, 1.031 * s, -0.109, -0.033)
    ear.rotation.y = s * 1.54
    for (let [m, r, z, d] of [
      [seam, 0.415, 0.03, 0.132],
      [orange, 0.399, 0.102, 0.142],
      [titanium, 0.312, 0.191, 0.068],
      [alabaster, 0.251, 0.232, 0.051],
      [porcelain, 0.211, 0.259, 0.012],
    ])
      round(ear, m, 0, 0, z, r, d)
    loop(ear, orange, 0, 0, 0.16, 0.342, 0.058, true)
    loop(ear, porcelain, 0, 0, 0.23, 0.266, 0.031, true)
    for (let y of [-0.2, 0.2]) round(ear, zip, 0, y, 0.277, 0.016, 0.014)
    let a = group(head, s * 0.76, -0.603, 0.571)
    a.rotation.y = 0.63 * s
    a.rotation.x = 0.59
    round(a, titanium, 0, 0, 0, 0.051, 0.026)
    round(a, dark, 0, 0, 0.018, 0.025, 0.012)
    pipe(
      head,
      alabaster,
      Array.from({ length: 15 }, (_, i) => [s * 0.493, 0.927 * cos(i * 0.093), -0.898 * sin(i * 0.093)]),
      0.008,
    )
  }
  for (let i = 0; i < 3; i++) {
    let a = group(head, 0, 0.799 + i * 0.049, 0.615 - i * 0.067)
    a.rotation.x = -0.8
    block(a, dark, 0, 0, 0, 0.36 - i * 0.045, 0.033, 0.041, 0.014)
  }
  block(head, alabaster, 0, 1.002, 0.015, 0.715, 0.074, 0.28, 0.035)
  block(head, orange, 0, 1.02, 0.015, 0.645, 0.063, 0.214, 0.03)
  block(head, alabaster, 0, 0.015, -0.991, 0.575, 0.33, 0.1, 0.05)
  for (let i = -1; i <= 1; i++) block(head, dark, 0, 0.016 + i * 0.061, -1.045, 0.403, 0.032, 0.044, 0.012)
  return glass
}
function fabric(parent, r, len, bulge = 1, folds = 3, z = 0.91, dir = 1) {
  return surface(parent, cloth, 32, folds * 7 + 5, (a, t) => {
    const edge = sin(pi * t),
      pattern = (t * folds + 0.043 * cos(a * 3 + dir) + 0.031 * sin(a * 2 + t * 8)) * tau
    const d = 0.83 + 0.145 * edge ** 0.52 + 0.06 * cos(pattern) * edge + 0.021 * sin(pattern * 2) * edge
    let rad = d * r * (1 + 0.037 * sin(a * 5 + t * -7) * edge)
    return [
      rad * sin(a) * bulge,
      len * (t - 1),
      rad * cos(a) * z,
      (0.62 + 0.38 * edge) * (0.9 + 0.09 * cos(pattern)),
    ]
  })
}
function belt(o, y, rx, rz, h, m) {
  surface(o, m, 48, 4, (a, t) => {
    let r = 0.982 + 0.025 * Math.sin(t * pi)
    return [rx * shaped(sin(a), 0.72) * r, y + (t - 0.5) * h, rz * shaped(cos(a), 0.72) * r]
  })
}
function chest(o, brand) {
  const jacket = group(o, 0, 0.37, 0)
  surface(jacket, cloth, 56, 46, (a, t) => {
    const wave = cos(t * 6 * pi + 0.5 * sin(4 * a) + 0.24 * sin(a * 6 + t * 11)),
      fat = Math.pow(sin(pi * t), 0.19)
    const b = (0.995 + wave * 0.028 + 0.018 * sin(8 * a + t * 11)) * (0.805 + 0.21 * fat)
    return [
      shaped(sin(a), 0.8) * b * 0.765,
      -1.46 * (1 - t),
      shaped(cos(a), 0.8) * b * 0.566,
      (0.76 + 0.23 * fat) * (0.85 + 0.11 * wave) * (0.18 + 0.82 * Math.min(1, 2.85 * (1 - t))),
    ]
  })
  ball(o, rust, 0, -0.88, 0, 0.681, 0.308, 0.492)
  loop(o, dark, 0, 0.061, 0, 0.708, 0.075)
  loop(o, titanium, 0, 0.1, 0, 0.728, 0.046)
  loop(o, alabaster, 0, 0.014, 0, 0.726, 0.037)
  for (let s of [-1, 1]) {
    pipe(
      o,
      alabaster,
      [
        [s * 0.445, 0.045, 0.486],
        [s * 0.441, -0.16, 0.582],
        [s * 0.423, -0.43, 0.572],
        [s * 0.417, -0.746, 0.554],
      ],
      0.062,
    )
    block(o, seam, s * 0.436, -0.48, 0.595, 0.175, 0.179, 0.055, 0.024)
    block(o, titanium, s * 0.436, -0.48, 0.622, 0.17, 0.173, 0.04, 0.024)
    block(o, seam, s * 0.436, -0.48, 0.647, 0.115, 0.088, 0.015, 0.007)
    block(o, ivory, s * 0.436, -0.48, 0.664, 0.077, 0.063, 0.024, 0.012)
  }
  belt(o, -0.755, 0.81, 0.608, 0.18, alabaster)
  belt(o, -0.84, 0.81, 0.605, 0.019, gold)
  belt(o, -0.666, 0.81, 0.602, 0.019, gold)
  block(o, zip, 0, -0.757, 0.612, 0.305, 0.218, 0.078, 0.022)
  block(o, titanium, 0, -0.757, 0.647, 0.26, 0.191, 0.061, 0.024)
  block(o, dark, 0, -0.757, 0.68, 0.116, 0.063, 0.032, 0.016)
  block(o, orange, 0, -0.757, 0.701, 0.081, 0.041, 0.018, 0.008)
  block(o, rust, 0, -0.305, 0.602, 0.55, 0.377, 0.08, 0.042)
  block(o, ivory, 0, -0.32, 0.631, 0.524, 0.354, 0.058, 0.027)
  label(o, brand, 0, -0.32, 0.665, 0.387, 0.26)
  for (const i of [-1, 1])
    for (let j = -3; j <= 3; j++)
      block(o, alabaster, j * 0.061, -0.32 + i * 0.142, 0.663, 0.033, 0.01, 0.007, 0.003, 1)
  const pack = group(o, 0, -0.246, -0.648)
  block(pack, alabaster, 0, 0, 0, 1.64, 1.42, 0.814, 0.168, 4)
  block(pack, orange, 0, 0, -0.085, 1.695, 1.41, 0.496, 0.13, 3)
  block(pack, porcelain, 0, 0, -0.236, 1.62, 1.329, 0.533, 0.148, 4)
  block(pack, titanium, 0, 0, -0.503, 1.07, 0.86, 0.115, 0.05)
  block(pack, dark, 0, 0, -0.552, 1.012, 0.806, 0.1, 0.05)
  const logo = label(pack, brand, 0, 0.144, -0.607, 0.54, 0.365)
  logo.rotation.y = pi
  block(pack, ivory, 0, 0.142, -0.601, 0.678, 0.437, 0.01, 0.004)
  for (let i = -1; i <= 1; i++) block(pack, teal, i * 0.18, -0.244, -0.613, 0.1, 0.046, 0.023, 0.009)
  for (let i of [-1, 1]) {
    block(pack, orange, i * 0.78, 0, -0.19, 0.132, 0.55, 0.328, 0.06)
    round(pack, titanium, i * 0.808, 0.089, -0.15, 0.083, 0.117).rotation.y = pi / 2
    block(pack, seam, i * 0.49, -0.659, -0.162, 0.354, 0.153, 0.38, 0.047)
    block(pack, titanium, i * 0.49, -0.728, -0.162, 0.296, 0.093, 0.321, 0.039)
    block(pack, teal, i * 0.49, -0.778, -0.162, 0.205, 0.039, 0.201, 0.018)
  }
  pipe(
    o,
    teal,
    [
      [0.693, 0.07, 0.188],
      [0.706, -0.076, 0.429],
      [0.661, -0.225, 0.617],
      [0.57, -0.4, 0.741],
      [0.371, -0.557, 0.746],
    ],
    0.061,
    32,
  )
  round(o, seam, 0.351, -0.571, 0.63, 0.109, 0.192)
  round(o, titanium, 0.351, -0.571, 0.706, 0.093, 0.076)
  loop(o, gold, 0.351, -0.571, 0.742, 0.085, 0.016, true)
}
// Rigid geometry that moves as one part is baked into a single transform
// per material. Keep joints independent for posing and inverse kinematics.
function fuse(o) {
  o.updateWorldMatrix(true, true)
  const groups = new Map(),
    inv = o.matrixWorld.clone().invert()
  o.traverse((a) => {
    if (!a.isMesh) return
    let arr = groups.get(a.material)
    if (!arr) groups.set(a.material, (arr = []))
    let g = a.geometry
    if (g.index) g = g.toNonIndexed()
    if (!a.material.vertexColors) g.deleteAttribute('color')
    arr.push(g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, a.matrixWorld)))
  })
  o.clear()
  groups.forEach((arr, m) => mesh(o, arr.length > 1 ? mergeGeometries(arr) : arr[0], m))
}
// The phone needs a power grip. Each finger bends at two additional
// joints so its tip can wrap under the receiver without cutting through it.
function receiverFingers(parent) {
  const fingers = group(parent)
  const rows = []
  function segment(parent, length, radius) {
    const bone = group(parent)
    mesh(bone, new T.CapsuleGeometry(radius, length, 4, 10), ivory, 0, length / 2)
    return bone
  }
  for (let i = 0; i < 4; i++) {
    const base = segment(fingers, 0.17, 0.056)
    base.position.set((1.5 - i) * 0.106, 0.192, 0)
    const middle = segment(base, 0.306, 0.055)
    middle.position.y = 0.17
    loop(middle, alabaster, 0, 0.08, 0, 0.054, 0.005)
    const tip = segment(middle, [0.115, 0.147, 0.168, 0.14][i], 0.054)
    tip.position.y = 0.306
    rows.push({ base, middle, tip })
  }
  const thumb = segment(fingers, 0.211, 0.069)
  thumb.position.set(0.146, 0.008, 0.03)
  const thumbTip = segment(thumb, 0.202, 0.067)
  thumbTip.position.y = 0.211
  return {
    fingers,
    curl(reach, close) {
      for (let i = 0; i < 4; i++) {
        const { base, middle, tip } = rows[i]
        const bend = T.MathUtils.smoothstep(close, 0.026 * i, 0.91 + 0.03 * i)
        base.rotation.z = (i - 1.6) * 0.226 * (1 - reach)
        base.rotation.x = 0.862 * bend
        base.scale.y = mix([0.32, 0.39, 0.46, 0.43][i], 1, reach)
        middle.rotation.x = 0.3 * reach + 0.421 * bend
        tip.rotation.x = 0.25 * reach + 1.27 * T.MathUtils.smoothstep(bend, 0.58, 1)
      }
      thumb.rotation.set(0.42 + 1.18 * reach + 1.22 * sin(pi * reach), 0, -0.96 + 0.89 * reach)
      thumb.scale.y = mix(0.52, 1, reach)
      thumbTip.rotation.z = 0.53 * close
    },
  }
}
export function limb(root, side, isArm) {
  const u = group(root),
    l = group(root),
    end = group(root)
  const r = isArm ? 0.277 : 0.363,
    len = isArm ? 0.601 : 0.564
  const anchor = isArm ? V(0.61 * side, -0.25, -0.012) : V(0.385 * side, -1.014, 0)
  const pp = group(u, 0, 0.037, 0)
  fabric(pp, r, len + 0.09, 1, 3, 1, side)
  ball(u, zip, 0, 0, 0, r * 0.94)
  ball(l, zip, 0, 0, 0, r * 0.828)
  fabric(l, r * 0.93, len * 0.91, 1, 3, 1, side)
  loop(l, rust, 0, -len * 0.28, 0, r * 0.84, 0.021)
  loop(l, orange, 0, -len * 0.78, 0, r * 0.817, 0.039)
  const cuff = round(l, ivory, 0, -len * 0.88, 0, r * 0.87, 0.124)
  cuff.rotation.x = 0
  loop(l, titanium, 0, -len * 0.97, 0, r * 0.786, 0.029)
  loop(l, alabaster, 0, -len * 0.85, 0, r * 0.814, 0.022)
  const knuckles = []
  const digits = isArm ? new T.Group() : null
  let phoneGrip
  if (isArm) {
    loop(u, orange, 0, -0.147, 0, r * 0.95, 0.029)
    ball(end, ivory, 0, 0, 0, 0.184, 0.175, 0.143)
    block(end, ivory, 0, 0.11, 0, 0.435, 0.325, 0.218, 0.105, 4)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.106 * side,
        d = [0.151, 0.207, 0.246, 0.225][i],
        e = group(digits, x, 0.202, 0)
      knuckles.push(e)
      e.rotation.z = (1.6 - i) * side * 0.242
      block(e, ivory, 0, d * 0.52, 0, 0.111, d + 0.119, 0.134, 0.055, 4)
      const band = loop(e, alabaster, 0, d * 0.48, 0, 0.057, 0.006)
      band.scale.z = 1.16
    }
    const thumb = group(digits, -side * 0.16, 0.087, 0.04)
    knuckles.push(thumb)
    thumb.rotation.z = 0.96 * side
    thumb.rotation.x = 0.42
    block(thumb, ivory, 0, 0.114, 0, 0.146, 0.326, 0.157, 0.072, 4)
    block(end, porcelain, 0, 0.121, -0.115, 0.267, 0.174, 0.032, 0.016)
    block(end, orange, 0, 0.133, -0.14, 0.141, 0.047, 0.023, 0.011)
  } else {
    block(u, orange, 0, -0.414, 0.272, 0.371, 0.244, 0.14, 0.066)
    block(u, zip, 0, -0.428, 0.329, 0.305, 0.189, 0.044, 0.021)
    ball(end, porcelain, 0, -0.043, 0, 0.303, 0.309, 0.344)
    block(end, porcelain, 0, -0.147, 0.128, 0.635, 0.482, 0.818, 0.212, 4)
    block(end, orange, 0, -0.318, 0.111, 0.667, 0.202, 0.909, 0.097, 4)
    block(end, alabaster, 0, -0.389, 0.11, 0.675, 0.136, 0.919, 0.065)
    block(end, sole, 0, -0.466, 0.119, 0.655, 0.127, 0.905, 0.06)
    block(end, orange, 0, -0.535, 0.113, 0.435, 0.052, 0.468, 0.026)
    for (let j = -3; j <= 3; j++) {
      for (let s of [-1, 1]) {
        const cleat = block(
          end,
          sole,
          0.2 * s,
          -0.534,
          j * 0.117 + 0.117,
          abs(j) == 3 ? 0.196 : 0.22,
          0.086,
          0.084,
          0.023,
          1,
        )
        cleat.rotation.y = s * 0.19
      }
    }
    for (let i = -1; i <= 1; i++)
      block(end, rust, 0, -0.562, 0.124 + i * 0.092, 0.181, 0.023, 0.033, 0.011, 1)
    for (let i = 0; i < 2; i++)
      block(end, alabaster, 0, 0.008 - i * 0.091, 0.385 + i * 0.054, 0.42, 0.052, 0.095, 0.025)
    round(end, titanium, side * 0.296, -0.08, 0.006, 0.104, 0.054).rotation.y = pi / 2
    round(end, orange, side * 0.329, -0.08, 0.006, 0.073, 0.046).rotation.y = pi / 2
  }
  fuse(u)
  fuse(l)
  fuse(end)
  if (isArm) end.add(digits)
  end.scale.setScalar(isArm ? 1.137 : 1.16)
  const down = V(0, -1, 0),
    delta = V(),
    elbow = V(),
    joint = V()
  function pose(target, pole, angles, close = 0, point = 0, length = len) {
    if (isArm) {
      u.scale.y = l.scale.y = length / len
      digits.visible = true
      knuckles[4].visible = true
      if (paperThumb) paperThumb.visible = false
      if (phoneGrip) phoneGrip.fingers.visible = false
      for (let i = 0; i < 4; i++) {
        const fold = close * (i === 3 ? 1 - point * 0.93 : 1)
        const f = knuckles[i]
        f.rotation.z = (1.6 - i) * side * (0.242 - 0.206 * close)
        f.rotation.x = fold * (1.44 + 0.105 * (3 - i))
        f.position.z = fold * 0.032
      }
      knuckles[4].rotation.z = side * (0.96 - 0.65 * close)
      knuckles[4].rotation.x = 0.42 + close * 0.78
    }
    u.position.copy(anchor)
    delta.copy(target).sub(anchor)
    let distance = Math.min(delta.length(), length * 1.992)
    delta.normalize()
    end.position.copy(anchor).addScaledVector(delta, distance)
    elbow.copy(pole).addScaledVector(delta, -pole.dot(delta)).normalize()
    l.position
      .copy(anchor)
      .addScaledVector(delta, distance * 0.5)
      .addScaledVector(elbow, Math.sqrt(length * length - 0.25 * distance * distance))
    u.quaternion.setFromUnitVectors(down, joint.subVectors(l.position, anchor).normalize())
    l.quaternion.setFromUnitVectors(down, joint.subVectors(end.position, l.position).normalize())
    end.rotation.set(...angles, 'ZXY')
  }
  const targetWrist = V(),
    offset = V(),
    approach = V(),
    unit = V(),
    fingerAxis = V(),
    socket = anchor.clone()
  const startRotation = new T.Quaternion(),
    alignment = new T.Quaternion(),
    facing = new T.Quaternion(),
    handAngles = new T.Euler()
  function holdReceiver(pin, weight, close) {
    if (weight <= 0) return
    if (!phoneGrip) phoneGrip = receiverFingers(end)
    // Solve in the receiver's frame, independent of the shoulder and
    // head rotations. The palm sits behind the shell, thumb underneath.
    pin.getWorldQuaternion(facing)
    root.getWorldQuaternion(alignment).invert().multiply(facing)
    startRotation.copy(end.quaternion)
    const swing = sin(pi * weight)
    offset.set(0, 0.16 + 0.19 * swing, 0.255 + (1 - close) * 0.068 + 0.52 * swing)
    targetWrist.sub(offset.multiplyScalar(end.scale.x).applyQuaternion(alignment))
    targetWrist.lerp(end.position, 1 - weight)
    unit.subVectors(targetWrist, socket)
    const advance = Math.min(0.275, Math.max(0, unit.length() - 1.04)) * weight
    anchor.copy(socket).addScaledVector(unit.normalize(), advance)
    const length = Math.max(len, targetWrist.distanceTo(anchor) / 1.955)
    approach.set(-0.5 * (1 - weight), -1 + 0.7 * weight, -1)
    pose(targetWrist, approach, [0, 0, 0], 0, 0, length)
    anchor.copy(socket)
    end.quaternion.copy(startRotation).slerp(alignment, 1 - (1 - weight) ** 2)
    digits.visible = false
    phoneGrip.fingers.visible = true
    phoneGrip.curl(weight, close)
  }
  // Orient the gripping surface toward the moving contact, then solve backwards
  // from the tip or palm. The shoulder rolls forward for the last bit of reach.
  function hold(pin, weight, fold, indexFinger, degree, press) {
    const contact = pin.getWorldPosition(targetWrist)
    root.worldToLocal(contact)
    if (pin.userData.receiver) return holdReceiver(pin, weight, fold)
    const typing = indexFinger && degree > 2
    contact.y += indexFinger ? (typing ? 0.153 : 0.061) * (1 - press) : 0
    contact.z += indexFinger ? 0.027 : 0.052
    offset
      .set(indexFinger ? 0.15 * side : 0, indexFinger ? 0.446 : 0.266, indexFinger ? 0.048 : 0.161)
      .multiplyScalar(1.137)
    unit.copy(contact).sub(socket).normalize()
    approach.copy(unit)
    if (typing) {
      approach.y -= 0.64
      approach.z += 0.085
    } else if (indexFinger) {
      approach.y -= 0.295
      approach.z -= 0.12
    } else {
      approach.x -= 0.12 * side
      approach.y += 0.08
    }
    approach.normalize()
    // Relax the elbow and rotate the palm as one continuous movement.
    startRotation.copy(end.quaternion)
    facing.setFromEuler(handAngles.set(indexFinger ? 1.05 : 0.66, 0.18 * side, degree, 'ZXY'))
    fingerAxis.copy(offset).normalize().applyQuaternion(facing)
    alignment.setFromUnitVectors(fingerAxis, approach).multiply(facing)
    targetWrist.addScaledVector(approach, -offset.length())
    targetWrist.lerp(end.position, 1 - weight)
    const advance = Math.min(0.25, Math.max(0, targetWrist.distanceTo(socket) - 1.062))
    anchor.copy(socket).addScaledVector(unit, advance * weight)
    pose(targetWrist, side < 0 ? elbowL : elbowR, [0, 0, 0], fold, indexFinger ? 1 : 0)
    anchor.copy(socket)
    end.quaternion.copy(startRotation).slerp(alignment, weight)
  }
  const elbowL = V(-0.75, -1, 0.26),
    elbowR = V(0.75, -1, 0.26)
  // Fingers on the printed side, thumb wrapping around to the reverse.
  let paperThumb
  const pinchRotation = new T.Quaternion().setFromEuler(new T.Euler(0, pi, side * pi * 0.5, 'ZXY'))
  function pinch(frame, weight, grip) {
    if (weight <= 0) return
    const open = 1 - grip
    targetWrist.set(side * (0.96 + 0.315 + 0.24 * open), -0.108 - 0.047 * open, 0.14 + 0.045 * open)
    targetWrist.applyQuaternion(frame.quaternion).add(frame.position)
    targetWrist.lerp(end.position, 1 - weight)
    startRotation.copy(end.quaternion)
    alignment.copy(frame.quaternion).multiply(pinchRotation)
    unit.subVectors(targetWrist, socket)
    const advance = Math.min(0.265, Math.max(0, unit.length() - 1.09)) * weight
    anchor.copy(socket).addScaledVector(unit.normalize(), advance)
    const length = Math.max(len, targetWrist.distanceTo(anchor) / 1.96)
    approach.set(side, -0.62, -0.12)
    pose(targetWrist, approach, [0, 0, 0], 0, 0, length)
    anchor.copy(socket)
    end.quaternion.copy(startRotation).slerp(alignment, weight * weight * (3 - 2 * weight))
    for (let i = 0; i < 4; i++) {
      const finger = knuckles[i]
      finger.rotation.z *= 1 - 0.86 * weight
      finger.rotation.x = weight * (0.12 * grip - 0.15 * open)
      finger.position.z = grip * 0.006
    }
    if (weight > 0.5) {
      if (!paperThumb) {
        paperThumb = group(end, -side * 0.145, 0.087, 0.036)
        const curve = [
          [0, 0, 0],
          [0, 0.026, 0.106],
          [0, 0.078, 0.178],
          [0, 0.217, 0.179],
          [0, 0.288, 0.17],
        ]
        pipe(paperThumb, ivory, curve, 0.066, 16)
        ball(paperThumb, ivory, 0, 0.288, 0.17, 0.066)
      }
      knuckles[4].visible = false
      paperThumb.visible = true
      paperThumb.rotation.x = 0.47 * open
      paperThumb.rotation.z = side * 0.12 * open
    }
  }
  return { pose, hold, pinch, tip: group(end, 0, 0.44, 0.02), palm: isArm ? group(end, 0, 0.23, 0.15) : null }
}
export function astronaut(canvas, sky, brand) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0, 0)
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(30.2, 1, 0.1, 30)
  camera.position.set(0, 0, 11.2)
  camera.updateMatrixWorld()
  studio(renderer, scene)
  const root = group(scene),
    pack = group(root),
    head = group(root, 0, 1.006, 0.154)
  const glass = createHead(head, sky)
  head.scale.set(1.115, 1.075, 1.09)
  chest(pack, brand)
  fuse(pack)
  fuse(head)
  let engines
  const arms = [-1, 1].map((s) => limb(root, s, true)),
    legs = [-1, 1].map((s) => limb(root, s, false))
  const lPole = V(-0.5, -1, -1),
    rPole = V(0.5, -1, -1)
  const answer = createCall(scene, arms[0], brand, head)
  let activeLens
  function projection() {
    if (!activeLens) return null
    activeLens.getWorldPosition(pos)
    pos.project(camera)
    return { x: pos.x / 2, y: -pos.y / 2 }
  }
  const webPointer = makePointer(scene, arms[0].tip)
  const readPostcard = makeReader(root, camera, arms)
  const displayProject = createProjectDisplay(scene, arms[1].palm, camera)
  const displayBrands = createBrandOrbit(scene, arms[1].palm, camera)
  const leftK = V(-0.22, 0.02, 1),
    rightK = V(0.9, 0.22, 1)
  const hand0 = V(),
    hand1 = V(),
    foot0 = V(),
    foot1 = V(),
    pos = V(),
    extension = V(),
    rotationAxis = V(),
    tumble = new T.Quaternion()
  function pose(
    {
      time: t = 0,
      yaw = 0,
      tilt = 0,
      spin = 0,
      roll = 0.213,
      look = 0,
      lookY = 0,
      reach = 0,
      bank = 0,
      greet = 0,
      tiltHand = 0,
      wake = 0,
      boost = 0,
      thrust = 0,
      blink = 1,
      still = false,
      energy = 0,
      drift = 0,
      turn = 0,
      task = null,
      move = null,
      exhibit = null,
      brands = null,
      pointer = null,
      mail = null,
      call = null,
    } = {},
    frame,
  ) {
    // Lazily build once, then detach so regular pages never traverse the jets.
    if (thrust > 0.001) {
      engines ??= createThrusters()
      if (!engines.root.parent) pack.add(engines.root)
      engines.ignite(t, thrust)
    } else if (engines?.root.parent) engines.root.removeFromParent()
    const breathe = still ? 0 : sin(t * 1.8)
    const swing = still ? 0 : sin(t * 1.32 + 0.32)
    const breath = breathe
    const engage = task?.approach || 0,
      lift = task?.lift || 0
    const kind = task?.index ?? -1
    const impulse = task?.impulse || 0
    const side = kind === 1 ? 1 : -1
    const free = still ? 0 : 1 - engage
    const cruise = free * (move?.air ?? 0)
    const fold = free * (move?.tuck ?? 0)
    const legsFold = free * (move?.trail ?? 0)
    const flow = move?.pace ?? 0
    const sweep = cruise * flow
    const reachAhead = cruise * (1 - fold)
    const paddle = sin(t * 1.69 + energy * 0.68)
    const cycle = sin(t * 1.73 + 0.7)
    const effort = (0.54 + energy * 0.64) * free
    const rollBody = roll * (1 - engage) + engage * side * (0.178 - 0.13 * lift + 0.036 * impulse)
    // Float from the pelvis. The chest, visor and legs have different timing
    // and lag, especially on release or a reversal of direction.
    root.rotation.set(
      tilt * (1 - engage) + 0.048 * swing + 0.2 * drift * free + 0.105 * engage - 0.086 * lift,
      mix(-0.183 + yaw + spin, side * (1.16 + 0.25 * lift) + 0.05 * impulse, engage) +
        turn * 0.32 * free +
        0.132 * cycle * effort,
      rollBody + 0.065 * breath + 0.108 * effort * sin(1.41 * t) + turn * 0.21 * free,
      'ZXY',
    )
    // Apply the full rotation in world space, separately from the Euler
    // joints. Never multiply a completed revolution by a changing blend.
    if (move?.axis) {
      rotationAxis.fromArray(move.axis).normalize()
      root.quaternion.premultiply(tumble.setFromAxisAngle(rotationAxis, move.turn))
    }
    root.position.set(
      0.019 + 0.087 * effort * sin(1.7 * t),
      0.116 + 0.087 * breath + 0.108 * effort * cos(2.16 * t) - 0.084 * engage + 0.09 * lift,
      0,
    )
    pack.rotation.set(
      0.067 * breath + 0.084 * energy + 0.04 * legsFold,
      effort * 0.126 * swing,
      effort * 0.11 * cycle - 0.047 * sweep,
      'ZXY',
    )
    head.position.y = 1.006 + swing * 0.03 - 0.063 * energy - 0.026 * impulse - 0.035 * fold
    if (boost) head.position.y += 0.073 * boost
    head.rotation.set(
      -0.029 +
        0.052 * swing +
        lookY * 0.32 +
        0.085 * cycle * free +
        0.122 * drift * free +
        engage * (kind === 2 ? 0.19 : kind === 1 ? -0.198 : -0.092) -
        lift * 0.083 +
        0.038 * impulse +
        fold * (move?.loop ? 0.295 : 0.091),
      look * 0.44 +
        0.074 +
        0.061 * breath +
        0.195 * free * sin(t * 1.35 + 0.37) -
        0.557 * engage * side +
        turn * 0.34 * free,
      0.103 + 0.048 * breath - 0.205 * bank - 0.138 * turn * free + 0.049 * impulse - 0.127 * sweep,
      'YXZ',
    )
    glass.uniforms.blink.value = blink
    glass.uniforms.eye.value.set(look * 0.064, -lookY * 0.047)
    const extend = 1 - 0.64 * energy * free
    const reachL = Math.max(0, -reach) * extend,
      reachR = Math.max(0, reach) * extend
    const flight = Math.min(1, Math.abs(bank) + 0.48 * energy + 0.27 * engage)
    hand0.set(
      -1.373 + 0.42 * Math.max(0, bank) + 0.047 * swing,
      0.15 + 0.065 * breath - 0.42 * flight + 0.204 * greet,
      0.826 + 0.042 * swing,
    )
    hand1.set(1.69 - 0.41 * Math.max(0, -bank), -0.537 + 0.08 * swing - 0.29 * flight, 0.103 + 0.093 * breath)
    hand0.x += effort * (0.215 + 0.235 * paddle)
    hand0.y += effort * (0.41 * cycle - 0.242 * drift) + 0.072 * breath
    hand0.z += effort * (0.21 * swing - 0.16 * energy)
    hand1.x -= effort * (0.225 + 0.234 * cycle)
    hand1.y += effort * (0.565 * sin(t * 1.93 + 1.71) - 0.285 * drift)
    hand1.z += effort * (0.418 + 0.354 * cos(t * 1.62))
    hand0.lerp(extension.set(-1.685, -0.302 + tiltHand, 0.184), reachL)
    hand1.lerp(extension.set(1.685, -0.302 + tiltHand, 0.184), reachR)
    // Open one arm into the direction of travel. Draw the elbows in
    // during the turn, then spread the fingers as the spin slows.
    const leadL = reachAhead * (0.52 - 0.48 * bank),
      leadR = reachAhead * (0.52 + 0.48 * bank)
    hand0.lerp(extension.set(-1.59, 0.28 - 0.15 * sweep, 0.305), leadL)
    hand1.lerp(extension.set(1.59, 0.17 + 0.18 * sweep, 0.296), leadR)
    hand0.lerp(extension.set(-0.96, -0.53 + 0.14 * sweep, 0.83), fold)
    hand1.lerp(extension.set(0.99, -0.59 - 0.1 * sweep, 0.77), fold)
    const presentation = brands ?? exhibit
    const presenting = presentation?.weight ?? 0
    if (presentation) {
      const brace = presentation.brace || 0
      // Turn the right glove palm up and brace with the opposite arm.
      hand1.lerp(
        extension.set(1.57 + 0.11 * brace, -0.64 + presentation.lift + 0.043 * breath, 0.645 + 0.18 * brace),
        presenting,
      )
      hand0.lerp(
        extension.set(
          -1.43 + 0.87 * brace,
          -0.45 - 0.16 * cycle - presentation.lift + 0.38 * brace,
          0.48 + 0.2 * swing + 0.76 * brace,
        ),
        presenting,
      )
    }
    const bend = -Math.atan2(1.04, tiltHand)
    // Sweep the gloves back, keeping each elbow outside the backpack.
    // Small opposing movements keep the shoulders alive during the climb.
    if (boost) {
      const trail = 0.055 * sin(t * 5.4)
      hand0.lerp(extension.set(-1.2 - trail, -1.1 + trail, -0.36 - trail), boost)
      hand1.lerp(extension.set(1.2 - trail, -1.1 - trail, -0.36 + trail), boost)
    }
    const leftWrist = 0.78 +
      0.21 * swing +
      0.56 * greet +
      effort * 0.36 * paddle +
      reachL * (-bend - 0.78 - 0.11 * swing) +
      0.91 * fold +
      0.2 * leadL
    arms[0].pose(
      hand0,
      boost ? extension.set(-1.6, -0.72, -0.4).lerp(lPole, 1 - boost) : lPole,
      [
        mix(0.173 - 0.1 * reachL - 0.19 * leadL, -0.32, boost),
        0.08 + 0.21 * breath,
        mix(leftWrist, 2.72, boost),
      ],
      mix(0.56 * fold + 0.64 * (pointer?.weight || 0), 0.48, boost),
      pointer?.weight || 0,
    )
    webPointer(pointer)
    const rightWrist = mix(
      -1.88 +
        0.23 * breath +
        effort * 0.39 * cycle +
        reachR * (bend + 1.88 - 0.15 * breath) -
        0.34 * fold +
        0.61 * leadR,
      -1.415 + 0.045 * breath + (brands ? 0.28 * brands.flick - 0.14 * brands.drop : 0),
      presenting,
    )
    const rightGrip = 0.52 * fold + presenting * (0.15 + 0.19 * (1 - (presentation?.open ?? 0)) + 0.14 * (brands?.drop ?? 0))
    arms[1].pose(
      hand1,
      boost ? extension.set(1.6, -0.72, -0.4).lerp(rPole, 1 - boost) : rPole,
      [
        mix(mix(-0.45 + 0.51 * reachR, 0.025, presenting), -0.32, boost),
        mix(0.17, -1.48, presenting),
        mix(rightWrist, -2.72, boost),
      ],
      mix(rightGrip, 0.48, boost),
    )
    readPostcard(mail, t)
    activeLens = displayProject(exhibit, t)
    displayBrands(brands, t, frame)
    answer(call, t)
    foot0.set(
      -0.435 - 0.058 * breath,
      -1.671 + 0.214 * flight + 0.07 * swing,
      0.67 + 0.105 * breath - 0.73 * flight,
    )
    foot1.set(
      0.805 + 0.046 * swing,
      -1.688 + 0.08 * breath + 0.151 * flight,
      -0.425 - 0.084 * swing - 0.284 * flight,
    )
    const kick = still ? 0 : 0.33 + 0.29 * energy + 0.113 * engage
    const beat = sin(1.68 * t + 0.22 + drift * 0.8)
    foot0.x -= kick * 0.43 * cos(t * 1.44)
    foot0.y += kick * (0.28 + 0.51 * beat)
    foot0.z += kick * (0.36 * cycle - 0.077)
    foot1.x += kick * 0.41 * sin(t * 1.73)
    foot1.y += kick * (0.29 - 0.49 * beat)
    foot1.z += kick * (-0.47 * cos(t * 2.18) + 0.12)
    foot0.z += 0.19 * lift
    foot1.z -= 0.12 * lift
    // Let the boots drift behind the hips. The knees fold out of phase
    // with the arms to keep this an articulated turn, even in reverse.
    foot0.x -= 0.21 * bank * cruise
    foot1.x -= 0.31 * bank * cruise
    foot0.z += 0.28 * sweep
    foot1.z -= 0.24 * sweep
    foot0.lerp(extension.set(-0.61, -1.375 - 0.08 * sweep, 0.66), legsFold)
    foot1.lerp(extension.set(0.59, -1.45 + 0.12 * sweep, 0.21), legsFold)
    if (boost) {
      const scissor = 0.066 * sin(t * 4.1 - 0.7)
      foot0.lerp(extension.set(-0.418, -2.026 + scissor, -0.114 + scissor), boost)
      foot1.lerp(extension.set(0.418, -2.026 - scissor, -0.114 - scissor), boost)
    }
    leftK.x = -0.22 - 0.36 * kick * cycle
    rightK.y = 0.22 + 0.34 * kick * beat
    legs[0].pose(foot0, leftK, [
      mix(-0.945 + 0.207 * swing + 0.82 * flight + 0.42 * kick * beat - 0.52 * legsFold, 0.29, boost),
      -0.073 - 0.11 * breath - 0.15 * cycle * kick,
      0.089 - 0.23 * flight,
    ])
    legs[1].pose(foot1, rightK, [
      mix(1.19 + 0.25 * breath - 0.44 * kick * beat - 0.65 * legsFold, 0.27, boost),
      mix(-0.74 + kick * 0.22 * cycle, 0.12, boost),
      mix(0.41 + 0.14 * swing, 0.045, boost),
    ])
  }
  function project(i = 1) {
    arms[i].tip.getWorldPosition(pos)
    pos.project(camera)
    return { x: pos.x / 2, y: -pos.y / 2 }
  }
  const stage = serviceStage({ renderer, scene, root, camera, arms, head, pack })
  return { pose, project, stage, renderer, projection }
}
