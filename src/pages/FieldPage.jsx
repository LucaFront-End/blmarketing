import React, { useEffect, useRef, useState } from 'react'
import { Studio } from './Studio.jsx'
import { Shot } from './Shot.jsx'
import { ToolNote } from './ToolNote.jsx'
import { Icon } from '../components/Icon.jsx'
import { reviews } from '../components/reviewData.js'
import { href, label, enquiryHref } from './routes.js'
import cholita from '../reels/cholita.mp4?url'
import gaori from '../reels/gaori.mp4?url'
import { LocalExample } from './LocalExamples.jsx'
import './fields.css'
import './fieldExamples.css'

const actions = {
  pilar: ['Coordinar un rodaje', 'Plan a shoot'],
  sanMiguel: ['Hablemos de tu local', 'Tell us about your shop'],
  gastro: ['Revisar mis reservas', 'Review my bookings'],
  mexico: ['Solicitar una cotización', 'Request a quote'],
}
const pictures = {
  pilar: ['galeria/laura-a-sm', 'galeria/laura-b-sm', 'rodajes/cool-a-sm'],
  sanMiguel: ['rodajes/alma-a-sm', 'rodajes/alma-b-sm', 'rodajes/alma-index'],
  gastro: ['cake', 'sushi', 'rodajes/tarento-a-sm'],
  mexico: ['portadas/jasman-sm', 'portadas/grupo-cab-sm', 'portadas/dilo-digital-sm'],
}

function FlightArt({ id }) {
  return (
    <div className="field-visuals" aria-hidden="true">
      <div className="fd-globe" />
      <div className="fd-track">
        <b />
        <b />
      </div>
      <div className="fd-track fd-tilt">
        <b />
      </div>
      {id === 'sanMiguel' && (
        <svg viewBox="0 0 560 560" className="fd-trail">
          <path
            d="M38 397 Q-10 262 254 283 T513 113 Q480 16 325 78"
            strokeDasharray="4 10"
            strokeLinecap="round"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M38 397 Q-10 262 254 283 T513 113 Q480 16 325 78"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="calc(1 - var(--flight))"
            fill="none"
            stroke="#ff9050"
            strokeWidth="4"
          />
        </svg>
      )}
      {pictures[id].map((photo, j) => (
        <div className={'fd-snap fd-snap-' + j} key={photo}>
          {photo.includes('/') || photo === 'contenido' ? (
            <img
              src={'/assets/' + photo + '.webp'}
              alt=""
              width="285"
              height="340"
              decoding="async"
              fetchPriority="low"
            />
          ) : (
            <Shot name={photo} />
          )}
        </div>
      ))}
      <svg viewBox="0 0 500 500" className="fd-stars">
        <defs>
          <path id="fl-spark" d="M0 -17Q2 -2 14 0Q2 2 0 17Q-2 2 -14 0Q-2 -2 0 -17" />
        </defs>
        <use href="#fl-spark" transform="translate(89 69) scale(.79)" />
        <use href="#fl-spark" transform="translate(135 431) scale(.55)" />
        <use href="#fl-spark" transform="translate(478 254) scale(.48)" />
      </svg>
    </div>
  )
}

const PickReel = React.createContext(null)
function FieldStage({ id, en, story, children, step, onSelect }) {
  const pickReel = React.useContext(PickReel)
  const flight = useRef(null)
  const nav = useRef(null)
  function jump(n) {
    const wrap = flight.current.closest('.studio')
    const pin = wrap.firstElementChild
    const span = wrap.offsetHeight - pin.offsetHeight
    if (span <= 1) {
      onSelect(n)
      return
    }
    const to = scrollY + wrap.getBoundingClientRect().top + span * (n === 0 ? 0 : (n + 0.46) / 3)
    window.scrollTo({
      top: to,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  useEffect(() => {
    const el = flight.current
    const root = el.closest('.studio')
    // Let small landscape screens and large system type flow rather than clip the copy.
    const fit = () => {
      const height = Math.max(...Array.from(el.querySelectorAll('.field-copy'), (a) => a.scrollHeight))
      const space =
        innerHeight - nav.current.offsetHeight - (document.querySelector('.bl-nav')?.offsetHeight || 80)
      root.classList.toggle('field-tall', height > space - 12)
    }
    const watcher = new ResizeObserver(fit)
    el.querySelectorAll('.field-copy').forEach((n) => watcher.observe(n))
    watcher.observe(nav.current)
    window.addEventListener('resize', fit)
    fit()
    return () => {
      watcher.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [])
  function showReel(i) {
    if (id === 'gastro') pickReel(i)
  }
  return (
    <div className="field-flight" ref={flight}>
      <div className="fd-world" aria-hidden="true" />
      <FlightArt id={id} />
      {children}
      <div className="field-words">
        {story.map(([tag, title, lead], i) => {
          const H = i === 0 ? 'h1' : 'h2'
          const active = i === step
          return (
            <div key={tag} className="field-copy" aria-hidden={!active} data-active={active}>
              <div className="fd-locator">
                <Icon name={id === 'pilar' ? 'video' : id === 'mexico' ? 'world' : 'orbit'} />
                {i === 0 && id === 'pilar'
                  ? en
                    ? 'On location · Buenos Aires'
                    : 'Rodajes · Buenos Aires'
                  : tag}
              </div>
              <H>
                {title}
                {!title.endsWith('?') && <i>.</i>}
              </H>
              <p>{lead}</p>
              <div className="fd-action">
                <a className="btn" tabIndex={active ? 0 : -1} href={enquiryHref(en, id)}>
                  {actions[id][+en]}
                </a>
                <a
                  className="fd-anchor"
                  tabIndex={active ? 0 : -1}
                  href="#ejemplos"
                  onClick={() => showReel(i)}
                >
                  {id === 'gastro'
                    ? en
                      ? 'Watch reels'
                      : 'Ver reels'
                    : id === 'mexico'
                      ? en
                        ? 'See Jasman'
                        : 'Ver Jasman'
                      : en
                        ? 'See the work'
                        : 'Ver el caso'}
                </a>
              </div>
            </div>
          )
        })}
      </div>
      <div
        className="field-controls"
        ref={nav}
        role="group"
        aria-label={en ? 'Select a scene' : 'Elegí una escena'}
      >
        {story.map(([name], n) => (
          <button type="button" key={name} onClick={() => jump(n)} aria-pressed={step === n}>
            <span>{name}</span>
          </button>
        ))}
        <div className="field-bar" aria-hidden="true" />
      </div>
    </div>
  )
}

const work = {
  pilar: [
    'story-laura',
    'Laura Ybarra',
    'galeria/laura-a',
    null,
    'Una primera visita empieza antes de entrar',
    'A first visit starts before the door',
    'En el perfil de Laura, el consultorio de Pilar es parte de su presentación. La vemos hablar a cámara y reconocemos el espacio. El rosa de las flores vuelve en el saludo de fin de año.',
    'Laura’s Pilar practice is part of her introduction. As she speaks to camera we recognise the room. The pink flowers tie her portrait to a seasonal greeting.',
    'Laura Ybarra en su consultorio',
    'Laura Ybarra in her practice',
  ],
  sanMiguel: [
    'story-alma',
    'Alma de Barrio',
    'rodajes/alma-b',
    '/assets/rodajes/alma.mp4',
    'De la barra al patio',
    'From the bar to the patio',
    'Una taza en preparación y el primer bocado de tarta muestran dos momentos distintos del café. La marca tiene locales en San Miguel y Muñiz. ¿Qué debería encontrar cada persona al tocar el enlace del perfil?',
    'A coffee in the making and a first bite of cake capture two different moments. With branches in San Miguel and Muñiz, what should people see when they tap the link in the café’s profile?',
    'Merienda en el patio de Alma de Barrio',
    'Afternoon tea on the patio at Alma de Barrio',
  ],
  mexico: [
    'site-jasman',
    'Jasman',
    'portadas/jasman',
    null,
    '¿Una llanta o un taller?',
    'A tyre or a workshop?',
    'En la portada de Jasman, dos personas pueden empezar por caminos distintos. Quien conoce la medida va al catálogo. Quien necesita asesoría busca una sucursal cercana. Explora los dos recorridos en la demo.',
    'The Jasman homepage gives customers two starting points. Choose a tyre size to browse the catalogue, or look for a nearby workshop to get advice. Try both paths in the demo.',
    'Portada del sitio de Jasman',
    'Homepage of the Jasman website',
  ],
  cho: [
    'cho',
    'Cholita Café',
    'contenido',
    cholita,
    'La merienda',
    'Afternoon coffee',
    'La vajilla conecta las tomas. Para una campaña de merienda, sumaríamos la carta de hoy y el horario de cocina.',
    'The crockery ties the shots together. For an afternoon campaign we’d add today’s menu and kitchen hours.',
    'Reel de café y pastelería de Cholita',
    'Coffee and pastries at Cholita',
  ],
  gao: [
    'gao',
    'Gaori Sushi',
    'rodajes/gaori',
    gaori,
    'El pedido',
    'The order',
    'La caja abierta deja ver cuántas piezas trae el combinado. Una consulta de delivery debería incluir la zona de entrega. Campaña de archivo de Sushi Day, promoción finalizada.',
    'The open box shows how many rolls come in the set. We’d ask for the delivery area at checkout. Archived Sushi Day campaign. The offer has ended.',
    'Reel del combinado de Gaori Sushi',
    'Gaori Sushi box reel',
  ],
  tarento: [
    'story-tarento',
    'Heladería Tarento',
    'rodajes/tarento',
    '/assets/rodajes/tarento.mp4',
    'Los sabores',
    'The flavours',
    'El cambio de textura marca los cortes. Para ayudar a elegir, acompañaríamos el reel con los gustos disponibles ese día.',
    'The changes in texture guide each cut. We’d pair the reel with a list of flavours available that day.',
    'Pasadas de cuchara entre sabores de Tarento',
    'Ice cream scoops at Tarento',
  ],
}

function Clip({ src, poster, alt, en }) {
  const ref = useRef(null)
  const stopped = useRef(false)
  const [playing, set] = useState(false)
  useEffect(() => {
    const video = ref.current
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    function update() {
      if (!visible || document.hidden || calm.matches || stopped.current) return video.pause()
      video.play().catch(() => {})
    }
    const watch = new IntersectionObserver(
      ([e]) => {
        visible = e.intersectionRatio > 0.43
        update()
      },
      { threshold: [0, 0.44] },
    )
    watch.observe(video)
    document.addEventListener('visibilitychange', update)
    calm.addEventListener('change', update)
    return () => {
      watch.disconnect()
      video.pause()
      document.removeEventListener('visibilitychange', update)
      calm.removeEventListener('change', update)
    }
  }, [src])
  function toggle() {
    const video = ref.current
    stopped.current = !video.paused
    if (stopped.current) return video.pause()
    video.play().catch(() => {})
  }
  return (
    <div className="fd-clip">
      <video
        ref={ref}
        src={src}
        aria-label={alt}
        preload="none"
        playsInline
        muted
        loop
        poster={poster}
        onPlay={() => set(true)}
        onPause={() => set(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={(playing ? (en ? 'Pause' : 'Pausar') : en ? 'Play' : 'Reproducir') + ' · ' + alt}
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M5 2v12m6-12v12" stroke="currentColor" strokeWidth="3" />
          </svg>
        ) : (
          <Icon name="play" />
        )}
      </button>
    </div>
  )
}
function WorkSample({ id, en, choice, set }) {
  const remote = id === 'mexico'
  const key = id === 'gastro' ? ['cho', 'gao', 'tarento'][choice] : id
  const data = work[key],
    pic = '/assets/' + data[2] + '.webp',
    alt = data[8 + Number(en)]
  const review = id === 'pilar' && reviews.find((item) => item.signature === data[1])
  return (
    <section
      className="fd-work sp-bound"
      id="ejemplos"
      aria-label={en ? 'Selected work' : 'Trabajo destacado'}
    >
      <div className="fd-media field-scene">
        {data[3] ? (
          <Clip key={key} src={data[3]} poster={pic} alt={alt} en={en} />
        ) : (
          <a href={href(data[0], en)}>
            <img
              className="fd-photo"
              loading="lazy"
              src={pic}
              width={remote ? 960 : 390}
              height={remote ? 540 : 630}
              alt={alt}
            />
            {id === 'pilar' && (
              <img
                className="fd-note"
                loading="lazy"
                width="240"
                height="280"
                src="/assets/galeria/laura-b-sm.webp"
                alt={en ? 'Holiday greeting' : 'Saludo de fin de año'}
              />
            )}
          </a>
        )}
        {id === 'sanMiguel' && (
          <img
            loading="lazy"
            className="fd-note"
            src="/assets/rodajes/alma-a-sm.webp"
            alt={en ? 'Coffee bar' : 'Barra del café'}
            width="200"
            height="250"
          />
        )}
      </div>
      <div className="fd-detail">
        {id === 'gastro' ? (
          <div className="fd-switch" role="group" aria-label={en ? 'Choose a reel' : 'Elegí un reel'}>
            {['Cholita', 'Gaori', 'Tarento'].map((item, i) => (
              <button type="button" key={item} aria-pressed={choice === i} onClick={() => set(i)}>
                {item}
              </button>
            ))}
          </div>
        ) : (
          <span className="fd-tag">{data[1]}</span>
        )}
        <div aria-live="polite">
          <h2>
            {data[4 + Number(en)]}
            <i>{remote ? '' : '.'}</i>
          </h2>
          <p>{data[6 + Number(en)]}</p>
        </div>
        {review && (
          <figure className="fd-client-quote">
            <blockquote>
              {en ? '“' : '«'}{review.quote[+en]}{en ? '”' : '»'}
            </blockquote>
            <figcaption>
              <img src={'/assets/clientes/' + review.logo} alt="" loading="lazy" width="36" height="36" />
              {review.signature}
            </figcaption>
          </figure>
        )}
        <div className="fd-case-links">
          <a className="fd-anchor" href={href(data[0], en)}>
            {(en ? 'Explore ' : 'Ver el caso de ') + data[1]}
          </a>
          {id === 'sanMiguel' && (
            <a className="fd-anchor" href={href('gastro', en)}>
              {en ? 'More restaurant projects' : 'Más casos de gastronomía'}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

const guides = {
  pilar: [
    [
      'Antes',
      'Before',
      '¿Qué te preguntan antes de pedir un turno?',
      'What do people ask before booking?',
      'Elegimos una consulta frecuente y la convertimos en un guion breve. Definimos horarios, quién aparece y qué espacios se pueden mostrar.',
      'We turn a frequent question into a short script. We agree on a time, who appears and which spaces to show.',
      'film',
    ],
    [
      'Durante',
      'On set',
      '¿Qué filmamos en tu negocio?',
      'What do we shoot on location?',
      'Una presentación a cámara, el espacio preparado y un detalle del servicio. Cuidamos la privacidad de tus clientes y grabamos versiones para historias y reels.',
      'An introduction, the space ready for a visit and a detail of your service. We protect customer privacy and capture versions for stories and reels.',
      'social',
    ],
    [
      'Después',
      'After',
      '¿Cómo lo conectamos con una consulta?',
      'How can viewers get in touch?',
      'La pieza lleva a una página con el servicio, la zona y un botón para consultar. Comparamos los clics con las conversaciones que efectivamente recibió tu equipo.',
      'The video leads to a page with the service, the area and an enquiry button. We compare clicks with conversations your team actually received.',
      'web',
    ],
  ],
  sanMiguel: [
    [
      'San Miguel',
      'San Miguel',
      'Quiero ir ahora',
      'I want to go now',
      'Para alguien que está cerca, mostraríamos primero la sucursal de San Miguel, el horario de hoy y cómo llegar. La carta queda a un toque para elegir en el camino.',
      'For a customer nearby, we’d start with the San Miguel location, today’s hours and directions. The menu is a tap away.',
      'web',
    ],
    [
      'Muñiz',
      'Muñiz',
      'Quiero organizar una merienda',
      'I’m planning a get-together',
      'Para un encuentro en Muñiz, el primer paso sería elegir el local. Al abrir WhatsApp, la persona puede completar el día y la cantidad de invitados.',
      'For a gathering in Muñiz, the first step would be picking the location. On WhatsApp guests can add their date and party size.',
      'meta',
    ],
  ],
  gastro: [
    [
      'Visitas',
      'Visits',
      '¿Cómo llenar el salón a la tarde?',
      'How do you attract afternoon guests?',
      'Filmamos lo que sale a esa hora y lo publicamos antes del turno. La historia lleva al menú, al horario de cocina y a la ubicación.',
      'We film what’s available and post before the afternoon shift. The story leads to the menu, kitchen hours and location.',
      'social',
    ],
    [
      'Pedidos',
      'Orders',
      '¿Cómo facilitar el delivery?',
      'How can ordering be easier?',
      'Mostramos la porción real, los ingredientes y el área de entrega antes de abrir el chat. Después revisamos qué conversaciones terminan en pedidos.',
      'We show the portion, ingredients and delivery area before starting the chat. Then we check which conversations turn into orders.',
      'meta',
    ],
    [
      'Reservas',
      'Bookings',
      '¿Cuántas mesas se confirmaron?',
      'How many tables were booked?',
      'El clic indica interés. En la reunión revisamos con el local las consultas recibidas y cuántas reservas confirmó. Si una duda se repite, la respondemos en la próxima pieza.',
      'A click shows interest. Together with the restaurant we review conversations and confirmed bookings. Repeat questions inform the next video.',
      'captacion',
    ],
  ],
  mexico: [
    [
      'Grabación',
      'Filming',
      '¿Quién graba en México?',
      'Who films in Mexico?',
      'Tu equipo recibe una lista de tomas para grabar con el celular. Si necesitas una producción profesional en tu ciudad, cotizamos el rodaje local por separado.',
      'We send your team a phone shot list. If you need a film crew in your city, local production is quoted separately.',
      'film',
    ],
    [
      'Revisión',
      'Review',
      '¿Cómo aprobamos las piezas?',
      'How do approvals work?',
      'Acordamos una hora de revisión con tu equipo. Antes de editar el lote, te compartimos una primera pieza para validar el tono y el vocabulario.',
      'We agree on a review time with your team. We send a first piece for feedback on tone and language before editing the batch.',
      'social',
    ],
    [
      'Cotización',
      'Quote',
      '¿Qué incluye la propuesta en MXN?',
      'What does the quote in MXN include?',
      'Recibes un desglose del servicio, la web incluida según tu plan y los gastos externos. Separamos la inversión en anuncios y la producción local.',
      'You receive a breakdown of the service, site included in your plan and external costs. Advertising and any local production are itemised separately.',
      'plans',
    ],
  ],
}

const questions = {
  pilar: ['Un día de rodaje', 'A day on set'],
  sanMiguel: ['Una marca, dos locales', 'One brand, two locations'],
  gastro: ['¿Qué necesita tu local?', 'What does your restaurant need?'],
  mexico: ['Así trabajamos a distancia', 'How we work remotely'],
}

function FieldGuide({ id, en }) {
  const [active, set] = useState(0)
  const t = (es, english) => (en ? english : es)
  const rows = guides[id]
  return (
    <section className="fd-guide sp-bound">
      <div>
        <h2>
          {questions[id][+en]}
          {id !== 'gastro' && <i>.</i>}
        </h2>
        {id === 'gastro' && (
          <div className="br-links" aria-label={t('Casos gastronómicos','Restaurant case studies')}>
            {['cho', 'gao', 'story-tarento'].map(key => (
              <a key={key} href={href(key,en)}>{label(key,en)}</a>
            ))}
          </div>
        )}
        {id === 'pilar' && (
          <p className="fd-example">
            {t('Con ', 'With ')}
            <a href={href('meta', en)}>Meta Ads</a>
            {t(
              ' podemos mostrar el consultorio en un reel. Si alguien ya busca un turno en Pilar, una campaña de ',
              ' we can show the practice in a reel. For someone already looking for an appointment in Pilar, a ',
            )}
            <a href={href('google', en)}>Google Ads</a>
            {t(' puede llevarlo directo a la agenda.', ' campaign can take them straight to the booking page.')}
          </p>
        )}
        {id === 'sanMiguel' && (
          <p className="fd-example">
            {t('Al ', 'When we ')}
            <a href={href('film', en)}>{t('filmar en cada local', 'film at each branch')}</a>
            {t(', elegimos qué mostrar en ', ', we choose what to share on ')}
            <a href={href('social', en)}>{t('redes sociales', 'social media')}</a>
            {t(
              '. En San Miguel destacamos el café al paso y en Muñiz, la merienda con amigos. Elegí una sucursal para probar el recorrido.',
              '. We focus on a quick coffee in San Miguel and afternoon tea with friends in Muñiz. Choose a branch to try the journey.',
            )}
          </p>
        )}
        {id === 'sanMiguel' && (
          <p className="fd-example">
            {t('En Muñiz, el reel de ', 'In Muñiz, our reel for ')}
            <a href={href('story-charly', en)}>Lo de Charly</a>
            {t(' muestra el relleno de la pasta al primer corte. Si tu prioridad es llenar un turno, probá el ', ' shows the pasta filling with the first cut. To work on filling a sitting, try our ')}
            <a href={href('bellaVista', en)}>{t('simulador de cubiertos de Bella Vista', 'Bella Vista seating calculator')}</a>.
          </p>
        )}
        {id === 'pilar' && (
          <p className="fd-example">
            {t('¿Tu negocio hace entregas en el partido de Pilar? Probá el ', 'Do you deliver across the Pilar district? Try our ')}
            <a href={href('delViso', en)}>{t('ejemplo de reparto en Del Viso', 'Del Viso delivery example')}</a>.
          </p>
        )}
        <ToolNote id={id} en={en} />
      </div>
      <div>
        <div className="fd-switch" role="group" aria-label={questions[id][+en]}>
          {rows.map((r, i) => (
            <button type="button" key={r[0]} aria-pressed={active === i} onClick={() => set(i)}>
              {r[+en]}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {rows.map((row, i) => (
            <div key={row[0]} hidden={active !== i}>
              <h3>{row[2 + Number(en)]}</h3>
              <p>{row[4 + Number(en)]}</p>
              <a className="fd-anchor" href={href(row[6], en) + (id === 'mexico' ? '?pais=mx' : '')}>
                {label(row[6], en)}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FieldPage({ id, en }) {
  const [choice, set] = useState(0)
  const t = (es, eng) => (en ? eng : es)
  const remote = id === 'mexico'
  return (
    <div className={'field field-' + id}>
      <PickReel.Provider value={set}>
        <Studio id={id} en={en} stage={FieldStage} />
      </PickReel.Provider>
      <WorkSample id={id} en={en} choice={choice} set={set} />
      <FieldGuide id={id} en={en} />
      <LocalExample id={id} en={en} />
      <section className="fd-plan sp-bound">
        <div>
          <div className="fd-tag">{t('Plan Captación', 'Captación plan')}</div>
          <h2>
            {t('Redes, anuncios y web incluida', 'Social, ads and a website')}
            <i>.</i>
          </h2>
        </div>
        <div>
          <p>
            {remote
              ? t(
                  'Tu equipo graba y en BL editamos, publicamos y gestionamos los anuncios en Meta. Al contratar incluimos un sitio de hasta tres páginas con formulario, WhatsApp y SEO básico.',
                  'Your team films and we edit, publish and manage Meta ads. Sign up and get a website of up to three pages with a form, WhatsApp and basic SEO.',
                )
              : t(
                  'Elegís una o dos jornadas de filmación al mes en la zona acordada. Publicamos dos veces por semana, con cuatro reels al mes, y gestionamos hasta dos campañas en Meta. Al empezar te armamos sin cargo una web de hasta tres páginas con WhatsApp, formulario y SEO básico.',
                  'Choose one or two shoots a month in the agreed area. We publish twice weekly, including four reels a month, and run up to two Meta campaigns. At signup you get a free website of up to three pages with WhatsApp, a form and basic SEO.',
                )}
          </p>
          <p>
            {t(
              'El dominio, el alojamiento y la inversión en pauta se pagan aparte.',
              'Domain, hosting and ad spend are separate.',
            )}
          </p>
          <div className="fd-action">
            <a className="btn" href={href('captacion', en) + (remote ? '?pais=mx' : '')}>
              {t('Ver Captación', 'See Captación')}
            </a>
            <a className="fd-anchor" href={href('plans', en) + (remote ? '?pais=mx' : '')}>
              {t('Comparar planes', 'Compare plans')}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
