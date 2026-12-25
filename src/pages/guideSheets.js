import { geoCheck } from './geoGuide.js'

// All formulas are fixed arithmetic on local cells. No user input is interpolated.
function orders(en) {
  return [
    en
      ? ['Area', 'Channel', 'Price', 'Food and packaging', 'Channel or payment fee', 'Delivery covered', 'Ads per order', 'Contribution per order', 'Delivered orders', 'Shift contribution']
      : ['Zona', 'Canal', 'Precio', 'Comida y envase', 'Comisión o cobro', 'Envío absorbido', 'Pauta por pedido', 'Aporte por pedido', 'Entregas', 'Aporte del turno'],
    [en ? 'Nearby' : 'Cerca', 'App', 12000, 5000, 3000, 0, 0, '=C2-D2-E2-F2-G2', 10, '=H2*I2'],
    [en ? 'Nearby' : 'Cerca', 'WhatsApp', 12000, 5000, 500, 1500, 0, '=C3-D3-E3-F3-G3', 8, '=H3*I3'],
    [en ? 'Further' : 'Lejos', 'App', 12000, 5000, 3000, 0, 0, '=C4-D4-E4-F4-G4', 10, '=H4*I4'],
    [en ? 'Further' : 'Lejos', 'WhatsApp', 12000, 5000, 500, 3200, 0, '=C5-D5-E5-F5-G5', 8, '=H5*I5'],
  ]
}
function ads(en) {
  return [
    en
      ? ['Ad', 'Spend', 'Unique chats', 'Paid orders', 'Cancelled or returned', 'Net orders', 'Contribution per sale before ads', 'Other costs of returns', 'Contribution after ads']
      : ['Anuncio', 'Inversión', 'Chats únicos', 'Pedidos pagos', 'Cancelados o devueltos', 'Compras netas', 'Aporte por venta antes de pauta', 'Otros costos de devolución', 'Aporte después de pauta'],
    ['A', 60000, 60, 6, 0, '=D2-E2', 10000, 0, '=F2*G2-B2-H2'],
    ['B', 60000, 30, 9, 0, '=D3-E3', 10000, 0, '=F3*G3-B3-H3'],
  ]
}

export function geoSample(en) {
  const questions = geoCheck[en ? 'en' : 'es'].sections[0].items
  return questions.map(question => ({ question, area: 'Benavídez' }))
}

// Each pair changes only the search platform. Leave observations blank until
// the reader checks the actual answer, including whether a source links back.
export function geoRound(need, place, en) {
  const clean = text => text.trim().replace(/\s+/g, ' ').replace(/[.,;?!]+$/, '').trim()
  const task = clean(need), area = clean(place)
  if (!task || !area) return []
  const questions = en ? [
    `Who can I hire in ${area} to ${task}?`,
    `I need to ${task} in ${area}. Which two providers would you compare and how do their services differ?`,
    `I need to ${task} in ${area}. Who can show similar work? Link to the original examples.`,
  ] : [
    `¿A quién puedo contratar en ${area} para ${task}?`,
    `Necesito ${task} en ${area}. ¿Qué dos opciones compararías y qué incluye cada una?`,
    `Quiero ${task} en ${area}. ¿Quién tiene experiencia en trabajos similares? Pasame enlaces a ejemplos originales.`,
  ]
  return questions.flatMap(question => ['ChatGPT', en ? 'Google AI Mode' : 'Google Modo IA']
    .map(platform => ({ question, area, platform })))
}

export function addGeoRound(rows, round, en) {
  const initial = JSON.stringify(rows) === JSON.stringify(geoSample(en))
  const previous = initial ? [] : rows
  const key = row => [row.question, row.platform].map(s => s?.toLowerCase().trim()).join('\n')
  const keys = new Set(previous.map(key))
  const additions = round.filter(row => !keys.has(key(row)))
  if (!additions.length) return { rows, added: 0 }
  return { rows: [...previous, ...additions], index: previous.length, added: additions.length }
}

export function geoByPlatform(rows) {
  const groups = new Map()
  for (const row of rows) {
    const platform = row.platform?.trim().replace(/\s+/g, ' ') || ''
    const key = platform.toLowerCase()
    if (!groups.has(key)) groups.set(key, { platform, entries: [] })
    groups.get(key).entries.push(row)
  }
  return Array.from(groups.values(), ({ platform, entries }) => ({
    platform, total: entries.length, ...geoSummary(entries),
  }))
}

// Only compare the addresses supplied by the reader. A hostname match alone
// cannot establish who owns a page or whether it supports the claim.
function sourceHost(input) {
  const value = input.trim()
  if (!value || /[\s\\]/.test(value)) return ''
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value)
    if (url.username || url.password) return ''
    const host = url.hostname.replace(/^www\./, '').replace(/\.$/, '')
    return host.includes('.') && !host.split('.').includes('') ? host : ''
  } catch {
    return ''
  }
}

export function compareSource(site, source) {
  if (!site.trim() || !source.trim()) return null
  const own = sourceHost(site)
  const cited = sourceHost(source)
  if (!own || !cited) return 'invalid'
  if (own === cited) return 'same'
  return cited.endsWith('.' + own) ? 'subdomain' : 'other'
}

export function geoSummary(rows) {
  const answered = value => value === 'yes' || value === 'no'
  const checked = rows.filter(row => answered(row.mention) && answered(row.citation))
  const share = key => checked.length
    ? checked.filter(row => row[key] === 'yes').length / checked.length
    : null
  return { reviewed: checked.length, mentions: share('mention'), citations: share('citation') }
}

// Keep input literal when opened in a spreadsheet. The shared CSV writer
// handles field boundaries, including quotes, delimiters and newlines.
function literal(value = '') {
  return /^[\s\p{Cc}\p{Cf}]*[=+@\-＝＋＠－]/u.test(value) || /^[\t\r\n]/.test(value)
    ? "'" + value
    : value
}

export function geoSheet(rows, en) {
  const flag = value => value === 'yes' ? (en ? 'Yes' : 'Sí') : value === 'no' ? 'No' : ''
  return [
    en
      ? ['Date', 'Platform', 'Question', 'Locality', 'Brand mentioned', 'Verified link to domain', 'Source URL', 'Accuracy']
      : ['Fecha', 'Plataforma', 'Pregunta', 'Localidad', 'Mención de marca', 'Enlace verificado al dominio', 'URL de la fuente', 'Exactitud'],
    ...rows.map(row => [
      literal(row.date), literal(row.platform), literal(row.question), literal(row.area),
      flag(row.mention), flag(row.citation), literal(row.url), literal(row.accuracy),
    ]),
  ]
}

export const guideSheets = {
  delivery: { slug: ['delivery-por-zona', 'delivery-by-area'], rows: [orders(false), orders(true)] },
  chatSales: { slug: ['ventas-whatsapp-por-anuncio', 'whatsapp-sales-by-ad'], rows: [ads(false), ads(true)] },
  geoCheck: {
    slug: ['menciones-y-citas-ia', 'ai-mentions-and-citations'],
    rows: [false, true].map(en => geoSheet(geoSample(en), en)),
  },
}

export function directDifference(courier, ads) {
  return 3000 - 500 - courier - ads
}
