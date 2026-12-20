// Keep regional terms in the search index, separate from the public page titles.
const aliases = {
  reorderPoint: 'reposición reabastecimiento inventario existencias resurtido stock seguridad',
  inventoryTurns: 'inventarios stock existencias',
  kitchenYield: 'desperdicio rendimiento alimentos',
  cakePrice: 'pastelería tortas pasteles repostería',
  dishPrice: 'recetas escandallo costos comida costeo platillo',
  deliveryMargin: 'uber eats pedidos ya reparto domicilio',
  marketplace: 'mercado libre mercadolibre ecommerce amazon',
  wholesalePrice: 'mayoreo minorista menudeo',
  paymentFee: 'mercado pago mercadopago comisiones cobros',
  installments: 'msi meses sin intereses financiación',
  averageOrder: 'ticket medio cross selling',
  reverseDiscount: 'descuentos sucesivos',
  salesFollowup: 'crm seguimiento clientes contactos',
  promoPacks: 'promociones dos por uno tres por dos',
  freelanceRate: 'precio hora freelancer honorarios',
  qrWa: 'wsp wa whatsapp código qr',
  waLink: 'wa wsp whatsapp enlace',
  menuSign: 'carta menú restaurante restaurant',
  vcard: 'vcf tarjeta contacto digital',
  miniBio: 'links enlace biografía',
  socialCount: 'contador palabras letras instagram',
  igBreaks: 'separador párrafos saltos línea instagram',
  productSchema: 'datos estructurados schema json ld',
  cleanLinks: 'quitar parámetros utm',
  instaFit: 'redimensionar fotos instagram adaptar imagen',
  landingAudit: 'checklist revisión landing página destino',
  churn: 'cancelaciones deserción abandono retención',
}

const tokenize = (text) =>
  text.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || []
const ignore = new Set('de del a el la los las y en con para un una por al mi como the a an for and to of in with'.split(' '))
export function searchTools(items, query, en, extra = () => '') {
  const terms = tokenize(query).filter((w) => !ignore.has(w))
  const ids = Object.keys(items)
  if (!terms.length) return ids
  const matches = []
  for (const id of ids) {
    const item = items[id]
    const title = tokenize(item.short[+en] + ' ' + item.title[+en])
    const words = tokenize([item.description[+en], extra(id), en ? '' : aliases[id]].join(' '))
    let score = 0
    for (const term of terms) {
      const prefix = (w) => w.startsWith(term)
      if (title.includes(term)) score += 4
      else if (title.some(prefix)) score += 3
      else if (words.some(prefix)) score++
      else { score = 0; break }
    }
    if (score) matches.push({ id, score })
  }
  return matches.sort((a, b) => b.score - a.score).map(({ id }) => id)
}
