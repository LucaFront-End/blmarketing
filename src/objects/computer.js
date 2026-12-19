import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Sections of a rounded rectangular solid, from the back toward the lens.
// The rounded bezel and the convex tube share a perimeter, including at the corners.
function contour(rows, power = 0.44, n = 64) {
  const xyz = [],
    ix = []
  const ease = (x) => Math.sign(x) * Math.pow(Math.abs(x), power)
  rows.forEach(([w, h, z], row) => {
    for (let j = 0; j < n; j++) {
      const angle = (2 * Math.PI * j) / n
      xyz.push(w * 0.5 * ease(Math.cos(angle)), h * 0.5 * ease(Math.sin(angle)), z)
      if (row) {
        const a = (row - 1) * n + j,
          b = (row - 1) * n + ((j + 1) % n)
        ix.push(a, b, a + n, b, b + n, a + n)
      }
    }
  })
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  g.setIndex(ix)
  g.computeVertexNormals()
  return g
}

// Emissive phosphors and reflections are calculated in local and view space,
// respectively. Moving the CRT changes the reflections, not the lettering.
function phosphors() {
  return new T.ShaderMaterial({
    uniforms: { time: { value: 0 }, power: { value: 0 } },
    vertexShader: `
      varying vec3 N;
      varying vec2 uv0;
      void main(){
        N=normalMatrix*normal;
        uv0=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec3 N;
      varying vec2 uv0;
      uniform float power,time;
      float rect(vec2 p,vec2 r,float k){
        vec2 d=abs(p)-r+k;
        return length(max(d,0.))+min(max(d.x,d.y),0.)-k;
      }
      float cursor(vec2 p){
        p.x+=.058;
        float cap=max(max(-p.x,p.y*.68+p.x-.144),-.114-p.y);
        float shank=rect(mat2(.9063,.4226,-.4226,.9063)*(p-vec2(.135,-.145)),vec2(.047,.157),.006);
        return min(cap,shank);
      }
      float bl(vec2 p){
        float b=min(rect(p-vec2(-.224,.119),vec2(.183,.134),.103),rect(p-vec2(-.21,-.112),vec2(.198,.141),.113));
        b=min(b,rect(p+vec2(.346,0.),vec2(.061,.25),.042));
        b=max(b,-min(rect(p-vec2(-.227,.106),vec2(.059,.045),.025),rect(p-vec2(-.213,-.103),vec2(.073,.051),.028)));
        float l=min(rect(p-vec2(.095,.001),vec2(.062,.251),.048),rect(p-vec2(.205,-.19),vec2(.172,.062),.05));
        return min(b,l);
      }
      float lit(float d){
        float width=max(fwidth(d)*.65,.002);
        return 1.-smoothstep(-width,width,d)+.16*exp(-22.*abs(d));
      }
      void main(){
        vec2 p=uv0;
        vec3 R=reflect(vec3(0.,0.,-1.),normalize(N));
        float a=smoothstep(.18,.55,power);
        vec3 col=mix(vec3(.008,.016,.046),vec3(.005,.049,.064),a);
        col+=vec3(.014,.028,.06)*(1.-smoothstep(.1,.94,length(p)));
        col+=.0028*cos(uv0.y*226.);
        vec2 q=p-vec2(.07*sin(time*.92),.04*cos(time*1.37))*(1.-a);
        q=mat2(.9659,-.259,.259,.9659)*q;
        float pointer=cursor(q);
        float logo=bl(p);
        col+=mix(vec3(.89,.95,1.)*lit(pointer),vec3(.59,1.,.91)*lit(logo)+vec3(1.,.3,.066)*lit(length(p-vec2(.304,.008))-.073),a);
        col+=vec3(.14,.29,.56)*exp(-9.*abs(mix(pointer,logo,a)));
        col+=vec3(.055,.35,.39)*exp(-34.*abs(p.y-.8+power*1.62))*sin(power*3.14159);
        vec2 r=R.xy+vec2(.18,-.07)*R.yx;
        vec2 pane=r-vec2(.53,.39);
        float edge=1.-smoothstep(-.014,.025,rect(pane,vec2(.32,.112),.024));
        float split=smoothstep(.008,.016,abs(pane.x))*smoothstep(.004,.012,abs(pane.y+.038));
        col+=vec3(.46,.63,.94)*edge*split*smoothstep(.13,.54,p.y);
        col+=vec3(.14,.22,.35)*pow(max(0.,1.-abs(R.z)),3.);
        col+=vec3(.13,.18,.34)*exp(-40.*abs(r.x-.98));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }
    `,
  })
}

function batch(parent) {
  const bins = new Map()
  for (const child of parent.children) {
    const mat = child.material
    const geo = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry
    child.updateMatrix()
    geo.applyMatrix4(child.matrix)
    geo.deleteAttribute('uv')
    if (!bins.has(mat)) bins.set(mat, [])
    bins.get(mat).push(geo)
  }
  parent.clear()
  for (const [mat, geos] of bins) {
    const mesh = new T.Mesh(mergeGeometries(geos), mat)
    parent.add(mesh)
    for (const g of geos) g.dispose()
  }
}

export function computer() {
  const root = new T.Group()
  const at = (p, o, x = 0, y = 0, z = 0) => {
    o.position.set(x, y, z)
    p.add(o)
    return o
  }
  const group = (p, ...v) => at(p, new T.Group(), ...v)
  const model = group(root)
  const mesh = (p, g, m, ...v) => at(p, new T.Mesh(g, m), ...v)
  const box = (p, m, x, y, z, w, h, d, k = 0.038, s = 2) =>
    mesh(p, new RoundedBoxGeometry(w, h, d, s, k), m, x, y, z)
  const layer = (p, m, x, y, points, f) => mesh(p, contour(points, f), m, x, y, 0)
  const mat = (color, roughness, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness })
  const lilac = mat(0xa0b3ef, 0.211, 0.195),
    lavender = mat(0x8198d7, 0.26, 0.32)
  const ivory = mat(0xffe7bb, 0.27, 0.13),
    pale = mat(0xfff1cf, 0.3, 0.08),
    shadow = mat(0xb49472, 0.45, 0.07)
  const chrome = mat(0xdfe5f1, 0.22, 0.97),
    burnt = mat(0xf45106, 0.194, 0.26),
    ink = mat(0x161c2a, 0.35, 0.18)
  const tube = phosphors()
  const mon = group(model, -0.19, 0.565, -0.095)
  mon.rotation.set(-0.15, 0.47, 0.074, 'ZXY')
  const shell = group(mon)
  box(shell, lilac, 0, 0, 0, 2.68, 2.16, 1.82, 0.335, 6)
  box(shell, lavender, 0, -0.706, 0, 2.686, 0.78, 1.824, 0.337, 6)
  // Continuous chrome waist strip, running around the machine.
  const waist = layer(
    shell,
    chrome,
    0,
    0,
    [
      [2.656, 1.807, -0.026],
      [2.703, 1.848, -0.017],
      [2.708, 1.85, 0.013],
      [2.676, 1.815, 0.025],
    ],
    0.285,
  )
  waist.rotation.x = Math.PI / 2
  waist.position.y = -0.587
  layer(
    shell,
    ivory,
    0,
    0.024,
    [
      [2.47, 2.001, 0.813],
      [2.473, 2.01, 0.862],
      [2.438, 1.98, 0.92],
      [2.394, 1.942, 0.944],
      [2.31, 1.88, 0.95],
      [0, 0, 0.95],
    ],
    0.313,
  )
  layer(shell, chrome, 0, 0.24, [
    [2.34, 1.473, 0.949],
    [2.33, 1.479, 0.979],
    [2.296, 1.452, 1.01],
    [2.23, 1.4, 1.01],
    [2.2, 1.38, 0.953],
  ])
  layer(shell, pale, 0, 0.24, [
    [2.257, 1.403, 0.98],
    [2.221, 1.385, 1.029],
    [2.147, 1.327, 1.064],
    [2.083, 1.285, 1.063],
    [2.015, 1.243, 1.031],
    [1.982, 1.21, 0.982],
  ])
  layer(shell, ink, 0, 0.24, [
    [2.02, 1.24, 1.024],
    [1.982, 1.21, 1.027],
    [1.925, 1.16, 0.961],
    [1.8, 1.08, 0.959],
  ])
  const dome = []
  for (let i = 0; i <= 20; i++) {
    const r = Math.sin(0.5 * Math.PI * (1 - i / 20))
    dome.push([1.962 * r, 1.185 * r, 0.977 + 0.172 * Math.sqrt(1 - r * r)])
  }
  layer(shell, tube, 0, 0.24, dome, 0.46)
  for (let side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const y = -0.329 + 0.133 * i
      box(shell, lavender, side * 1.339, y, 0, 0.018, 0.091, 0.969, 0.009, 1)
      box(shell, ink, side * 1.352, y, 0, 0.018, 0.057, 0.937, 0.008, 1)
    }
    for (let i = 0; i < 5; i++)
      box(shell, ink, side * (0.35 + 0.106 * i), -1.084, 0, 0.043, 0.016, 0.765, 0.008, 1)
    box(shell, ink, side * 0.831, -1.095, 0, 0.244, 0.084, 1.02, 0.036)
  }
  box(shell, shadow, 0.462, -0.688, 0.953, 1.319, 0.327, 0.034, 0.016)
  box(shell, ivory, 0.462, -0.688, 0.972, 1.292, 0.301, 0.043, 0.018)
  box(shell, ink, 0.463, -0.658, 0.995, 1.147, 0.065, 0.016, 0.007)
  box(shell, ink, 0.454, -0.621, 0.995, 0.26, 0.064, 0.016, 0.006)
  box(shell, shadow, 0.876, -0.775, 1, 0.214, 0.078, 0.04, 0.018)
  box(shell, pale, 0.876, -0.769, 1.029, 0.191, 0.056, 0.034, 0.016)
  box(shell, chrome, -0.433, -0.676, 0.974, 0.252, 0.319, 0.068, 0.031)
  box(shell, ink, -0.433, -0.676, 1.007, 0.206, 0.287, 0.058, 0.026)
  box(shell, burnt, -0.433, -0.676, 1.043, 0.18, 0.252, 0.071, 0.032)
  mesh(shell, new T.TorusGeometry(0.043, 0.007, 6, 22, 5.05), pale, -0.433, -0.687, 1.081).rotation.z = 2.19
  box(shell, pale, -0.433, -0.64, 1.081, 0.013, 0.061, 0.009, 0.004, 1)
  // Small raised BL monogram beside the on/off switch.
  const B = new T.Shape()
  B.moveTo(0.0, 0.0)
  B.lineTo(0, 0.198)
  B.lineTo(0.088, 0.198)
  B.bezierCurveTo(0.161, 0.198, 0.156, 0.109, 0.13, 0.103)
  B.bezierCurveTo(0.174, 0.067, 0.155, 0, 0.099, 0)
  B.lineTo(0, 0)
  for (let y of [0.058, 0.138]) {
    const h = new T.Path()
    h.absellipse(0.076, y, 0.026, 0.018, 0, Math.PI * 2, true)
    B.holes.push(h)
  }
  mesh(shell, new T.ShapeGeometry(B), ink, -1.062, -0.78, 0.958)
  box(shell, ink, -0.871, -0.68, 0.958, 0.052, 0.195, 0.013, 0.005, 1)
  box(shell, ink, -0.817, -0.752, 0.958, 0.154, 0.051, 0.013, 0.006, 1)
  batch(shell)
  const board = group(model, 0.372, -1.123, 0.512)
  board.rotation.set(-0.948, 0.136, 0.097, 'ZXY')
  const bed = group(board)
  box(bed, lavender, 0, 0, -0.063, 2.632, 1.103, 0.195, 0.09, 4)
  box(bed, chrome, 0, 0, -0.015, 2.64, 1.108, 0.107, 0.05, 2)
  box(bed, lilac, 0, 0, 0.061, 2.644, 1.11, 0.176, 0.081, 4)
  box(bed, shadow, 0, 0, 0.144, 2.359, 0.897, 0.032, 0.014, 1)
  const activeKeys = []
  // Sculpted keycaps with separate bevels and a recessed base.
  for (let row = 0; row < 4; row++) {
    const cols = [
      Array(11).fill(1),
      [1.25, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
      [1.55, 1, 1, 1, 1, 1, 1, 1, 2.45],
      [1.5, 1.2, 5.6, 1.2, 1.5],
    ][row]
    let offset = -5.5
    for (let i = 0; i < cols.length; i++) {
      const units = cols[i],
        x = (offset + units * 0.5) * 0.211,
        y = (1.5 - row) * 0.214
      const enter = row === 2 && i === cols.length - 1
      const moving = enter || (row === 1 && i === 5) || (row === 0 && i === 3)
      const owner = moving ? group(board, x, y, 0) : bed
      if (enter) activeKeys.unshift(owner)
      else if (moving) activeKeys.push(owner)
      const face = enter ? burnt : row === 3 && i !== 2 ? ivory : pale
      const px = moving ? 0 : x,
        py = moving ? 0 : y
      box(owner, enter ? burnt : ivory, px, py, 0.196, units * 0.211 - 0.009, 0.2, 0.089, 0.022, 1)
      box(owner, face, px, py + 0.002, 0.239, units * 0.211 - 0.025, 0.18, 0.087, 0.032, 2)
      if (enter) {
        box(owner, pale, 0.015, 0, 0.284, 0.141, 0.019, 0.007, 0.003, 1)
        box(owner, pale, 0.077, 0.028, 0.284, 0.018, 0.069, 0.007, 0.003, 1)
        for (let s of [-1, 1])
          box(owner, pale, -0.046, s * 0.016, 0.284, 0.055, 0.016, 0.007, 0.002, 1).rotation.z = 0.72 * s
      }
      offset += units
    }
  }
  batch(bed)
  activeKeys.forEach(batch)
  const start = board.localToWorld(new T.Vector3(-0.917, 0.485, 0))
  const end = mon.localToWorld(new T.Vector3(-0.853, -0.982, 0.79))
  const wire = group(model)
  const lead = new T.CatmullRomCurve3([
    start,
    start.clone().add(new T.Vector3(-0.3, 0.064, 0.04)),
    new T.Vector3(-0.985, -0.767, 0.655),
    end,
  ])
  mesh(wire, new T.TubeGeometry(lead, 48, 0.041, 8, false), ivory)
  for (let j = 1; j < 29; j++) {
    const u = j / 30,
      spot = lead.getPointAt(u)
    const coil = mesh(wire, new T.TorusGeometry(0.041, 0.013, 5, 10), pale, ...spot.toArray())
    coil.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), lead.getTangentAt(u))
  }
  batch(wire)
  const grip = group(board, 1.191, -0.536, 0.071)
  const action = group(activeKeys[0], 0, 0, 0.285)
  const bounds = new T.Box3().setFromObject(model, true)
  const scale = 3.8 / Math.max(...bounds.getSize(new T.Vector3()).toArray().slice(0, 2))
  model.scale.setScalar(scale)
  model.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
  function update(t, use = 0, hold = 0) {
    tube.uniforms.time.value = t
    tube.uniforms.power.value = use
    board.rotation.x = -0.948 - 0.045 * hold
    board.rotation.z = 0.097 + 0.034 * hold
    board.position.y = -1.123 + 0.047 * hold
    activeKeys.forEach((key, i) => {
      const press = (0.5 + 0.5 * Math.cos(t * 14 + i * 2.09)) ** 2
      key.position.z = -use * (i === 0 ? 0.071 : 0.045) * (0.23 + 0.77 * press)
    })
  }
  return { root, grip, action, update }
}
