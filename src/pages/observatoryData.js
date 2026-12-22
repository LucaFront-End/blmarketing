import sample from './restaurantSample.json' with { type: 'json' }

export const restaurants = sample
export const zones = { pilar: 'Pilar', 'san-miguel': 'San Miguel', tigre: 'Tigre' }
export const metrics = {
  menu: ['Carta', 'Menu'],
  book: ['Reservas', 'Bookings'],
  wa: ['WhatsApp', 'WhatsApp'],
  via: ['Reserva directa por WhatsApp', 'Direct booking enquiry via WhatsApp'],
}
export function tally(items) {
  return Object.fromEntries(Object.keys(metrics).map(key => [key, items.filter(row => row[key]).length]))
}
export const csvPath = en => '/recursos/restaurantes-zona-norte-2026-' + (en ? 'en' : 'es') + '.csv'
export function exportRows(en) {
  const cols = Object.keys(metrics)
  const header = en ? ['Date', 'District', 'Location', 'Restaurant', 'Entry URL'] : ['Fecha', 'Partido', 'Localidad', 'Restaurante', 'Página de entrada']
  return [
    [...header, ...cols.map(k => metrics[k][+en]), en ? 'Observation' : 'Observación'],
    ...sample.map(row => ['2026-12-22', zones[row.district], row.locality, row.name, row.url,
      ...cols.map(k => row[k] ? (en ? 'Observed' : 'Observado') : (en ? 'Not verified' : 'Sin verificar')),
      row.note[+en]]),
  ]
}
