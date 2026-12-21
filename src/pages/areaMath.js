// All quantities refer to whole units. A partially filled box still costs a full box.
export function casesNeeded(units, perCase, minimum) {
  if (![units, perCase, minimum].every(n => Number.isSafeInteger(n) && n >= 1)) return null
  const count = Math.max(Math.ceil(units / perCase), minimum)
  const total = count * perCase
  return Number.isSafeInteger(total) ? { count, total, extra: total - units } : null
}

export function dispatch(orders, days, shifts, perShift) {
  if (![orders, days, shifts, perShift].every(n => Number.isSafeInteger(n) && n >= 1)) return null
  const capacity = days * shifts * perShift
  if (!Number.isSafeInteger(capacity)) return null
  const needed = Math.ceil(orders / (days * shifts))
  return { capacity, needed, available: capacity - orders }
}

export function calendarBackwards(date, preparation, promotion) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || ![preparation, promotion].every(n => Number.isInteger(n) && n >= 1 && n <= 365)) return null
  const end = new Date(date + 'T00:00:00Z')
  if (!Number.isFinite(+end) || end.toISOString().slice(0, 10) !== date || end.getUTCFullYear() < 2000) return null
  const before = days => new Date(+end - days * 86400000).toISOString().slice(0, 10)
  return [before(preparation + promotion), before(preparation), date]
}
