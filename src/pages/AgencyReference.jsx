import React from 'react'
import { href } from './routes.js'
import './agencyReference.css'

// Pair a service with something a prospective client can actually inspect.
// The first three examples are portfolio work. The other three are BL resources.
const examples = [
  ['pilar', 'story-laura', 'Rodajes en Pilar', 'On-site shoots in Pilar',
    'Para presentar un consultorio, empezamos por la persona que recibe al paciente.',
    'To introduce a practice, we start with the person who welcomes patients.',
    'El retrato de Laura Ybarra', 'Laura Ybarra’s portrait'],
  ['sanMiguel', 'story-alma', 'Redes en San Miguel y Muñiz', 'Social media in San Miguel and Muñiz',
    'Filmamos en el local. Si hay varias sucursales, cada anuncio lleva al WhatsApp que corresponde.',
    'We film on location. For multi-site businesses we route each ad to the right branch on WhatsApp.',
    'Una mañana en Alma de Barrio', 'A morning at Alma de Barrio'],
  ['gastro', 'gao', 'Gastronomía en Zona Norte', 'Restaurants in Zona Norte',
    'Antes de pedir, tus clientes quieren ver la porción. Mirá cómo mostramos un combinado de sushi.',
    'Show diners the portion size before they order. See how we filmed a sushi selection.',
    'Piezas de Gaori Sushi', 'Gaori Sushi campaign'],
  ['meta', 'measure', 'Facebook e Instagram Ads', 'Facebook and Instagram ads',
    'Con Captación armamos tu web y revisamos con vos cuántas consultas de WhatsApp terminaron en ventas.',
    'With Captación we build your site and check with you which WhatsApp enquiries led to sales.',
    'Planilla de consultas y ventas', 'Enquiry and sales worksheet'],
  ['google', 'leadQuality', 'Google Ads y diseño web', 'Google Ads and web design',
    'Después de una búsqueda y una visita a la web, ¿cuánto cuesta conseguir una consulta que podés atender?',
    'After a search and a website visit, how much does it cost to reach someone you can actually help?',
    'Calcular el costo por consulta', 'Calculate cost per qualified enquiry'],
  ['seo', 'geoCheck', 'SEO y búsquedas con IA', 'SEO and AI search',
    'Comparamos qué marcas aparecen en Google y ChatGPT y qué página respalda cada respuesta.',
    'We compare which businesses appear on Google and ChatGPT and check the source behind each answer.',
    'Probar el registro de citas', 'Try the citation log'],
]

export function AgencyReference({ en }) {
  const i = en ? 1 : 0
  return (
    <section className="ar-proof sp-bound" aria-labelledby="agency-reference">
      <div>
        <span className="ar-kicker">BL Marketing · Pilar, Buenos Aires</span>
        <h2 id="agency-reference">{en ? 'What would we do for your business?' : '¿Qué haríamos por tu negocio?'}</h2>
        <p>{en
          ? 'Our team in Pilar visits clients in San Miguel, Muñiz and northern Buenos Aires. For Mexican businesses we work remotely, from directing a shoot to building a website.'
          : 'Desde Pilar visitamos negocios de San Miguel, Muñiz y Zona Norte de Buenos Aires. Para las marcas de México trabajamos a distancia, desde la dirección de las tomas hasta el desarrollo web.'}</p>
        <div className="ar-coverage">
          <a href={href('zonaNorte', en)}>{en ? 'All areas we visit' : 'Zonas de rodaje'}</a>
          <a href={href('mexico', en)}>{en ? 'Services in Mexico' : 'Servicios en México'}</a>
        </div>
      </div>
      <ol>
        {examples.map(([service, example, ...text], j) => (
          <li key={service}>
            <span aria-hidden="true">0{j + 1}</span>
            <div>
              <h3><a href={href(service, en)}>{text[i]} <span aria-hidden="true">↗</span></a></h3>
              <p>{text[2 + i]}</p>
              <a className="ar-open" href={href(example, en) + (example === 'geoCheck' ? '#practica' : '')}>{text[4 + i]} <span aria-hidden="true">→</span></a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
