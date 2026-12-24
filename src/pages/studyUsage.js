import { href, publicOrigin, title } from './routes.js'
import { pairedFinding } from './studyFindings.js'

export const districtAnchor = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '-')

// Keep the local sample and the exact source together when a figure is shared.
export function districtCitation(study, district, en) {
  const rows = study.rows.filter(r => r.district === district)
  if (!rows.length) return ''
  const { hits } = pairedFinding(study.id, rows, en)
  const [sector, observation] = {
    observatory: [
      ['páginas de restaurantes', 'acceso a la carta y una vía para reservar'],
      ['restaurant pages', 'a menu and a booking option'],
    ],
    estateStudy: [
      ['páginas de inmobiliarias', 'filtros de búsqueda y una opción para pedir una tasación'],
      ['real estate agency pages', 'search filters and a way to request a valuation'],
    ],
    healthStudy: [
      ['páginas de clínicas y centros de estética', 'una vía para pedir turno y el horario de atención de la sede'],
      ['clinic and beauty centre pages', 'an appointment request option and opening hours'],
    ],
    buildStudy: [
      ['portadas de constructoras y estudios de arquitectura', 'obras o enlaces a proyectos junto con una opción para pedir presupuesto'],
      ['construction and architecture home pages', 'projects or project links alongside an invitation to request a quote'],
    ],
  }[study.id][+en]
  const source = publicOrigin + href(study.id, en) + '#' + districtAnchor(district)
  const finding = en
    ? `On 22 December 2026 the BL Marketing Observatory found ${observation} on ${hits} of the ${rows.length} ${sector} reviewed for ${district} district.`
    : `El 22 de diciembre de 2026, el Observatorio de BL Marketing registró ${observation} en ${hits} de las ${rows.length} ${sector} relevadas para el partido de ${district}.`
  return finding + ' ' + source
}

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
