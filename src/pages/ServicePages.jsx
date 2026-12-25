import { WebChoice } from './Evidence.jsx'
import React, { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import { href, label, serviceIDs } from './routes.js'
import { serviceData } from './serviceData.js'
import { ToolNote } from './ToolNote.jsx'
import { MetaDecisions } from './MetaDecisions.jsx'
import { SearchCoverage } from './SearchCoverage.jsx'
import { sampleChats, sampleOrders } from './metaOrders.js'
import gaoriVideo from '../reels/gaori.mp4?url'
import cholitaVideo from '../reels/cholita.mp4?url'
import { ServiceExample } from './BuyerExamples.jsx'
import './services.css'
import './journeys.css'

// Native image dimensions and visible windows, preserving the client artwork.
const frames = {
  latte: ['m_cholitaigg.jpg', 820, 1550, 276, 521, 264, 294],
  pastry: ['m_cholitaigg.jpg', 820, 1550, 277, 871, 264, 307],
  table: ['m_cholitaigg.jpg', 820, 1550, 549, 192, 265, 259],
  eclair: ['m_cholitaigg.jpg', 820, 1550, 548, 515, 265, 299],
  brunch: ['m_cholitaigg.jpg', 820, 1550, 3, 558, 265, 254],
  sushi: ['m_gaorigg.jpg', 820, 1550, 547, 161, 266, 260],
  veggie: ['m_gaorigg.jpg', 820, 1550, 3, 868, 265, 244],
  room: ['velvet.jpg', 1430, 900, 820, 117, 609, 684],
  japan: ['ruta.jpg', 1430, 900, 770, 292, 207, 285],
  fuji: ['ruta.jpg', 1430, 900, 1007, 337, 171, 235],
}
function Still({ image, className = '' }) {
  const [file, w, h, left, top, width, height] = frames[image]
  // The nearest aspect-ratio box clips the correct post out of the feed.
  return (
    <span className={'sv-still ' + className} aria-hidden="true">
      <span
        style={{
          width: 'max(100%, ' + (width / height) * 100 + 'cqh)',
          height: 'max(100%, ' + (height / width) * 100 + 'cqw)',
        }}
      >
        <img
          src={'/assets/' + file}
          alt=""
          loading="lazy"
          decoding="async"
          style={{
            width: (w / width) * 100 + '%',
            height: (h / height) * 100 + '%',
            left: (-left / width) * 100 + '%',
            top: (-top / height) * 100 + '%',
          }}
        />
      </span>
    </span>
  )
}

function Magnifier() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="6.5" />
      <path d="M15 15l6 6" />
    </svg>
  )
}

const examples = {
  social: ['brunch', 'table', 'pastry'],
  film: ['latte', 'sushi', 'camera'],
  meta: ['sushi', 'veggie', 'ad'],
  google: ['room', 'japan', 'search'],
  web: ['japan', 'room', 'web'],
  seo: ['fuji', 'japan', 'route'],
}

function ServiceArt({ id }) {
  const [one, two, main] = examples[id]
  return (
    <span className="sv-art" aria-hidden="true">
      <span className="sv-band" />
      <Still image={one} className="sv-print sv-left" />
      <Still image={two} className="sv-print sv-right" />
      {main === 'search' ? (
        <span className="sv-search-art">
          <Magnifier />
          <span>Google Ads</span>
        </span>
      ) : main === 'route' ? (
        <span className="sv-search-art sv-art-seo">
          <span>SEO</span>
          <span>+</span>
          <span>GEO</span>
        </span>
      ) : main === 'pastry' ? (
        <Still image={main} className="sv-print sv-center" />
      ) : (
        <img className="sv-tool" src={'/assets/' + main + '.webp'} alt="" loading="lazy" decoding="async" />
      )}
    </span>
  )
}

function ServiceDirectory({ en, catalog }) {
  const [selected, select] = useState(serviceIDs[0])
  const list = useRef(null)
  useEffect(() => {
    // Keep touchscreens and keyboard navigation as useful as pointer hover.
    const node = list.current
    const wide = window.matchMedia('(min-width: 821px)')
    let frame
    const read = () => {
      frame = 0
      if (!wide.matches || node.contains(document.activeElement)) return
      const target = window.innerHeight * 0.5
      const bounds = node.getBoundingClientRect()
      if (bounds.top >= target || bounds.bottom < target) return
      const item = Array.from(node.children).find((el) => el.getBoundingClientRect().bottom > target)
      if (item) select(item.dataset.service)
    }
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scroll)
    }
  }, [])
  return (
    <div className="sv-directory">
      <div className="sv-gallery" style={{ '--sv-tint': catalog[selected].color }} aria-hidden="true">
        <span className="sv-echo">{label(selected, en)}</span>
        <ServiceArt id={selected} key={selected} />
      </div>
      <div ref={list} className="sv-directory-links">
        {serviceIDs.map((id) => (
          <a
            key={id}
            href={href(id, en)}
            data-service={id}
            data-active={selected === id}
            onFocus={() => select(id)}
            onPointerEnter={() => select(id)}
            style={{ '--sv-tint': catalog[id].color }}
          >
            <ServiceArt id={id} />
            <span className="sv-row-copy">
              <strong>{label(id, en)}</strong>
              <span>{catalog[id].summary}</span>
            </span>
            <span className="sv-circle" aria-hidden="true">
              <Icon
                name={
                  {
                    social: 'schedule',
                    film: 'video',
                    meta: 'target',
                    google: 'report',
                    web: 'world',
                    seo: 'orbit',
                  }[id]
                }
              />
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

function Pick({ choices, en, value, update, group }) {
  return (
    <div
      className="sv-pick"
      role="group"
      aria-label={group ?? (en ? 'Choose an example' : 'Elegí un ejemplo')}
    >
      {choices.map((title, i) => (
        <button key={title} type="button" aria-pressed={i === value} onClick={() => update(i)}>
          {title}
        </button>
      ))}
    </div>
  )
}

function StartHere({ en }) {
  const t = (es, english) => (en ? english : es)
  const [choice, update] = useState(0)
  const paths = [
    [
      t('Mostrar mi producto', 'Show my product'),
      'film',
      'social',
      t(
        'Grabemos cómo se usa tu producto y convirtamos esos momentos en publicaciones para el mes.',
        'We can film your product in use and turn that footage into a month of posts.',
      ),
    ],
    [
      t('Recibir consultas', 'Get enquiries'),
      'meta',
      'web',
      t(
        'Podemos probar dos anuncios y llevar cada visita a una página desde donde pedir un presupuesto.',
        'We can test two ads and send people to a page where they can request a quote.',
      ),
    ],
    [
      t('Aparecer en búsquedas', 'Show up in search'),
      'google',
      'seo',
      t(
        'Podemos anunciarte cuando buscan tu servicio y preparar páginas que respondan las preguntas más frecuentes.',
        'We can run ads for searches about your service and write site pages that answer common questions.',
      ),
    ],
  ]
  const [, first, second, explanation] = paths[choice]
  return (
    <section className="sv-picker" id="prioridad">
      <h2>{t('¿Por dónde empiezo?', 'Where do I start?')}</h2>
      <div>
        <Pick
          en={en}
          choices={paths.map((p) => p[0])}
          value={choice}
          update={update}
          group={t('Mi prioridad', 'My priority')}
        />
        <div key={choice} className="sv-picked">
          <p aria-live="polite">{explanation}</p>
          <div className="sv-actions">
            {[first, second].map((id) => (
              <a key={id} className="sv-inline" href={href(id, en)}>
                {label(id, en)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function EndLinks({ en, index, id }) {
  return (
    <div className="sv-end">
      <a
        className="sv-primary"
        href={index ? href('plans', en) : href('contact', en) + '?servicio=' + id + '#consulta'}
      >
        {index
          ? en
            ? 'Compare plans'
            : 'Comparar paquetes'
          : en
            ? 'Ask about this service'
            : 'Consultar por este servicio'}
      </a>
      <a className="sv-inline" href={href(index ? 'contact' : 'services', en)}>
        {index ? (en ? 'Talk to BL' : 'Hablar con BL') : en ? 'All services' : 'Todos los servicios'}
      </a>
    </div>
  )
}

export function ServiceIndex({ en }) {
  return (
    <section id="explorar" className="sv-wrap">
      <div className="sv-index-head">
        <h2>{en ? 'What’s your next move?' : '¿Qué querés hacer?'} </h2>
        <a href="#prioridad" className="sv-inline">
          {en ? 'Help me choose' : 'Ayudame a elegir'}
        </a>
      </div>
      <ServiceDirectory en={en} catalog={serviceData(en)} />
      <StartHere en={en} />
      <EndLinks en={en} index />
    </section>
  )
}

function ReelSample({ en, selected }) {
  const ref = useRef(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window)) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    let started = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.3) node.pause()
        else if (!started && !calm.matches && !document.hidden) {
          started = true
          node.play().catch(() => {})
        }
      },
      { threshold: [0, 0.3] },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      node.pause()
    }
  }, [])
  const url = selected
    ? 'https://www.instagram.com/cholitacafe/reel/DgQyEeAOGqa/'
    : 'https://www.instagram.com/gaori.sushi/reel/DN3RtdXXKUw/'
  return (
    <div className="sv-clip">
      <div className="sv-filmstrip" aria-hidden="true">
        {(selected
          ? ['brunch', 'pastry', 'table', 'latte', 'eclair']
          : ['veggie', 'sushi', 'veggie', 'sushi', 'veggie']
        ).map((shot, j) => (
          <Still key={j} image={shot} />
        ))}
      </div>
      {failed ? (
        <a className="sv-primary" href={url} rel="noopener noreferrer" target="_blank">
          {en ? 'Watch on Instagram' : 'Ver en Instagram'}
        </a>
      ) : (
        <video
          ref={ref}
          controls
          muted
          playsInline
          loop
          preload="metadata"
          src={selected ? cholitaVideo : gaoriVideo}
          aria-label={'Reel · ' + (selected ? 'Cholita Café' : 'Gaori Sushi')}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

function Lead({ data }) {
  return (
    <div className="sv-prompt">
      <p className="sv-small">{data.context}</p>
      <h2 id="sv-idea">
        {data.idea}
        <i>.</i>
      </h2>
      <p>{data.intro}</p>
    </div>
  )
}

function Note({ choice, heading = choice[1] }) {
  return (
    <div className="sv-note" role="status" aria-atomic="true">
      <div key={choice[0]}>
        <h3>{heading}</h3>
        <p>{choice[3]}</p>
      </div>
    </div>
  )
}

function ChooseScene({ en, data, selected, update }) {
  return <Pick en={en} choices={data.options.map((item) => item[0])} value={selected} update={update} />
}

function SocialDemo({ en, data, selected, update }) {
  return (
    <>
      <Lead data={data} />
      <div className="sv-social" role="group" aria-label={en ? 'Choose a day' : 'Elegí un día'}>
        {data.options.map(([day, format, title], i) => (
          <button type="button" key={day} aria-pressed={selected === i} onClick={() => update(i)}>
            <span>{day}</span>
            <Still image={['latte', 'pastry', 'table'][i]} />
            <span>{format}</span>
            <strong>{title}</strong>
          </button>
        ))}
      </div>
      <Note choice={data.options[selected]} />
    </>
  )
}

function ReelDemo(props) {
  const { en, data, selected } = props
  return (
    <>
      <Lead data={data} />
      <div className="sv-cut">
        <ChooseScene {...props} />
        <ReelSample key={selected} en={en} selected={selected} />
      </div>
      <Note choice={data.options[selected]} heading={data.options[selected][2]} />
    </>
  )
}

function MetaDemo({ en, data, selected, update }) {
  const [metric, setMetric] = useState(0)
  const t = (es, eng) => (en ? eng : es)
  const values = metric ? sampleOrders : sampleChats
  return (
    <>
      <Lead data={data} />
      <div className="sv-test">
        <div className="sv-creatives" role="group" aria-label={t('Elegí el titular', 'Choose the headline')}>
          {data.options.map(([name, , title], i) => (
            <button type="button" key={name} aria-pressed={selected === i} onClick={() => update(i)}>
              <img src="/assets/captacion.webp" alt="" loading="lazy" />
              <span>{name}</span>
              <strong>{title}</strong>
              <small>{t('24 piezas para compartir', '24 pieces to share')}</small>
            </button>
          ))}
        </div>
        <Note choice={data.options[selected]} />
      </div>
      <div className="sv-compare">
        <h3>{t('¿Cuál dejarías activa?', 'Which ad would you keep?')}</h3>
        <p>
          {t(
            'Misma inversión en ambas versiones. Cambiá la métrica para comparar los resultados simulados.',
            'Both versions have equal spend. Switch metrics to compare the simulated results.',
          )}
        </p>
        <Pick
          choices={[t('Conversaciones', 'Chats'), t('Pedidos', 'Orders')]}
          en={en}
          update={setMetric}
          value={metric}
          group={t('Comparar por', 'Compare by')}
        />
        <div role="status" aria-atomic="true">
          {values.map((value, i) => (
            <div key={i} className="sv-meter">
              <span>{['A', 'B'][i]}</span>
              <span>
                <span style={{ width: (value / Math.max(...values)) * 100 + '%' }} />
              </span>
              <b>{value}</b>
            </div>
          ))}
          <p>
            {metric
              ? t(
                  'B generó más pedidos con la misma inversión. La probaríamos de nuevo antes de aumentar el presupuesto.',
                  'B brought more orders for the same spend. We’d repeat the test before increasing the budget.',
                )
              : t(
                  'A generó más conversaciones. ¿Qué pasa si contamos solo los pedidos confirmados?',
                  'A brought more chats. What happens if we count only confirmed orders?',
                )}
          </p>
        </div>
      </div>
    </>
  )
}

function SearchDemo(props) {
  const { en, selected, data } = props
  const t = (es, eng) => (en ? eng : es)
  const choice = data.options[selected]
  return (
    <>
      <Lead data={data} />
      <div className="sv-engine">
        <ChooseScene {...props} />
        <div className="sv-input" key={choice[2]}>
          <Magnifier />
          <span>{choice[2]}</span>
        </div>
        <div className="sv-result" aria-live="polite" data-show={selected === 0}>
          <span>
            {selected === 0
              ? t('Anuncio de ejemplo', 'Sample ad')
              : selected === 1
                ? t('Palabra negativa', 'Negative keyword')
                : t('Fuera de cobertura', 'Outside service area')}
          </span>
          <strong>
            {
              [
                t('Tapizado de sillones en ', 'Sofa upholstery in ') + data.shortCity,
                t('“curso”', '“course”'),
                data.outside,
              ][selected]
            }
          </strong>
          <p>
            {
              [
                t(
                  'Compartí una foto y las medidas para pedir tu cotización.',
                  'Send a photo and measurements for a quote.',
                ),
                t('Esta búsqueda queda fuera de la campaña.', 'This search is excluded from the campaign.'),
                t('El taller atiende solo en ', 'The workshop only serves ') + data.city + '.',
              ][selected]
            }
          </p>
        </div>
      </div>
      <Note choice={choice} />
    </>
  )
}

function WebsiteDemo(props) {
  const { en, selected, data } = props
  const [inside, setInside] = useState(0)
  const t = (es, eng) => (en ? eng : es)
  const domain = selected ? 'rutaxasia.com' : 'velvetinteriores.com'
  const shot = inside ? (selected ? 'cases/ruta2' : 'campaigns/velvet2') : selected ? 'ruta' : 'velvet'
  return (
    <>
      <Lead data={data} />
      <div className="sv-window">
        <ChooseScene {...props} />
        <div className="sv-browser">
          <span>
            <i />
            <i />
            <i />
            {domain}
          </span>
          <img
            key={shot}
            src={'/assets/' + shot + '.jpg'}
            width="1430"
            height="900"
            loading="lazy"
            alt={
              (inside
                ? selected
                  ? t('Viajes por temporada', 'Seasonal trips')
                  : t('Servicios y muestrario', 'Services and samples')
                : t('Portada', 'Homepage')) +
              ' · ' +
              domain
            }
          />
        </div>
        <Pick
          en={en}
          choices={[
            t('Portada', 'Home'),
            selected ? t('Próximos viajes', 'Trip dates') : t('Servicios', 'Services'),
          ]}
          group={t('Vista del sitio', 'Site view')}
          value={inside}
          update={setInside}
        />
      </div>
      <Note choice={data.options[selected]} heading={data.options[selected][2]} />
    </>
  )
}

function SeoDemo(props) {
  const { en, selected, data } = props
  const t = (es, eng) => (en ? eng : es)
  const choice = data.options[selected]
  return (
    <>
      <Lead data={data} />
      <div className="sv-journey">
        <Still image={selected ? 'fuji' : 'japan'} key={selected} />
        <div className="sv-answer">
          <span>RutaXAsia · Sakura 2027</span>
          <ChooseScene {...props} />
          <div aria-live="polite" aria-atomic="true">
            <strong>{choice[2]}</strong>
            <p>
              {selected
                ? t(
                    'Del 22 de marzo al 2 de abril o del 29 de marzo al 9 de abril de 2027.',
                    '22 March to 2 April or 29 March to 9 April 2027.',
                  )
                : t(
                    'El recorrido por Japón del programa Sakura 2027 dura 12 días.',
                    'The Sakura 2027 trip through Japan lasts 12 days.',
                  )}
            </p>
          </div>
          <a className="sv-inline" href={href('rut', en)}>
            {t('Ver el caso completo', 'See the case study')}
          </a>
        </div>
      </div>
      <Note choice={choice} />
    </>
  )
}

const samples = {
  social: SocialDemo,
  film: ReelDemo,
  meta: MetaDemo,
  google: SearchDemo,
  web: WebsiteDemo,
  seo: SeoDemo,
}

function Demo(props) {
  const Example = samples[props.id]
  return (
    <section className="sv-demo" aria-labelledby="sv-idea">
      <Example {...props} />
    </section>
  )
}

function Steps({ data, en, id }) {
  const expandable = id === 'seo' || id === 'google'
  if (expandable)
    return (
      <section className="sv-logbook">
        <div>
          <h2>
            {data.delivery}
            <i>.</i>
          </h2>
          <p>{data.outcome}</p>
        </div>
        <div>
          {data.steps.map(([title, copy], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <Icon name={data.icons[i]} />
                {title}
                <span aria-hidden="true" />
              </summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </section>
    )
  return (
    <section className="sv-method">
      <div className="sv-hand">
        <p className="sv-small">{en ? 'Working with BL' : 'Cómo trabajamos'}</p>
        <h2>
          {data.delivery}
          <i>.</i>
        </h2>
        <p>{data.outcome}</p>
      </div>
      <ol>
        {data.steps.map(([title, content], i) => (
          <li key={title}>
            <Icon name={data.icons[i]} />
            <h3>{title}</h3>
            <p>{content}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Brief({ id, en, data }) {
  const [checked, tick] = useState([])
  const all = checked.length === data.inputs.length
  const progress = checked.length / data.inputs.length
  return (
    <section className="sv-brief">
      <div>
        <h2>
          {en ? 'Before we start' : 'Para empezar'}
          <i>.</i>
        </h2>
        <p>
          {en
            ? 'Tick what you already have. We can talk through the rest together.'
            : 'Marcá lo que ya tenés. Lo que falte lo podemos ver juntos en la primera charla.'}
        </p>
        <ToolNote id={id} en={en} />
      </div>
      <div>
        <div className="sv-ready">
          <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="19" stroke="#152e351c" fill="none" strokeWidth="5" />
            <circle
              cx="24"
              cy="24"
              r="19"
              stroke="var(--green)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - progress * 100}
              transform="rotate(-90 24 24)"
            />
          </svg>
          <strong role="status">
            {all
              ? en
                ? 'Ready for our call'
                : 'Todo listo para la charla'
              : en
                ? checked.length + ' of ' + data.inputs.length + ' ready'
                : checked.length + ' de ' + data.inputs.length + ' listos'}
          </strong>
        </div>
        {data.inputs.map((item, i) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={checked.includes(i)}
              onChange={(e) => tick(e.target.checked ? [...checked, i] : checked.filter((x) => x !== i))}
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </section>
  )
}

function Next({ id, en, data, selected }) {
  const related = id === 'web' && selected ? 'rut' : id === 'film' && selected ? 'cho' : data.related
  const note =
    id === 'film' && selected
      ? en
        ? 'A new menu, filmed on location at the café.'
        : 'Una carta nueva contada desde el propio café.'
      : data.caseNote
  return (
    <section
      className="sv-next"
      aria-label={en ? 'Related work and plan' : 'Proyecto y paquete relacionados'}
    >
      <a href={href(related, en)}>
        <Still
          className="sv-related-img"
          image={{ cho: 'pastry', gao: 'sushi', rut: 'japan', vel: 'room' }[related]}
        />
        <span className="sv-small">{en ? 'From our portfolio' : 'Del portafolio'}</span>
        <h3>{label(related, en)}</h3>
        <p>{note}</p>
      </a>
      <a href={href(data.plan, en)}>
        <img className="sv-related-img" src={'/assets/' + data.plan + '.webp'} alt="" loading="lazy" />
        <span className="sv-small">{en ? 'Included in' : 'Incluido en'}</span>
        <h3>{label(data.plan, en)}</h3>
        <p>{data.why}</p>
      </a>
    </section>
  )
}

function LocalSearch({ en }) {
  const t = (es, english) => (en ? english : es)
  return (
    <section id="seo-local" className="md-block md-questions">
      <div>
        <span className="sv-small">{t('Posicionamiento web · Buenos Aires', 'Local search · Buenos Aires')}</span>
        <h2>{t('SEO local en Zona Norte', 'Local SEO in Zona Norte')}</h2>
        <p>{t(
          '¿Te conviene una página por localidad? En BL Marketing cruzamos las búsquedas de Google Search Console con las consultas que recibe tu equipo. Si dos barrios comparten el mismo servicio y las mismas condiciones, mejoramos una sola página. Si cambian los turnos, la cobertura o la forma de contratar, evaluamos una guía propia.',
          'Does every town need a page? At BL Marketing we compare Google Search Console queries with the questions your team gets. If two areas share the same service and terms, we improve one page. Different appointment options, coverage or booking steps may warrant a separate guide.',
        )}</p>
        <a className="bl-text-link" href={href('localSeo', en)}>
          {t('Revisá tu web y tu ficha de Maps', 'Audit your website and Maps profile')} ↗
        </a>
      </div>
      <div>
        <details open>
          <summary>{t('Con sede en San Isidro, ¿qué mostrarías?', 'What should a San Isidro clinic show?')}</summary>
          <p>{t(
            'De 10 sitios de clínicas y centros de estética que revisamos en San Isidro, 8 permitían pedir turno. Solo 5 mostraban también el horario de la sede. Antes de sumar otra página, pondríamos junto al botón de turnos la dirección, los días de atención y las especialidades disponibles en esa sede.',
            'Of 10 clinic and beauty centre sites we reviewed in San Isidro, 8 offered appointment requests. Only 5 also showed branch hours. Before adding a page, we would place the address, opening days and specialties available at that branch beside the booking button.',
          )}</p>
          <p><a href={href('healthStudy', en) + '#san-isidro'}>
            {t('Ver las 10 fichas del Observatorio BL · 22 dic 2026', 'See all 10 BL Observatory records · 22 Dec 2026')} ↗
          </a></p>
        </details>
        <details>
          <summary>{t('¿Y si vas a domicilio desde Pilar?', 'What if you travel to clients from Pilar?')}</summary>
          <p>{t(
            'Si un técnico de Pilar también instala equipos en Del Viso, su cliente quiere saber si llega a su barrio, cuánto cuesta la visita y qué fotos mandar para cotizar. Confirmamos esos datos con el técnico y los publicamos en la página de instalación, sin presentar Del Viso como una sucursal.',
            'If an installer based in Pilar travels to Del Viso, customers need to know which streets are covered, what a visit costs and which photos to send for a quote. We check these details with the installer and add them to the service page without suggesting there is a Del Viso branch.',
          )}</p>
          <p><a href={href('zonaNorte', en) + '#localidades'}>
            {t('Explorar ejemplos por localidad', 'Explore examples by area')} ↗
          </a></p>
        </details>
        <details>
          <summary>{t('¿Cómo medimos la campaña de SEO local?', 'How do we measure a local SEO campaign?')}</summary>
          <p>{t(
            'Comparamos períodos de igual duración. En Google medimos qué búsquedas mencionan la zona y a qué página llegan. En tu registro de atención contamos por separado los clics a WhatsApp, las consultas únicas y los turnos o trabajos confirmados. Si desconocemos el origen de una venta, queda sin atribuir.',
            'We compare equal periods and check which Google queries mention the area and where visitors land. We count WhatsApp clicks, unique enquiries and confirmed bookings or jobs separately. Sales with an unknown source remain unattributed.',
          )}</p>
        </details>
      </div>
    </section>
  )
}

function SearchEvidence({ en }) {
  const t = (es, english) => (en ? english : es)
  return (
    <section className="md-block md-questions">
      <div>
        <span className="sv-small">{t('Visibilidad de marca', 'Brand visibility')}</span>
        <h2>{t('¿Quién cita tu web?', 'Who cites your website?')}</h2>
        <p>{t(
          'GEO es la optimización para motores generativos. En BL Marketing revisamos qué dicen los asistentes de IA sobre tu negocio, de dónde sacan los datos y qué página conviene mejorar.',
          'GEO stands for generative engine optimisation. At BL Marketing we check what AI assistants say about your business, which sources they use and which pages need work.',
        )}</p>
        <a className="bl-text-link" href={href('geoCheck', en) + '#practica'}>
          {t('Probar la planilla de menciones y citas', 'Try the mentions and citations worksheet')} ↗
        </a>
      </div>
      <div>
        <details open>
          <summary>{t('¿Cómo sabemos si una IA te recomienda?', 'How do we check for recommendations?')}</summary>
          <p>{t(
            'Buscamos como lo haría un comprador, sin escribir tu marca. Si pregunta por un salón en Benavídez para 80 personas y ChatGPT te sugiere, registramos la recomendación. También abrimos las fuentes para comprobar si enlazan a tu web o a un tercero.',
            'We ask an unbranded buying question, such as which venues in Benavídez seat 80 guests. If ChatGPT suggests your venue, we log that recommendation and check whether the links go to your own website or a third party.',
          )}</p>
        </details>
        <details>
          <summary>{t('¿Qué hacemos si la información está mal?', 'What if the information is wrong?')}</summary>
          <p>{t(
            'Validamos el dato con tu equipo. Si el salón admite 80 personas solo al aire libre, indicamos por separado la capacidad bajo techo. Guardamos la página citada y repetimos la pregunta tras la actualización.',
            'We verify the fact with you. If only the garden fits 80 guests, we list indoor capacity separately. We keep the cited URL and repeat the question after the update.',
          )}</p>
        </details>
        <details>
          <summary>{t('¿Qué mide el informe de SEO y GEO?', 'What does the SEO and GEO report track?')}</summary>
          <p>{t(
            'Separamos impresiones y clics en Google, menciones y enlaces en las respuestas revisadas, y visitas identificables desde asistentes. Junto con tu equipo, verificamos cuáles de esas visitas se pueden vincular a consultas y ventas.',
            'We separate Google impressions and clicks, mentions and citations in the answers we checked, and visits with identifiable AI referrals. With your team we verify which visits can be tied to actual enquiries and sales.',
          )}</p>
        </details>
      </div>
    </section>
  )
}

export function ServiceDetail({ id, en, mx }) {
  const [selected, update] = useState(0)
  const data = serviceData(en, mx)[id]
  return (
    <div id="explorar" className={'sv-wrap sv-' + id + '-detail'} style={{ '--sv-tint': data.color }}>
      <Demo id={id} en={en} selected={selected} data={data} update={update} />
      {id === 'google' && <SearchCoverage en={en} mx={mx} />}
      {id === 'meta' && <MetaDecisions en={en} />}
      {id === 'web' && <WebChoice en={en} />}
      {id === 'film' && <Next id={id} en={en} data={data} selected={selected} />}
      {id === 'social' && <Brief id={id} en={en} data={data} />}
      <Steps data={data} en={en} id={id} />
      {id === 'seo' && <LocalSearch en={en} />}
      <ServiceExample id={id} en={en} mx={mx} />
      {id === 'seo' && <SearchEvidence en={en} />}
      {id !== 'social' && <Brief id={id} en={en} data={data} />}
      {id !== 'film' && <Next id={id} en={en} data={data} selected={selected} />}
      {id === 'web' && (
        <a className="ww-service" href={href('work', en) + '#sitios-web'}>
          {en ? 'Explore our websites' : 'Conocé los sitios que diseñamos'}
        </a>
      )}
      <EndLinks en={en} id={id} />
    </div>
  )
}
