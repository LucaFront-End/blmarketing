import { Chapter } from './Chapter.jsx'
import React, { useRef, useState } from 'react'
import { href } from '../pages/routes.js'
import { packages } from './planData.js'
import { Icon } from './Icon.jsx'
import { Switcher, SwitchButton, Panel } from './Switcher.jsx'

const questions = {
  es: [
    [
      '¿Cómo arrancamos?',
      'En una charla gratuita de 20 minutos revisamos tu web o tus redes, lo que vendés y qué pasa cuando alguien te escribe. Si hay una oportunidad concreta, te mostramos por dónde empezar y te enviamos una propuesta por escrito.',
    ],
    [
      '¿Qué incluyen los tres planes de redes?',
      'Preparamos el calendario, escribimos los textos y editamos tus fotos y videos. Tenés una ronda de cambios antes de publicar. Programamos las piezas en Instagram y las replicamos en Facebook. Cada mes recibís un informe y recomendaciones para el siguiente.',
    ],
    [
      '¿Quién graba el contenido?',
      'En Contenido editamos tu material. Captación incluye 1 o 2 jornadas mensuales y Escala incluye 2. En Argentina filmamos en la zona acordada. En México dirigimos a distancia y tu equipo graba. Un equipo presencial en México se cotiza aparte.',
    ],
    [
      '¿Qué incluye la web gratis?',
      'En Captación hacemos un sitio de hasta 3 páginas con WhatsApp, un formulario y SEO básico. En Escala incluimos hasta 5 páginas, dos formularios, SEO, GEO y capacitación. Este beneficio se aplica una vez por marca al empezar. El dominio, el alojamiento y las licencias se pagan aparte.',
    ],
    [
      '¿Puedo contratar solo un servicio?',
      'Sí. Podemos trabajar en un proyecto de diseño web, producción, SEO, Meta Ads o Google Ads. Contanos qué necesitás y en qué ciudad estás para armar el presupuesto.',
    ],
    [
      '¿Cómo son las reuniones de seguimiento?',
      'Duran 20 minutos. En Contenido nos reunimos una vez al mes para elegir los temas del próximo calendario. En Captación y Escala nos reunimos cada semana para revisar consultas reales con quien las atiende y acordar el próximo ajuste. Las jornadas de producción se coordinan aparte de la reunión.',
    ],
    [
      '¿Cómo sé si está funcionando?',
      'Antes de publicar acordamos qué vamos a medir. Para contenido revisamos alcance y respuesta. Para campañas comparamos costo por consulta, presupuestos y ventas confirmadas por tu equipo. Lo usamos para decidir qué repetir el mes siguiente.',
    ],
    [
      '¿Hay un plazo mínimo?',
      'Los planes se pagan por adelantado por mes calendario. Acordamos cada renovación por escrito. Revisamos la tarifa cada tres meses, sin permanencia mínima.',
    ],
  ],
  en: [
    [
      'How do we get started?',
      'We start with a free 20-minute call to look at your site or social accounts, what you sell and how you handle enquiries. If we spot an opportunity, we suggest a starting point and send you a written proposal.',
    ],
    [
      'What do all three social media plans include?',
      'We plan the calendar, write the captions and edit your photos and videos. You get one round of changes before we schedule posts on Instagram and share them on Facebook. Each monthly report includes recommendations for the following month.',
    ],
    [
      'Who films the content?',
      'With Contenido we edit your footage. Captación includes 1 or 2 sessions a month and Escala includes 2. In Argentina we film in the agreed area. In Mexico your team films with our remote direction. A local crew in Mexico costs extra.',
    ],
    [
      'What does the free website include?',
      'Captación includes up to 3 pages, WhatsApp, a contact form and basic SEO. Escala includes up to 5 pages, two forms, SEO, GEO and training. This is a one-time benefit per brand at signup. Domain, hosting and licences are extra.',
    ],
    [
      'Can I book one service?',
      'Yes. We also take on web design, production, SEO, Meta Ads or Google Ads as standalone projects. Tell us what you need and where you are based for a quote.',
    ],
    [
      'What happens at our review meetings?',
      'Each meeting takes 20 minutes. With Contenido we meet monthly to choose topics for the next calendar. With Captación and Escala we meet weekly with the person who handles enquiries to review actual conversations and decide what to change. Production sessions take place separately.',
    ],
    [
      'How do we measure progress?',
      'Before launch we agree what to measure. For content we review reach and response. For campaigns we compare cost per enquiry, quotes and sales confirmed by your team. We use that to decide what to repeat next month.',
    ],
    [
      'Is there a minimum term?',
      'Plans are prepaid by calendar month. We confirm each renewal in writing. We review fees every three months. There is no minimum term.',
    ],
  ],
}

function Offer({ plan, region, wa, en, onReport }) {
  const { name } = plan
  const remote = region !== 'Argentina'
  const count = plan.id === 'captacion' ? (en ? '1 or 2' : '1 o 2') : '2'
  const filming = en
    ? remote
      ? 'Your team shoots photos and video. We direct remotely and edit.'
      : 'We shoot photos and video on location in the agreed area and edit them.'
    : remote
      ? 'Tu equipo toma fotos y graba. BL dirige a distancia y edita.'
      : 'Hacemos fotos y videos en la zona acordada. Incluimos guiones y edición.'
  const { title, lead, rows } = en ? plan.en : plan.es
  const message = en
    ? `Hi BL! I’m interested in the ${name} plan for ${region}. Could you send me a proposal?`
    : `¡Hola, BL! Me interesa el plan ${name} para ${region}. ¿Me pasan una propuesta?`
  const inquiry = `${wa.split('?')[0]}?text=${encodeURIComponent(message).replaceAll('!', '%21')}`
  return (
    <div className="plan-sheet">
      <h3>
        <a className="plan-deep" href={href(plan.id, en) + (remote ? '?pais=mx' : '')}>
          {title}
          <i>.</i>
          <span aria-hidden="true"> ↗</span>
          <span className="sr">
            {' '}
            {en ? 'View plan' : 'Ver paquete'} {plan.name}
          </span>
        </a>
      </h3>
      <p>{lead}</p>
      <dl>
        {rows.map(([icon, label, copy]) => (
          <div key={icon}>
            <dt>
              <Icon name={icon} />
              {label}
            </dt>
            <dd>
              {copy}
              {icon === 'schedule' && plan.id !== 'contenido' && (
                <>
                  <br />
                  <b>
                    {count}
                    {en ? ' sessions a month. ' : ' jornadas al mes. '}
                  </b>
                  {filming}
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="plan-actions">
        <a className="btn" href={inquiry} target="_blank" rel="noopener noreferrer">
          <Icon name="wa" />
          {en ? 'Request a proposal' : 'Pedir propuesta'}
        </a>
        <button type="button" className="worklink" aria-haspopup="dialog" onClick={onReport}>
          {en ? 'View sample report' : 'Ver informe de ejemplo'}
        </button>
      </div>
    </div>
  )
}

function Report({ plan, en, reportRef }) {
  const { sample } = en ? plan.en : plan.es
  const max = Math.max(...sample.bars.map(([, value]) => value))
  return (
    <dialog
      ref={reportRef}
      className="plan-report"
      aria-labelledby="report-title"
      aria-describedby="report-note"
    >
      <article>
        <button
          type="button"
          data-close=""
          className="x"
          aria-label={en ? 'Close report' : 'Cerrar informe'}
        >
          <Icon name="close" />
        </button>
        <p className="report-source">
          <Icon name="report" />
          {en ? 'Monthly report' : 'Informe mensual'} · {plan.name}
        </p>
        <p id="report-note">{en ? 'Example with simulated data' : 'Ejemplo con datos simulados'}</p>
        <h2 id="report-title">{sample.title}</h2>
        <p>{sample.context}</p>
        <dl>
          {sample.bars.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {value} {sample.unit}
              </dd>
              <span aria-hidden="true" style={{ '--portion': value / max }} />
            </div>
          ))}
        </dl>
        <p>{sample.insight}</p>
        <div className="report-recommendation">
          <h3>{en ? 'Next step' : 'Próximo paso'}</h3>
          <p>{sample.next}</p>
        </div>
      </article>
    </dialog>
  )
}

function PlanOptions({ en, wa, selected, select, onReport }) {
  const markets = [
    { id: 'AR', name: 'Argentina' },
    { id: 'MX', name: en ? 'Mexico' : 'México' },
  ]
  function navigate(event, index) {
    const total = packages.length
    const next = {
      ArrowRight: (index + 1) % total,
      ArrowLeft: (index + total - 1) % total,
      Home: 0,
      End: total - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    event.currentTarget.parentElement.children[next].focus({ preventScroll: true })
    select(next)
  }
  return (
    <Switcher initial="AR" as="section" className="chapter bounds plans">
      <div className="chaptertop">
        <div>
          <h2 className="headline2">
            {en ? 'Plans' : 'Planes'}
            <i>.</i>
          </h2>
          <p className="bodycopy">
            {en ? 'Monthly plans, no minimum term.' : 'Mes a mes, sin permanencia.'}
          </p>
        </div>
        <div className="segmented" role="group" aria-label={en ? 'Choose your country' : 'Elegí tu país'}>
          {markets.map(({ id, name }) => (
            <SwitchButton key={id} data-switch={id} aria-controls={id}>
              {name}
            </SwitchButton>
          ))}
        </div>
      </div>
      <div className="catalog" data-mission={['satellite', 'rocket', 'system'][selected]}>
        {markets.map(({ id, name }) => (
          <Panel className="local" id={id} key={id}>
            <h3 className="sr">{name}</h3>
            <div
              className="plan-picker"
              role="tablist"
              aria-label={en ? 'Choose a plan' : 'Elegí un plan'}
              style={{ '--selected': selected }}
            >
              {packages.map((plan, index) => (
                <button
                  type="button"
                  role="tab"
                  key={plan.id}
                  id={id + '-tab-' + plan.id}
                  aria-controls={id + '-plan-' + plan.id}
                  aria-selected={index === selected}
                  tabIndex={selected === index ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(event) => navigate(event, index)}
                >
                  <strong>{plan.name}</strong>
                  <span className={plan.id === 'captacion' ? 'best-plan' : undefined}>
                    {plan.id === 'captacion' && (
                      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                        <path
                          d="M10.7 2.5q1.3-2.7 2.6 0l2.25 4.87 5.35.66q2.8.3.76 2.45l-3.98 3.83 1.02 5.44q.44 2.67-2.03 1.38L12 18.4l-4.67 2.73q-2.47 1.29-2.03-1.38l1.02-5.44-3.98-3.83Q.3 8.33 3.1 8.03l5.35-.66Z"
                          fill="currentColor"
                        />
                      </svg>
                    )}
                    {(en ? plan.en : plan.es).highlight}
                  </span>
                </button>
              ))}
            </div>

            {packages.map((plan, index) => (
              <div
                role="tabpanel"
                key={plan.id}
                id={id + '-plan-' + plan.id}
                aria-labelledby={id + '-tab-' + plan.id}
                hidden={index !== selected}
                tabIndex={0}
              >
                <Offer plan={plan} region={name} wa={wa} en={en} onReport={onReport} />
              </div>
            ))}
          </Panel>
        ))}
      </div>
      <p className="terms">
        {en
          ? 'Ad spend, inbox management, domain, hosting and licences are separate. Captación and Escala include one free site per brand.'
          : 'La pauta, la atención de mensajes, el dominio, el hosting y las licencias van aparte. Captación y Escala incluyen una web gratis por marca al empezar.'}
      </p>
    </Switcher>
  )
}

function FAQ({ en }) {
  const entries = en ? questions.en : questions.es
  function backToQuestions(event) {
    const item = event.currentTarget.closest('details')
    item.open = false
    item.querySelector('summary').focus({ preventScroll: true })
  }

  return (
    <section className="bounds questions">
      <h2 className="headline2">
        {en ? 'Common questions' : 'Preguntas frecuentes'}
        <i>.</i>
      </h2>
      <div>
        {entries.map(([question, answer]) => (
          <details name="answers" key={question}>
            <summary>
              {question}
              <Icon name="plus" />
            </summary>
            <p>{answer}</p>
            <button className="faq-back" type="button" onClick={backToQuestions}>
              <span aria-hidden="true">←</span>
              {en ? 'All questions' : 'Todas las preguntas'}
            </button>
          </details>
        ))}
      </div>
    </section>
  )
}

function Phone({ en }) {
  return (
    <div className="sculpture">
      <button id="answer" type="button" aria-label={en ? 'Replay the call' : 'Repetir la llamada'}>
        <span>{en ? 'Replay call' : 'Repetir llamada'}</span>
      </button>
      <div className="modelWrap">
        <div className="shadow" />
        <img
          className="fallback"
          src="/assets/telefono.webp"
          width="1200"
          height="1200"
          loading="lazy"
          alt={
            en
              ? 'Vintage mint telephone with an orange rotary dial and BL monogram'
              : 'Teléfono retro de color menta con disco naranja y el monograma de BL'
          }
        />
        <canvas
          id="model"
          role="button"
          tabIndex={0}
          aria-label={
            en
              ? '3D telephone. Use left and right to turn, or Enter to dial.'
              : 'Teléfono 3D. Giralo con las teclas de dirección o presioná Enter para marcar.'
          }
        />
      </div>
    </div>
  )
}

function Contact({ en, wa, mail }) {
  return (
    <section className="contact">
      <div className="bounds">
        <div className="outro">
          <div className="eyebrow">
            <Icon name="orbit" />
            {en ? 'Contact' : 'Contacto'}
          </div>
          <h2>
            {en ? 'Let’s talk' : '¿Hablamos'}
            <i>{en ? '.' : '?'}</i>
          </h2>
          <p className="bodycopy">
            {en
              ? 'Let’s spend 20 minutes reviewing your site or social channels and finding a concrete opportunity. The first call is free.'
              : 'En 20 minutos revisamos tu web o tus redes y te mostramos una oportunidad concreta. La primera charla es gratis.'}
          </p>
          <div className="actions">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn">
              <Icon name="wa" /> WhatsApp
            </a>
            {mail && (
              <a className="worklink" href={`mailto:${mail}`}>
                {mail}
              </a>
            )}
          </div>
        </div>
        <Phone en={en} />
      </div>
    </section>
  )
}

export function Plans({ en, wa, mail }) {
  const [selected, select] = useState(1)
  const reportRef = useRef(null)
  function showReport() {
    const dialog = reportRef.current
    dialog.showModal()
    dialog.scrollTop = 0
  }
  return (
    <>
      <Chapter id="planes">
        <button
          className="launch-plan"
          type="button"
          aria-label={
            en
              ? ['Spin the satellite', 'Launch the rocket', 'Spin the planet'][selected]
              : ['Girar el satélite', 'Lanzar el cohete', 'Girar el planeta'][selected]
          }
        />
        <PlanOptions en={en} wa={wa} selected={selected} select={select} onReport={showReport} />
      </Chapter>
      <Chapter id="preguntas">
        <FAQ en={en} />
      </Chapter>
      <Chapter id="contacto">
        <Contact en={en} wa={wa} mail={mail} />
        <Footer en={en} />
      </Chapter>
      <Report plan={packages[selected]} en={en} reportRef={reportRef} />
    </>
  )
}

export function Footer({ en }) {
  return (
    <footer className="bounds">
      <a className="logo" href="#home">
        <img src="/assets/bl.svg" width="416" height="107" loading="lazy" alt="BL Marketing" />
      </a>
      <p>
        © BL Marketing · <a href={href('pilar', en)}>Pilar</a> ·{' '}
        <a href={href('sanMiguel', en)}>San Miguel</a> ·{' '}
        <a href={href('mexico', en)}>{en ? 'Mexico' : 'México'}</a> · <a href={href('blog', en)}>Blog</a> · <a href={href('tools', en)}>{en ? 'Tools' : 'Herramientas'}</a>
      </p>
      <a href="#home">{en ? 'Back to top' : 'Volver al inicio'}</a>
    </footer>
  )
}
