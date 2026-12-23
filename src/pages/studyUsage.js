import { href, publicOrigin, title } from './routes.js'

// Keep a stable target for the December edition in both languages.
export function studyUsage(en) {
  const id = en ? 'data-use-2026-12' : 'uso-de-datos-2026-12'
  return {
    id,
    path: href('research', en) + '#' + id,
    name: en ? 'BL Observatory data use · December 2026' : 'Uso de datos del Observatorio BL · Diciembre de 2026',
  }
}

export function studyCitation(study, en) {
  const date = en ? '22 December 2026' : '22 de diciembre de 2026'
  const sample = study.rows.length + (en ? ' pages reviewed' : ' páginas relevadas')
  const publisher = en ? 'BL Marketing Observatory' : 'Observatorio de BL Marketing'
  return [publisher, title(study.id, en).split(' | ')[0], date, sample].join(' · ') + '. ' + publicOrigin + href(study.id, en)
}
