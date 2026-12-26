import { toolMeta } from '../tools/metadata.js'
import { localEntries, localIDs } from './localAreas.js'
import { campaigns, campaignRoutes } from './campaignData.js'
import { blogPosts } from './blogPosts.js'
import { webProjects, webRoutes } from './webWork.js'
import { productionIDs, productionRoutes, previewText } from './productionRoutes.js'
// One route table for the browser, the static build, the sitemap and language links.
export const publicOrigin = 'https://blmarketing.com.ar'
const regionIDs = ['zonaNorte', 'nordelta', 'escobar', 'tigre', 'sanIsidro']
export const northIDs = [...regionIDs, ...localIDs]
export const menuFields = ['pilar', 'sanMiguel', ...regionIDs, 'gastro', 'mexico']
export const fieldIDs = [...menuFields, ...localIDs]
export const articleIDs = Object.keys(blogPosts)
export const journalIDs = ['blog', ...articleIDs]
export const serviceIDs = ['social', 'film', 'meta', 'google', 'web', 'seo']
export const caseIDs = ['cho', 'gao', 'vel', 'rut']
export const packageIDs = ['contenido', 'captacion', 'escala']
export const isCasePage = (id) =>
  !!campaigns[id] || caseIDs.includes(id) || productionIDs.includes(id) || !!webProjects[id]
export const toolIDs = Object.keys(toolMeta)
export const resourceIDs = ['tools', ...toolIDs]
export const routes = {
  ...localEntries(({ slug, name }) => ['zonas/' + slug, 'areas/' + slug, name, name]),
  research: ['observatorio','observatory','Observatorio','Observatory'],
  observatory: ['observatorio/zona-norte/restaurantes','observatory/zona-norte/restaurants','Restaurantes','Restaurants'],
  healthStudy: ['observatorio/zona-norte/clinicas-y-estetica','observatory/zona-norte/clinics-and-aesthetics','Clínicas y estética','Clinics and aesthetics'],
  estateStudy: ['observatorio/zona-norte/inmobiliarias','observatory/zona-norte/real-estate','Inmobiliarias','Real estate'],
  buildStudy: ['observatorio/zona-norte/construccion-y-arquitectura','observatory/zona-norte/construction-and-architecture','Construcción y arquitectura','Construction and architecture'],
  tools: ['herramientas', 'tools', 'Herramientas', 'Tools'],
  ...Object.fromEntries(
    toolIDs.map((id) => {
      const { slug, short } = toolMeta[id]
      return [id, ['herramientas/' + slug[0], 'tools/' + slug[1], ...short]]
    }),
  ),
  ...productionRoutes,
  ...campaignRoutes,
  ...webRoutes,
  blog: ['blog', 'blog', 'Blog', 'Blog'],
  ...Object.fromEntries(
    Object.entries(blogPosts).map(([id, { es, en }]) => [
      id,
      ['blog/' + es.slug, 'blog/' + en.slug, es.title, en.title],
    ]),
  ),
  zonaNorte: ['zonas/zona-norte', 'areas/zona-norte', 'Zona Norte', 'Zona Norte'],
  nordelta: ['zonas/nordelta', 'areas/nordelta', 'Nordelta', 'Nordelta'],
  escobar: ['zonas/escobar', 'areas/escobar', 'Escobar', 'Escobar'],
  tigre: ['zonas/tigre', 'areas/tigre', 'Tigre', 'Tigre'],
  sanIsidro: ['zonas/san-isidro', 'areas/san-isidro', 'San Isidro', 'San Isidro'],
  measure: [
    'guias/medir-consultas-whatsapp',
    'guides/track-whatsapp-enquiries',
    'Medición de WhatsApp',
    'WhatsApp tracking',
  ],
  pilar: ['zonas/pilar', 'areas/pilar', 'Pilar', 'Pilar'],
  sanMiguel: ['zonas/san-miguel', 'areas/san-miguel', 'San Miguel y Muñiz', 'San Miguel and Muñiz'],
  gastro: [
    'sectores/marketing-gastronomico',
    'industries/restaurant-marketing',
    'Gastronomía',
    'Restaurants',
  ],
  mexico: ['mexico', 'mexico', 'México', 'Mexico'],
  home: ['', '', 'Inicio', 'Home'],
  about: ['nosotros', 'about', 'Nosotros', 'About us'],
  services: ['servicios', 'services', 'Servicios', 'Services'],
  social: ['servicios/redes-sociales', 'services/social-media', 'Redes sociales', 'Social media'],
  film: [
    'servicios/produccion-audiovisual',
    'services/video-production',
    'Producción audiovisual',
    'Video production',
  ],
  meta: ['servicios/meta-ads', 'services/meta-ads', 'Meta Ads', 'Meta Ads'],
  google: ['servicios/google-ads', 'services/google-ads', 'Google Ads', 'Google Ads'],
  web: ['servicios/diseno-web', 'services/web-design', 'Diseño web', 'Web design'],
  seo: ['servicios/seo-geo', 'services/seo-geo', 'SEO y GEO', 'SEO & GEO'],
  work: ['portafolio', 'portfolio', 'Portafolio', 'Portfolio'],
  cho: ['portafolio/cholita-cafe', 'portfolio/cholita-cafe', 'Cholita Café', 'Cholita Café'],
  gao: ['portafolio/gaori-sushi', 'portfolio/gaori-sushi', 'Gaori Sushi', 'Gaori Sushi'],
  vel: [
    'portafolio/velvet-interiores',
    'portfolio/velvet-interiores',
    'Velvet Interiores',
    'Velvet Interiores',
  ],
  rut: ['portafolio/rutaxasia', 'portfolio/rutaxasia', 'RutaXAsia', 'RutaXAsia'],
  plans: ['paquetes', 'plans', 'Paquetes', 'Plans'],
  contenido: ['paquetes/contenido', 'plans/contenido', 'Contenido', 'Contenido'],
  captacion: ['paquetes/captacion', 'plans/captacion', 'Captación', 'Captación'],
  escala: ['paquetes/escala', 'plans/escala', 'Escala', 'Escala'],
  contact: ['contacto', 'contact', 'Contacto', 'Contact'],
}
export const studyIDs = ['observatory', 'healthStudy', 'estateStudy', 'buildStudy']
export const groupOf = (id) =>
  studyIDs.includes(id) ? 'research' : resourceIDs.includes(id)
    ? 'tools'
    : journalIDs.includes(id)
      ? 'blog'
      : serviceIDs.includes(id) || fieldIDs.includes(id)
        ? 'services'
        : isCasePage(id)
          ? 'work'
          : packageIDs.includes(id)
            ? 'plans'
            : id
export function enquiryHref(en, id, mx = false) {
  const params = new URLSearchParams()
  if (serviceIDs.includes(id) || packageIDs.includes(id)) params.set('servicio', id)
  if (fieldIDs.includes(id)) params.set('proyecto', id)
  if (mx || id === 'mexico') params.set('pais', 'mx')
  return href('contact', en) + (params.size ? '?' + params : '')
}
export function href(id, en = false) {
  if (!Object.hasOwn(routes, id)) throw new Error('Unknown BL page ' + id)
  const slug = routes[id][en ? 1 : 0]
  return (en ? '/en/' : '/') + (slug ? slug + '/' : '')
}
export const label = (id, en = false) => routes[id][en ? 3 : 2]
export function resolvePath(path) {
  const clean = path.replace(/index\.html$/, '').replace(/\/+$/, '') + '/'
  const en = clean.startsWith('/en/')
  return { en, id: Object.keys(routes).find((id) => href(id, en) === clean) ?? 'missing' }
}

const intros = {
  research: ['Cómo se pasa de mirar una web a pedir mesa, turno, tasación o presupuesto en Zona Norte. Cuatro estudios de BL con 190 fichas y datos descargables.','Four BL studies of 190 public pages in northern Buenos Aires. Explore restaurant bookings, appointments, valuations and quotes with original sources and downloads.'],
  observatory: ['Revisamos 100 restaurantes de Zona Norte, Buenos Aires. Buscá por partido, compará cartas, reservas y WhatsApp y descargá la base con sus fuentes.','Explore menus, bookings and WhatsApp links at 100 restaurants in northern Buenos Aires. Filter by district and download the records with sources.'],
  healthStudy: ['Cómo pedir turno y consultar horarios en 30 clínicas, consultorios y centros de estética de San Isidro, Tigre y Vicente López. Datos y fuentes por centro.','Check the appointment links, opening hours and contact options of 30 clinics, practices and beauty centres in San Isidro, Tigre and Vicente López.'],
  estateStudy: ['Así se busca una propiedad o se pide una tasación en 30 inmobiliarias de Pilar, San Isidro y Vicente López. Filtros, acceso a WhatsApp y datos por agencia.','Search, filter and valuation options on the websites of 30 real estate agencies in Pilar, San Isidro and Vicente López. Browse the sources or download the data.'],
  buildStudy: ['Qué muestran 30 constructoras y estudios de arquitectura vinculados a Pilar, San Isidro y Tigre. Obras, ubicación, WhatsApp y accesos para pedir presupuesto.','See how 30 builders and architecture studios linked to Pilar, San Isidro and Tigre present projects, show locations and invite quote requests.'],
  ...localEntries(({ intro }) => intro),
  tools: [
    '100 herramientas gratis para negocios. Calculá precios y pauta, creá códigos QR, optimizá fotos y descargá plantillas de marketing sin registrarte.',
    '100 free tools for your business. Calculate prices and ad spend, build QR codes, optimise images and download marketing templates without signing up.',
  ],
  ...Object.fromEntries(toolIDs.map((id) => [id, toolMeta[id].description])),
  zonaNorte: [
    'Agencia con base en Pilar y visitas a negocios de Zona Norte. Elegí tu localidad y armá un plan de contenido, anuncios y web según cómo vendés.',
    'Based in Pilar, we visit businesses across northern Buenos Aires. Choose your area and plan content, advertising and a website around how your customers buy.',
  ],
  nordelta: [
    'Marketing digital en Nordelta para estudios de diseño e interiorismo. Mostrá el proceso de una obra y convertí visitas a tu portfolio en pedidos de presupuesto.',
    'Digital marketing in Nordelta for interiors studios. Show how a space comes together and help visitors turn a project they like into a clear request for a quote.',
  ],
  escobar: [
    'Redes, campañas y diseño web en Escobar. Mirá cómo planificamos contenido para viveros y paisajistas y qué datos pedir para cotizar un jardín.',
    'Social media, advertising and websites for businesses in Escobar. Explore a shoot for a plant nursery and see what to ask before quoting on a garden.',
  ],
  tigre: [
    'Marketing digital para turismo y experiencias en Tigre. Conectá videos del Delta y búsquedas de paseos con información de salida y consultas de reserva.',
    'Tourism marketing in Tigre, Buenos Aires. Connect footage of the Delta and searches for excursions to clear departure details and booking enquiries.',
  ],
  sanIsidro: [
    'Marketing digital para profesionales en San Isidro. Diseñamos el recorrido desde una búsqueda local hasta la elección del servicio y la solicitud de un turno.',
    'Marketing for professional practices in San Isidro, Buenos Aires. See how a local search leads to the right service and a clear appointment request.',
  ],
  blog: [
    'Guías de BL Marketing para negocios de Zona Norte. Calculá tu presupuesto de pauta, planificá reels, medí reservas y mejorá tu presencia en Google Maps.',
    'Practical marketing guides for businesses in northern Buenos Aires. Budget for ads, plan a shoot, track restaurant bookings and improve local search.',
  ],
  ...Object.fromEntries(
    Object.entries(blogPosts).map(([id, post]) => [id, [post.es.description, post.en.description]]),
  ),
  measure: [
    'Aprendé a distinguir los clics de las consultas recibidas por WhatsApp. Calculá tus tasas de conversión y descargá una planilla de seguimiento.',
    'Learn how to distinguish clicks from real WhatsApp enquiries. Calculate conversion rates and download a free tracking spreadsheet.',
  ],
  pilar: [
    'En BL Marketing filmamos reels en Pilar, Buenos Aires, y gestionamos Meta Ads. Conocé el caso de Laura Ybarra y qué incluye el plan Captación.',
    'BL Marketing films reels in Pilar, Buenos Aires, and runs Meta Ads. See our work with Laura Ybarra and what the Captación plan includes.',
  ],
  sanMiguel: [
    'En BL Marketing gestionamos redes en San Miguel y Muñiz, Buenos Aires. Filmamos en cada local y armamos campañas de WhatsApp por sucursal.',
    'BL Marketing manages social media in San Miguel and Muñiz, Buenos Aires. We film on site and run WhatsApp ads for each branch.',
  ],
  gastro: [
    'BL Marketing hace reels y Meta Ads para restaurantes de Zona Norte, Buenos Aires. Mirá el caso de Tarento y calculá cuántas mesas cubren la pauta.',
    'BL Marketing films reels and runs Meta Ads for restaurants in northern Buenos Aires. See our work for Tarento and how many tables cover your ad spend.',
  ],
  mexico: [
    'Marketing digital a distancia para empresas en México. Descubre cómo producimos videos con tu equipo, administramos campañas y diseñamos sitios web como Jasman.',
    'Remote digital marketing for companies in Mexico. See how we direct video shoots with your team, manage campaigns and build websites like Jasman.',
  ],
  about: [
    'Conocé a Brisa y Luca, el equipo de BL Marketing en Pilar. Filmamos en San Miguel y Zona Norte y dirigimos la producción en México a distancia.',
    'Meet Brisa and Luca at BL Marketing in Pilar, Buenos Aires. We film in San Miguel and Zona Norte and direct video production remotely in Mexico.',
  ],
  services: [
    'Desde el primer reel hasta la búsqueda en Google. Elegí dónde querés crecer y mirá qué podemos hacer por tu marca.',
    'From a first reel to a search on Google. Choose where you want to grow and explore what we can do for your brand.',
  ],
  social: [
    'Gestionamos redes sociales para empresas. Armamos el calendario con tus preguntas frecuentes, editamos reels y te pasamos las piezas para aprobar.',
    'We turn everyday customer questions into stories, reels and posts. You approve the calendar before anything goes live.',
  ],
  film: [
    'Filmamos reels en Pilar, San Miguel y Zona Norte. Preparamos el guion, dirigimos la jornada en tu local y editamos cada versión para su canal.',
    'Your business deserves a close-up. We script each shoot, direct the footage and tailor each edit to its channel.',
  ],
  meta: [
    'Con Captación, BL Marketing gestiona Facebook Ads e Instagram Ads en Argentina, crea tu web y revisa con vos qué chats de WhatsApp generan ventas.',
    'BL Marketing runs Facebook and Instagram ads in Argentina. With Captación, we build your website and check which WhatsApp chats lead to sales.',
  ],
  google: [
    'Desde Pilar, Zona Norte, BL Marketing gestiona Google Ads en Argentina. Con Escala armamos tu web y medimos qué consultas llegan a presupuesto.',
    'From Pilar in northern Buenos Aires, BL Marketing manages Google Ads in Argentina. With Escala, we build your site and track which enquiries lead to quotes.',
  ],
  web: [
    'Diseñamos páginas rápidas para que tus clientes puedan conocer tu trabajo, comparar opciones y contactarte desde el celular.',
    'We build fast websites that help customers explore your work, compare options and get in touch from their phones.',
  ],
  seo: [
    'BL Marketing ofrece SEO y GEO en Argentina. Escala incluye la optimización inicial. El seguimiento de citas en Google y ChatGPT se acuerda aparte.',
    'BL Marketing offers SEO and GEO in Argentina. Escala covers initial setup. Ongoing Google and ChatGPT citation tracking is optional.',
  ],
  work: [
    'Explorá 35 marcas con las que trabajó nuestro equipo en redes sociales y conocé casos de producción audiovisual y diseño web de Argentina y México.',
    'Browse 35 brands our team has worked with on social media and explore video production and web design projects from Argentina and Mexico.',
  ],
  cho: [
    'Cómo mostramos el café y la pastelería de Cholita en Instagram. Mirá el reel original y las piezas de la marca.',
    'See how we filmed Cholita’s coffee and pastries for Instagram, with the original reel and posts.',
  ],
  gao: [
    'Producción de reels, redes y publicidad para Gaori Sushi. Conocé las piezas y cómo ayudamos a elegir qué pedir.',
    'Social media, advertising and video for Gaori Sushi. Explore the reels and how they help people choose an order.',
  ],
  vel: [
    'Diseño web para Velvet Interiores en México. Del primer vistazo al mueble al pedido de presupuesto de tapicería.',
    'Website for Velvet Interiores in Mexico. From exploring the furniture to requesting an upholstery quote.',
  ],
  rut: [
    'Diseño web para RutaXAsia. Cómo organizamos los itinerarios, las fechas y las consultas para viajes a Japón.',
    'A travel website for RutaXAsia. How we organised dates, itineraries and enquiries for trips to Japan.',
  ],
  plans: [
    'Compará qué publicamos, qué campañas gestionamos y qué recibís cada mes. Elegí Argentina o México para ver cómo producimos el contenido.',
    'Compare what we publish, which ads we manage and what you receive each month. Select Argentina or Mexico to see how production works.',
  ],
  contenido: [
    'Vos nos pasás tus fotos y videos. Nosotros organizamos el mes, diseñamos las piezas y publicamos en Instagram y Facebook.',
    'Send us your photos and footage. We plan the month, turn your material into posts and publish on Instagram and Facebook.',
  ],
  captacion: [
    'Producción de contenido, redes, campañas en Meta y una web gratis de hasta tres páginas. Cada semana revisamos cómo avanzan las consultas.',
    'Content production, social media, Meta ads and a free website of up to three pages. We review how your enquiries progress every week.',
  ],
  escala: [
    'Unimos redes, producción, Meta Ads y Google Ads con una web incluida. Medimos qué canal acerca a cada cliente y dónde conviene invertir.',
    'We combine social media, production, Meta Ads and Google Ads with an included website, and track which channels bring in customers.',
  ],
  contact: [
    'Coordiná una charla de 20 minutos sin cargo. Estamos en Pilar, visitamos San Miguel y Zona Norte y trabajamos a distancia con empresas de México.',
    'Tell us what you do and what you want to achieve. We’ll arrange a free 20-minute introductory call.',
  ],
  home: [
    'Agencia de marketing digital en Argentina, con base en Pilar. Redes sociales, producción de reels, Meta Ads, Google Ads y diseño web para Argentina y México.',
    'Social content, Meta and Google Ads and web design with SEO for brands in Argentina and Mexico.',
  ],
}
export const intro = (id, en) =>
  campaigns[id]
    ? campaigns[id].summary[+en]
    : webProjects[id]
      ? webProjects[id].lead[+en]
      : productionIDs.includes(id)
        ? previewText(id, en)
        : intros[id][en ? 1 : 0]
const searchTitles = {
  about: ['Brisa y Luca, el equipo de marketing en Pilar', 'Brisa and Luca, our marketing team in Pilar'],
  work: ['Portafolio de redes sociales, reels y diseño web', 'Social media, video and web design portfolio'],
  contact: ['Contacto por WhatsApp · Primera charla de marketing', 'Contact our team on WhatsApp · First marketing call'],
  research: ['Observatorio digital de Zona Norte, Buenos Aires','Zona Norte digital observatory, Buenos Aires'],
  observatory: ['Reservas online en 100 restaurantes de Zona Norte','Online bookings at 100 Zona Norte restaurants'],
  healthStudy: ['Turnos en 30 clínicas y centros de estética de Zona Norte','Bookings at 30 clinics and beauty centres in Zona Norte'],
  estateStudy: ['Búsqueda y tasación en 30 inmobiliarias de Zona Norte','Search and valuation at 30 real estate agencies in Zona Norte'],
  buildStudy: ['Obras y presupuestos en 30 firmas de Zona Norte','Projects and quotes at 30 firms working in Zona Norte'],
  ...localEntries(({ name }) => {
    const place = name === 'Florida' ? 'Florida, Vicente López' : name
    return ['Agencia de marketing digital en ' + place, 'Digital marketing agency in ' + place]
  }),
  tools: ['100 herramientas de marketing digital gratis', '100 free digital marketing tools'],
  ...Object.fromEntries(toolIDs.map((id) => [id, toolMeta[id].title])),
  blog: [
    'Blog de marketing digital para negocios de Zona Norte',
    'Digital marketing guides for local businesses',
  ],
  zonaNorte: ['Agencia de marketing digital en Zona Norte', 'Digital marketing agency in Zona Norte, Buenos Aires'],
  nordelta: ['Agencia de marketing digital en Nordelta', 'Digital marketing agency in Nordelta'],
  escobar: ['Agencia de marketing digital en Escobar', 'Digital marketing agency in Escobar'],
  tigre: ['Agencia de marketing digital en Tigre', 'Digital marketing agency in Tigre'],
  sanIsidro: ['Agencia de marketing digital en San Isidro', 'Digital marketing agency in San Isidro'],
  measure: ['Cómo medir consultas y ventas por WhatsApp', 'How to track WhatsApp enquiries and sales'],
  pilar: ['Agencia de marketing digital en Pilar', 'Digital marketing agency in Pilar'],
  sanMiguel: ['Agencia de redes sociales en San Miguel y Muñiz', 'Social media agency in San Miguel and Muñiz'],
  gastro: ['Agencia de marketing para restaurantes en Zona Norte', 'Restaurant marketing agency in northern Buenos Aires'],
  mexico: ['Agencia de marketing digital para México', 'Digital marketing agency for Mexico'],
  social: ['Gestión de redes sociales para empresas', 'Social media management for businesses'],
  film: ['Producción de reels para empresas en Zona Norte', 'On-location video production in Buenos Aires'],
  web: ['Diseño de páginas web para empresas', 'Website design for businesses'],
  meta: ['Agencia de Meta Ads en Argentina · Facebook e Instagram', 'Meta Ads agency in Argentina · Facebook and Instagram'],
  google: ['Agencia de Google Ads en Argentina · Zona Norte', 'Google Ads agency in Argentina · Northern Buenos Aires'],
  seo: ['Agencia SEO y GEO en Argentina · Google y ChatGPT', 'SEO and GEO agency in Argentina · Google and ChatGPT'],
  plans: ['Planes de marketing digital para empresas', 'Digital marketing plans for businesses'],
  contenido: ['Contenido para Instagram y Facebook', 'Content for Instagram and Facebook'],
  captacion: [
    'Captación con redes, Meta Ads y web incluida',
    'Captación with social media, Meta Ads and a website',
  ],
  escala: ['Escala con Meta Ads, Google Ads y sitio web', 'Escala with Meta Ads, Google Ads and a website'],
}
export const title = (id, en) => {
  if (searchTitles[id]) return searchTitles[id][en ? 1 : 0] + ' | BL Marketing'
  const name = label(id, en)
  if (id === 'home')
    return en
      ? 'BL Marketing | Digital agency in Argentina and Mexico'
      : 'BL Marketing | Agencia de marketing digital en Argentina y México'
  if (webProjects[id]) return name + (en ? ' · Web design' : ' · Diseño web') + ' | BL Marketing'
  const key = groupOf(id)
  const context =
    key === 'plans' && id !== key
      ? en
        ? name + ' plan'
        : 'Plan ' + name
      : key === 'work' && id !== key
        ? name + (en ? ' case study' : ' · Caso de éxito')
        : id === 'services'
          ? en
            ? 'Digital marketing services'
            : 'Servicios de marketing digital'
          : id === 'plans'
            ? en
              ? 'Monthly marketing plans'
              : 'Paquetes de marketing'
            : name
  return context + ' | BL Marketing'
}
