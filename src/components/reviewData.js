// Each postcard carries a BL tip until an approved quote [es, en] and signature are available.
export const reviews = [
  {
    area: ['Redes sociales', 'Social media'],
    icon: 'chat',
    tip: [
      '¿Qué te preguntan siempre por WhatsApp? Respondelo en un reel y fijalo en tu perfil.',
      'What do people keep asking on WhatsApp? Answer it in a reel and pin it to your profile.',
    ],
    quote: null,
    signature: null,
  },
  {
    area: ['Producción audiovisual', 'Video production'],
    icon: 'video',
    tip: [
      'Filmá la misma acción de lejos y de cerca. En la edición, cambiá de plano a mitad del movimiento.',
      'Film a wide shot and a close-up of the same action. Cut between them in the middle of the movement.',
    ],
    quote: null,
    signature: null,
  },
  {
    area: ['Meta Ads', 'Meta Ads'],
    icon: 'target',
    tip: [
      'Probá dos comienzos para el mismo anuncio. ¿Cuál trae más consultas que terminan en pedidos?',
      'Try two openings for the same ad. Which one brings in more enquiries that lead to orders?',
    ],
    quote: null,
    signature: null,
  },
  {
    area: ['Diseño web', 'Web design'],
    icon: 'world',
    tip: [
      'Pasale tu web a alguien que no la conozca. ¿Puede pedir un presupuesto desde el celu sin tu ayuda?',
      'Ask someone to try your site for the first time. Can they request a quote on their phone unaided?',
    ],
    quote: null,
    signature: null,
  },
  {
    area: ['Google Ads', 'Google Ads'],
    icon: 'report',
    tip: [
      'Si alguien busca un servicio concreto, llevá el anuncio directo a la página de ese servicio.',
      'When someone searches for a specific service, send them straight to its page from your ad.',
    ],
    quote: null,
    signature: null,
  },
  {
    area: ['SEO y GEO', 'SEO and GEO'],
    icon: 'orbit',
    tip: [
      '¿Hasta dónde hacés entregas? Escribí en tu web qué zonas cubrís y cuánto tarda cada envío.',
      'Where do you deliver? List the areas you cover on your site and include delivery times for each.',
    ],
    quote: null,
    signature: null,
  },
]

export function reviewCopy(item, locale) {
  const live = Boolean(item.quote?.[locale]?.trim() && item.signature?.trim())
  return { live, body: live ? item.quote[locale] : item.tip[locale], by: live ? item.signature : null }
}
