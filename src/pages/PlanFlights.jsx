import React from 'react'
import { Icon } from '../components/Icon.jsx'
import { href, label, packageIDs } from './routes.js'
import { Shot } from './Shot.jsx'
import './planFlights.css'

function Next({ en }) {
  return (
    <a className="pf-next" href="#explorar">
      {en ? 'See what’s included' : 'Ver qué incluye'}
      <span aria-hidden="true">↓</span>
    </a>
  )
}

function Planetarium({ en, mx, story, step, children }) {
  const link = (id) => href(id, en) + (mx ? '?pais=mx' : '')
  const selected = packageIDs[step]
  const lines = en
    ? [
        'Send us your footage. We plan the month and publish two posts a week.',
        'Add production, up to two Meta campaigns and a website of up to three pages.',
        'Run up to four campaigns across Meta and Google, with a website of up to five pages.',
      ]
    : [
        'Mandanos tus tomas. Armamos el calendario y publicamos dos posteos por semana.',
        'Sumamos producción, hasta dos campañas en Meta y una web de hasta tres páginas.',
        'Gestionamos hasta cuatro campañas entre Meta y Google e incluimos una web de hasta cinco páginas.',
      ]
  return (
    <div className="pf-dome">
      <div className="pf-rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <h2 key={selected}>
        {story[step][1]}
        <i>.</i>
      </h2>
      {packageIDs.map((id, i) => (
        <a
          className="pf-object"
          key={id}
          style={{ '--pf-i': i }}
          data-lit={step === i}
          href={link(id)}
          aria-label={(en ? 'Explore ' : 'Ver ') + label(id, en)}
        >
          <img src={'/assets/' + ['camera', 'ad', 'web'][i] + '.webp'} alt="" draggable="false" />
          <span>{label(id, en)}</span>
        </a>
      ))}
      {children}
      <div className="pf-answer">
        <p>{lines[step]}</p>
        <a href={link(selected)}>
          {en ? 'Explore ' : 'Ver '}
          {label(selected, en)}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}

// Each print travels from the edge of the table through the cut strip to its
// own day in the calendar. Keep the original, cropped photograph throughout.
const prints = [
  ['coffee', 10, 21, -16, 'Lun', 'Mon'],
  ['toast', 20, 43, 9, 'Mar', 'Tue'],
  ['cake', 66, 13, 12, 'Mié', 'Wed'],
  ['dessert', 88, 23, -9, 'Jue', 'Thu'],
  ['table', 78, 55, 15, 'Vie', 'Fri'],
]

function Darkroom({ en, story, step, children }) {
  const caption = en
    ? [
        'Send the photos and clips you already have. We’ll pick the moments that tell the story.',
        'We cut the footage into a reel and use the photos to answer a customer’s question in stories.',
        'You approve the calendar before we post. The two monthly reels count towards your two weekly posts.',
      ]
    : [
        'Mandanos tus fotos y videos. Elegimos las escenas que cuentan cómo llega cada plato a la mesa.',
        'Editamos un reel y usamos las fotos para responder en historias una pregunta del mostrador.',
        'Vos aprobás el calendario. Los dos reels del mes cuentan dentro de los dos posteos semanales.',
      ]
  return (
    <div className="pf-paper">
      <div className="pf-table" aria-hidden="true">
        <div className="pf-negative" />
        <div className="pf-agenda">
          <Icon name="schedule" />
          {en ? 'This week' : 'Esta semana'}
        </div>
        {prints.map(([name, x, y, roll, esDay, enDay], i) => (
          <div
            className="pf-print"
            key={name}
            style={{ '--pf-i': i, '--pf-x': x, '--pf-y': y, '--pf-roll': roll + 'deg' }}
          >
            <div>
              <Shot name={name} />
            </div>
            <b>{en ? enDay : esDay}</b>
            <span>{i === 1 ? 'Reel' : i === 3 ? 'Post' : en ? 'Story' : 'Historia'}</span>
          </div>
        ))}
        <div className="pf-focus" />
      </div>
      {children}
      <div className="pf-editor">
        <span>{story[step][0]}</span>
        <h2>
          {story[step][1]}
          <i>.</i>
        </h2>
        <p>{caption[step]}</p>
        {step === 2 && <Next en={en} />}
      </div>
    </div>
  )
}

function Workshop({ en, step }) {
  if (step === 0)
    return (
      <div className="pf-ad">
        <div>
          <b>V</b>
          <strong>Velvet Interiores</strong>
          <small>{en ? 'Sponsored' : 'Publicidad'}</small>
        </div>
        <div>
          <Shot name="chair" />
          <span>{en ? 'New fabric for your chair?' : '¿Retapizamos tu sillón?'}</span>
        </div>
        <div>
          {en ? 'Send us a photo' : 'Mandanos una foto'} <span>↗</span>
        </div>
      </div>
    )
  if (step === 1)
    return (
      <div className="pf-site">
        <div>
          <i />
          <i />
          <i />
          <span>velvetinteriores.com</span>
        </div>
        <img src="/assets/velvet.jpg" alt="" width="1430" height="900" />
        <span>
          <Icon name="wa" />
        </span>
      </div>
    )
  return (
    <div className="pf-dialog">
      <div>
        <div>
          <Shot name="chair" />
        </div>
        {en ? 'Hi! Could I get a quote for this chair?' : '¡Hola! ¿Me cotizás este sillón?'}
        <svg viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m1 6 5 5 9-10M9 7l4 4 8-10" />
        </svg>
      </div>
      <p>{en ? 'Of course! How wide is it?' : '¡Claro! ¿Cuánto mide de ancho?'}</p>
    </div>
  )
}

function Tunnel({ en, story, step, children }) {
  return (
    <div className="pf-tunnel">
      <div className="pf-vanish" aria-hidden="true">
        {Array.from({ length: 15 }, (_, i) => (
          <span key={i} style={{ '--pf-i': i - 12 }} />
        ))}
      </div>
      <div className="pf-screen" aria-hidden="true">
        <Workshop step={step} en={en} />
      </div>
      {children}
      <div className="pf-subs">
        <h2>{story[step][0]}</h2>
        <p>{story[step][2]}</p>
        {step === 2 && <Next en={en} />}
      </div>
    </div>
  )
}

// The dawn landscape recedes as the route climbs past Fuji. Two cubic
// bends on the map correspond to the two changes of course in the CSS.
function Horizon() {
  return (
    <div className="pf-horizon" aria-hidden="true">
      <div className="pf-sun" />
      <svg viewBox="0 0 1300 420" preserveAspectRatio="none">
        <path
          fill="#ce8d90"
          d="M0 98 99 130 150 118 320 177 490 140 890 235 997 112 1130 162 1204 110 1300 130V420H0Z"
        />
        <path fill="#77759d" d="M0 235Q354 194 531 57L571 24 609 27 635 23Q806 189 1300 239V420H0Z" />
        <path fill="#545982" d="M387 245 500 151 604 28 635 23Q806 189 1300 239V420H0Z" />
        <path
          fill="#fff2dd"
          d="M395 133Q502 87 571 24L609 27 635 23Q701 88 810 132L679 90 702 121 623 61 607 93 608 59 555 97 563 77 490 118 513 94Z"
        />
        <path
          fill="#383f67"
          d="M0 190Q146 197 235 234C359 259 392 233 513 248L749 228 815 246 998 206 1085 241 1300 159V420H0Z"
        />
        <path fill="#242f4d" d="M0 253 Q381 310 639 282T1300 218V420H0Z" />
      </svg>
    </div>
  )
}

const course = 'M200 935V689C200 640 770 587 770 527V456C770 402 230 359 230 300V125'
function Ascent({ en, story, step, children }) {
  const caption = en
    ? [
        'A traveller sees a reel about Japan. The trip is still months away.',
        'They search for Japan trips in April. Our ad takes them to the itinerary for that departure.',
        'Two enquiries, one traveller. We match them to a single booking before adjusting the ad spend.',
      ]
    : [
        'Un viajero ve un reel de Japón. Todavía faltan meses para elegir la fecha.',
        'Busca un viaje a Japón en abril. Nuestro anuncio lo lleva al itinerario de esa salida.',
        'Dos consultas, un viajero. Cruzamos los datos para contar una sola venta y ajustar la inversión.',
      ]
  return (
    <div className="pf-climb">
      <Horizon />
      <div className="pf-mist" aria-hidden="true" />
      <svg className="pf-course" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d={course} strokeDasharray="3 9" />
        <path d={course} className="pf-trace" pathLength="1" strokeDasharray="1" />
      </svg>
      {children}
      <div className="pf-altitude">
        <span>{['Meta Ads', 'Google Ads', en ? 'Booking confirmed' : 'Reserva confirmada'][step]}</span>
        <h2>
          {story[step][1]}
          <i>.</i>
        </h2>
        <p>{caption[step]}</p>
        {step === 1 && (
          <div className="pf-query">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 7 7" />
            </svg>
            {en ? 'Japan trips in April' : 'viajes a Japón en abril'}
          </div>
        )}
        {step === 2 && <Next en={en} />}
      </div>
    </div>
  )
}

const routes = { plans: Planetarium, contenido: Darkroom, captacion: Tunnel, escala: Ascent }
export function PlanFlights({ id, en, mx, story, step, children }) {
  const Flight = routes[id]
  return (
    <Flight en={en} mx={mx} story={story} step={step}>
      {children}
    </Flight>
  )
}
