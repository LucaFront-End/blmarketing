function positiveDecimal(value) {
  if (typeof value !== 'string') return null
  const text = value.trim()
  if (!/^\d+(?:[.,]\d+)?$/.test(text)) return null
  const number = Number(text.replace(',', '.'))
  return Number.isFinite(number) && number > 0 ? number : null
}

function ingredientCost(row) {
  const price = positiveDecimal(row?.price)
  const purchased = positiveDecimal(row?.purchased)
  const used = positiveDecimal(row?.used)
  if (price === null || purchased === null || used === null) return null

  // Both quantities use the same unit. A recipe may need several packages.
  const cost = price * used / purchased
  return Number.isFinite(cost) && cost > 0 ? cost : null
}

export function ingredientCosts(rows) {
  const costs = Array.isArray(rows) ? Array.from(rows, ingredientCost) : []
  if (!costs.length || costs.includes(null)) return { costs, total: null }
  const total = costs.reduce((sum, cost) => sum + cost, 0)
  return { costs, total: Number.isFinite(total) ? total : null }
}
