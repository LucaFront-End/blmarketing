import React from 'react'
import { href, label, resolvePath, menuFields } from './routes.js'
import { localEntries } from './localAreas.js'
import { relatedWork } from './relatedWork.js'
import { AgencyReference } from './AgencyReference.jsx'
import './nextStep.css'

export const briefText = {
  ...localEntries(({ brief }) => brief),
  zonaNorte: [
    'Quiero planificar una campaña para mi negocio en Zona Norte.',
    'I’d like to plan a campaign for my business in the northern suburbs of Buenos Aires.',
  ],
  nordelta: [
    'Quiero recibir consultas por proyectos en Nordelta.',
    'I want enquiries about projects in Nordelta.',
  ],
  escobar: [
    'Quiero planificar el contenido de mi negocio en Escobar.',
    'I’d like to plan content for my business in Escobar.',
  ],
  tigre: ['Me interesa generar más reservas en Tigre.', 'I’d like to attract more bookings in Tigre.'],
  sanIsidro: [
    'Quiero mejorar las consultas y los turnos en San Isidro.',
    'I want to improve enquiries and bookings in San Isidro.',
  ],
  pilar: ['Quiero coordinar una jornada de contenido en Pilar.', 'I’d like to plan a shoot in Pilar.'],
  sanMiguel: [
    'Quiero mejorar las consultas de mi local en San Miguel o Muñiz.',
    'I’d like to get more enquiries for my business in San Miguel or Muñiz.',
  ],
  gastro: [
    'Quiero revisar cómo llegan los pedidos y las reservas de mi local.',
    'I’d like to review how customers place orders and book tables.',
  ],
  mexico: [
    'Me interesa coordinar una producción a distancia para mi negocio en México.',
    'I’d like to plan remote production for my business in Mexico.',
  ],
}
export function FieldLinks({ en, id }) {
  return (
    <div className="br-links">
      {menuFields
        .filter((key) => key !== id)
        .map((key) => (
          <a key={key} href={href(key, en)}>
            {label(key, en)}
          </a>
        ))}
    </div>
  )
}

// Link to the local exercise that illustrates this service, not the full area directory.
const localExamples = {
  social: [
    ['vicenteLopez', 'Retiro en tienda en Vicente López', 'Store pickup in Vicente López'],
    ['villaBallester', 'Campaña de regalos en Villa Ballester', 'Gift campaign in Villa Ballester'],
  ],
  film: [
    ['grandBourg', 'Rodaje en un consultorio de Grand Bourg', 'Filming a clinic in Grand Bourg'],
    ['maschwitz', 'Guion para una cafetería de Maschwitz', 'Café reel script in Maschwitz'],
    ['acassuso', 'Video de una propiedad en Acassuso', 'Property tour in Acassuso'],
  ],
  web: [
    ['martinez', 'Catálogo de muebles en Martínez', 'Furniture catalogue in Martínez'],
    ['benavidez', 'Consulta por un salón en Benavídez', 'Venue enquiry in Benavídez'],
    ['delViso', 'Pedido de materiales en Del Viso', 'Building supplies order in Del Viso'],
  ],
  google: [
    ['tortuguitas', 'Cotizaciones industriales en Tortuguitas', 'Industrial quotes in Tortuguitas'],
    ['generalPacheco', 'Retiros para tiendas en General Pacheco', 'Parcel pickups in General Pacheco'],
    ['florida', 'Consultas para estudios en Florida, Vicente López', 'Professional enquiries in Florida, Vicente López'],
  ],
  meta: [
    ['bellaVista', 'Reservas para restaurantes en Bella Vista', 'Restaurant bookings in Bella Vista'],
    ['joseCPaz', 'Pedidos mayoristas en José C. Paz', 'Wholesale orders in José C. Paz'],
    ['olivos', 'Pedidos para llevar en Olivos', 'Takeaway orders in Olivos'],
  ],
  seo: [
    ['sanFernando', 'Búsquedas náuticas en San Fernando', 'Boat storage in San Fernando'],
    ['garin', 'Fichas de productos industriales en Garín', 'Industrial product pages in Garín'],
    ['donTorcuato', 'Cómo llegar al taller en Don Torcuato', 'Workshop directions in Don Torcuato'],
  ],
}

const guidance = {
  social: [
    'story-cool',
    'pilar',
    '¿Ya tenés fotos y videos?',
    'Do you have footage already?',
    'En Cool Tejidos, un mismo giro conecta dos prendas. Podemos trabajar con tu material o preparar un rodaje en tu negocio.',
    'At Cool Tejidos, one spin connects two outfits. We can edit existing footage or plan a shoot at your business.',
  ],
  film: [
    'pilar',
    'sanMiguel',
    'Dónde filmamos',
    'Our filming area',
    'Salimos desde Pilar. Antes de visitar tu local acordamos horarios, traslados y la lista de tomas. Mirá cómo cambia un rodaje según el negocio.',
    'We travel from Pilar. Before visiting your business we agree on timings, travel and a shot list. See how each business shapes the shoot.',
  ],
  web: [
    'site-jasman',
    'seo',
    '¿Qué busca tu cliente?',
    'What is your customer looking for?',
    'En Jasman, podés buscar un neumático por medida o elegir un taller. Antes de diseñar tu sitio, identificamos esas decisiones y qué búsquedas traen a tus clientes.',
    'On Jasman, you can search by tyre size or find a workshop. We map these decisions and the searches your customers make before we design your site.',
  ],
  google: [
    'web',
    'seo',
    'Después de la búsqueda',
    'After the search',
    'Una persona que busca tapizar un sillón necesita ver telas, trabajos y cómo cotizar. Elegimos la página de destino y comparamos las consultas con los presupuestos que enviaste.',
    'Someone looking for upholstery needs fabrics, examples and a way to request a quote. We choose the landing page and compare enquiries with quotes you sent.',
  ],
  meta: [
    'gao',
    'gastro',
    '¿Qué anuncio trajo el pedido?',
    'Which ad brought in the order?',
    'Para un restaurante, probamos mostrar el combinado entero o una pieza de cerca. Comparamos los mensajes con los pedidos que el local confirma.',
    'For a restaurant we can compare the whole sushi box with a close-up. We check the resulting conversations against orders confirmed by the restaurant.',
  ],
  seo: [
    'web',
    'google',
    '¿Cómo medimos el avance?',
    'How do we track progress?',
    'Revisamos las consultas de búsqueda y las páginas que reciben clics en Google. Con tu equipo identificamos qué contactos avanzaron a presupuesto.',
    'We review search queries and which pages attract clicks from Google. With your team we check which enquiries lead to quotes.',
  ],
  captacion: [
    'pilar',
    'gastro',
    'La web incluida en Captación',
    'The website included in Captación',
    'Al contratar, incluimos una web de hasta tres páginas con WhatsApp, formulario y SEO básico. En Argentina acordamos una o dos jornadas por mes en la zona de cobertura. Dominio, hosting y pauta se pagan aparte.',
    'When you sign up, we include a website of up to three pages with WhatsApp, a form and basic SEO. We schedule one or two shoots per month in our service area in Argentina. Hosting, domain and ad spend are separate.',
  ],
  escala: [
    'google',
    'meta',
    'Dos formas de llegar',
    'Two ways to reach you',
    'Conectamos las búsquedas de Google y los anuncios de Meta con una web de hasta cinco páginas. Revisamos el origen de las consultas que tu equipo pudo confirmar.',
    'We connect Google searches and Meta ads with a website of up to five pages. We review the source of the enquiries your team could confirm.',
  ],
  contenido: [
    'social',
    'film',
    '¿Quién hace las tomas?',
    'Who films the content?',
    'En Contenido trabajamos con tus fotos y videos para Instagram y Facebook. Si necesitás filmar en tu local, podés conocer cómo planificamos una producción.',
    'Contenido uses your existing photos and footage for Instagram and Facebook. If you need an on-site shoot, see how we plan a production.',
  ],
  work: [
    'gastro',
    'mexico',
    'Dos formas de conocer nuestro trabajo',
    'Two ways to see our work',
    'Explorá cómo filmamos para gastronomía en Argentina o cómo diseñamos una experiencia web para el mercado mexicano.',
    'Explore our shoots for restaurants in Argentina and how we design websites for the Mexican market.',
  ],
}
export function NextStep({ id, en, mx }) {
  if (id === 'missing') return null
  if (id === 'about') return <AgencyReference en={en} />
  const ref = relatedWork[href(id)]
  if (ref) {
    const [start, anchor, end] = ref[1 + Number(en)].split(/\[([^\]]+)\]/)
    const dest = resolvePath(ref[0]).id
    const extra = ['gao', 'story-tarento'].includes(id) ? 'gastro' : id === 'site-jasman' ? 'mexico' : null
    return (
      <aside className="br-prose sp-bound">
        <p>
          {start}
          <a href={href(dest, en)}>{anchor}</a>
          {end}
        </p>
        {id.startsWith('site-') && dest !== 'web' && (
          <a href={href('web', en)}>{en ? 'Our web design process' : 'Cómo diseñamos tu web'}</a>
        )}
        {extra && (
          <a href={href(extra, en)}>
            {extra === 'gastro'
              ? en
                ? 'Restaurant marketing'
                : 'Marketing gastronómico'
              : en
                ? 'How we work in Mexico'
                : 'Cómo trabajamos en México'}
          </a>
        )}
      </aside>
    )
  }
  const g = guidance[id]
  const examples = localExamples[id]
  const link = (key, text = label(key, en)) => <a href={href(key, en)}>{text}</a>
  if (g && !(id === 'captacion' && mx))
    return (
      <section className="br-context sp-bound">
        <h2>{g[2 + Number(en)]}</h2>
        <div className={examples ? 'br-detail' : undefined}>
          <p>{g[4 + Number(en)]}</p>
          <div className="br-links">
            {link(g[0])}
            {link(g[1])}
            {id === 'social' &&
              link('sanMiguel', en ? 'Reels in San Miguel and Muñiz' : 'Reels en San Miguel y Muñiz')}
            {id === 'meta' &&
              link('sanMiguel', en ? 'Promoting two cafés in San Miguel and Muñiz' : 'Campañas para dos locales en San Miguel y Muñiz')}
            {id === 'google' &&
              link('pilar', en ? 'Marketing a practice in Pilar' : 'Marketing para un consultorio en Pilar')}
            {id === 'seo' &&
              link('zonaNorte', en ? 'Marketing in northern Buenos Aires' : 'Marketing en Zona Norte')}
            {id === 'captacion' && link('meta')}
            {['meta', 'google', 'captacion', 'seo'].includes(id) && link('measure')}
          </div>
        </div>
        {examples && (
          <div className="br-examples">
            <h3>{en ? 'Local examples' : 'Ejemplos por localidad'}</h3>
            {examples.map(([key, es, english]) => (
              <a key={key} href={href(key, en)}>
                {en ? english : es}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </section>
    )
  return (
    <section className="br-context sp-bound">
      <h2>{en ? 'Where we work' : 'Dónde trabajamos'}</h2>
      <div>
        <p>
          {en
            ? 'Based in Pilar, we visit businesses in San Miguel, Muñiz and northern Buenos Aires. In Mexico we direct shoots remotely with your team.'
            : 'Estamos en Pilar y visitamos negocios en San Miguel, Muñiz y Zona Norte. En México coordinamos la producción a distancia con tu equipo.'}
        </p>
        <FieldLinks en={en} />
      </div>
    </section>
  )
}
