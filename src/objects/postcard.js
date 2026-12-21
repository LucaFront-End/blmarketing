import * as T from 'three'

// Ink, the two sky colours in ReviewStamp, and a lighter paper edge.
const colours = [
  ['#6d52ac', '#7862be', '#eed8ff', '#ae97eb'],
  ['#a74424', '#f67255', '#ffdb8a', '#ff9964'],
  ['#196458', '#126383', '#95f2d5', '#7adac4'],
  ['#385cab', '#395ca9', '#a6dfff', '#9caefa'],
  ['#a7435e', '#c7597b', '#ffaf78', '#ff9f9c'],
  ['#166788', '#4b468d', '#b698ea', '#75cbea'],
]
const width = 1.92,
  height = 1.12
const prints = new Map()
let stock

// A single piece of card with a soft cut edge. The upper half of each
// print is the face, the lower half is the reverse seen from the visor.
function cutPaper() {
  const outline = new T.Shape()
  const x = width / 2 - 0.01,
    y = height / 2 - 0.01,
    r = 0.074
  outline.moveTo(-x + r, -y)
  outline.lineTo(x - r, -y)
  outline.quadraticCurveTo(x, -y, x, -y + r)
  outline.lineTo(x, y - r)
  outline.quadraticCurveTo(x, y, x - r, y)
  outline.lineTo(-x + r, y)
  outline.quadraticCurveTo(-x, y, -x, y - r)
  outline.lineTo(-x, -y + r)
  outline.quadraticCurveTo(-x, -y, -x + r, -y)
  const geometry = new T.ExtrudeGeometry(outline, {
    depth: 0.018,
    bevelSize: 0.01,
    bevelThickness: 0.01,
    bevelSegments: 2,
    curveSegments: 5,
  })
  geometry.center()
  const { position, uv } = geometry.attributes
  for (let i = 0; i < position.count; i++) {
    const front = position.getZ(i) > 0
    uv.setXY(
      i,
      0.5 + ((front ? 1 : -1) * position.getX(i)) / width,
      (front ? 0.75 : 0.25) + position.getY(i) / (2 * height),
    )
  }
  return geometry
}

function fill(ctx, colour, path) {
  ctx.fillStyle = colour
  ctx.fill(new Path2D(path))
}
function line(ctx, colour, size, path) {
  ctx.strokeStyle = colour
  ctx.lineWidth = size
  ctx.stroke(new Path2D(path))
}
function disc(ctx, colour, x, y, r) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = colour
  ctx.fill()
}
function logo(ctx, x, y, size) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size, size)
  fill(
    ctx,
    '#fffcf2',
    'M13 3H38C66 3 75 32 57 44C81 55 73 90 38 90H12Q3 90 3 80V14Q3 3 13 3ZM25 22V37H36C49 37 49 22 36 22ZM25 54V71H39C53 71 53 54 39 54ZM87 3Q98 3 98 15V62Q98 70 106 70H124C139 70 139 90 124 90H102Q76 90 76 65V15Q76 3 87 3Z',
  )
  disc(ctx, '#ffa460', 123, 48, 12)
  ctx.restore()
}

// Bold silhouettes remain recognisable on the small card during flight.
function landscape(ctx, n) {
  switch (n) {
    case 0:
      disc(ctx, '#ffb44f', 50, 44, 25)
      fill(ctx, '#f66a3a', 'M25 44Q51 52 69 28A25 25 0 0 1 25 44')
      line(ctx, '#fff4ca', 5, 'M24 45C-12 80 91 45 87 28Q87 23 71 27')
      fill(ctx, '#44316e', 'M6 66Q50 90 94 60V97H6Z')
      break
    case 1:
      disc(ctx, '#ffe6a3', 51, 49, 30)
      fill(ctx, '#ba3436', 'M38 42L21 60 43 57 52 73 62 45Z')
      fill(ctx, '#fffcf6', 'M33 49Q45 21 72 12Q74 37 51 59ZM6 69Q22 57 30 75Q44 62 56 78Q75 58 94 67V94H6Z')
      fill(ctx, '#ef4525', 'M52 24Q61 16 72 12Q73 26 68 34Z')
      disc(ctx, '#233659', 55, 37, 7)
      fill(ctx, '#ae3c49', 'M6 77Q53 85 94 70V94H6Z')
      break
    case 2:
      disc(ctx, '#ffc468', 71, 25, 11)
      disc(ctx, '#d9fff1', 41, 49, 26)
      fill(ctx, '#61dcc6', 'M30 25A26 26 0 0 1 63 63Q30 71 30 25')
      disc(ctx, '#239baf', 51, 39, 6)
      disc(ctx, '#239baf', 43, 49, 4)
      fill(ctx, '#155471', 'M6 54Q44 86 94 47V94H6Z')
      fill(ctx, '#89f2d1', 'M28 94Q77 74 46 73Q89 73 53 94Z')
      break
    case 3:
      ctx.save()
      ctx.translate(50, 44)
      ctx.rotate(0.5)
      line(ctx, '#fff4ce', 4, 'M-39 0H39')
      fill(ctx, '#193470', 'M-40 -11H-14V11H-40ZM14 -11H40V11H14Z')
      line(ctx, '#85d9ff', 2, 'M-27 -11V11M27 -11V11M-40 0H-14M14 0H40')
      fill(ctx, '#ffb02b', 'M-10 -13H10V14H-10Z')
      fill(ctx, '#fffbed', 'M-17 -23H17Q0 1 -17 -23')
      disc(ctx, '#ff9655', 0, -31, 4)
      ctx.restore()
      fill(ctx, '#2261ae', 'M6 75Q50 59 94 82V94H6Z')
      break
    case 4:
      disc(ctx, '#fff4af', 51, 49, 25)
      fill(ctx, '#ad3e59', 'M6 34 20 40 52 66 83 38 94 39V94H6Z')
      fill(ctx, '#ffaf68', 'M6 63H94V94H6Z')
      line(ctx, '#fff4af', 3, 'M36 67H64M42 73H57')
      fill(ctx, '#622f59', 'M6 55 33 70 20 74 53 86 94 61V94H6Z')
      break
    default:
      fill(ctx, '#69e2d9', 'M22 44Q40 22 100 3Q81 12 65 29L93 20Q77 45 42 65Z')
      fill(ctx, '#c8ffe3', 'M24 47Q43 28 77 16L46 43 75 31 39 61Z')
      disc(ctx, '#fff9cd', 33, 54, 16)
      disc(ctx, '#ffad55', 33, 54, 10)
      fill(ctx, '#302f69', 'M6 74Q44 83 94 55V94H6Z')
  }
}

function stamp(ctx, n) {
  ctx.save()
  ctx.translate(335, 17)
  ctx.rotate(0.13)
  ctx.scale(1.24, 1.24)
  const edge = (x, y) => ('a2.5 2.5 0 0 0 ' + x + ' ' + y + 'l' + x + ' ' + y).repeat(9)
  const paper = 'M7 2' + edge(5, 0) + 'V7' + edge(0, 5) + 'H92' + edge(-5, 0) + 'V92' + edge(0, -5) + 'Z'
  ctx.shadowColor = '#2c285d59'
  ctx.shadowBlur = 5
  ctx.shadowOffsetY = 3
  fill(ctx, '#fffcf3', paper)
  ctx.shadowColor = 'transparent'
  const sky = ctx.createLinearGradient(0, 6, 0, 96)
  sky.addColorStop(0, colours[n][1])
  sky.addColorStop(1, colours[n][2])
  ctx.beginPath()
  ctx.rect(8, 8, 83, 83)
  ctx.clip()
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 100, 100)
  fill(ctx, 'white', 'M21 12L24 19 31 22 24 25 21 32 18 25 11 22 18 19Z')
  disc(ctx, 'white', 80, 28, 2)
  landscape(ctx, n)
  logo(ctx, 13, 75, 0.14)
  ctx.restore()
  for (let i = 0; i < 3; i++) {
    line(ctx, '#29233a99', 3, 'M283 ' + (119 + i * 9) + 'q10 -9 21 -5t22 -5t22 -5t22 -5')
  }
}

function print(n) {
  if (prints.has(n)) return prints.get(n)
  if (typeof document === 'undefined' || typeof Path2D === 'undefined') return null
  const sheet = document.createElement('canvas')
  sheet.width = 384
  sheet.height = 448
  const ctx = sheet.getContext('2d')
  if (!ctx) return null
  ctx.scale(0.8, 0.8)
  ctx.lineCap = 'round'
  const [ink, sky, , edge] = colours[n]
  const paper = ctx.createLinearGradient(0, 0, 170, 280)
  paper.addColorStop(0, '#fffefb')
  paper.addColorStop(1, '#fff4e3')
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, 480, 280)
  line(ctx, edge, 4, 'M22 14H458Q466 14 466 22V258Q466 266 458 266H22Q14 266 14 258V22Q14 14 22 14Z')
  ctx.save()
  ctx.translate(39, 35)
  ctx.scale(1.47, 1.47)
  fill(
    ctx,
    ink,
    'M26 0C10 3 1 12 1 27c0 9 5 14 13 14s13-6 13-13c0-6-4-11-11-12 2-4 6-7 12-9ZM59 0C43 3 34 12 34 27c0 9 5 14 13 14s13-6 13-13c0-6-4-11-11-12 2-4 6-7 12-9Z',
  )
  ctx.restore()
  stamp(ctx, n)
  line(ctx, '#354457', 10, 'M46 130H208M46 158H278M46 186H244')
  line(ctx, '#35445788', 7, 'M320 177H427M320 202H411M320 227H419')
  line(ctx, ink, 5, 'M47 230Q91 188 64 230T110 223Q144 246 168 219L159 235Q185 220 220 226')

  ctx.translate(0, 280)
  const space = ctx.createLinearGradient(0, 280, 460, 0)
  space.addColorStop(0, ink)
  space.addColorStop(1, sky)
  ctx.fillStyle = space
  ctx.fillRect(0, 0, 480, 280)
  ctx.beginPath()
  ctx.ellipse(240, 140, 193, 81, -0.26, 0, 2 * Math.PI)
  ctx.strokeStyle = '#fff9eaba'
  ctx.lineWidth = 4
  ctx.stroke()
  disc(ctx, '#ffbd65', 105, 229, 13)
  disc(ctx, '#fff9ea', 397, 59, 6)
  logo(ctx, 152, 80, 1.3)
  const texture = new T.CanvasTexture(sheet)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  prints.set(n, texture)
  return texture
}

export function createPostcard() {
  const card = new T.Group()
  const face = new T.MeshBasicMaterial({ toneMapped: false })
  const rim = new T.MeshStandardMaterial({ roughness: 0.76 })
  stock ??= cutPaper()
  card.add(new T.Mesh(stock, [face, rim]))
  let current = -1
  card.userData.setIndex = (index) => {
    const n = Number.isInteger(index) && index >= 0 ? index % colours.length : 0
    if (n === current) return
    current = n
    const texture = print(n)
    if (Boolean(face.map) !== Boolean(texture)) face.needsUpdate = true
    face.map = texture
    face.color.set(texture ? '#ffffff' : '#fffaee')
    rim.color.set(colours[n][3])
  }
  card.userData.setIndex(0)
  return card
}
