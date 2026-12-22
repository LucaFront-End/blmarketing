// The four projects share one flight pose. Each has room to read any
// overflow, followed by half a step on each side of the next handoff.
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x))

export function projectTrack(height, count, extra) {
  const step = Math.round(clamp(height * 0.92, 480, 1120)) + extra
  return { step, count, hold: step * (count - 1) }
}

export function projectAnchor(point, index) {
  const step = clamp(index, 0, point.count - 1)
  return point.at + point.step * step + (point.introOnly && step > 0 ? point.extra : 0)
}

export function projectAt(point, y, previous = -1) {
  const { at, step, count, hold } = point
  const intro = point.introOnly ? point.extra : 0
  const extra = point.extra - intro
  const x = clamp(y - at - intro, 0, hold + extra)
  const halfGap = (step - extra) / 2
  const raw = (x + halfGap) / step
  // A few pixels of hysteresis keep trackpad momentum from firing two
  // consecutive handoffs in opposite directions at a boundary.
  const deadZone = Math.min(14, halfGap * 0.045) / step
  const index =
    previous >= 0 && previous < count && raw >= previous - deadZone && raw < previous + 1 + deadZone
      ? previous
      : clamp(Math.floor(raw), 0, count - 1)
  const start = Math.max(0, index * step - halfGap)
  const end = Math.min(hold + extra, (index + 1) * step - halfGap)
  return {
    index,
    progress: clamp((x - start) / Math.max(1, end - start), 0, 1),
    shift: point.introOnly ? clamp(y - at, 0, intro) : clamp(x - index * step, 0, extra),
  }
}
