import { directions, campaignDirections } from './directions.js'
const { PI, sin, cos } = Math
const curve = (a, b, p) => {
  const k = Math.min(1, Math.max(0, (p - a) / (b - a)))
  return k * k * (3 - 2 * k)
}
export function playCase(id, factory, p, quiet, t, pulse, x, y, turn) {
  const { move, path, glow } = directions[id] ?? campaignDirections[id]
  const arc = sin(PI * p),
    wave = sin(2 * PI * p),
    beat = sin(3 * PI * p)
  const go = (a, b) => curve(a, b, p)
  const pop = (a, b) => sin(PI * go(a, b))
  const cam = (i) => path[i] + (path[i + 3] - path[i]) * go(0, 0.5) + (path[i + 6] - path[i + 3]) * go(0.5, 1)
  let lift = 0.1,
    pan = 0,
    air = 0,
    spin = 0,
    tilt = 0.19,
    bank = 0,
    roll = 0,
    zoom = 1.09,
    lean = 0,
    brace = 0
  switch (move) {
    case 'unwrap':
      lift = 0.06 + 0.26 * pop(0.2, 0.68)
      tilt = 0.24 - 0.06 * arc
      spin = -0.23 + 0.45 * arc
      air = 0.29 * pop(0.02, 0.44)
      brace = arc
      bank = -0.33 * wave
      roll = 0.12 * beat
      break
    case 'sonar':
      tilt = 0.4 + 0.07 * beat
      spin = 0.28 * wave
      air = 0.14 + 0.18 * arc
      lift = 0.28 * beat
      lean = 0.12 * wave
      pan = 0.11 * arc
      bank = 0.32 * wave
      brace = 0.72 * arc
      break
    case 'hoist': {
      const up = go(0.24, 0.72) - 0.32 * go(0.72, 0.99)
      spin = 0.5 - 0.71 * go(0, 0.33) + 0.88 * go(0.58, 1)
      tilt = 0.23 - 0.17 * up
      lift = -0.19 + 0.63 * up
      bank = -0.32 * pop(0, 0.33) + 0.23 * pop(0.22, 0.74)
      brace = up
      zoom = 1.11
      pan = 0.045
      break
    }
    case 'stack': {
      const second = pop(0.12, 0.48),
        third = pop(0.48, 0.88)
      lift = 0.32 * (go(0.22, 0.42) + go(0.59, 0.8)) - 0.2
      air = 0.34 * (second + third)
      bank = -0.31 * wave
      lean = 0.15 * beat
      spin = -0.42 + 0.96 * arc
      brace = second + third
      tilt = 0.13
      break
    }
    case 'catch':
      lift = 0.11 + 0.42 * pop(0.25, 0.73)
      air = 0.54 * pop(0.18, 0.68)
      spin = wave * 0.51
      roll = 0.13 * beat
      brace = 0.8 * arc
      break
    case 'serve':
      tilt = 0.36 + 0.4 * arc
      pan = 0.21 * wave
      lift = 0.32 * wave
      spin = 0.54 - 1.34 * go(0.12, 0.87)
      bank = 0.36 * arc
      break
    case 'swirl':
      tilt = 0.33 + 0.17 * wave
      spin = 0.38 * wave
      pan = 0.15 * beat
      lift = 0.1 + 0.28 * beat
      roll = wave * 0.16
      break
    case 'sail':
      tilt = 0.36
      bank = 0.36 * beat
      lift = 0.29 * beat
      spin = 0.38 * cos(PI * p)
      lean = 0.14 * wave
      break
    case 'taste':
      tilt = 0.21
      spin = 0.42 - 0.91 * arc
      pan = -0.34 * arc
      lift = 0.48 * arc
      bank = 0.33 * arc
      zoom = 1.11 - 0.17 * arc
      break
    case 'slice':
      tilt = (id === 'delva' ? 0.63 : 0.4) + arc * 0.2
      spin = -0.64 + 1.45 * p
      bank = 0.32 * wave
      lift = 0.46 * pop(0.11, 0.82)
      brace = 0.74 * arc
      break
    case 'pour':
      tilt = id === 'alma' ? 0.47 + 0.28 * arc : 0.15
      lift = 0.31 * arc
      spin = 0.4 - 0.75 * arc
      lean = -0.1 * wave
      bank = 0.34 * wave
      brace = 0.8 * arc
      break
    case 'twirl':
      spin = -0.48 + PI * 2 * go(0.1, 0.89)
      tilt = 0.12
      lift = 0.37 * arc
      air = 0.24 * arc
      roll = -0.22 * wave
      bank = -0.43 * wave
      break
    case 'thread':
      lean = 0.14 * beat
      lift = 0.34 * beat
      spin = 0.41 * wave
      bank = 0.37 * wave
      pan = 0.23 * arc
      break
    case 'stitch':
      lift = 0.23 * wave
      spin = -0.19 * beat
      tilt = 0.06
      lean = 0.2 * wave
      brace = arc
      roll = -0.13 * beat
      break
    case 'drip':
      lift = 0.32 * go(0.15, 0.5) - 0.29 * go(0.6, 0.9)
      tilt = 0.21
      spin = 0.27 * wave
      bank = 0.31 * arc
      pan = 0.18 * wave
      brace = arc
      break
    case 'brush':
      tilt = 0.08
      spin = -0.4 + 0.75 * p
      lift = 0.22 * beat
      roll = 0.14 * wave
      lean = 0.09 * beat
      break
    case 'grow':
      tilt = 0.2 + 0.37 * arc
      spin = 1.72 * go(0, 0.92) - 0.6
      lift = 0.49 * go(0.18, 0.74) - 0.18
      air = 0.23 * arc
      bank = 0.31 * arc
      brace = arc
      break
    case 'ride':
      spin = 0.27 - 0.73 * arc
      tilt = 0.18
      lift = 0.06 + 0.18 * beat
      bank = -0.49 * arc
      pan = 0.21 * wave
      roll = 0.19 * wave
      break
    case 'haul':
      spin = 0.28 - 0.85 * wave
      lift = 0.39 * arc
      tilt = 0.2 + 0.28 * arc
      bank = -0.34 * beat
      break
    case 'open':
      spin = -0.57 + 1.15 * go(0.12, 0.95)
      lift = 0.27 * wave
      bank = 0.26 * arc
      brace = arc
      tilt = 0.14
      break
    case 'assemble':
      tilt = 0.38 + 0.23 * arc
      spin = -0.65 + 1.56 * p
      lift = 0.11 - 0.29 * arc
      brace = arc
      zoom = 1.16
      bank = -0.29 * wave
      break
    case 'fan':
      tilt = 0.25
      lean = 0.29 * wave
      spin = 0.49 * wave
      lift = 0.32 * arc
      roll = 0.16 * beat
      break
    case 'drop':
      lift = 0.33 - 0.61 * pop(0.23, 0.77)
      air = 0.32 * pop(0.09, 0.43)
      tilt = 0.37
      bank = 0.42 * wave
      brace = pop(0.33, 0.76)
      spin = 0.97 * p
      break
    case 'build':
      spin = -0.58 + 1.37 * p
      tilt = 0.49 - 0.29 * go(0, 0.86)
      lift = 0.36 * go(0.19, 0.8)
      bank = 0.36 * arc
      brace = arc
      break
    case 'fly':
      spin = -0.48 + 0.84 * wave
      tilt = 0.16 + 0.29 * arc
      lean = 0.49 * wave
      air = 0.66 * arc
      pan = 0.22 * arc
      lift = 0.48 * pop(0.03, 0.66)
      bank = -0.58 * wave
      break
    case 'pack':
      spin = 0.42 + 0.98 * wave
      tilt = 0.3 + 0.24 * arc
      lift = 0.41 * wave
      bank = 0.36 * beat
      brace = arc
      break
    case 'unlock':
      spin = 0.1 + 0.34 * wave
      lean = -1.32 * go(0.19, 0.6) + 1.29 * go(0.66, 0.96)
      lift = 0.37 * arc
      bank = 0.41 * wave
      break
    case 'swing':
      spin = 0.64 * beat
      lift = 0.34 * wave
      bank = 0.35 * beat
      lean = -0.15 * beat
      break
    case 'heart': {
      const thump = sin(8 * PI * p)
      tilt = 0.12
      lift = 0.19 * thump
      zoom += 0.13 * thump
      bank = -0.29 * arc
      spin = -0.32 * wave
      brace = 0.6 * arc
      break
    }
  }
  const ease = quiet ? 0.57 : 1
  const rise = lift * ease + pulse * 0.29
  const show = {
    id: 'story-' + id,
    factory,
    open: 1,
    weight: 1,
    lift: rise,
    flash: pulse,
    quiet,
    progress: p,
    turn: (quiet && move === 'twirl' ? 0.16 * wave : spin * ease) + 0.28 * x + turn,
    tilt,
    glow: parseInt(glow, 16),
    pan: pan * ease + (id === 'forklift' ? 0.39 : id === 'charly' ? 0.12 : 0),
    air: air * ease + 0.38 * pulse,
    lean: lean * ease,
    zoom: zoom + 0.14 * pulse,
    brace: brace * ease,
    pop: 0,
  }
  const pose = {
    exhibit: show,
    bank: bank * ease,
    energy: 0.26 + Math.abs(bank) * ease,
    roll: 0.08 + (roll + 0.11 * lift) * ease,
    look: 0.78 + 0.14 * x - 0.17 * wave,
    lookY: 0.16 - 1.29 * rise - 0.51 * show.air + 0.16 * y,
    yaw: 0.53 + 0.12 * x + (0.09 * wave - 0.12 * brace) * ease,
  }
  return {
    pose,
    dx: (cam(0) * ease) / 100,
    dy: (cam(1) * ease) / 100,
    size: quiet ? 0.915 + 0.004 * (cam(2) - 100) : 0.009 * cam(2),
  }
}
