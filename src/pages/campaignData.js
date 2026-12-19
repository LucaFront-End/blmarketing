export const campaigns = {
  'story-devre': {
    id: 'devre',
    name: 'Devré',
    url: 'https://www.devre.la/',
    summary: [
      'Redes y tienda online para Devré. Una campaña de regalos que conecta los looks de Instagram con la vidriera de la marca.',
      'Social media and online retail for Devré. A gift campaign connecting Instagram looks with the brand’s storefront.',
    ],
    posts: [
      [
        'regalo',
        'https://www.instagram.com/devreoficial/p/Dg_QrDOn8N6/',
        'Chomba azul con regalo verde',
        'Navy polo with a wrapped gift',
      ],
      [
        'saco',
        'https://www.instagram.com/devreoficial/p/DhBVqGxn95F/',
        'Saco claro sobre fondo oliva',
        'Light blazer against an olive backdrop',
      ],
    ],
    beats: [
      [
        'Devré',
        'Devré',
        '¿Qué le regalo? Para Devré, conectamos los looks de Instagram con la campaña de regalos de su tienda online.',
        'What should I get him? Our work for this menswear brand took that question from social media to its online store.',
      ],
      [
        'Dos formas de vestirlo',
        'Two ways to dress',
        'Una chomba para el fin de semana. Un saco para salir. El mismo fondo oliva une los dos looks en el feed.',
        'A polo for the weekend. A blazer for a night out. The same olive backdrop brings both looks together in the feed.',
      ],
      [
        'El arte de regalar',
        'The art of gifting',
        'La tienda retoma los paquetes, el rojo de las cintas y el verde de las fotos. Quien llega desde Instagram reconoce la campaña al instante.',
        'The storefront picks up the parcels, red ribbons and green backdrop. Visitors coming from Instagram can recognise the campaign immediately.',
      ],
    ],
  },
  'story-nataclor': {
    id: 'nataclor',
    name: 'Nataclor',
    url: 'https://www.nataclor.com.ar/',
    summary: [
      'Redes y web para Nataclor. Del primer vistazo a una boya ionizadora en un reel al recorrido por el catálogo de equipos para piletas.',
      'Social media and web for Nataclor, from an ionising float in a reel to a catalogue of pool equipment.',
    ],
    posts: [
      [
        'boya',
        'https://www.instagram.com/productosnataclor/reel/DhAqZ56CVsK/',
        'Qué trae la caja de la boya',
        'What’s in the float box',
      ],
      [
        'uso',
        'https://www.instagram.com/productosnataclor/reel/Dg-FkkbJVlf/',
        'Cómo mantener la boya',
        'Looking after the float',
      ],
    ],
    beats: [
      [
        'Nataclor',
        'Nataclor',
        '¿Qué hace ese robot en el fondo de la pileta? Usamos las redes para mostrar los equipos en acción y la web para ayudar a elegir.',
        'What’s that robot doing at the bottom of the pool? We worked on social and web to help people understand the equipment before choosing it.',
      ],
      [
        'Abrí la caja',
        'Inside the box',
        'Una boya, dos reels. El primero muestra qué trae. El segundo acerca la cámara para explicar el mantenimiento.',
        'One pool float, two reels. The first shows what comes in the box. The second takes a closer look at maintenance.',
      ],
      [
        'Un robot bajo el agua',
        'Underwater robotics',
        'En la web, el Niya Sonar 60 aparece sobre el agua. Junto al equipo se leen su autonomía, qué superficies limpia y cómo navega.',
        'The Niya Sonar 60 appears against rippling water. The website puts run time, cleaning coverage and navigation right beside the robot.',
      ],
    ],
  },
}
export const campaignIDs = Object.keys(campaigns)
export const campaignRoutes = Object.fromEntries(
  campaignIDs.map((key) => {
    const { id, name } = campaigns[key]
    return [key, ['portafolio/' + id, 'portfolio/' + id, name, name]]
  }),
)
export const picture = (c, shot) => '/assets/recorridos/' + c.id + '-' + shot + '.webp'
