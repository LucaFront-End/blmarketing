import { clients } from './socialClients.js'
export const shoots = [
  {
    id: 'alma',
    account: 'almadebarriocafe',
    tone: '#ffe0d8',
    copy: [
      'Al levantar el primer bocado de tarta, se ven de cerca las capas de crema y frutillas.',
      'We stayed on the tart as the first forkful lifted away, revealing layers of cream and fresh strawberries.',
    ],
    access: [
      'Un tenedor corta la tarta de frutillas y levanta la primera porción.',
      'A fork lifts the first bite from a strawberry tart.',
    ],
    captions: [
      ['Barista texturizando la leche', 'Barista steaming milk'],
      ['Brunch al aire libre con tostada y jugo de naranja', 'Outdoor brunch with toast and orange juice'],
    ],
  },
  {
    id: 'nazaret',
    account: 'marmolerianazaret',
    tone: '#cfebe3',
    copy: [
      'La cámara sigue el cuarzo de la isla a la mesada y de la mesada a la pared.',
      'We followed the quartz across the island, counter and backsplash in a finished kitchen.',
    ],
    access: [
      'Recorrido por una cocina con isla y mesada de cuarzo claro.',
      'A kitchen tour with a light quartz island and countertop.',
    ],
    captions: [
      ['Isla de cuarzo con frente de madera', 'Quartz island with a wood front'],
      ['Detalle del anafe y la mesada', 'The cooktop and countertop up close'],
    ],
  },
  {
    id: 'malbicho',
    account: 'malbicho.bv',
    tone: '#ffe2b7',
    copy: [
      'En el salón de Malbicho, el equipo prueba el ceviche de mero con camote y plátano frito.',
      'The team presents and tastes the grouper ceviche in the dining room. A close-up reveals the sweet potato and fried plantain.',
    ],
    access: [
      'El equipo presenta el ceviche de mero y prueba un bocado en el salón.',
      'The team introduces and tastes the grouper ceviche.',
    ],
    captions: [
      ['Ceviche de mero servido en la mesa', 'Grouper ceviche at the table'],
      ['Cóctel rojo con menta en la barra', 'Red cocktail with mint at the bar'],
    ],
  },
  {
    id: 'cool',
    account: 'cool.tejidos',
    tone: '#e5e0fa',
    copy: [
      'Filmamos en la fábrica. Con un giro y un corte de edición, la modelo cambia de crudo a tostado.',
      'A turn between the knitting machines takes the outfit from cream to tan. A close-up brings out the knit texture.',
    ],
    access: [
      'La modelo gira entre las máquinas de tejido y cambia de conjunto.',
      'A model turns between knitting machines and changes outfits.',
    ],
    captions: [
      ['Conjunto verde con camisa abierta', 'Green set with an open shirt'],
      ['Camisa y short tejidos en tono tostado', 'Tan knit shirt and shorts'],
    ],
  },
  {
    id: 'forklift',
    account: 'forklift.argentina',
    tone: '#ffdbbd',
    copy: [
      'Para mostrar la escala del autoelevador de siete toneladas, filmamos al equipo junto a la máquina.',
      'The team stands next to the seven-tonne forklift to show its scale before we move in for a closer look at the cab.',
    ],
    access: [
      'El equipo de Forklift presenta un autoelevador Heli con capacidad para siete toneladas.',
      'The Forklift team presents a Heli forklift with a seven-tonne lifting capacity.',
    ],
    captions: [
      ['Perfil de un autoelevador Heli', 'Side view of a Heli forklift'],
      ['Equipos en el patio de Forklift Argentina', 'The fleet at Forklift Argentina'],
    ],
  },
  {
    id: 'varvarco',
    account: 'varvarcosanmiguel',
    tone: '#fae9bb',
    copy: [
      'Se rompe el precinto. La cámara, justo arriba de la caja, revela la picada completa.',
      'The reel starts with the seal breaking. An overhead shot reveals the full spread before we move in on the details.',
    ],
    access: [
      'Apertura de la caja y toma cenital de la picada de Varvarco.',
      'Unboxing the Varvarco platter, seen from above.',
    ],
    captions: [
      ['Vaso de Varvarco junto a las papas', 'Varvarco glass with fries'],
      ['Tabla de fiambres, quesos, papas y salsas', 'Sharing board with cold cuts, cheeses, fries and dips'],
    ],
  },
  {
    id: 'calafate',
    account: 'viviendaselcalafate.com.ar',
    tone: '#cedffa',
    copy: [
      'Del plano aéreo de la casa en Francisco Álvarez al detalle del ladrillo junto a la entrada.',
      'An aerial view of the house in Francisco Álvarez gives way to a close-up of the brickwork at the entrance.',
    ],
    access: [
      'Vista aérea y recorrido por el exterior de una casa de ladrillo en Francisco Álvarez.',
      'Aerial and ground-level views of a brick house in Francisco Álvarez.',
    ],
    captions: [
      ['Vista del frente de la vivienda', 'Front of the house'],
      ['Galería y ladrillo visto en la entrada', 'Covered entrance and exposed brickwork'],
    ],
  },
  {
    id: 'gaori',
    account: 'gaori.sushi',
    tone: '#ffdbc3',
    detail: 'gao',
    posts: [
      [549, 163, 265, 260],
      [3, 869, 266, 278],
    ],
    copy: [
      'De la caja completa al detalle de cada roll. Campaña de Sushi Day con promoción finalizada.',
      'For Sushi Day, we alternated open boxes with close-ups of the rolls. This promotion has ended.',
    ],
    access: [
      'Reel de archivo de Sushi Day con cajas de sushi. Promoción finalizada.',
      'Archived Sushi Day reel featuring sushi boxes. Offer ended.',
    ],
    captions: [
      ['Selección de rolls publicada por Gaori', 'Roll selection from Gaori’s feed'],
      ['Rolls de salmón y palta publicados por Gaori', 'Salmon and avocado rolls from Gaori’s feed'],
    ],
  },
  {
    id: 'tarento',
    account: 'heladeriatarentosm',
    tone: '#cbf0e5',
    copy: [
      'La cuchara repite el mismo gesto. Con cada corte cambia el sabor y se ve cómo se pliega el helado.',
      'The scoop makes the same move in every shot. Each cut reveals a new flavour and a different texture.',
    ],
    access: [
      'Una cuchara recorre los distintos sabores de Heladería Tarento en primer plano.',
      'Close-ups of a spoon scooping different flavours at Heladería Tarento.',
    ],
    captions: [
      ['Cucurucho de helado frente al follaje', 'Ice cream cone against green foliage'],
      ['Pote con tres sabores en el mostrador', 'Three flavours in a tub at the counter'],
    ],
  },
].map((item) => ({
  ...item,
  brand: clients.find((c) => c.account === item.account),
  base: '/assets/rodajes/' + item.id,
}))

// A small dead band avoids jitter when a phone's address bar changes height.
export function activeShoot(travel, span, previous) {
  if (span <= 0) return 0
  const position = Math.max(0, Math.min(1, travel / span)) * (shoots.length - 1)
  if (Number.isInteger(previous) && Math.abs(position - previous) < 0.54) return previous
  return Math.round(position)
}

export function inView(fraction, visible) {
  return fraction >= (visible ? 0.21 : 0.46)
}
