// Keep route metadata small. Detailed editorial content loads with NorthPage.
export const localAreas = {
  bellaVista: {
    slug: 'bella-vista', name: 'Bella Vista', district: 'San Miguel',
    topic: ['Restaurantes y reservas por turno', 'Restaurant bookings by sitting'],
    cover: 'rodajes/malbicho-a.webp',
    intro: [
      'Marketing para restaurantes en Bella Vista, San Miguel. Mirá los rodajes de Malbicho y Tredici y simulá cuántos cubiertos quedan por turno.',
      'Restaurant marketing in Bella Vista, San Miguel. See our work for Malbicho and Tredici and estimate how many seats remain per sitting.',
    ],
    brief: ['Quiero planificar una campaña para mi negocio en Bella Vista, San Miguel.', 'I’d like to plan a campaign for my business in Bella Vista, San Miguel.'],
  },
  grandBourg: {
    slug: 'grand-bourg', name: 'Grand Bourg', district: 'Malvinas Argentinas',
    topic: ['Consultorios y primeras visitas', 'First visits to a clinic'],
    cover: 'galeria/loyola-a.webp',
    intro: [
      'Producción de video y diseño web en Grand Bourg. Conocé el recorrido de Consultorios Loyola y armá un guion de llegada para tu sede.',
      'Video production and web design in Grand Bourg. Watch the entrance tour for Consultorios Loyola and plan a first-visit video for your branch.',
    ],
    brief: ['Quiero preparar contenido para mi sede en Grand Bourg.', 'I’d like to plan content for our Grand Bourg location.'],
  },
  tortuguitas: {
    slug: 'tortuguitas', name: 'Tortuguitas', district: 'Malvinas Argentinas',
    topic: ['Industria y cotizaciones B2B', 'Industrial sales and B2B quotes'],
    cover: 'rodajes/forklift-a.webp',
    intro: [
      'Marketing industrial en Tortuguitas. Probá una solicitud de alquiler de equipos y mirá cómo combinamos Google Ads, video y web para cotizar.',
      'Industrial marketing in Tortuguitas. Try a sample equipment rental request and see how Google Ads, video and web design help sales teams quote.',
    ],
    brief: ['Quiero mejorar las consultas comerciales para mi empresa en Tortuguitas.', 'I’d like to improve sales enquiries for our business in Tortuguitas.'],
  },
  delViso: {
    slug: 'del-viso', name: 'Del Viso', district: 'Pilar',
    topic: ['Materiales y reparto en obra', 'Building supplies and deliveries'],
    cover: 'galeria/logistica-a.webp',
    intro: [
      'Google Ads y contenido para negocios de Del Viso. Probá cómo cambia el costo de reparto de un corralón al agrupar pedidos en una misma ruta.',
      'Google Ads and content for businesses in Del Viso, Pilar. Compare delivery costs when several orders for building supplies share a truck.',
    ],
    brief: ['Quiero planificar anuncios según mi zona de entrega en Del Viso.', 'I’d like to plan ads around my delivery area in Del Viso.'],
  },
  sanFernando: {
    slug: 'san-fernando', name: 'San Fernando',
    topic: ['Náutica y guarda de lanchas', 'Boat storage enquiries'],
    cover: 'portadas/jasman.webp',
    intro: [
      'Marketing digital para guarderías náuticas en San Fernando. Consultá por eslora, manga y fecha en un ejemplo de web para captar pedidos de guarda.',
      'Marketing for boat storage in San Fernando, Buenos Aires. Try a sample enquiry by boat length, beam and date before arranging a marina visit.',
    ],
    brief: ['Quiero trabajar la captación de clientes en San Fernando.', 'I’d like to attract customers in San Fernando.'],
  },
  martinez: {
    slug: 'martinez', name: 'Martínez', district: 'San Isidro',
    topic: ['Muebles y visitas a showrooms', 'Furniture showroom visits'],
    cover: 'portadas/josepja.webp',
    intro: [
      'Marketing digital en Martínez, San Isidro. Conectá el catálogo de tu mueblería con visitas al showroom y probá una consulta con medidas del ambiente.',
      'Marketing in Martínez, San Isidro. Connect your furniture catalogue to showroom visits and try an enquiry with the customer’s room dimensions.',
    ],
    brief: ['Quiero conectar mi catálogo con visitas al local en Martínez.', 'I’d like to turn catalogue views into visits in Martínez.'],
  },
  vicenteLopez: {
    slug: 'vicente-lopez', name: 'Vicente López',
    topic: ['Indumentaria y retiro en tienda', 'Fashion and store pickup'],
    cover: 'rodajes/cool-a.webp',
    intro: [
      'Redes, Meta Ads y tienda online para marcas de Vicente López. Simulá el stock por talle antes de publicar una campaña con retiro en Munro.',
      'Social media, Meta Ads and online shops for brands in Vicente López. Check stock by size before running a campaign for pickup in Munro.',
    ],
    brief: ['Quiero coordinar redes y ventas de mi negocio en Vicente López.', 'I’d like to connect social content and sales in Vicente López.'],
  },
}
export const localIDs = Object.keys(localAreas)
export const localEntries = (pick) => Object.fromEntries(localIDs.map(id => [id, pick(localAreas[id])]))
