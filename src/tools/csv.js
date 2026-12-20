// Excel in Spanish locales typically uses ; because commas delimit decimals.
export function csv(rows, en) {
  const escape = (value) => '"' + String(value).replaceAll('"', '""') + '"'
  return '\uFEFF' + rows.map((row) => row.map(escape).join(en ? ',' : ';')).join('\r\n') + '\r\n'
}
