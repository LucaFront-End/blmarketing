// Row indices in templates.report.rows. Only edit the measured inputs.
export const inputs = [2, 3, 4, 5, 7]
export const months = [2, 3]

export function calculateReport(sheet, edits, en) {
  const t = (es, english) => en ? english : es
  const rows = sheet.map(row => row.slice())
  const amounts = []
  const missing = t('Sin dato', 'Unavailable')
  const money = n => 'ARS ' + n.toLocaleString(en ? 'en-US' : 'es-AR', { maximumFractionDigits: 2 })
  for (const col of months) {
    const error = text => ({ error: rows[0][col] + ' · ' + text })
    for (const i of inputs) {
      const raw = (edits[i + '-' + col] ?? rows[i][col]).trim()
      const valid = i === 2 ? /^\d{1,12}([,.]\d{1,2})?$/ : /^\d{1,8}$/
      if (!valid.test(raw)) return error(rows[i][0] + ' · ' + (i === 2
        ? t('Ingresá un monto positivo o cero, sin separador de miles.', 'Enter zero or a positive amount without thousands separators.')
        : t('Ingresá un número entero desde cero.', 'Enter a non-negative whole number.')))
      rows[i][col] = raw.replace(/[,.]/, en ? '.' : ',')
    }
    const [spend, booked, cancelled, missed, diners] =
      inputs.map(i => Number(rows[i][col].replace(',', '.')))
    const seated = booked - cancelled - missed
    if (seated < 0) return error(t('Las bajas superan las reservas confirmadas.', 'Cancellations and no-shows exceed bookings.'))
    if (diners < seated || (!seated && diners)) return error(t(
      'Revisá los comensales. Contá al menos una persona por grupo presente y ninguna si nadie asistió.',
      'Count at least one diner per seated group and zero if nobody attended.',
    ))
    rows[6][col] = String(seated)
    for (const [i, count] of [[8, booked], [9, seated], [10, diners]]) {
      rows[i][col] = count
        ? (spend / count).toFixed(2).replace(/\.00$/, '').replace('.', en ? '.' : ',')
        : missing
    }
    amounts.push({ spend, seated, booked, diners, cost: diners ? spend / diners : null })
  }
  const [a, b] = amounts
  const cost = m => m.cost === null ? missing : money(m.cost)
  const change = a.cost > 0 && b.cost !== null ? ((b.cost - a.cost) / a.cost) * 100 : null
  const pct = change === null ? '' : ' (' + (change > 0 ? '+' : '') +
    change.toLocaleString(en ? 'en-US' : 'es-AR', { maximumFractionDigits: 1 }) + '%)'
  const summary = t(
    'En cuatro miércoles comparables, la inversión en pauta pasó de ' + money(a.spend) + ' a ' + money(b.spend) +
    '. Este mes asistieron ' + b.seated + ' de ' + b.booked + ' grupos con reserva. El total de comensales con reserva pasó de ' + a.diners + ' a ' + b.diners + '.',
    'Across four comparable Wednesdays, ad spend went from ' + money(a.spend) + ' to ' + money(b.spend) +
    '. This month ' + b.seated + ' of ' + b.booked + ' booked groups attended. The number of diners with bookings went from ' + a.diners + ' to ' + b.diners + '.',
  )
  const comparison = t('Costo por comensal', 'Cost per diner') + ' · ' + cost(a) + ' → ' + cost(b) + pct
  return { rows, summary, comparison }
}
