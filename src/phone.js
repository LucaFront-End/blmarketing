import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const pi = Math.PI,
  tau = 2 * pi,
  sin = Math.sin,
  cos = Math.cos
const V = (...a) => new T.Vector3(...a)
function plastic(hex, roughness = 0.29, metalness = 0) {
  return new T.MeshStandardMaterial({ color: hex, roughness, metalness })
}
function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group()
  o.position.set(x, y, z)
  parent.add(o)
  return o
}
function mesh(p, g, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m)
  o.position.set(x, y, z)
  p.add(o)
  return o
}
function disc(p, r, h, m, y = 0, x = 0, z = 0) {
  return mesh(p, new T.CylinderGeometry(r, r, h, 96), m, x, y, z)
}
function rounded(p, s, m, x = 0, y = 0, z = 0) {
  return mesh(p, new RoundedBoxGeometry(s[0], s[1], s[2], 5, s[3]), m, x, y, z)
}
function revolve(p, points, m, y = 0) {
  return mesh(
    p,
    new T.LatheGeometry(
      points.map(([x, y]) => new T.Vector2(x, y)),
      96,
    ),
    m,
    0,
    y,
  )
}
function ring(p, r, tube, m, y) {
  const a = mesh(p, new T.TorusGeometry(r, tube, 12, 96), m, 0, y, 0)
  a.rotation.x = pi / 2
  return a
}
function loft(p, rings, m) {
  const verts = [],
    indices = [],
    n = rings[0].length
  rings.forEach((arr, j) =>
    arr.forEach((v, i) => {
      verts.push(...v)
      if (j === 0) return
      const a = (j - 1) * n + i,
        b = (j - 1) * n + ((i + 1) % n)
      indices.push(a, a + n, b, b, a + n, b + n)
    }),
  )
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return mesh(p, g, m)
}
function roundedRect(w, h, r, point) {
  const out = []
  for (let a = 0; a < 4; a++) {
    let x = w / 2 - r,
      z = h / 2 - r
    for (let k = 0; k <= 12; k++) {
      const th = ((a + k / 12) * pi) / 2
      out.push(point((a === 0 || a === 3 ? x : -x) + cos(th) * r, (a <= 1 ? z : -z) + sin(th) * r))
    }
  }
  return out
}

function releaseScene(scene) {
  const resources = new Set()
  scene.traverse(({ geometry, material }) => {
    if (geometry) resources.add(geometry)
    if (material) resources.add(material)
    if (material?.map) resources.add(material.map)
  })
  for (const resource of resources) resource.dispose()
}

export function mountPhone(stage, fallback) {
  const controller = new AbortController()
  const { signal } = controller
  const on = (target, type, handler, options) =>
    target.addEventListener(type, handler, { ...options, signal })
  const observers = []
  const canvas = stage.querySelector('#model')
  const media = matchMedia('(prefers-reduced-motion: reduce)')
  let renderer, lightingMap

  const field = new T.Scene(),
    camera = new T.OrthographicCamera(-3.9, 3.9, 3.9, -3.9, 0.1, 70)
  camera.position.set(0, 0, 15)
  const tilt = group(field),
    root = group(tilt, 0, -1.34, 0),
    body = group(root)
  const mint = plastic(0x61d6b5, 0.21),
    mill = plastic(0x51bd9f, 0.25),
    sea = plastic(0x318b77, 0.27),
    shade = plastic(0x1e685d, 0.44)
  const deep = plastic(0x103735, 0.39),
    graphite = plastic(0x112c30, 0.35),
    orange = plastic(0xff6128, 0.22),
    apricot = plastic(0xffab68, 0.28),
    ivory = plastic(0xfff7dc, 0.32),
    cream = plastic(0xfffaee, 0.29)
  const chrome = plastic(0xeef2f2, 0.18, 0.97),
    bronze = plastic(0xa75424, 0.35, 0.36)
  function slab(p, w, h, corner, layers, m) {
    const verts = layers.map(([lift, scale, slope = 0]) =>
      roundedRect(w - scale * 2, h - scale * 2, Math.max(corner - scale, 0.015), (x, z) => [
        x,
        lift - slope * z,
        z,
      ]),
    )
    loft(p, verts, m)
  }
  function base() {
    slab(
      body,
      3.8,
      3.25,
      0.68,
      [
        [0.02, 1.55],
        [0.02, 0.45],
        [0.02, 0.2],
        [0.04, 0.14],
        [0.1, 0.1],
        [0.15, 0.08],
      ],
      graphite,
    )
    slab(
      body,
      3.8,
      3.25,
      0.68,
      [
        [0.09, 0.1],
        [0.1, 0.06],
        [0.12, 0.03],
        [0.16, 0.005],
        [0.21, 0],
        [0.27, 0],
      ],
      mill,
    )
    slab(
      body,
      3.8,
      3.25,
      0.68,
      [
        [0.27, 0.01],
        [0.302, 0.01],
      ],
      shade,
    )
    slab(
      body,
      3.8,
      3.25,
      0.68,
      [
        [0.292, 0.021],
        [0.31, 0.006],
        [0.34, 0],
        [0.41, 0],
        [0.58, 0.02, 0.06],
        [1.08, 0.137, 0.345],
        [1.17, 0.17, 0.355],
        [1.244, 0.225, 0.355],
        [1.282, 0.295, 0.355],
        [1.3, 0.385, 0.355],
        [1.3, 0.47, 0.355],
        [1.3, 1.25, 0.355],
        [1.3, 1.624, 0.355],
      ],
      mint,
    )
    const top = mesh(body, new T.PlaneGeometry(2.6, 1.85), mint, 0, 1.3, 0)
    top.rotation.x = -pi / 2 + Math.atan(0.355)
    for (let side of [-1, 1]) {
      const holder = group(body, side * 0.96, 1.57, -0.94)
      const ao = group(front, side * 0.96, 0.005, -1.18)
      soft(ao, 0, 0.65, 1.56, 0.62)
      const rear = rounded(holder, [0.29, 0.57, 0.33, 0.14], mint, 0, 0.14, -0.28)
      rear.rotation.x = -0.22
      const prong = rounded(holder, [0.29, 0.52, 0.32, 0.136], mint, 0, 0.06, 0.29)
      prong.rotation.x = 0.23
      rounded(holder, [0.28, 0.2, 0.62, 0.075], mill, 0, 0.07, -0.022)
    }
  }
  function surface(p, size, y, map) {
    const mat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
    const board = mesh(p, new T.PlaneGeometry(size, size), mat, 0, y, 0)
    board.rotation.x = -pi / 2
    return board
  }
  function tex(size, draw) {
    let e = document.createElement('canvas')
    e.width = e.height = size
    draw(e.getContext('2d'), size)
    const map = new T.CanvasTexture(e)
    map.anisotropy = 4
    map.colorSpace = T.SRGBColorSpace
    return map
  }
  function soft(p, y, w, h, density = 0.45) {
    const a = surface(
      p,
      1,
      y,
      tex(128, (c, n) => {
        const b = c.createRadialGradient(64, 64, 0, 64, 64, 64)
        b.addColorStop(0, 'rgba(6,38,28,' + density + ')')
        b.addColorStop(0.56, 'rgba(4,40,30,' + density * 0.67 + ')')
        b.addColorStop(1, 'rgba(5,42,31,0)')
        c.fillStyle = b
        c.fillRect(0, 0, n, n)
      }),
    )
    a.scale.set(w, h, 1)
    return a
  }
  const front = group(body, 0, 1.3 - 0.355 * 0.225, 0.225)
  front.rotation.x = Math.atan(0.355)
  const rotary = group(front),
    hand = group(root, 0, 2.91, -0.95)
  function dial(brand) {
    soft(front, 0.007, 3.21, 3.21, 0.59).position.z = 0.03
    soft(front, 0.006, 3.6, 1.18, 0.44).position.z = -1.16
    revolve(
      front,
      [
        [1.215, -0.01],
        [1.234, 0.014],
        [1.236, 0.074],
        [1.221, 0.104],
        [1.17, 0.153],
        [1.148, 0.157],
        [1.115, 0.155],
      ],
      sea,
    )
    ring(front, 1.191, 0.025, mill, 0.13)
    disc(front, 1.145, 0.083, ivory, 0.131)
    ring(front, 1.12, 0.032, cream, 0.163)
    const plate = new T.Shape()
    plate.absarc(0, 0, 1.018, 0, tau, false)
    let marks = []
    for (let i = 0; i < 10; i++) {
      let a = 0.27 + i * 0.505,
        x = 0.793 * cos(a),
        z = -0.793 * sin(a)
      const h = new T.Path()
      h.absarc(x, -z, 0.153, 0, tau, true)
      plate.holes.push(h)
      marks.push({ x, z, n: String((i + 1) % 10) })
    }
    const wheel = new T.ExtrudeGeometry(plate, {
      depth: 0.082,
      bevelEnabled: true,
      bevelSize: 0.021,
      bevelThickness: 0.023,
      bevelSegments: 4,
      curveSegments: 32,
    })
    const plateObj = mesh(rotary, wheel, orange, 0, 0.209)
    plateObj.rotation.x = -pi / 2
    const text = tex(1024, (c, n) => {
      c.translate(n / 2, n / 2)
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.font = 'bold 91px Arial'
      for (const { x, z, n } of marks) {
        const a = c.createRadialGradient(x * 460, z * 460, 28, x * 460, z * 460, 73)
        a.addColorStop(0, '#fff7e9')
        a.addColorStop(0.62, '#f7e6cc')
        a.addColorStop(1, '#b16a3c')
        c.fillStyle = a
        c.beginPath()
        c.arc(x * 460, z * 460, 65, 0, tau)
        c.fill()
        c.fillStyle = '#102d32'
        c.fillText(n, x * 460, z * 460 + 5)
      }
    })
    surface(front, 1024 / 460, 0.25, text)
    ring(rotary, 0.535, 0.029, bronze, 0.315)
    ring(rotary, 0.502, 0.042, chrome, 0.323)
    disc(rotary, 0.471, 0.052, cream, 0.313)
    const logo = tex(512, (c) => {
      if (brand) c.drawImage(brand, 70, 130, 372, 251)
    })
    surface(rotary, 0.945, 0.342, logo)
    const stop = group(front, 0, 0, 0)
    stop.rotation.y = -0.74
    rounded(stop, [0.197, 0.278, 0.154, 0.04], chrome, 1.103, 0.245, 0)
    rounded(stop, [0.475, 0.095, 0.163, 0.045], chrome, 0.966, 0.397, 0)
  }
  function receiver() {
    const rings = []
    for (let k = 0; k <= 56; k++) {
      const u = (k - 28) / 28,
        f = Math.pow(u, 4),
        x = u * 1.65
      const w = 0.57 + f * 0.19,
        h = 0.39 + f * 0.12
      rings.push(roundedRect(w, h, 0.142, (v, d) => [x, 0.188 - 0.288 * u * u + d, v]))
    }
    loft(hand, rings, mint)
    for (let side of [-1, 1]) {
      const bell = group(hand, side * 1.65, -0.09, 0)
      bell.rotation.z = side * 0.24
      bell.scale.setScalar(1.085)
      revolve(
        bell,
        [
          [0.598, -0.432],
          [0.625, -0.401],
          [0.635, -0.34],
          [0.612, -0.302],
          [0.571, -0.265],
          [0.506, -0.15],
          [0.481, -0.051],
          [0.456, 0.074],
          [0.42, 0.145],
          [0.36, 0.194],
          [0.31, 0.219],
          [0.218, 0.235],
          [0, 0.242],
        ],
        mint,
      )
      ring(bell, 0.626, 0.013, shade, -0.382)
      revolve(
        bell,
        [
          [0.002, -0.599],
          [0.25, -0.598],
          [0.44, -0.595],
          [0.523, -0.579],
          [0.593, -0.546],
          [0.633, -0.495],
          [0.645, -0.431],
          [0.634, -0.393],
          [0.625, -0.39],
        ],
        mint,
      )
      disc(bell, 0.42, 0.009, mill, -0.6)
      ring(bell, 0.439, 0.014, mint, -0.599)
      const g = new T.CylinderGeometry(0.031, 0.031, 0.008, 10),
        num = 1 + 7 + 13 + 18
      const gr = new T.InstancedMesh(g, deep, num)
      let j = 0
      for (let n of [0, 1, 2, 3]) {
        const count = [1, 7, 13, 18][n]
        for (let l = 0; l < count; l++) {
          const a = (l * tau) / count
          gr.setMatrixAt(j++, new T.Matrix4().makeTranslation(n * 0.115 * cos(a), -0.606, n * 0.115 * sin(a)))
        }
      }
      bell.add(gr)
    }
  }
  const cordColor = plastic(0x55c9aa, 0.245)
  let coil, plug
  function cable() {
    const axis = new T.CatmullRomCurve3([
      V(-2.07, 3.03, -0.59),
      V(-2.6, 3.03, -0.23),
      V(-2.89, 2.21, 0.21),
      V(-2.8, 1.6, 0.78),
      V(-2.45, 0.73, 1.38),
      V(-2, 0.29, 1.98),
      V(-1.43, 0.07, 2.37),
      V(-0.56, -0.19, 2.62),
      V(0.08, -0.34, 2.46),
      V(0.31, -0.39, 1.88),
      V(0.13, -0.33, 1.26),
      V(-0.34, -0.29, 0.89),
      V(-1.06, -0.32, 0.89),
      V(-1.89, -0.28, 0.73),
      V(-2.33, -0.17, 0.12),
      V(-2.36, 0.27, -0.55),
      V(-1.8, 0.57, -0.66),
    ])
    const N = 76 * 10,
      frames = axis.computeFrenetFrames(N, false)
    const path = []
    for (let i = 0; i <= N; i++) {
      const u = i / N,
        p = axis.getPointAt(u),
        turns = 76
      const phase = u * tau * turns
      const radius = 0.128 * Math.min(1, u * 13, (1 - u) * 18)
      p.addScaledVector(frames.normals[i], cos(phase) * radius)
      p.addScaledVector(frames.binormals[i], sin(phase) * radius)
      path.push(p)
    }
    const tubing = new T.TubeGeometry(new T.CatmullRomCurve3(path), 1050, 0.068, 10, false)
    const stretch = tubing.attributes.position.clone()
    for (let i = 0; i < stretch.count; i++) {
      const d = Math.max(0, 1 - tubing.attributes.uv.getX(i) * 6)
      stretch.setY(i, stretch.getY(i) + d * d * (3 - 2 * d))
    }
    tubing.morphAttributes.position = [stretch]
    coil = mesh(root, tubing, cordColor)
    const socket = (plug = group(root, -2.07, 3.03, -0.59))
    socket.rotation.z = 1.57
    socket.rotation.x = -0.8
    disc(socket, 0.122, 0.31, mill)
  }
  function lighting() {
    const environment = new T.Scene()
    environment.background = new T.Color(0xdddddb)
    function box(color, intensity, x, y, z, w, h) {
      const light = mesh(
        environment,
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(intensity) }),
        x,
        y,
        z,
      )
      light.lookAt(0, 0, 0)
    }
    box(0xffffff, 5, -4, 6, 2, 3, 6)
    box(0xffffff, 4, 4, 4, -3, 2.5, 6)
    box(0x1b342d, 0.7, 0, -3, -1, 17, 13)
    box(0x233938, 0.5, 2, 0, -5, 9, 2)
    box(0xffffff, 1.5, -4, 0, 3, 1.25, 5)
    box(0x263d3a, 0.75, 6, 1, 1, 2.4, 5)
    box(0x192c30, 0.8, -6, 0, -0.75, 2, 6)
    box(0xffffff, 3, 4, 1, 4, 1.1, 6)
    const pm = new T.PMREMGenerator(renderer)
    try {
      lightingMap = pm.fromScene(environment, 0.025, 0.1, 40, { size: 128 })
      field.environment = lightingMap.texture
      field.environmentIntensity = 0.59
    } finally {
      pm.dispose()
      releaseScene(environment)
    }
    function source(c, int, x, y, z) {
      const l = new T.DirectionalLight(c, int)
      l.position.set(x, y, z)
      field.add(l)
      return l
    }
    source(0xfff5e3, 1.62, -4, 7, 4)
    source(0xeafffa, 0.5, 4, 1, 3)
    source(0xfff9ee, 1.18, 1, 3, -5)
  }
  let yaw = -0.47,
    pitch = 0.55,
    roll = -0.08,
    spin = 0,
    grab = false,
    over = false
  let baseAngle = 0,
    pointer = 0,
    focus = 0,
    opened = 0,
    onScreen = true,
    scroll = 0,
    drag = 0

  function resize() {
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, 1400 / rect.width))
    renderer.setSize(rect.width, rect.height, false)
    const h = 3.5
    camera.top = h
    camera.bottom = -h
    camera.right = (h * rect.width) / rect.height
    camera.left = -camera.right
    camera.updateProjectionMatrix()
  }
  function pose(t = 0) {
    const quiet = !document.documentElement.classList.contains('flight-on')
    const bob = quiet ? 0 : Math.sin(t * 1.58)
    const r = quiet ? 0 : Math.sin(t * 0.81)
    const shift = quiet ? 0 : scroll
    tilt.rotation.set(pitch + focus * 0.074 + shift * 0.25, 0, roll + shift * 0.36 + bob * 0.014, 'ZXY')
    root.rotation.y = yaw + baseAngle + pointer * 0.14 + r * 0.046 - shift * 0.62
    root.position.set(0.21, -1.53, 0.07)
    tilt.position.y = 0.105 + 0.064 * bob - shift * 0.14
    hand.rotation.set(-1.0 + 0.055 * r - opened * 0.2, 0.025, -0.012 - 0.018 * bob - opened * 0.064, 'ZXY')
    hand.position.y = 3.05 + bob * 0.02 + opened * 0.114
    hand.rotation.z += opened * 0.032
    rotary.rotation.y = spin
  }
  let raf = 0
  async function init() {
    const graphic = new Image()
    graphic.src = '/assets/monograma.svg'
    await graphic.decode().catch(() => {})
    if (signal.aborted) return
    renderer = new T.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    lighting()
    base()
    dial(graphic.naturalWidth ? graphic : null)
    receiver()
    cable()
    resize()
    let hovered = 0,
      detectX = 0,
      detectY = 0,
      prev = 0,
      orbit = 0,
      picked = -4000,
      tapTime = -4000,
      total = 0
    on(stage, 'pickup', () => {
      picked = tapTime = performance.now()
      kick()
    })
    if (stage.classList.contains('encounter') && window.scrollY > 0) picked = tapTime = performance.now()
    function frame(ms) {
      raf = 0
      if (document.hidden || !onScreen || document.querySelector('dialog[open]')) return
      if (ms - prev < (grab ? 13 : 30)) {
        kick()
        return
      }
      let delta = Math.min(0.08, (ms - prev) * 0.001)
      prev = ms
      total += delta
      const amb = document.documentElement.classList.contains('flight-on')
      const s = 1 - Math.exp(-delta * 10)
      pointer += ((amb ? detectX : 0) - pointer) * s
      focus += ((amb ? detectY : 0) - focus) * s
      opened += ((amb ? hovered : 0) - opened) * s
      baseAngle += (orbit - baseAngle) * (grab ? 0.5 : s)
      const a = (ms - tapTime) * 0.001
      spin = amb && a < 1.5 ? -2.26 * Math.sin(Math.min(1, a / 1.5) * pi) ** 2 : 0
      pose(amb ? total : 0)
      const take = amb ? Math.sin(Math.min(1, (ms - picked) / 2050) * pi) ** 2 : 0
      hand.position.y += 0.35 * take
      hand.rotation.z -= 0.076 * take
      const dy = hand.position.y - 3.05 - 1.81 * (hand.rotation.z - 0.025)
      plug.position.y = 3.03 + dy
      coil.morphTargetInfluences[0] = dy
      renderer.render(field, camera)
      stage.classList.add('rendered')
      if (amb || Math.abs(orbit - baseAngle) > 0.002 || grab) kick()
    }
    function kick() {
      if (!signal.aborted && !raf) raf = requestAnimationFrame(frame)
    }

    const dialogs = new MutationObserver(kick)
    observers.push(dialogs)
    dialogs.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['open'],
    })
    const size = new ResizeObserver(() => {
      if (signal.aborted) return
      resize()
      kick()
    })
    observers.push(size)
    size.observe(canvas)
    const viewport = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0].isIntersecting
        if (onScreen) kick()
      },
      { rootMargin: '40px' },
    )
    observers.push(viewport)
    viewport.observe(stage)
    const updateScroll = () => {
      scroll = Math.min(1, Math.max(0, (stage.getBoundingClientRect().top / innerHeight - 0.18) * 0.67))
      if (onScreen) kick()
    }
    on(window, 'scroll', updateScroll, { passive: true })
    updateScroll()
    on(document, 'visibilitychange', kick)
    on(media, 'change', kick)
    on(document, 'flight-mode', kick)
    let originX = 0,
      originY = 0,
      moved = false
    on(canvas, 'pointerdown', (e) => {
      if (e.button !== 0) return
      grab = true
      originX = e.clientX
      originY = e.clientY
      drag = orbit
      moved = false
      canvas.setPointerCapture(e.pointerId)
      kick()
    })
    on(canvas, 'pointermove', (e) => {
      if (grab) {
        const dx = e.clientX - originX
        if (Math.abs(dx) > 4) moved = true
        orbit = drag + (dx / canvas.clientWidth) * tau * 0.92
        kick()
      } else if (e.pointerType !== 'touch') {
        const b = canvas.getBoundingClientRect()
        detectX = ((e.clientX - b.left) / b.width) * 2 - 1
        detectY = ((e.clientY - b.top) / b.height) * 2 - 1
        hovered = 1
        kick()
      }
    })
    const release = (e) => {
      if (grab && !moved && e.type === 'pointerup') {
        tapTime = performance.now()
        stage.dispatchEvent(new Event('ring'))
      }
      if (grab) orbit = Math.round(orbit / tau) * tau
      grab = false
      kick()
    }
    on(canvas, 'pointercancel', release)
    on(canvas, 'pointerup', release)
    on(canvas, 'pointerleave', () => {
      detectX = detectY = hovered = 0
      kick()
    })
    on(canvas, 'keydown', (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        if (e.key === 'Enter' || e.key === ' ') {
          tapTime = performance.now()
          stage.dispatchEvent(new Event('ring'))
        } else orbit = e.key === 'Home' ? 0 : orbit + (e.key === 'ArrowLeft' ? -0.32 : 0.32)
        kick()
      }
    })
    on(canvas, 'blur', () => {
      orbit = Math.round(orbit / tau) * tau
      kick()
    })
    on(canvas, 'webglcontextlost', () => stage.classList.remove('rendered'))
    kick()
  }

  function dispose() {
    if (signal.aborted) return
    controller.abort()
    cancelAnimationFrame(raf)
    for (const observer of observers) observer.disconnect()
    stage.classList.remove('rendered')
    releaseScene(field)
    lightingMap?.dispose()
    renderer?.dispose()
    if (renderer && !canvas.isConnected) renderer.forceContextLoss()
  }

  init().catch(() => {
    if (signal.aborted) return
    dispose()
    fallback()
  })
  return dispose
}
