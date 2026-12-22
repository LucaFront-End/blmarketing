// Share one progress range between the camera, props, text and chapter controls.
export const clamp = (n) => Math.max(0, Math.min(n, 1))
export function track(top, distance, height, manual = 0) {
  const p = distance > 1 ? clamp(-top / distance) : (manual + 0.5) / 3
  const step = Math.min(2, Math.floor(p * 3))
  const u = clamp(1 - top / Math.max(height, 1))
  return { p, step, beat: p * 3 - step, entry: u * u * (3 - 2 * u) }
}

export const visualProgress = new WeakMap()

// Shoulders lean into a turn. Let go of the camera or computer only
// in the gap between two shots, independently of the speed of scrolling.
export function performanceAt(page, p, calm = false) {
  const s = (start, end) => {
    const u = clamp((p - start) / (end - start))
    return u * u * (3 - 2 * u)
  }
  const wave = Math.sin(Math.PI * p),
    loop = Math.sin(2 * Math.PI * p)
  const pulse = (center, radius) => s(center - radius, center, p) * (1 - s(center, center + radius))
  const tau = 2 * Math.PI
  let bank = 0,
    spin = 0,
    look = 0,
    grip = 1,
    roll = 0
  switch (page) {
    case 'olivos':
    case 'joseCPaz':
      grip = 1 - 0.35 * pulse(0.5, 0.25)
      bank = (page === 'olivos' ? -0.78 : 0.7) * loop
      roll = 0.18 * Math.sin(p * 3 * Math.PI)
      look = -0.56 * wave
      break
    case 'maschwitz':
    case 'acassuso':
    case 'generalPacheco':
      grip = 1 - 0.58 * pulse(0.36, 0.12) - 0.36 * pulse(0.73, 0.14)
      bank = page === 'acassuso' ? 0.76 * loop : -0.72 * wave
      look = (page === 'maschwitz' ? 0.31 : -0.4) * wave
      roll = -0.2 * loop
      break
    case 'villaBallester':
    case 'benavidez':
      bank = 0.7 * loop
      spin = (page === 'benavidez' ? -tau : tau) * s(0.22, 0.61)
      roll = -0.16 * wave
      break
    case 'garin':
    case 'florida':
    case 'donTorcuato':
      grip = 1 - 0.45 * pulse(0.54, 0.21)
      bank = page === 'garin' ? 0.66 * wave : -0.69 * loop
      roll = (page === 'florida' ? -0.12 : 0.23) * loop
      look = -0.45 * wave
      break
    case 'blog':
      bank = -0.84 * loop
      spin = tau * s(0.25, 0.76)
      roll = 0.28 * loop
      look = -0.82 * wave
      break
    case 'budget':
    case 'maps':
      look = -0.45 * wave
      bank = 0.79 * loop
      roll = -0.16 * wave
      break
    case 'tables':
      roll = -0.3 * loop
      look = -0.65 * wave
      bank = 0.84 * wave
      break
    case 'research':
      bank = 0.8 * loop
      look = 0.48 * Math.sin(3 * Math.PI * p)
      roll = -0.22 * wave
      spin = -tau * s(0.27, 0.74)
      break
    case 'healthStudy':
      bank = -0.44 * wave
      look = -0.7 * pulse(0.48, 0.34)
      roll = 0.11 * loop
      grip = 1 - 0.48 * pulse(0.67, 0.14)
      break
    case 'estateStudy':
      bank = 0.69 * wave
      look = -0.43 * loop
      roll = -0.17 * Math.sin(3 * Math.PI * p)
      spin = tau * s(0.26, 0.60)
      break
    case 'buildStudy':
      bank = -0.72 * loop
      look = 0.65 * pulse(0.23, 0.2) - 0.5 * pulse(0.76, 0.22)
      roll = -0.24 * wave
      grip = 1 - 0.60 * pulse(0.33, 0.14)
      break
    case 'observatory':
      bank = -0.77 * loop
      look = -0.52 * wave
      spin = tau * s(0.48, 0.84)
      roll = -0.19 * Math.sin(p * Math.PI * 3)
      break
    case 'measure':
      bank = -0.55 * loop
      look = 0.48 * wave
      roll = 0.13 * loop
      break
    case 'pilar':
      grip = 1 - 0.55 * pulse(0.37, 0.12) - 0.45 * pulse(0.73, 0.13)
      bank = -0.84 * wave
      roll = -0.24 * loop
      look = -0.18 * wave
      break
    case 'sanMiguel':
      bank = 0.83 * loop
      look = -0.58 * pulse(0.5, 0.34)
      roll = 0.21 * wave
      spin = -tau * s(0.19, 0.47)
      break
    case 'gastro':
      bank = -0.62 * loop
      roll = 0.16 * Math.sin(p * 3 * Math.PI)
      look = -0.26 * wave
      break
    case 'mexico':
      grip = 1 - 0.48 * pulse(0.52, 0.24)
      bank = 0.77 * wave
      roll = -0.18 * Math.sin(p * 3 * Math.PI)
      break
    case 'grandBourg':
    case 'escobar':
    case 'shoot':
    case 'film':
      grip = 1 - 0.72 * pulse(0.32, 0.13) - 0.34 * pulse(0.75, 0.1)
      roll = -0.26 * loop
      bank = -wave
      break
    case 'martinez':
    case 'sanIsidro':
    case 'web':
      grip = 1 - 0.64 * pulse(0.67, 0.13)
      roll = 0.15 - 0.29 * wave
      look = -0.26 * wave
      bank = 0.64 * loop
      break
    case 'vicenteLopez':
    case 'social':
      spin = tau * s(0.26, 0.56)
      bank = 0.6 * loop
      look = -0.45 * s(0.5, 0.76)
      break
    case 'services':
      bank = -1.12 * loop
      look = -0.95 * pulse(0.5, 0.24)
      roll = 0.21 * loop
      break
    case 'about':
      bank = -0.63 * wave
      roll = 0.26 * Math.sin(3 * Math.PI * p)
      look = -0.53 * wave
      break
    case 'work':
      bank = wave
      spin = -tau * s(0.29, 0.72)
      break
    case 'meta':
      grip = 0.88 + 0.12 * wave - 0.48 * pulse(0.54, 0.14)
      bank = 0.86 * wave
      roll = -loop * 0.23
      break
    case 'tortuguitas':
    case 'google':
      bank = -0.84 * loop
      roll = 0.39 * loop
      look = -0.77 * wave
      break
    case 'seo':
      bank = 0.5 * loop
      look = -0.7 * s(0.21, 0.62)
      roll = -0.27 * wave
      break
    case 'bellaVista':
      grip = 1 - 0.48 * pulse(0.42, 0.22)
      bank = 0.68 * loop
      roll = 0.15 * wave
      break
    case 'delViso':
      bank = -0.65 * wave
      look = -0.58 * loop
      roll = 0.27 * loop
      break
    case 'sanFernando':
      roll = -0.23 * Math.sin(3 * p * Math.PI)
      bank = 0.58 * loop
      grip = 1 - 0.41 * pulse(0.68, 0.17)
      break
    case 'cho':
      roll = 0.39 * loop
      bank = -loop * 0.41
      spin = tau * s(0.41, 0.78)
      break
    case 'gao':
      bank = wave
      look = -1.2 * s(0.24, 0.88)
      roll = -0.24 * wave
      break
    case 'nordelta':
    case 'vel':
      bank = 0.43 * loop
      look = -0.46 * wave
      roll = 0.12 - 0.29 * s(0.26, 0.69)
      break
    case 'tigre':
    case 'rut':
      bank = Math.sin(p * 3 * Math.PI)
      spin = -tau * s(0.5, 0.85)
      break
    case 'plans':
      bank = -0.73 * loop
      roll = 0.23 * loop
      break
    case 'contenido':
      grip = 1 - 0.59 * pulse(0.37, 0.18) - 0.53 * s(0.76, 0.98)
      roll = -0.33 * loop
      bank = 0.62 * loop
      break
    case 'captacion':
      bank = -1.15 * wave
      spin = tau * s(0.15, 0.48)
      look = -0.55 * p
      break
    case 'escala':
      bank = loop * 0.92
      roll = -0.34 * wave
      spin = tau * s(0.57, 0.9)
      break
    case 'contact':
      bank = -0.45 * wave
      roll = 0.18 * loop
      break
  }
  return calm
    ? { bank: 0, spin: 0, look: look * 0.8, grip: 0.82 + 0.18 * grip, roll: roll * 0.33 }
    : { bank, spin, look, grip, roll }
}
export const props = {
  research: ['satellite','system','rocket'],
  healthStudy: ['system','satellite','star'],
  estateStudy: ['satellite','rocket','system'],
  buildStudy: ['system','cinema','rocket'],
  observatory: ['gao', 'cho', 'satellite'],
  blog: ['cinema', 'satellite', 'rocket'],
  budget: ['rocket', 'system', 'star'],
  maps: ['satellite', 'system', 'star'],
  sanMiguel: ['satellite', 'cho', 'rut'],
  gastro: ['cho', 'gao', 'star'],
  plans: ['cinema', 'rocket', 'system'],
  about: ['cho', 'vel', 'rut'],
  work: ['cho', 'gao', 'vel'],
  services: ['cinema', 'rocket', 'satellite'],
  social: ['cho', 'cinema', 'star'],
  google: ['satellite', 'system', 'satellite'],
  seo: ['satellite', 'system', 'star'],
  captacion: ['rocket', 'vel', 'star'],
  escala: ['satellite', 'system', 'rocket'],
}

// Map a single, constant-resolution drawing surface onto the two artboards.
// The new one approaches from below while the first rolls out above it.
export function camera(from, to, top, height, entry, p, quiet, local, variant) {
  const blend = local ? 1 : entry
  const mix = (a, b) => a + (b - a) * blend
  const a = quiet ? 0 : Math.sin(Math.PI * blend)

  const move = local ? 0 : Math.max(0, height - top)
  const offset = local ? 0 : Math.max(0, top)
  const size = mix(from.width, to.width) * (1 - 0.19 * a)
  const x = mix(from.left + from.width / 2, to.left + to.width / 2)
  const y = mix(from.top + from.height / 2 + move, to.top + to.height / 2 - offset)
  return {
    x: x - size / 2 + variant * a * to.width * 0.12,
    y: y - size / 2 - a * height * 0.13,
    size,
  }
}
