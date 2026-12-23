import React from 'react'
import { reviews } from '../components/reviewData.js'
import { href } from './routes.js'
import { studyNote } from './studyNotes.js'
import { Arrow } from '../components/Header.jsx'
import './evidence.css'

// Key matches by the stable asset, never by a changing carousel position.
const signatures = {
  'story-laura': 'laura-ybarra.jpg',
  'story-valencio': 'valencio.webp',
  'story-atelier': 'valencio.webp',
  'story-vidriero': 'vidriero.png',
  'story-cool': 'cool.webp',
  'story-pitburger': 'pitburger.webp',
  'story-tarento': 'tarento.webp',
  'story-vespucio': 'vespucio.jpg',
  'story-lourdes': 'lourdes.jpg',
  'story-ecogom': 'ecogom.jpg',
  'story-trillini': 'trillini.jpg',
  'story-logistica': 'logistica-flex.webp',
  'story-calafate': 'el-calafate.png',
  'site-josepja': 'josepja.png',
  'site-sutra': 'sutra.png',
  rut: 'rutaxasia.png',
}
export function ClientQuote({ id, en }) {
  const review = reviews.find(r => r.logo === signatures[id])
  if (!review) return null
  return (
    <figure className="ev-quote sp-bound">
      <span aria-hidden="true">“</span>
      <blockquote>{review.quote[+en]}</blockquote>
      <figcaption>
        <span className="review-logo" aria-hidden="true">
          <img loading="lazy" src={'/assets/clientes/' + review.logo} style={review.logoStyle} alt="" />
        </span>
        <span><b>{review.signature}</b>{en ? 'Client testimonial' : 'Testimonio del cliente'} · {review.area[+en]}</span>
      </figcaption>
    </figure>
  )
}

const related = {
  pilar: ['Pilar', 'pilar'], sanMiguel: ['San Miguel', 'san-miguel'],
  tigre: ['Tigre', 'tigre'], benavidez: ['Tigre', 'tigre'],
  bellaVista: ['San Miguel', 'san-miguel'], zonaNorte: [], gastro: [], gao: [], tables: [], blog: [],
  'story-alma': [], 'story-malbicho': [], 'story-pitburger': [],
}

export function FieldNote({ id, en }) {
  const study = studyNote(id, en)
  const rel = related[id]
  if (!rel && !study) return null
  const [zone, anchor] = rel || []
  const t = (es,eng) => en ? eng : es
  const catalogue = ['zonaNorte', 'blog'].includes(id)
  const title = catalogue ? t('Zona Norte en 190 páginas', 'Zona Norte in 190 pages') : zone
    ? (en ? 'How do restaurants in ' + zone + ' take bookings?' : '¿Cómo se reserva en restaurantes de ' + zone + '?')
    : (en ? 'From menu to table in Zona Norte' : 'De la carta a la mesa en Zona Norte')
  const detail = catalogue
    ? t('Explorá gastronomía, salud y estética, inmobiliarias y construcción.', 'Explore food, clinics, real estate and construction.')
    : t('Explorá la carta, las opciones de reserva y el acceso a WhatsApp en 100 restaurantes.', 'Explore menus, booking options and WhatsApp links across 100 restaurants.')
  const url = href(catalogue ? 'research' : 'observatory', en) + (anchor ? '#' + anchor : '')
  return (
    <a className="ev-card sp-bound" href={study?.url ?? url}>
      <span className="ev-planet" aria-hidden="true"><span>{study?.n ?? (catalogue ? 190 : 100)}</span></span>
      <span><small>{en ? 'BL Observatory · December 2026' : 'Observatorio BL · Diciembre 2026'}</small>
        <strong>{study?.title ?? title}</strong>
        {study?.detail ?? detail}
      </span><Arrow diagonal />
    </a>
  )
}

const options = [
  ['Landing', 'Landing page', 'Una oferta puntual', 'One specific offer',
   'Una campaña de Google Ads para cotizar un trabajo de obra. Mostrá la zona, un ejemplo y qué medidas hacen falta. Cerrá con un pedido de presupuesto.',
   'A Google Ads campaign for a building quote. Show the service area, one example and the measurements you need, then offer a quote request.',
   'Presupuestos válidos por visita', 'Qualified quote requests per visit', 'google'],
  ['Catálogo', 'Catalogue', 'Una decisión que requiere comparar', 'A choice between options',
   'En RutaXAsia, el viajero puede revisar un itinerario antes de escribir. Si ofrecés varias salidas, conviene que cada viaje tenga su página y que la consulta identifique la fecha.',
   'On RutaXAsia, visitors can check an itinerary before getting in touch. Give each trip its own page and include the travel date in the enquiry.',
   'Consultas con salida elegida', 'Enquiries with a departure date', 'rut'],
  ['Tienda', 'Online shop', 'Una compra que termina online', 'A purchase completed online',
   'Si el producto tiene precio y stock definidos, probá elegir una variante, calcular el envío y pagar desde el celular. En Sutra México trabajamos ese recorrido de compra.',
   'For products with a set price and stock, test choosing a variant, checking shipping and paying from a phone. We worked on this shopping journey for Sutra México.',
   'Compras confirmadas por carrito iniciado', 'Confirmed orders per cart started', 'site-sutra'],
]
export function WebChoice({ en }) {
  const t = (es, eng) => en ? eng : es
  return (
    <section className="ev-web sp-bound">
      <small>{t('Antes de pedir presupuesto', 'Before getting a quote')}</small>
      <h2>{t('¿Landing, catálogo o tienda?', 'Landing page, catalogue or shop?')}</h2>
      <p>{t('Empezá por la última acción que esperás del visitante. Esa decisión cambia las páginas, las integraciones y la forma de medir el proyecto.', 'Start with what you want visitors to do. That decision shapes the pages, integrations and how you measure the project.')}</p>
      <div>{options.map(([es,eng,heading,title,body,copy,metric,measure,to], i) => (
        <article key={to}>
          <small>0{i+1} · {t(heading,title)}</small>
          <h3>{t(es,eng)}</h3><p>{t(body,copy)}</p>
          <b>{t(metric,measure)}</b>
          <a href={href(to,en)}>{[t('Ver Google Ads','Explore Google Ads'),t('Conocer RutaXAsia','Explore RutaXAsia'),t('Ver Sutra México','See Sutra México')][i]} ↗</a>
        </article>
      ))}</div>
      <blockquote>“{reviews.find(r => r.logo === 'rutaxasia.png').quote[+en]}”<cite>RutaXAsia · {t('Testimonio del cliente','Client testimonial')}</cite></blockquote>
    </section>
  )
}
