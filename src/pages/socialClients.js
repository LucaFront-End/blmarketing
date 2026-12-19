export const sectors = {
  table: ['Gastronomía', 'Food & drink'],
  shop: ['Moda y comercio', 'Fashion & retail'],
  care: ['Salud y belleza', 'Health & beauty'],
  build: ['Obra e industria', 'Construction & industry'],
  service: ['Servicios', 'Services'],
}

// Public credits only. An empty account means the brand can be credited
// without sending a visitor to an unrelated business with a similar name.
const brands = [
  ['Yestravel', 'service', 'Turismo', 'Travel', 'yestravel.uy'],
  ['Laura Ybarra', 'care', 'Estética', 'Beauty', 'esteticalauraybarraok'],
  ['NRG', 'care', 'Belleza', 'Beauty'],
  ['Valencio Noche', 'shop', 'Vestidos de fiesta', 'Evening wear'],
  ['Valencio Atelier', 'shop', 'Atelier', 'Atelier'],
  ['La Estación', 'table', 'Bodegón', 'Argentine restaurant'],
  ['El Navegante', 'table', 'Bodegón y parrilla', 'Argentine grill', 'bodegonparrillavitodumas'],
  ['Lo de Charly', 'table', 'Restaurante', 'Restaurant', 'lodecharlyrestaurante'],
  ['Malbicho', 'table', 'Restaurante', 'Restaurant', 'malbicho.bv'],
  ['Envíos Flex', 'service', 'Envíos', 'Delivery'],
  ['Miguel · RE/MAX', 'service', 'Agente inmobiliario', 'Real estate agent'],
  ['Marmolería San José', 'build', 'Marmolería', 'Stonework', 'marmoleria_san_jose_nueva'],
  ['Tredici', 'table', 'Restaurante', 'Restaurant', 'trediciresto'],
  ['Alma de Barrio', 'table', 'Café y brunch', 'Café & brunch', 'almadebarriocafe'],
  ['Distrito HG', 'table', 'Hamburguesería', 'Burger restaurant', 'hamburguesasgigantesdistrito'],
  ['Pitburger', 'table', 'Hamburguesería', 'Burger restaurant'],
  ['Gaori Sushi', 'table', 'Cocina japonesa', 'Japanese cuisine', 'gaori.sushi'],
  ['Bee Nature Market', 'shop', 'Dietética', 'Health food shop', 'beenaturemarket'],
  [
    'Forklift Argentina',
    'build',
    'Maquinarias y autoelevadores',
    'Machinery & forklifts',
    'forklift.argentina',
  ],
  ['Heladería Tarento', 'table', 'Helados', 'Ice cream', 'heladeriatarentosm'],
  ['Galería Vía Trillini', 'shop', 'Galería comercial', 'Shopping arcade', 'viatrillini'],
  ['Varvarco', 'table', 'Picadas en pan de campo', 'Sharing platters', 'varvarcosanmiguel'],
  ['Susana Gatti', 'shop', 'Indumentaria', 'Womenswear', 'gatti_susana'],
  ['Ecogom', 'build', 'Pisos deportivos', 'Sports flooring', 'ecogompisos'],
  ['Fiambres González', 'shop', 'Fiambres', 'Deli meats'],
  ['Distribuidora Vespucio', 'shop', 'Alimentos al por mayor', 'Wholesale food', 'distribuidoravespucio'],
  ['El Vidriero 2006', 'build', 'Vidrios y cerramientos', 'Glass & glazing', 'vidriosblindex'],
  [
    'Viviendas El Calafate',
    'build',
    'Construcción de viviendas',
    'Homebuilding',
    'viviendaselcalafate.com.ar',
    'facebook',
  ],
  ['Logística Flex', 'service', 'Logística', 'Logistics'],
  ['Centro Lo de Lourdes', 'care', 'Consultorios', 'Therapy centre', 'lodelourdes.consultorios'],
  ['Casa Nazaret', 'build', 'Marmolería', 'Stonework', 'marmolerianazaret'],
  ['Consultorios Loyola', 'care', 'Psicología', 'Psychology', 'consultoriospsicologicos'],
  ['Cardios', 'care', 'Salud', 'Healthcare', 'cardios_consultorio'],
  ['Pizzería Delva', 'table', 'Pizzería', 'Pizzeria', 'pizzeriadelva'],
  ['Cool Tejidos', 'shop', 'Tejidos de fábrica', 'Knitwear', 'cool.tejidos'],
]

const plain = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
export const clients = brands
  .map(([name, group, es, en, account, network = 'instagram']) => ({
    name,
    group,
    role: [es, en],
    account,
    network,
    url: account ? 'https://www.' + network + '.com/' + account + '/' : null,
    keywords: [
      name,
      account,
      es,
      en,
      sectors[group].join(' '),
      es + ' ' + name.replace(/^Casa /, ''),
      name === 'Forklift Argentina' ? 'Maquinarias Forklift' : '',
    ]
      .map((s) => plain(s || ''))
      .join(' '),
  }))
  .sort((a, b) => (plain(a.name) < plain(b.name) ? -1 : 1))

export function filterClients(group, query) {
  const tokens = query.split(/\s+/).map(plain).filter(Boolean)
  return clients.filter(
    (brand) => (!group || group === brand.group) && tokens.every((token) => brand.keywords.includes(token)),
  )
}
