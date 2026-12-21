import { WebFlight } from './WebFlight.jsx'
import { Campaigns } from './Campaigns.jsx'
import { Reviews } from './Reviews.jsx'
import { Chapter } from './Chapter.jsx'
import React from 'react'
import { Switcher, SwitchButton, Panel } from './Switcher.jsx'
import { Icon } from './Icon.jsx'
import { clients, logoURL, badgeStyle, caseLabel } from './clients.js'
import { href } from '../pages/routes.js'

const images = {
  cho: '/assets/m_cholitaigg.jpg',
  vel: '/assets/velvet.jpg',
  gao: '/assets/m_gaorigg.jpg',
  rut: '/assets/ruta.jpg',
}

export function projects(en) {
  return [
    {
      id: 'cho',
      url: 'https://www.instagram.com/cholitacafe/reel/DgQyEeAOGqa/',
      name: 'Cholita Café',
      short: en
        ? 'Café reels built around the colors of the tableware.'
        : 'El color de la vajilla conecta el café y la pastelería en cada reel.',
      tag: en ? 'Content production' : 'Redes y video',
      description: en
        ? 'Distinctive tableware brings coffee, pastries and the shared experience of a meal together.'
        : 'El color de la vajilla conecta el café, la pastelería y la experiencia de compartir una mesa.',
      country: 'Argentina',
    },
    {
      id: 'vel',
      url: 'https://velvetinteriores.com/contacto/',
      name: 'Velvet Interiores',
      short: en
        ? 'A photo and two measurements for an upholstery quote.'
        : 'Una foto y dos medidas para cotizar un tapizado.',
      tag: en ? 'Web design' : 'Diseño web',
      description: en
        ? 'A photo and two measurements give the workshop a starting point for an upholstery quote.'
        : 'Una foto y dos medidas del mueble le dan al taller lo que necesita para empezar a cotizar.',
      country: 'México',
    },
    {
      id: 'gao',
      url: 'https://www.instagram.com/gaori.sushi/reel/DL2eIN6s1rw/',
      name: 'Gaori Sushi',
      short: en
        ? 'Reels and posts show portions to make ordering easier.'
        : 'Reels y placas que muestran las porciones para elegir qué pedir.',
      tag: en ? 'Social, ads and video' : 'Redes, pauta y video',
      description: en
        ? 'Close-ups show the size of each piece. Graphic posts make it easier to choose what to order.'
        : 'Los primeros planos muestran el tamaño de cada pieza. Las placas ayudan a elegir qué pedir.',
      country: 'Argentina',
    },
    {
      id: 'rut',
      url: 'https://www.rutaxasia.com/',
      name: 'RutaXAsia',
      short: en
        ? 'Japan itineraries, dates and enquiries in one place.'
        : 'Itinerarios por Japón, fechas y consultas en un solo sitio.',
      tag: en ? 'Web design' : 'Diseño web',
      description: en
        ? 'A website to explore routes across Japan, compare dates and enquire about the next trip.'
        : 'Una web para explorar itinerarios por Japón, comparar fechas y consultar por la próxima salida.',
      country: 'México',
    },
  ]
}

function services(en) {
  return [
    {
      asset: 'camera',
      discipline: <>{en ? 'Planning' : 'Planificación'} / <a className="bl-text-link" href={href('film', en)}>{en ? 'Filming' : 'Filmación'}</a> / {en ? 'Social media' : 'Redes sociales'}</>,
      title: en ? 'Content' : 'Contenido',
      description: en
        ? 'A dish about to leave the kitchen. A chair that starts with a sketch. We turn those moments into reels and stories you can approve before we publish.'
        : 'Un plato antes de salir de la cocina. Un mueble que empieza con un boceto. Convertimos esos momentos en reels e historias que podés aprobar antes de publicar.',
      action: en ? 'Plan my content' : 'Quiero crear contenido',
    },
    {
      asset: 'ad',
      discipline: <>Meta Ads / <a className="bl-text-link" href={href('google', en)}>Google Ads</a> / {en ? 'Analytics' : 'Medición'}</>,
      title: en ? 'Advertising' : 'Publicidad',
      description: en
        ? 'We work with your sales team to see which enquiries turn into customers. That guides what we change in each ad and where we invest next.'
        : 'Seguimos el recorrido de cada consulta junto a tu equipo de ventas. Con esa información decidimos qué anuncios ajustar y dónde invertir más.',
      action: en ? 'Plan my ads' : 'Quiero hacer pauta',
    },
    {
      asset: 'web',
      discipline: <>UX/UI / <a className="bl-text-link" href={href('seo', en)}>SEO / GEO</a></>,
      title: en ? 'Web design' : 'Diseño web',
      description: en
        ? 'We design sites that showcase your work and make requesting a quote easy. We structure your content for search engines and AI assistants.'
        : 'Diseñamos sitios que muestran tu trabajo y hacen fácil pedir un presupuesto. Organizamos el contenido para Google y los asistentes de IA.',
      action: en ? 'Plan my site' : 'Quiero una web',
    },
  ]
}

function isReel(id) {
  return id === 'cho' || id === 'gao'
}

export function Visual({ id, eager = false }) {
  const loading = eager ? 'eager' : 'lazy'
  if (isReel(id)) {
    return (
      <div className={`frames ${id}`} aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <div className="tile" key={index}>
            <img src={images[id]} alt="" loading={loading} decoding="async" />
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className={`screen ${id}`}>
      <div className="browser">
        <div>
          <i />
          <i />
          <i />
        </div>
        <img src={images[id]} width="1430" height="900" alt="" loading={loading} />
      </div>
    </div>
  )
}

// Coordenadas de cada recorte en la captura original, en píxeles.
const prints = [
  { id: 'cho', x: 276, y: 515, w: 266, h: 300, width: 820 },
  { id: 'vel', x: 800, y: 80, w: 625, h: 735, width: 1430 },
  { id: 'gao', x: 549, y: 161, w: 265, h: 262, width: 820 },
  { id: 'rut', x: 769, y: 295, w: 212, h: 279, width: 1430 },
]

function ClientOrbit({ en }) {
  const [paused, setPaused] = React.useState(false)
  const play = en ? 'Play logo rotation' : 'Reanudar órbita de marcas'
  const pause = en ? 'Pause logo rotation' : 'Pausar órbita de marcas'
  return (
    <div className="fan">
      <div className="brand-space">
        <ul className="client-logos" aria-label={en ? 'Some of our clients' : 'Algunos de nuestros clientes'}>
          {clients.map((client) => {
            const { name, base } = client
            return (
              <li key={name} style={{ backgroundColor: base }}>
                <a href={href(client.page, en)} aria-label={caseLabel(client, en)} data-brand-hit="">
                  <img
                    src={logoURL(client)}
                    alt={name}
                    decoding="async"
                    fetchPriority="low"
                    style={badgeStyle(client)}
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="client-controls">
        <button
          type="button"
          className="orbit-pause"
          data-paused={paused}
          aria-label={paused ? play : pause}
          onClick={() => setPaused(!paused)}
        >
          <Icon name={paused ? 'play' : 'pause'} />
        </button>
        <a
          className="current-brand"
          href={href(clients[0].page, en)}
          title={en ? 'View case study' : 'Ver caso de éxito'}
        >
          {clients[0].name}
        </a>
        <button
          type="button"
          className="orbit-next"
          aria-label={en ? 'Show next brand' : 'Mostrar otra marca'}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M3 10h14m-6-6 6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

function Agency({ en }) {
  return (
    <section className="agency">
      <div className="bounds">
        <ClientOrbit en={en} />
        <div className="agency-copy">
          <p className="eyebrow">
            <Icon name="orbit" />
            {en ? 'We are BL Marketing' : 'Somos BL Marketing'}
          </p>
          <h2>
            {en ? 'One agency, many brands' : 'Una agencia, muchas marcas'}
            <i>.</i>
          </h2>
          <p className="bodycopy">
            {en ? 'We work with fashion, food and service brands in Argentina and Mexico. We film on location in ' : 'Trabajamos con marcas de moda, gastronomía y servicios de Argentina y México. Filmamos en '}
            <a className="bl-text-link" href={href('sanMiguel', en)}>San Miguel</a>
            {en ? ' and ' : ' y '}
            <a className="bl-text-link" href={href('zonaNorte', en)}>Zona Norte</a>
            {en ? ' and direct remote shoots with your team in Mexico.' : ', y en México dirigimos la producción a distancia con tu equipo.'}
          </p>
          <div className="client-stat">
            <strong>
              <i>+</i>200
            </strong>
            <span>{en ? 'clients' : 'clientes'}</span>
            <a className="bl-more" href={href('about', en)}>
              {en ? 'About us' : 'Conocé BL'} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services({ en }) {
  return (
    <section id="servicios" className="services">
      <div className="bounds">
        <h2 className="headline2">
          {en ? 'What we do' : 'Qué hacemos'}
          <i>.</i>
        </h2>
      </div>
      <div className="stack">
        {services(en).map(({ asset, title, discipline, description, action }, index) => (
          <Chapter key={asset} id={`serv-${index}`} anchor={asset === 'web' ? 'sitios-web' : undefined}>
            <div className="point" />
            <article className={`service ${asset}`}>
              <div className="brief">
                <p className="discipline">{discipline}</p>
                <h3>
                  {title}
                  <i>.</i>
                </h3>
                <p className="bodycopy">{description}</p>
                <a className="worklink" href={href(['social', 'meta', 'web'][index], en)}>
                  {index === 1 ? (en ? 'Explore Meta Ads' : 'Ver Meta Ads') : (en ? 'Explore service' : 'Ver servicio')}
                </a>
                {asset === 'web' && (
                  <a href="#sitios-web" className="wf-jump">
                    {en ? 'See websites' : 'Ver sitios web'}
                  </a>
                )}
              </div>
              <div className="art" aria-hidden="true">
                <span className="diagram" />
                <span className="bead" />
                <div className="prop">
                  <img src={`/assets/${asset}.webp`} width="950" height="950" loading="lazy" alt="" />
                  <span className="pin" />
                  <span className="reaction" />
                </div>
              </div>
            </article>
            {asset === 'web' && <WebFlight en={en} />}
          </Chapter>
        ))}
      </div>
    </section>
  )
}

function Work({ en }) {
  const cases = projects(en)
  function nextProject(event) {
    const choices = [...event.currentTarget.closest('.folio').querySelectorAll('.choose [data-switch]')]
    const current = choices.findIndex((button) => button.getAttribute('aria-pressed') === 'true')
    choices[(current + 1) % choices.length].click()
  }
  const reelLabel = en ? 'Watch on Instagram' : 'Ver reel en Instagram'
  const siteLabel = en ? 'Visit site' : 'Visitar sitio'
  return (
    <Switcher initial={`panel-${cases[0].id}`} as="section" className="bounds chapter folio">
      <div className="workintro">
        <h2 className="headline2">
          {en ? 'Selected work' : 'Proyectos'}
          <i>.</i>
        </h2>
        <p className="bodycopy">
          <span className="full-credit">
            {en
              ? 'Social media and websites for brands in Argentina and Mexico.'
              : 'Redes y sitios web para marcas de Argentina y México.'}
          </span>
          <span className="compact-credit">
            {en ? 'Brands in Argentina and Mexico.' : 'Marcas de Argentina y México.'}
          </span>
        </p>
        <button
          type="button"
          className="project-stage"
          onClick={nextProject}
          aria-label={en ? 'Show the next project with the astronaut' : 'Ver otro proyecto con el astronauta'}
        >
          <span>
            {en ? 'Drag to rotate' : 'Arrastrá para girar'}
            <br />
            {en ? 'Scroll or tap to switch' : 'Deslizá o tocá para cambiar'}
          </span>
        </button>
        <div className="choose" role="group" aria-label={en ? 'Work' : 'Proyectos'}>
          {cases.map(({ id, name, country }) => {
            const { x, y, w, width } = prints.find((crop) => crop.id === id)
            const [shortName, ...rest] = name.split(' ')
            return (
              <SwitchButton
                key={id}
                data-switch={`panel-${id}`}
                aria-controls={`panel-${id}`}
                aria-label={name + ' · ' + country}
              >
                <span
                  className="crop case-print"
                  aria-hidden="true"
                  style={{ '--x': x, '--y': y, '--w': w, '--W': width }}
                >
                  <img src={images[id]} alt="" loading="lazy" />
                </span>
                <span className="case-name">
                  {shortName}
                  <span>{rest.length ? ' ' + rest.join(' ') : ''}</span>
                </span>
                <small>{country}</small>
              </SwitchButton>
            )
          })}
        </div>
      </div>
      <div className="workstage" aria-live="polite">
        {cases.map(({ id, name, url, tag, description, short }) => {
          const label = isReel(id) ? reelLabel : siteLabel
          return (
            <Panel key={id} as="article" className="selection" id={`panel-${id}`}>
              <a
                className="preview"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} · ${name}`}
              >
                <Visual id={id} />
                <span className="inspect">{label}</span>
              </a>
              <div className="caption">
                <div>
                  <h3>{name}</h3>
                  <strong>{tag}</strong>
                </div>
                <p>
                  <span className="full-caption">{description}</span>
                  <span className="compact-caption">{short}</span>
                </p>
              </div>
              <a className="worklink" href={href(id, en)}>
                {en ? 'View case study' : 'Ver caso completo'}
              </a>
            </Panel>
          )
        })}
      </div>
    </Switcher>
  )
}

export function Portfolio({ en }) {
  return (
    <>
      <Chapter id="agencia">
        <Agency en={en} />
      </Chapter>
      <Services en={en} />
      <Chapter id="proyectos">
        <Work en={en} />
      </Chapter>
      <Chapter id="ideas">
        <Campaigns en={en} />
      </Chapter>
      <Chapter id="resenas">
        <Reviews en={en} />
      </Chapter>
    </>
  )
}
