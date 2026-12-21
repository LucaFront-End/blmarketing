import { clients, caseLabel } from '../components/clients.js'
import React, { useEffect, useRef, useState } from 'react'
import { PagePilot } from './PagePilot.jsx'
import { Icon } from '../components/Icon.jsx'
import { href, label, intro, serviceIDs, packageIDs } from './routes.js'
import cake from '../reels/cholita.mp4?url'
import sushi from '../reels/gaori.mp4?url'
import './launch.css'
import './serviceLaunch.css'
import { Gallery } from './Gallery.jsx'

import { Shot } from './Shot.jsx'

function Loop({ food = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current,
      mq = matchMedia('(prefers-reduced-motion: reduce)')
    let inside = false
    const play = () => {
      if (inside && !mq.matches && !document.hidden) el.play().catch(() => {})
      else el.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      inside = entry.isIntersecting
      play()
    })
    observer.observe(el)
    document.addEventListener('visibilitychange', play)
    mq.addEventListener('change', play)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', play)
      mq.removeEventListener('change', play)
      el.pause()
    }
  }, [])
  return (
    <span className="jl-loop" aria-hidden="true">
      <Shot name={food ? 'sushi' : 'cake'} />
      <video
        ref={ref}
        muted
        playsInline
        loop
        preload="none"
        src={food ? sushi : cake}
        onPlaying={(e) => (e.target.dataset.ready = 'yes')}
      />
    </span>
  )
}

function Phone({ food = false, en = false, video = false }) {
  return (
    <div className="jl-phone" aria-hidden="true">
      {video ? <Loop food={food} /> : <Shot name={food ? 'sushi' : 'coffee'} />}
      <div className="jl-meter">
        <b />
        <b />
        <b />
      </div>
      <div className="jl-caption">
        <b>{food ? 'gaori.sushi' : 'cholitacafe'}</b>
        <span>
          {food ? (en ? 'Dinner for two' : 'Cena para dos') : en ? 'Coffee break' : 'Hora de merendar'}
        </span>
      </div>
    </div>
  )
}
function Photo({ name, kind = 'post' }) {
  return (
    <div className={'jl-photo jl-' + kind} aria-hidden="true">
      <Shot name={name} />
      {kind === 'post' && (
        <svg
          viewBox="0 0 135 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path fill="#ff6948" stroke="#ff6948" d="M9 15 2 8A4.2 4.2 0 0 1 9 3.4 4.2 4.2 0 0 1 16 8Z" />
          <path d="M24 15l1-4a6.6 6.6 0 1 1 3 3ZM43 3l15-1-5 13-3-7-7-5Zm7 5 8-6M122 2h10v13l-5-4-5 4Z" />
        </svg>
      )}
    </div>
  )
}

function Orbit({ second = false }) {
  return (
    <div className={'jl-orbit' + (second ? ' jl-other' : '')} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
}
function Sky() {
  return (
    <div className="jl-sky" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
}
const clamp = (x) => Math.max(0, Math.min(1, x))
function smooth(x) {
  const p = clamp(x)
  return p * p * (3 - 2 * p)
}
// The hero and the WebGL rig share one continuous, reversible scroll position.
function useScroll(ref) {
  useEffect(() => {
    const root = ref.current,
      stage = root.firstElementChild,
      media = matchMedia('(max-height: 649px)')
    let raf = 0,
      prev = -1,
      goal = 0,
      now = 0,
      then = 0
    const draw = (time) => {
      raf = 0
      const dt = Math.min(75, time - then || 17)
      then = time
      now += (goal - now) * (1 - Math.exp(-dt / 63))
      if (Math.abs(goal - now) < 0.001) now = goal
      if (prev !== now) {
        prev = now
        const u = smooth(now / 0.88)
        stage.style.setProperty('--p', String(u))
        stage.style.setProperty('--arc', String(Math.sin(Math.PI * u)))
        stage.style.setProperty('--hide', String(smooth((now - 0.1) / 0.39)))
        stage.style.setProperty('--show', String(smooth((now - 0.34) / 0.39)))
        const phase = media.matches ? 'off' : now > 0.412 ? 'in' : 'out'
        if (phase !== stage.dataset.phase) stage.dataset.phase = phase
        for (const el of stage.querySelectorAll('[data-layer]'))
          el.inert = !media.matches && el.dataset.layer !== stage.dataset.phase
      }
      if (now !== goal) raf = requestAnimationFrame(draw)
    }
    const read = () => {
      const total = root.offsetHeight - stage.offsetHeight
      goal = media.matches ? 0 : clamp(-root.getBoundingClientRect().top / Math.max(1, total))
      if (prev < 0) now = goal
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const reset = () => {
      prev = -1
      read()
    }
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', reset)
    media.addEventListener('change', reset)
    read()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', reset)
      media.removeEventListener('change', reset)
    }
  }, [])
}
function Mark({ children, icon = 'orbit' }) {
  return (
    <span className="jl-mark">
      <Icon name={icon} />
      {children}
    </span>
  )
}
function Jump({ en, children, target = '#explorar', icon = 'mouse' }) {
  return (
    <a className="jl-cta" href={target}>
      <Icon name={icon} />
      {children ?? (en ? 'See what’s included' : 'Ver qué incluye')}
    </a>
  )
}
function Title({ children }) {
  return (
    <h1>
      {children}
      <i>.</i>
    </h1>
  )
}
function Pilot({ id, en }) {
  return (
    <div className="jl-pilot">
      <PagePilot scene={id} en={en} />
    </div>
  )
}
function Fan() {
  return (
    <div className="jl-fan" aria-hidden="true">
      <div>
        <Photo name="coffee" kind="print" />
      </div>
      <div>
        <Photo name="dessert" />
      </div>
      <div>
        <Photo name="cake" />
      </div>
      <div>
        <Photo name="toast" kind="print" />
      </div>
    </div>
  )
}
function Feature({ id, en, mx }) {
  const t = (es, eng) => (en ? eng : es)
  if (id === 'contenido')
    return (
      <>
        <div className="jl-focus">
          <Mark icon="video">{t('Plan de redes', 'Social media plan')}</Mark>
          <Title>Contenido</Title>
        </div>
        <Fan />
        <div className="jl-low">
          <p>
            {t(
              'Vos nos pasás las tomas. Nosotros las convertimos en un mes de publicaciones para Instagram y Facebook.',
              'Send us your footage. We turn it into a month of posts for Instagram and Facebook.',
            )}
          </p>
          <Jump en={en} target="#historia">
            {t('Ver la edición', 'See the edit')}
          </Jump>
        </div>
      </>
    )
  if (id === 'captacion')
    return (
      <>
        <div className="jl-lead">
          <Mark icon="target">{t('Plan más vendido', 'Best selling plan')}</Mark>
          <Title>Captación</Title>
          <p>
            {t(
              mx
                ? 'Dirigimos las tomas a distancia y gestionamos redes y anuncios en Meta. Incluimos una web gratis de hasta tres páginas.'
                : 'Filmamos, publicamos y hacemos anuncios en Meta. Tu web de hasta tres páginas va gratis al contratar.',
              mx
                ? 'We direct shoots remotely, manage social and run Meta ads. Includes a free website of up to three pages.'
                : 'We produce your content, post it and run Meta ads. Get a free website of up to three pages when you sign up.',
            )}
          </p>
          <Jump en={en} target="#historia">
            {t('Seguir una consulta', 'Follow an enquiry')}
          </Jump>
        </div>
        <div className="jl-lift">
          <div className="jl-ring" />
          <Phone en={en} food video />
          <div className="jl-chat">
            <Icon name="wa" />
            {t('¿Tienen mesa para dos?', 'Table for two?')}
          </div>
        </div>
      </>
    )
  if (id === 'escala')
    return (
      <>
        <div className="jl-lead">
          <Mark icon="report">{t('Plan multicanal', 'Multi-channel plan')}</Mark>
          <Title>Escala</Title>
          <p>
            {t(
              'Meta y Google Ads con un mismo objetivo de ventas. Sumamos contenido y un sitio de hasta cinco páginas gratis.',
              'Meta and Google Ads with a shared sales goal. Includes social content and a free website of up to five pages.',
            )}
          </p>
          <Jump en={en} target="#historia">
            {t('Comparar canales', 'Compare channels')}
          </Jump>
        </div>
        <div className="jl-planet">
          <span />
        </div>
        <div className="jl-streams">
          <Orbit />
          <Orbit second />
          <b>Google Ads</b>
          <b>Meta Ads</b>
        </div>
      </>
    )
  if (id === 'about')
    return (
      <>
        <div className="jl-team">
          <Title>
            <span>{t('Somos', 'We are')}</span> <span>BL</span>
          </Title>
        </div>
        <div className="jl-low">
          <p>
            {t(
              'Una agencia entre Argentina y México. Juntamos a quienes filman, diseñan y gestionan tus campañas en una misma mesa.',
              'One agency across Argentina and Mexico. Your filmmakers, designers and campaign specialists work together at the same table.',
            )}
          </p>
          <Jump target="#historia" en={en}>
            {t('Conocé al equipo', 'Meet the team')}
          </Jump>
        </div>
      </>
    )
  return null
}

function Reel({ en }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = ref.current,
      stage = el.closest('[data-journey]')
    let visible = false
    const play = () => {
      if (visible && !document.hidden && !paused && ['in', 'off'].includes(stage.dataset.phase))
        el.play().catch(() => setPlaying(false))
      else el.pause()
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        play()
      },
      { threshold: 0.32 },
    )
    const change = new MutationObserver(play)
    change.observe(stage, { attributes: true, attributeFilter: ['data-phase'] })
    observer.observe(el)
    document.addEventListener('visibilitychange', play)
    return () => {
      observer.disconnect()
      change.disconnect()
      document.removeEventListener('visibilitychange', play)
      el.pause()
    }
  }, [paused])
  return (
    <div className="jl-reel">
      <div className="jl-phone">
        <span className="jl-loop">
          <Shot name="cake" />
          <video
            ref={ref}
            muted
            playsInline
            loop
            preload="metadata"
            aria-label={en ? 'Cholita Café original reel' : 'Reel original de Cholita Café'}
            src={cake}
            onPlaying={(e) => {
              e.target.dataset.ready = 'yes'
              setPlaying(true)
            }}
            onPause={() => setPlaying(false)}
          />
        </span>
        <button
          type="button"
          aria-label={playing ? (en ? 'Pause reel' : 'Pausar reel') : en ? 'Play reel' : 'Reproducir reel'}
          onClick={() => {
            const el = ref.current
            if (el.paused) {
              setPaused(false)
              el.play().catch(() => {})
            } else {
              setPaused(true)
              el.pause()
            }
          }}
        >
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
      </div>
    </div>
  )
}
function TakeTwo({ id, en, mx }) {
  const t = (es, eng) => (en ? eng : es)
  const plans = packageIDs.includes(id)
  const script = {
    contenido: [
      t('Cholita Café · Reel original', 'Cholita Café · Original reel'),
      t('De la toma al reel', 'From clip to reel'),
      t(
        'Abrimos con el detalle más tentador, cortamos al ritmo de la acción y cerramos con el producto servido. En tu plan editamos el material que nos mandás.',
        'Start on a mouthwatering detail, cut on movement and end on the finished dish. We use footage you send for this plan.',
      ),
      t(
        '2 posteos por semana, incluidos 2 reels al mes. Una historia por día de lunes a viernes.',
        '2 posts a week, including 2 reels a month. One story each weekday.',
      ),
    ],
    captacion: [
      t('Ejemplo de campaña', 'Sample campaign'),
      t('Del anuncio a la mesa', 'From ad to table'),
      t(
        'Quien vio el menú para dos abre la web y encuentra los platos, el horario y el botón de reserva. Medimos ese clic y revisamos con tu equipo cuántas mesas se confirmaron.',
        'Anyone who sees a dinner ad finds the dishes, hours and booking button on your site. We track clicks and ask your team how many tables were booked.',
      ),
      mx
        ? t(
            'En México, dirigimos a distancia y editamos lo que graba tu equipo.',
            'In Mexico we direct remotely and edit footage your team shoots.',
          )
        : t(
            'En Argentina incluimos una o dos jornadas de producción al mes en la zona acordada.',
            'In Argentina we include one or two on-site shoots a month in the agreed area.',
          ),
    ],
    escala: [
      t('Ejemplo con datos simulados', 'Illustrative figures'),
      t('¿Más consultas o más ventas?', 'More leads or more sales?'),
      t(
        'Con la misma inversión, Meta trajo más consultas y Google cerró más ventas. Antes de mover presupuesto, compararíamos el margen de cada venta.',
        'At equal spend, Meta brought more enquiries and Google closed more sales. We’d compare margins before shifting budget.',
      ),
      t(
        'Cada semana revisamos hasta diez oportunidades con vos, sin contar dos veces el mismo contacto.',
        'Each week we review up to ten opportunities with you and remove duplicate contacts.',
      ),
    ],
    about: [
      t('Cómo nos organizamos', 'How we work together'),
      t('Una mesa de trabajo', 'At the same table'),
      t(
        'Redes define los temas y los textos. Producción arma el guion y la lista de tomas. Web y pauta conectan cada pieza con una acción que se pueda medir.',
        'Social plans the stories and copy. Production prepares scripts and shot lists. Web and ads connect each piece to a measurable action.',
      ),
      t(
        'Vos traés las preguntas de tus clientes y aprobás el calendario. Nosotros coordinamos al resto.',
        'You bring customer questions and sign off on the calendar. We coordinate everything else.',
      ),
    ],
  }
  const [tag, headline, copy, extra] = script[id]
  return (
    <>
      <div className="jl-notes">
        <Mark icon={id === 'escala' ? 'report' : 'orbit'}>{tag}</Mark>
        <h2>
          {headline}
          {id !== 'escala' && <i>.</i>}
        </h2>
        <p>{copy}</p>
        <p>{extra}</p>
        <Jump en={en} target="#recorrido">
          {plans
            ? t('Ver el plan en acción', 'See the plan in action')
            : t('Conocé las marcas', 'Meet the brands')}
        </Jump>
        {id === 'contenido' && (
          <a className="jl-case-link" href={href('cho', en)}>
            {t('Ver caso', 'See case')}
          </a>
        )}
      </div>
      <div className="jl-demo">
        {id === 'contenido' && <Reel en={en} />}
        {id === 'captacion' && (
          <div className="jl-menu">
            <Shot name="sushi" />
            <h3>{t('Cena para dos', 'Dinner for two')}</h3>
            <p>{t('24 piezas · Desde las 20 h', '24 pieces · From 8 PM')}</p>
            <span>
              <Icon name="wa" />
              {t('Reservar mesa', 'Book a table')}
            </span>
          </div>
        )}
        {id === 'escala' && (
          <dl className="jl-data">
            {[
              ['Meta Ads', 40, 6],
              ['Google Ads', 24, 8],
            ].map(([name, n, s]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  <b>{s}</b> {t('ventas', 'sales')}
                  <span>
                    {n} {t('consultas', 'enquiries')}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {id === 'about' && (
          <div className="jl-board">
            <Photo name="coffee" />
            <Photo name="sushi" />
            <Photo name="chair" />
          </div>
        )}
      </div>
    </>
  )
}

function Journey({ id, en, mx }) {
  const ref = useRef(null)
  useScroll(ref)
  return (
    <div ref={ref} className="jl-journey" data-id={id}>
      <section className="jl-stage" data-journey="">
        <Sky />
        <div className="jl-open" data-layer="out">
          <Feature id={id} en={en} mx={mx} />
        </div>
        <div className="jl-finish" data-layer="in">
          <TakeTwo id={id} en={en} mx={mx} />
        </div>
        <Pilot id={id} en={en} />
        {id === 'about' && (
          <div className="sp-orbit-hits">
            {clients.map((c) => (
              <a key={c.page} data-brand-hit="" href={href(c.page, en)} aria-label={caseLabel(c, en)} />
            ))}
          </div>
        )}
      </section>
      <span id="historia" aria-hidden="true" />
    </div>
  )
}

function Directory({ id, en, mx, pick, setPick }) {
  const t = (a, b) => (en ? b : a)
  const plans = id === 'plans'
  const selected = packageIDs[pick]
  const notes = [
    t(
      'Organizamos tus fotos y videos en un calendario de Instagram y Facebook.',
      'We turn your photos and videos into a calendar for Instagram and Facebook.',
    ),
    t(
      'Sumamos producción, anuncios en Meta y una web gratis de hasta tres páginas.',
      'Add content production, Meta ads and a free site of up to three pages.',
    ),
    t(
      'Combinamos Meta y Google Ads con un sitio gratis de hasta cinco páginas.',
      'Combine Meta and Google Ads with a free website of up to five pages.',
    ),
  ]
  if (plans)
    return (
      <section className="jl-deck jl-plans" data-plan={selected}>
        <Sky />
        <div className="jl-deck-title">
          <Title>{label(id, en)}</Title>
          <p>
            {t('Elegí por objetivo. Podés renovar mes a mes.', 'Choose by goal. Renew one month at a time.')}
          </p>
        </div>
        <div className="jl-hangar">
          <Orbit />
          <Orbit second />
          <Pilot id={selected} en={en} />
        </div>
        <div className="jl-pick">
          <div role="group" aria-label={t('Elegí tu objetivo', 'Choose your goal')}>
            {packageIDs.map((key, n) => (
              <button type="button" key={key} onClick={() => setPick(n)} aria-pressed={pick === n}>
                <Icon name={['schedule', 'target', 'report'][n]} />
                {
                  [
                    t('Tener presencia', 'Stay active'),
                    t('Recibir consultas', 'Get leads'),
                    t('Sumar canales', 'Add channels'),
                  ][n]
                }
              </button>
            ))}
          </div>
          <div className="jl-choice" key={selected} aria-live="polite">
            <h2>
              {label(selected, en)}
              <i>.</i>
            </h2>
            {pick === 1 && <b>{t('Más vendido', 'Best seller')}</b>}
            <p>{notes[pick]}</p>
          </div>
          <div className="jl-deck-links">
            <Jump en={en} target={href(selected, en) + (mx ? '?pais=mx' : '')} icon="orbit">
              {t('Ver plan', 'View plan')}
            </Jump>
            <a href="#explorar">{t('Comparar los tres', 'Compare all')}</a>
          </div>
        </div>
      </section>
    )
  return (
    <section className="jl-deck jl-services">
      <Sky />
      <div className="jl-deck-title">
        <Title>{label(id, en)}</Title>
        <p>
          {t(
            'Explorá cada servicio y probá cómo funciona con un ejemplo.',
            'Explore each service and try a working example.',
          )}
        </p>
      </div>
      <div className="jl-system">
        <Orbit />
        <Orbit second />
        <Pilot id={id} en={en} />
        {serviceIDs.map((key, n) => (
          <a data-key={key} href={href(key, en)} key={key}>
            <Icon name={['chat', 'video', 'target', 'report', 'world', 'orbit'][n]} />
            {label(key, en)}
          </a>
        ))}
      </div>
      <Jump en={en} target="#recorrido">
        {t('Ver una campaña', 'See a campaign')}
      </Jump>
    </section>
  )
}

function Service({ id, en, mx }) {
  const t = (a, b) => (en ? b : a)
  const keywords = {
    social: t('Planificación y diseño', 'Planning and design'),
    film: t('Guion, rodaje y edición', 'Script, filming and edit'),
    meta: mx ? t('Facebook e Instagram · México', 'Facebook and Instagram · Mexico') : t('Facebook e Instagram · Argentina', 'Facebook and Instagram · Argentina'),
    google: t('Campañas de búsqueda', 'Search campaigns'),
    web: t('Del diseño a la publicación', 'From design to launch'),
    seo: t('Tu sitio en buscadores e IA', 'Your site in search and AI'),
  }
  const action = {
    social: t('Ver una semana', 'See a week'),
    film: t('Ver cómo se filma', 'Go behind the scenes'),
    meta: t('Seguir un anuncio', 'Follow an ad'),
    google: t('Seguir una búsqueda', 'Follow a search'),
    web: t('Explorar el diseño', 'Explore the design'),
    seo: t('Ver un ejemplo', 'See an example'),
  }
  const visuals = {
    meta: (
      <>
        <div className="jl-echo" />
        <div className="jl-broadcast">
          <Photo name="sushi" />
          <Photo name="roll" />
          <span>
            <Icon name="chat" />
            {t('¿Cómo hago un pedido?', 'How do I order?')}
          </span>
        </div>
      </>
    ),
    google: (
      <>
        <div className="jl-glass">
          <span />
        </div>
        <div className="jl-search">
          <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <span>{mx ? t('tapizar sillón en CDMX', 'sofa reupholstery Mexico City') : t('tapizar sillón en Pilar', 'sofa reupholstery in Pilar')}</span>
        </div>
      </>
    ),
    seo: (
      <>
        <div className="jl-radar">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="jl-question">
          {t('¿Qué incluye el viaje a Japón?', 'What’s included in the Japan tour?')}
        </div>
        <Photo name="fuji" kind="print" />
        <div className="jl-answer">
          <Icon name="world" />
          {t('Itinerario · Japón', 'Itinerary · Japan')}
        </div>
      </>
    ),
  }
  return (
    <section className={'jl-service jl-' + id}>
      <Sky />
      <div className="jl-info">
        <Mark icon={['film', 'social'].includes(id) ? 'video' : id === 'web' ? 'world' : 'orbit'}>
          {keywords[id]}
        </Mark>
        <Title>{id === 'meta' ? t('Agencia de Meta Ads', 'Meta Ads agency') : label(id, en)}</Title>
        <p>{mx && id === 'google'
          ? t('Gestionamos Google Ads para empresas en México. Diseñamos la web y medimos qué búsquedas generan consultas por WhatsApp.', 'We run Google Ads for businesses in Mexico. We build the website and track which searches lead to WhatsApp enquiries.')
          : mx && id === 'meta'
            ? t('Gestionamos Facebook Ads e Instagram Ads en México. Con Captación creamos tu web y medimos contigo qué consultas de WhatsApp se convierten en ventas.', 'We manage Facebook and Instagram ads in Mexico. With Captación we build your website and check which WhatsApp enquiries become sales.')
            : intro(id, en)}</p>
        <Jump en={en} target="#recorrido">
          {action[id]}
        </Jump>
      </div>
      <div className="jl-art">
        {visuals[id]}
        <Pilot id={id} en={en} />
      </div>
    </section>
  )
}
export function Launch({ id, en, mx, pick, setPick }) {
  if (['social', 'web', 'film'].includes(id)) return null
  if (id === 'work') return <Gallery en={en} />
  if (packageIDs.includes(id) || id === 'about') return <Journey id={id} en={en} mx={mx} />
  if (id === 'services' || id === 'plans')
    return <Directory id={id} en={en} mx={mx} pick={pick} setPick={setPick} />
  if (serviceIDs.includes(id)) return <Service id={id} en={en} mx={mx} />
  return null
}
export function Hotline({ en }) {
  return (
    <div className="jl-hot">
      <div className="jl-waves">
        <span />
        <span />
        <span />
      </div>
      <Mark icon="chat">{en ? 'Free 20-minute first call' : 'Primera charla sin cargo · 20 min'}</Mark>
      <Title>{en ? 'Let’s talk' : 'Hablemos'}</Title>
      <Pilot id="contact" en={en} />
    </div>
  )
}
