import React, { useEffect, useState } from 'react'
import { packages } from '../components/planData.js'
import { Icon } from '../components/Icon.jsx'
import { whatsApp } from '../components/Contact.jsx'
import { href, enquiryHref } from './routes.js'
import { Week, Booking, ChannelTest } from './PlanExperiments.jsx'
import { ToolNote } from './ToolNote.jsx'
import './packages.css'

// The same market travels from the comparison to the package and its enquiry.
// Read the query after hydration so cached HTML works in either country.
export function useMarket() {
  const [mx, setMx] = useState(false)
  useEffect(() => {
    const sync = () => setMx(new URLSearchParams(window.location.search).get('pais')?.toLowerCase() === 'mx')
    sync()
    window.addEventListener('popstate', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [])
  function choose(remote) {
    const url = new URL(window.location.href)
    if (remote) url.searchParams.set('pais', 'mx')
    else url.searchParams.delete('pais')
    window.history.replaceState(window.history.state, '', url)
    setMx(remote)
  }
  return { mx, choose }
}

const link = (id, en, mx) => href(id, en) + (mx ? '?pais=mx' : '')
const locale = (plan, en) => (en ? plan.en : plan.es)
const marketName = (en, mx) => (mx ? (en ? 'Mexico' : 'México') : 'Argentina')

function request(plan, en, mx) {
  const region = marketName(en, mx)
  const text = en
    ? `Hi BL! I’m interested in the ${plan.name} plan for my business in ${region}. Can we arrange a free 20-minute call?`
    : `¡Hola, BL! Me interesa el paquete ${plan.name} para mi negocio en ${region}. ¿Coordinamos la charla gratuita de 20 minutos?`
  return whatsApp(en).split('?')[0] + '?text=' + encodeURIComponent(text)
}

function Market({ en, mx, choose }) {
  return (
    <div className="pk-market" role="group" aria-label={en ? 'Country of production' : 'País de producción'}>
      {[false, true].map((remote) => (
        <button
          key={String(remote)}
          type="button"
          aria-pressed={mx === remote}
          onClick={() => choose(remote)}
        >
          {marketName(en, remote)}
        </button>
      ))}
    </div>
  )
}

function Photo({ plan, en }) {
  return (
    <div className="pk-photo">
      <img
        src={'/assets/' + plan.id + '.webp'}
        width="760"
        height="507"
        alt=""
        loading="lazy"
        decoding="async"
      />
      {plan.id === 'captacion' && (
        <span className="pk-star">
          <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
            <path
              fill="currentColor"
              d="m10 0 3.07 6.17 6.75 1-4.91 4.78 1.16 6.8L10 15.54l-6.07 3.21 1.16-6.8L.18 7.17l6.75-1z"
            />
          </svg>
          {locale(plan, en).highlight}
        </span>
      )}
    </div>
  )
}

function recommendations(en) {
  return {
    contenido: en
      ? [
          'Post consistently',
          'You already have photos and videos. We turn them into a calendar of posts, reels and stories.',
        ]
      : [
          'Publicar con constancia',
          'Si ya tenés fotos y videos, los convertimos en un calendario de posteos, reels e historias.',
        ],
    captacion: en
      ? [
          'Get more enquiries',
          'Use Meta ads to bring people to a free website where they can message you or request a quote.',
        ]
      : [
          'Recibir más consultas',
          'Llevá a quienes ven tus anuncios de Meta a una web gratis donde puedan escribirte o pedir presupuesto.',
        ],
    escala: en
      ? [
          'Combine Meta and Google',
          'Track enquiries through to confirmed sales so you can decide how much to invest in each channel.',
        ]
      : [
          'Combinar Meta y Google',
          'Seguí cada consulta hasta la venta para decidir cuánto invertir en cada canal.',
        ],
  }
}

function production(id, en, mx) {
  if (id === 'contenido') {
    return en ? 'We edit your footage' : 'Editamos tu material'
  }
  const count = id === 'captacion' ? (en ? '1 or 2' : '1 o 2') : '2'
  const mode = mx ? (en ? 'remote' : 'a distancia') : en ? 'on-site' : 'presenciales'
  return en ? count + ' ' + mode + ' sessions' : count + ' jornadas ' + mode
}

function locationNote(en, mx) {
  if (mx)
    return en
      ? 'In Mexico, your team shoots the photos and videos. We provide scripts, remote direction and editing. A local crew is quoted separately.'
      : 'En México, tu equipo toma las fotos y graba los videos. Nos ocupamos del guion, la dirección a distancia y la edición. Un equipo presencial se cotiza aparte.'
  return en
    ? 'In Argentina, we write the scripts, shoot photos and video in the agreed area and edit the material.'
    : 'En Argentina, preparamos los guiones, hacemos fotos y videos en la zona acordada y editamos el material.'
}

function comparisons(en, mx) {
  return [
    [en ? 'Social channels' : 'Redes', ...packages.map((plan) => locale(plan, en).rows[0][1])],
    [en ? 'Posts per week' : 'Posteos por semana', '2', '2', '3'],
    [
      en ? 'Reels included' : 'Reels incluidos',
      ...(en ? ['2 per month', '4 per month', '2 per week'] : ['2 al mes', '4 al mes', '2 por semana']),
    ],
    [
      en ? 'Stories' : 'Historias',
      ...(en
        ? ['1 every weekday', '2 every weekday', '2 every day']
        : ['1 por día de lunes a viernes', '2 por día de lunes a viernes', '2 todos los días']),
    ],
    [
      en ? 'Monthly production' : 'Producción mensual',
      ...packages.map((plan) => production(plan.id, en, mx)),
    ],
    [
      en ? 'Ad management' : 'Gestión de pauta',
      ...(en
        ? ['Not included', 'Up to 2 campaigns on Meta', 'Up to 4 campaigns across Meta and Google']
        : ['No incluida', 'Hasta 2 campañas en Meta', 'Hasta 4 campañas entre Meta y Google']),
    ],
    [
      en ? 'Free website at signup' : 'Web gratis al empezar',
      ...(en
        ? ['Not included', 'Up to 3 pages with basic SEO', 'Up to 5 pages with SEO and GEO']
        : ['No incluida', 'Hasta 3 páginas con SEO básico', 'Hasta 5 páginas con SEO y GEO']),
    ],
    [
      en ? '20-minute calls' : 'Reuniones de 20 min',
      ...(en ? ['Monthly', 'Weekly', 'Weekly'] : ['Mensuales', 'Semanales', 'Semanales']),
    ],
    [
      en ? 'Monthly report' : 'Informe mensual',
      ...(en
        ? ['Social performance', 'Enquiries and sales', 'Results by channel']
        : ['Rendimiento en redes', 'Consultas y ventas', 'Resultados por canal']),
    ],
  ]
}

function Comparison({ en, mx, selected }) {
  const active = (plan) => (plan.id === selected ? 'pk-selected' : undefined)
  return (
    <table className="pk-table">
      <caption className="pk-hidden">
        {en ? 'Plan comparison for ' : 'Comparativa de paquetes para '}
        {marketName(en, mx)}
      </caption>
      <thead>
        <tr>
          <th scope="col" className="pk-first">
            <div className="pk-overview">
              <Icon name="orbit" />
              {en ? 'Monthly plans' : 'Paquetes mensuales'}
            </div>
            <span>{en ? 'No minimum term.' : 'Sin permanencia mínima.'}</span>
          </th>
          {packages.map((plan) => (
            <th key={plan.id} scope="col" className={active(plan)} data-plan={plan.id}>
              <a className="pk-head" href={link(plan.id, en, mx)}>
                <Photo plan={plan} en={en} />
                <span>{plan.name}</span>
              </a>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {comparisons(en, mx).map(([label, ...values]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {packages.map((plan, i) => (
              <td key={plan.id} data-plan={plan.id} className={active(plan)}>
                {values[i]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" className="pk-first">
            {en ? 'Full details' : 'Detalle por paquete'}
          </th>
          {packages.map((plan) => (
            <td key={plan.id} className={active(plan)} data-plan={plan.id}>
              <a
                className="pk-details"
                href={link(plan.id, en, mx)}
                aria-label={(en ? 'Explore ' : 'Conocé ') + plan.name}
              >
                {plan.name}
              </a>
            </td>
          ))}
        </tr>
      </tfoot>
    </table>
  )
}

function NextStep({ plan, en, mx, detail = false }) {
  return (
    <section className="pk-next" data-plan={plan.id}>
      <div>
        <h2 className="pk-heading">
          {en ? 'Considering ' : '¿Te interesa '}
          {plan.name}
          <i>?</i>
        </h2>
        <p>
          {en
            ? 'We’ll look at your website or social profiles together in a free 20-minute call.'
            : 'En una charla gratuita de 20 minutos revisamos tu sitio o tus redes y vemos si este paquete te conviene.'}
        </p>
      </div>
      <div className="pk-links">
        <a
          className="pk-primary"
          href={request(plan, en, mx)}
          data-contact-service={plan.id}
          data-contact-market={mx ? 'mx' : 'ar'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="wa" />
          {en ? 'Talk on WhatsApp' : 'Hablar por WhatsApp'}
        </a>
        {detail ? (
          <a className="pk-textlink" href={link('plans', en, mx) + '#explorar'}>
            {en ? 'Compare plans' : 'Comparar paquetes'}
          </a>
        ) : (
          <a className="pk-textlink" data-contact-market={mx ? 'mx' : 'ar'} href={enquiryHref(en, plan.id, mx) + '#consulta'}>
            {en ? 'Other ways to reach us' : 'Otras formas de contacto'}
          </a>
        )}
      </div>
    </section>
  )
}

export function PackageIndex({ en, mx, choose, selected = 'captacion' }) {
  const rec = recommendations(en)
  const plan = packages.find((p) => p.id === selected)

  return (
    <div className="pk-page">
      <section id="explorar" className="pk-wrap pk-section">
        <div className="pk-titlebar">
          <h2 className="pk-heading">
            {en ? 'Compare our plans' : 'Compará los paquetes'}
            <i>.</i>
          </h2>
          <Market en={en} mx={mx} choose={choose} />
        </div>
        <p className="px-why">
          {en ? 'Your choice' : 'Tu elección'} · <b>{plan.name}</b> — {rec[selected][1]}{' '}
          <a className="pk-textlink" href={link(selected, en, mx)}>
            {en ? 'See plan' : 'Ver plan'}
          </a>
        </p>
        <Comparison en={en} mx={mx} selected={selected} />
        <div className="pk-note">
          <p aria-live="polite">
            <b>{en ? 'Filming with Captación and Escala. ' : 'Producción en Captación y Escala. '}</b>
            {locationNote(en, mx)}
          </p>
          <p>
            {en
              ? 'Each free website is a one-time benefit per brand. Ad spend, inbox management, domain, hosting and licences are separate.'
              : 'La web gratis se entrega una vez por marca. El presupuesto publicitario, la atención de mensajes, el dominio, el hosting y las licencias van aparte.'}
          </p>
        </div>
        <NextStep en={en} mx={mx} plan={plan} />
      </section>
    </div>
  )
}

function Inclusions({ plan, en, mx }) {
  const data = locale(plan, en)
  const rows = [...data.rows]
  if (plan.id !== 'contenido') {
    rows.splice(1, 0, [
      'video',
      production(plan.id, en, mx) + (en ? ' per month' : ' al mes'),
      locationNote(en, mx),
    ])
  }
  return (
    <div className="pk-inclusions">
      <div className="pk-lead">
        {plan.id !== 'contenido' && <Photo en={en} plan={plan} />}
        <h3>
          {data.title}
          <i>.</i>
        </h3>
        <p>{data.lead}</p>
        <a className="pk-textlink" href="#informe">
          {en ? 'See a sample report' : 'Ver un informe de ejemplo'}
        </a>
      </div>
      <dl className="pk-breakdown" aria-live="polite">
        {rows.map(([icon, name, description]) => (
          <div key={icon}>
            <dt>
              <span>
                <Icon name={icon} />
              </span>
              {name}
            </dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function steps(id, en, mx) {
  const organic = id === 'contenido'
  const launch = id === 'captacion'
  const inputs = en
    ? organic
      ? 'Send us your photos and videos. We agree on the products to feature and plan the calendar.'
      : 'Tell us which enquiries matter, who handles them and what counts as a sale. We agree on an ad budget and the pages of your site.'
    : organic
      ? 'Nos compartís tus fotos y videos. Elegimos qué productos mostrar y en qué fecha publicar cada pieza.'
      : 'Definimos qué consultas te interesan, quién las atiende y cómo registrar una venta. Acordamos la inversión publicitaria y las páginas de tu sitio.'
  const filming = organic
    ? en
      ? 'We edit your material.'
      : 'Editamos tu material.'
    : mx
      ? en
        ? 'Your team films with our remote direction.'
        : 'Tu equipo graba con nuestra dirección a distancia.'
      : en
        ? 'We shoot on location.'
        : 'Hacemos las tomas en tu negocio.'
  const tracking = en
    ? organic
      ? 'We use saves, views and profile activity to choose the next topics together.'
      : launch
        ? 'We compare the ads with the conversations your team received and choose the next test for Meta.'
        : 'We match enquiries with sales and review the budget for Meta and Google with you.'
    : organic
      ? 'Comparamos guardados, reproducciones y visitas al perfil para elegir juntos los próximos temas.'
      : launch
        ? 'Cruzamos los anuncios con las consultas que recibió tu equipo y elegimos la próxima prueba en Meta.'
        : 'Comparamos consultas y ventas por canal para decidir con vos cómo distribuir el presupuesto entre Meta y Google.'
  return [
    [en ? 'Agree on the goal' : 'Definimos el objetivo', inputs],
    [
      en ? 'Review the content' : 'Aprobás el contenido',
      filming +
        (en
          ? ' We write the captions and send you a calendar. You have one round of changes before we publish.'
          : ' Preparamos los textos y te enviamos el calendario. Tenés una ronda de cambios antes de publicar.'),
    ],
    [en ? 'Plan the next move' : 'Ajustamos el plan', tracking],
  ]
}

function ReportSample({ plan, en }) {
  const { sample } = locale(plan, en)
  const max = Math.max(...sample.bars.map(([, value]) => value))
  return (
    <section className="pk-sample pk-section" id="informe">
      <div className="pk-analysis">
        <p className="pk-kicker">
          <Icon name="report" />
          {en ? 'Monthly report' : 'Informe mensual'} · {plan.name}
        </p>
        <h2 className="pk-heading">{sample.title}</h2>
        <p>{sample.context}</p>
      </div>
      <figure className="pk-graph">
        <figcaption>{en ? 'Example with simulated data' : 'Ejemplo con datos simulados'}</figcaption>
        <dl>
          {sample.bars.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <strong>
                  {value} {sample.unit}
                </strong>
                <span className="pk-bar" aria-hidden="true">
                  <span style={{ width: (value / max) * 100 + '%' }} />
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p>{sample.insight}</p>
      </figure>
      <div className="pk-recommendation">
        <h3>{en ? 'What we’d test next' : 'Qué probaríamos después'}</h3>
        <p>{sample.next}</p>
      </div>
    </section>
  )
}

function Conditions({ plan, en, mx }) {
  const organic = plan.id === 'contenido'
  const exclusions = en
    ? organic
      ? 'This plan covers your social media calendar, editing and publishing. Filming, inbox management, ad campaigns and website development are separate.'
      : 'You pay ad spend, domain, hosting and licences separately. Inbox management is outside this plan.' +
        (mx ? ' A local production crew in Mexico requires a separate quote.' : '')
    : organic
      ? 'Este paquete cubre la planificación, edición y publicación en redes. La filmación, la atención de mensajes, las campañas publicitarias y el desarrollo web se cotizan aparte.'
      : 'El presupuesto de pauta, el dominio, el hosting y las licencias se pagan aparte. La atención de mensajes se cotiza por separado.' +
        (mx ? ' Si necesitás filmación presencial en México, te pasamos otro presupuesto.' : '')
  return (
    <section className="pk-conditions pk-section">
      <h2>
        {en ? 'Before we start' : 'Antes de empezar'}
        <i>.</i>
      </h2>
      <div>
        <p>
          <b>{en ? 'Month to month. ' : 'Mes a mes. '}</b>
          {en
            ? 'Plans are prepaid by calendar month. We agree on renewals in writing and review fees quarterly. There is no minimum term.'
            : 'El pago es anticipado por mes calendario. Acordamos cada renovación por escrito y revisamos la tarifa cada tres meses. No hay permanencia mínima.'}
        </p>
        {!organic && (
          <p>
            <b>{en ? 'Free website. ' : 'Web gratis. '}</b>
            {en
              ? 'One site per brand at signup.'
              : 'Incluimos un sitio por marca al contratar el paquete por primera vez.'}
          </p>
        )}
        <p>
          <b>{en ? 'Additional costs. ' : 'Servicios y gastos aparte. '}</b>
          {exclusions}
        </p>
      </div>
    </section>
  )
}

export function PackageDetail({ id, en, mx, choose }) {
  const plan = packages.find((p) => p.id === id)
  return (
    <div className="pk-page" data-plan={id}>
      <div className="pk-wrap">
        <section className="pk-section" id="explorar">
          <div className="pk-titlebar">
            <h2 className="pk-heading">
              {en ? 'Inside ' : 'Qué incluye '}
              {plan.name}
              <i>.</i>
            </h2>
            <Market en={en} mx={mx} choose={choose} />
          </div>
          {id === 'contenido' && <Week en={en} />}
          <Inclusions plan={plan} en={en} mx={mx} />
          {id === 'captacion' && <Booking en={en} />}
          {id === 'escala' && <ChannelTest en={en} sample={locale(plan, en).sample} />}
        </section>
        <section className="pk-process pk-section">
          <h2 className="pk-heading">
            {en ? 'Your first month' : 'Tu primer mes'}
            <i>.</i>
          </h2>
          <ol>
            {steps(id, en, mx).map(([title, copy]) => (
              <li key={title}>
                <span aria-hidden="true"></span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
          <ToolNote id={id} en={en} />
        </section>
        {id !== 'escala' && <ReportSample plan={plan} en={en} />}
        <Conditions plan={plan} en={en} mx={mx} />
        <NextStep plan={plan} en={en} mx={mx} detail />
      </div>
    </div>
  )
}
