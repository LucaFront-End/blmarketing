import { href, publicOrigin, title } from './routes.js'

export function studyLimits(en) {
  return en
    ? 'Purposive sample from 22 December 2026. Each record describes what we could verify on the linked page that day. An unverified signal does not mean the service is unavailable. We sent no enquiries and did not measure replies, sales or service quality.'
    : 'Muestra intencional del 22 de diciembre de 2026. Cada registro describe lo que pudimos verificar en la página enlazada ese día. La falta de una señal no implica que el negocio carezca del servicio. No enviamos consultas ni medimos respuestas, ventas o calidad de atención.'
}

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
