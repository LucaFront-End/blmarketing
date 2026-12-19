// Visible windows within BL's saved Instagram and portfolio captures.
// Each scene uses a different composition. Prices and engagement stats
// from the captures are deliberately outside the selected frames.
const source =
  (name, width = 820, height = 1550) =>
  (x, y, w, h) => ({
    src: '/assets/' + name,
    width,
    height,
    x,
    y,
    w,
    h,
  })
const cafe = source('m_cholitaigg.jpg')
const sushi = source('m_gaorigg.jpg')
const gaori = source('campaigns/rl_gaori.sushi.jpg', 820, 1460)
const velvet = source('velvet.jpg', 1430, 900)
const book = source('campaigns/velvet2.jpg', 1430, 900)
const studio = source('escala.webp', 760, 507)
export const concepts = [
  {
    id: 'cholita',
    brand: 'Cholita Café',
    name: 'Cholita',
    handle: 'cholitacafe',
    avatar: source('campaigns/m_cholitaig.jpg')(35, 157, 146, 146),
    instagram: 'DgQyEeAOGqa',
    cover: cafe(278, 879, 262, 299),
    shot: cafe(550, 193, 264, 257),
    hero: cafe(5, 548, 262, 265),
    hook: ['¿Algo dulce?', 'Something sweet?'],
    heading: ['Tarde de café', 'Coffee break'],
    stamp: ['Para dos', 'For two'],
    offer: ['Miércoles de 16 a 19 h', 'Wed · 4 to 7 pm'],
    cta: ['Ver merienda', 'See the offer'],
    product: ['Elegí tu café', 'Pick a coffee'],
    prompt: ['Dos cafés y pastelería para compartir.', 'Two coffees and pastries to share.'],
    options: [
      ['Latte', 'Cortado'],
      ['Latte', 'Cortado'],
    ],
    action: ['Ver cupón', 'Get code'],
    result: ['Cupón de muestra', 'Sample code'],
    summary: ['PAUSA', 'PAUSA'],
    story: [
      [
        'El equipo de Cholita Café presenta su carta de verano en un reel filmado en el local.',
        'The team at Cholita Café introduces the summer menu in a reel shot at the café.',
      ],
      [
        'A quienes están cerca de Cholita les mostramos una merienda para dos, con día y horario para aprovecharla.',
        'For people near Cholita, the ad turns a shared coffee into a plan for Wednesday afternoon.',
      ],
      [
        'Elegí tu café y probá el cupón. En el local, cada canje permite contar una visita que vino del anuncio.',
        'Choose your coffee and try the coupon. Each redemption at the café can count a visit from the ad.',
      ],
    ],
  },
  {
    id: 'gaori',
    brand: 'Gaori Sushi',
    name: 'Gaori',
    handle: 'gaori.sushi',
    avatar: source('campaigns/m_gaorig.jpg')(36, 157, 144, 146),
    instagram: 'DN3RtdXXKUw',
    cover: gaori(4, 1149, 195, 240),
    shot: sushi(4, 868, 264, 243),
    hero: gaori(415, 510, 195, 244),
    hook: ['¿Cuál probás primero?', 'First pick?'],
    heading: ['Noche de rolls', 'Sushi night'],
    stamp: ['24 piezas', '24 pieces'],
    offer: ['Combinado para dos', 'A box for two'],
    cta: ['Armar pedido', 'Build an order'],
    product: ['Combo de 24', '24 pieces'],
    prompt: ['¿Lo pasás a buscar o te lo llevamos?', 'Pick it up or get it delivered?'],
    options: [
      ['Retiro', 'Delivery'],
      ['Pickup', 'Delivery'],
    ],
    action: ['Ver pedido', 'View order'],
    result: ['Pedido de muestra', 'Sample order'],
    summary: ['24 piezas', '24 pieces'],
    story: [
      [
        'Gaori Sushi abre la caja. En siete segundos podés ver el tamaño de las piezas y cómo llega el combinado.',
        'Gaori Sushi opens the box. Seven seconds is enough to see the size of each piece and how the set arrives.',
      ],
      [
        '¿Cuántas piezas pedimos para dos? Gaori propone un combinado de 24 y te lleva directo al pedido.',
        'Gaori’s ad answers the first question when ordering for two. There are 24 pieces in the box.',
      ],
      [
        'Probá pedir el combinado de Gaori. Elegís retiro o delivery y ves el resumen antes de confirmar.',
        'Try a Gaori order. Choose pickup or delivery and review the order before checkout.',
      ],
    ],
  },
  {
    id: 'velvet',
    brand: 'Velvet Interiores',
    name: 'Velvet',
    handle: 'Velvet',
    reel: [studio(338, 18, 390, 481), book(1013, 220, 197, 187), velvet(979, 146, 435, 663)],
    shot: velvet(759, 152, 664, 660),
    hero: book(211, 225, 222, 186),
    hook: ['Un cambio de piel', 'A new look'],
    heading: ['Estrena tapizado', 'A fresh fabric'],
    stamp: ['CDMX', 'CDMX'],
    offer: ['Muestrario a domicilio', 'At-home fabric samples'],
    cta: ['Ver telas', 'View fabrics'],
    product: ['Elige tu tela', 'Pick a fabric'],
    prompt: ['Prueba un tono en casa antes de retapizar.', 'Try a shade at home before reupholstering.'],
    options: [
      ['Arena', 'Azul'],
      ['Sand', 'Blue'],
    ],
    action: ['Ver muestra', 'See sample'],
    result: ['Muestra de tela', 'Fabric sample'],
    summary: ['Velvet', 'Velvet'],
    story: [
      [
        'De cerca se ve la trama. Al abrir el plano, Velvet Interiores muestra cómo queda el tapizado en casa.',
        'A close-up reveals the weave. A wider shot shows how Velvet Interiores brings the fabric into a room.',
      ],
      [
        'El anuncio de Velvet invita a ver las telas en casa, con la luz y los colores del propio ambiente.',
        'Velvet invites people to see fabrics in their own space, alongside the colors and light of their room.',
      ],
      [
        'Elegí una tela para probar el pedido de muestra. Así, el taller sabe qué tono llevar a la visita.',
        'Try selecting a fabric sample. The workshop will know which shade to bring on the visit.',
      ],
    ],
  },
]
