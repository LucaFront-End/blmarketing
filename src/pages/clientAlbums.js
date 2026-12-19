import { clients } from './socialClients.js'
import { shoots } from './shoots.js'

// Only labels and file stems are imported. The dialog requests media on demand.
const ecogom = {
  id: 'ecogom',
  account: 'ecogompisos',
  tone: '#d5f2c0',
  copy: [
    'Con la cámara a ras del piso se ve el impacto de las sogas sobre las baldosas de caucho.',
    'We took the camera down to floor level to show how the rubber tiles react to each strike of the ropes.',
  ],
  access: [
    'Entrenamiento con pesas y sogas sobre las baldosas de Ecogom y el césped sintético.',
    'A workout with weights and battle ropes on Ecogom tiles and synthetic turf.',
  ],
  captions: [
    ['Mancuernas sobre el piso de caucho', 'Dumbbells on rubber tiles'],
    ['Encuentro entre el caucho y el césped sintético', 'Where the rubber meets the synthetic turf'],
  ],
}
const directory = [
  {
    id: 'delva',
    client: 'Pizzería Delva',
    tone: '#ffe2cf',
    access: [
      'El primer corte de la pizza en la mesa, junto a una copa de cerveza.',
      'Cutting into a slice of pizza with a beer at the table.',
    ],
    captions: [
      ['Muzzarella, aceitunas y cerveza', 'Mozzarella, olives and beer'],
      ['Pizza napolitana con aceitunas negras', 'Napolitana pizza with black olives'],
    ],
  },
  {
    id: 'navegante',
    client: 'El Navegante',
    tone: '#f1e6c9',
    access: [
      'La milanesa XXL llega a la mesa sobre una tabla de madera.',
      'An oversized milanesa arrives at the table on a wooden board.',
    ],
    captions: [
      ['Cazuela con queso fundido y morrón', 'Melted cheese and bell pepper casserole'],
      ['Sándwich con huevo y papas fritas', 'Sandwich with egg and fries'],
    ],
  },
  {
    id: 'charly',
    client: 'Lo de Charly',
    tone: '#c9eae0',
    access: [
      'Primer corte del canelón negro de trucha con crema de puerros.',
      'The first cut into black trout cannelloni with leek cream.',
    ],
    captions: [
      ['Relleno de trucha en primer plano', 'Close-up of the trout filling'],
      ['Copa de frutas con frutilla y banana', 'Strawberry and banana fruit cup'],
    ],
  },
  {
    id: 'estacion',
    client: 'La Estación',
    tone: '#d6e9ff',
    access: [
      'Desde la fachada del bodegón hasta el arroz negro con mariscos.',
      'From the restaurant entrance to a plate of black rice with seafood.',
    ],
    captions: [
      ['Vegetales en un plato de cerámica turquesa', 'Vegetables on a turquoise plate'],
      ['Arroz negro con mariscos y copas de vino', 'Black rice with seafood and wine'],
    ],
  },
  {
    id: 'pitburger',
    client: 'Pitburger',
    tone: '#ffe0c1',
    access: [
      'De la plancha a la bandeja de hamburguesa con papas.',
      'From the griddle to a tray of burgers and fries.',
    ],
    captions: [
      ['Sándwiches frente a la mascota del local', 'Sandwiches in front of the mascot'],
      ['Hamburguesa de varios pisos con papas', 'Stacked burger with fries'],
    ],
  },
  {
    id: 'tredici',
    client: 'Tredici',
    tone: '#ebe6ff',
    access: [
      'La entrada de Tredici y una selección de sus platos.',
      'The entrance to Tredici and a selection of dishes.',
    ],
    captions: [
      ['Pollo con hierbas, papas y aceitunas', 'Chicken with herbs, potatoes and olives'],
      ['Pasta rellena y copa de vino', 'Stuffed pasta with a glass of wine'],
    ],
  },
  {
    id: 'distrito',
    client: 'Distrito HG',
    tone: '#ffe2ce',
    access: [
      'El armado de una hamburguesa con queso y panceta, capa por capa.',
      'Assembling a bacon cheeseburger one layer at a time.',
    ],
    captions: [
      ['El equipo presenta el sándwich terminado', 'A team member presents the finished sandwich'],
      ['Cono de papas fritas en la mano', 'A handful of fries in a paper cone'],
    ],
  },
  {
    id: 'atelier',
    client: 'Valencio Atelier',
    tone: '#f2e3f9',
    access: [
      'Blusa calada y short negro en movimiento frente al local.',
      'A black openwork blouse and matching shorts outside the store.',
    ],
    captions: [
      ['Conjunto negro en la mesa exterior', 'Black set at an outdoor table'],
      ['Dos looks en blanco y negro', 'Two black and white looks'],
    ],
  },
  {
    id: 'valencio',
    client: 'Valencio Noche',
    tone: '#e8e1ff',
    access: [
      'Un vestido azul y otro bordó en la vereda arbolada.',
      'A navy dress and a burgundy one on a tree-lined street.',
    ],
    captions: [
      ['Vestido largo negro con tajo', 'Long black dress with a slit'],
      ['Vestido corto bordó de un hombro', 'Short burgundy one-shoulder dress'],
    ],
  },
  {
    id: 'gatti',
    client: 'Susana Gatti',
    tone: '#ffe1e6',
    access: [
      'Dos looks en el local, un conjunto negro y un vestido estampado.',
      'Two in-store looks, a black outfit and a printed dress.',
    ],
    captions: [
      ['Conjunto blanco en estudio', 'White outfit in the studio'],
      ['Conjunto rosa con bordados', 'Pink embroidered outfit'],
    ],
  },
  {
    id: 'trillini',
    client: 'Galería Vía Trillini',
    tone: '#d2f2ec',
    access: [
      'Recorrido por la colección de gorras de Bondi en Vía Trillini.',
      'A tour of the caps at Bondi in Vía Trillini.',
    ],
    captions: [
      ['Vidriera del local de gorras', 'Cap shop window display'],
      ['Bicicleta con flores en el pasillo', 'Bicycle with flowers in the arcade'],
    ],
  },
  {
    id: 'vespucio',
    client: 'Distribuidora Vespucio',
    tone: '#e8f2c9',
    permalink: 'https://www.instagram.com/distribuidoravespucio/reel/DQCTZ3XjQKk/',
    access: ['El reparto de Vespucio en su reel de Instagram.', 'Vespucio’s delivery reel on Instagram.'],
    captions: [
      ['Catálogo de Vespucio · Línea Barraza', 'Vespucio catalogue · Barraza range'],
      ['Catálogo de Vespucio · Cremosos y muzzarellas', 'Vespucio catalogue · Soft cheeses and mozzarella'],
    ],
  },
  {
    id: 'logistica',
    client: 'Logística Flex',
    tone: '#d5eefb',
    silent: true,
    access: [
      'Del furgón de reparto a los paquetes y el autoelevador del depósito.',
      'From the delivery van to the packages and forklift in the warehouse.',
    ],
    captions: [
      ['Paquetes junto al utilitario', 'Packages beside the van'],
      ['Furgón frente al depósito', 'Van outside the warehouse'],
    ],
  },
  {
    id: 'lourdes',
    client: 'Centro Lo de Lourdes',
    tone: '#ffebc6',
    silent: true,
    access: [
      'Un recorrido por la sala de juegos y el jardín del centro.',
      'A tour of the centre’s playroom and garden.',
    ],
    captions: [
      ['Entrada con canteros de ladrillo', 'Entrance with brick planters'],
      ['Tobogán en el jardín', 'Slide in the garden'],
    ],
  },
  {
    id: 'loyola',
    client: 'Consultorios Loyola',
    tone: '#dbe8ff',
    silent: true,
    access: [
      'Desde el portón hasta el consultorio en la sede de Grand Bourg.',
      'From the gate to the consulting room in Grand Bourg.',
    ],
    captions: [
      ['Frente y patio de acceso', 'Building front and courtyard'],
      ['Sala de espera', 'Waiting room'],
    ],
  },
  {
    id: 'nrg',
    client: 'NRG',
    tone: '#ffe2db',
    silent: true,
    access: [
      'Brochas y cosméticos en el estudio de maquillaje.',
      'Brushes and cosmetics in the makeup studio.',
    ],
    captions: [
      ['Tocadores iluminados', 'Lit vanity mirrors'],
      ['Acceso al estudio de NRG', 'Entrance to NRG’s studio'],
    ],
  },
  {
    id: 'laura',
    client: 'Laura Ybarra',
    tone: '#ffe3ed',
    permalink: 'https://www.instagram.com/esteticalauraybarraok/reel/C3m1WkwOWR2/',
    access: ['Reel de Laura Ybarra en su consultorio.', 'Laura Ybarra’s reel in her treatment room.'],
    captions: [
      ['Retrato de Laura junto a un ramo de flores', 'Laura next to a bouquet'],
      ['Saludo de fin de año de la marca', 'Year-end greeting from the studio'],
    ],
  },
  {
    id: 'bee',
    client: 'Bee Nature Market',
    tone: '#e5efbd',
    access: ['Presentación de Franui Free en Bee Nature.', 'Presenting Franui Free at Bee Nature.'],
    captions: [
      ['Mermeladas de la tienda', 'Jams in the shop'],
      ['Miel en el local de Bee Nature', 'Honey at Bee Nature'],
    ],
  },
  {
    id: 'miguel',
    client: 'Miguel · RE/MAX',
    tone: '#deebff',
    access: [
      'Recorrido de archivo desde el living hasta la cocina de un departamento.',
      'Archived apartment tour from living room to kitchen.',
    ],
    captions: [
      ['Fachada del edificio', 'Building façade'],
      ['Interior del departamento', 'Apartment interior'],
    ],
  },
  {
    id: 'fiambres',
    client: 'Fiambres González',
    tone: '#ffe5d8',
    photoOnly: true,
    access: ['El equipo de González cuelga los embutidos.', 'The González team hangs the sausages.'],
    captions: [
      ['Detalle de los embutidos en producción', 'Sausage production up close'],
      ['Lomo ahumado en la tabla y en su envase', 'Smoked pork loin on the board and in its packaging'],
    ],
  },
  {
    id: 'vidriero',
    client: 'El Vidriero 2006',
    tone: '#d7f5ef',
    access: [
      'Las hojas de vidrio se pliegan y abren la galería al jardín.',
      'Folding glass panels open the veranda to the garden.',
    ],
    captions: [
      ['El jardín y la laguna reflejados en el vidrio', 'Garden and lagoon reflected in glass'],
      ['Encuentro entre los paneles de vidrio', 'Detail of adjoining glass panels'],
    ],
  },
  {
    id: 'cardios',
    client: 'Cardios',
    tone: '#ffded9',
    permalink: 'https://www.instagram.com/cardios_consultorio/reel/DgsA2bmAqiA/',
    access: ['Jornada de ciclismo al aire libre de Cardios.', 'An outdoor cycling event by Cardios.'],
    captions: [
      ['Pieza sobre bienestar emocional', 'Post on emotional wellbeing'],
      ['Presentación del servicio de psiquiatría', 'Introducing the psychiatry service'],
    ],
  },
  {
    id: 'yestravel',
    client: 'Yestravel',
    tone: '#d5f1f7',
    permalink: 'https://www.instagram.com/yestravel.uy/reel/DgLQQzsIXtp/',
    access: ['Sendero entre las formaciones rocosas de Salta.', 'A trail through the red rocks of Salta.'],
    captions: [
      ['Consejos para un primer viaje a Búzios', 'Tips for a first trip to Búzios'],
      ['Cómo organizar las vacaciones en tres pasos', 'Planning a holiday in three steps'],
    ],
  },
  {
    id: 'sanjose',
    client: 'Marmolería San José',
    tone: '#dce9df',
    permalink: 'https://www.instagram.com/marmoleria_san_jose_nueva/reel/Df-Xvp1uzew/',
    access: [
      'Una obra terminada con una mesada de cuarzo sinterizado.',
      'A finished kitchen with a sintered quartz worktop.',
    ],
    captions: [
      ['Cocina blanca con mesada oscura', 'White kitchen with a dark countertop'],
      ['Iluminación bajo las alacenas', 'Lighting beneath the cabinets'],
    ],
  },
  { id: 'envios', client: 'Envíos Flex', tone: '#ccf2e5', editorial: true },
]
export const albums = new Map(
  [
    ...shoots,
    { ...ecogom, brand: clients.find((c) => c.account === ecogom.account), base: '/assets/rodajes/ecogom' },
    ...directory.map((item) => ({
      ...item,
      brand: clients.find((c) => c.name === item.client),
      base: '/assets/galeria/' + item.id,
    })),
  ].map((item) => [item.brand.name, item]),
)
