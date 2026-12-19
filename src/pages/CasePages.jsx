import React, { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import cholita from '../reels/cholita.mp4?url'
import gaori from '../reels/gaori.mp4?url'
import { enquiryHref, href } from './routes.js'
import { Studio } from './Studio.jsx'
import './cases.css'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const order = ['cho', 'vel', 'gao', 'rut']
const copy = (en) => (es, english) => (en ? english : es)

// The view counts below belong to individual thumbnails as displayed on
// the saved Instagram profile grids. They are not attributed to paid ads.
function cases(en) {
  const t = copy(en)
  return {
    cho: {
      name: 'Cholita Café',
      location: 'Argentina',
      scope: t('Redes y producción audiovisual', 'Social media and film'),
      type: t('Cafetería', 'Café'),
      service: 'film',
      link: t('Producción audiovisual', 'Film production'),
      summary: t(
        'El color de la vajilla como firma visual.',
        'A signature palette, straight from the table.',
      ),
      lead: t(
        'Una taza, un plato verde y una torta de chocolate. ¿Cómo hacés para que alguien reconozca a Cholita antes de leer el nombre?',
        'A coffee cup, a green plate and a chocolate cake. How do you make a café recognisable before anyone reads the name?',
      ),
      challenge: t(
        'La carta cambia con la temporada. La experiencia de sentarse a la mesa en Cholita tenía que seguir siendo reconocible en cada publicación.',
        'The menu changes with the seasons. Every post still had to feel like sitting down at a table at Cholita.',
      ),
      work: t(
        'Filmamos en el local. Alternamos planos de la mesa completa con detalles de las bebidas y la pastelería. Usamos los platos de color para conectar las escenas.',
        'We filmed on location, alternating overhead table shots with close-ups of drinks and pastries. The colourful tableware tied the scenes together.',
      ),
      outcome: t(
        'Un perfil que se reconoce por el color. En la grilla de Instagram, la portada del reel de pastelería mostraba 45,3 mil reproducciones y la de la bebida fría, 18,3 mil.',
        'A feed with its own colour palette. On Instagram, the pastry reel showed 45.3K views and the iced drink reel showed 18.3K.',
      ),
      resultHeading: t('Dos momentos de la merienda', 'Two moments from a coffee break'),
      shots: '/assets/m_cholitaigg.jpg',
      frames: [
        [276, 882, 265, 294],
        [548, 517, 266, 294],
        [276, 516, 265, 296],
      ],
      grid: '/assets/cases/rl_cholitacafe.jpg',
      poster: [621, 512, 194, 242],
      reel: cholita,
      handle: 'cholitacafe',
      original: 'DgQyEeAOGqa',
      proof: [
        [3, 'DgQyEeAOGqa', t('Pastelería', 'Pastry')],
        [1, 'Dgi4DTABlDQ', t('Bebida fría', 'Iced drink')],
      ],
    },
    vel: {
      name: 'Velvet Interiores',
      location: t('México', 'Mexico'),
      scope: t('Diseño web', 'Web design'),
      type: t('Tapicería', 'Upholstery'),
      service: 'web',
      link: t('Diseño web', 'Web design'),
      summary: t('Del muestrario a la consulta por WhatsApp.', 'From fabric samples to a WhatsApp enquiry.'),
      lead: t(
        'Antes de retapizar un sillón, querés ver las telas, entender cómo trabaja el taller y saber cuánto te va a costar.',
        'Before reupholstering a sofa, you want to see the fabrics, understand the process and get a quote.',
      ),
      challenge: t(
        'Velvet lleva el muestrario a domicilio. El sitio tenía que transmitir cómo se ve y se siente ese servicio antes de coordinar la primera visita.',
        'Velvet brings its fabric samples to your home. The site had to show what that service feels like before the first appointment.',
      ),
      work: t(
        'Abrimos con una habitación terminada y dos caminos claros. Quien busca referencias puede explorar proyectos. Quien ya eligió qué renovar puede pedir una cotización por WhatsApp.',
        'We opened with a finished room and two clear paths. Visitors looking for ideas can explore completed projects. Those ready to start can ask for a quote on WhatsApp.',
      ),
      outcome: t(
        'La portada presenta el trabajo del taller y permite consultar sin buscar un teléfono. En la sección de servicios, las fotos distinguen el retapizado, la remodelación y la atención a domicilio.',
        'The homepage introduces the workshop and offers a direct way to get in touch. The service gallery distinguishes upholstery, interior renovation and home visits.',
      ),
      resultHeading: t('Tres servicios, una consulta directa', 'Three services and a direct enquiry'),
      url: 'https://velvetinteriores.com/',
      destination: 'https://velvetinteriores.com/contacto/',
      domain: 'velvetinteriores.com',
      cover: '/assets/velvet.jpg',
      second: '/assets/campaigns/velvet2.jpg',
      caption: t('Servicios y muestrario a domicilio', 'Services and at-home fabric samples'),
      action: t('Ver la página de contacto', 'See the contact page'),
    },
    gao: {
      name: 'Gaori Sushi',
      location: 'Argentina',
      scope: t('Redes, pauta y video', 'Social media, ads and video'),
      type: t('Gastronomía', 'Food and drink'),
      service: 'social',
      link: t('Gestión de redes', 'Social media'),
      summary: t('El pedido, pieza por pieza.', 'An order, one piece at a time.'),
      lead: t(
        'Cuando pedís sushi desde el celular, hay una pregunta que la carta sola no responde. ¿Cómo llega el combinado a tu mesa?',
        'When you order sushi on your phone, the menu leaves one question unanswered. What will actually arrive at your table?',
      ),
      challenge: t(
        'Antes de pedir, la gente quiere comparar ingredientes y entender el tamaño de las porciones. Había que mostrar el conjunto y el detalle en unos segundos.',
        'Before ordering, people want to compare ingredients and get a sense of portion size. We needed both the full order and the detail in a few seconds.',
      ),
      work: t(
        'Filmamos la apertura de la caja y acercamos la cámara a las piezas. Para las publicaciones y la pauta, combinamos fotos sobre fondo oscuro con textos breves y el amarillo de Gaori.',
        'We filmed the unboxing and moved in for close-ups. For social posts and ads, we paired dark backgrounds with short copy and Gaori’s signature yellow.',
      ),
      outcome: t(
        'La cuenta muestra el producto tal como llega al cliente. En la grilla pública, el reel del bowl registraba 83,1 mil reproducciones y el del combinado, 10,1 mil.',
        'The feed shows what a customer receives. The public Instagram grid showed 83.1K views for the bowl reel and 10.1K for the sushi box.',
      ),
      resultHeading: t('Dos maneras de mostrar el pedido', 'Two ways to show an order'),
      shots: '/assets/m_gaorigg.jpg',
      frames: [
        [3, 869, 266, 278],
        [549, 163, 265, 260],
        [277, 432, 264, 354],
      ],
      grid: '/assets/campaigns/rl_gaori.sushi.jpg',
      poster: [4, 1149, 195, 240],
      reel: gaori,
      handle: 'gaori.sushi',
      original: 'DN3RtdXXKUw',
      proof: [
        [10, 'DL2eIN6s1rw', t('Bowl de salmón', 'Salmon bowl')],
        [8, 'DN3RtdXXKUw', t('Combinado', 'Sushi box')],
      ],
    },
    rut: {
      name: 'RutaXAsia',
      location: t('México', 'Mexico'),
      scope: t('Diseño web', 'Web design'),
      type: t('Turismo', 'Travel'),
      service: 'web',
      link: t('Diseño web', 'Web design'),
      summary: t('Planear Japón según la temporada.', 'Planning a trip to Japan by season.'),
      lead: t(
        'Hay quien sueña con ver los cerezos en flor y quien ya tiene fecha de vacaciones. Las dos búsquedas empiezan en la misma portada.',
        'Some travellers dream of cherry blossoms. Others already have dates in mind. Both searches start on the same homepage.',
      ),
      challenge: t(
        'Un viaje a Japón reúne muchas decisiones. Había que distinguir las salidas con fechas definidas de los recorridos a medida, sin perder de vista los destinos.',
        'Planning a trip to Japan means making a lot of decisions. We needed to distinguish fixed departures from custom itineraries and keep the destinations in view.',
      ),
      work: t(
        'Reunimos las fechas, la duración y las paradas principales en la portada. Para quienes prefieren armar su viaje, organizamos la sección Japón a la Carta por temporada.',
        'We brought dates, trip length and key stops together on the homepage. For travellers who want to build their own itinerary, we organised the custom travel section by season.',
      ),
      outcome: t(
        'El visitante puede comparar las salidas del viaje Sakura o elegir una temporada para personalizar el recorrido. Desde la misma página puede pedir una cotización.',
        'Travellers can compare Sakura departures or choose a season to customise an itinerary. They can request a quote directly from the same page.',
      ),
      resultHeading: t('De una estación del año a un itinerario', 'From a season to an itinerary'),
      url: 'https://www.rutaxasia.com/',
      domain: 'rutaxasia.com',
      cover: '/assets/ruta.jpg',
      second: '/assets/cases/ruta2.jpg',
      caption: t('Opciones de viaje por temporada', 'Travel options by season'),
      action: t('Explorar los viajes', 'Explore the trips'),
    },
  }
}

function cropStyle([x, y, w, h]) {
  return {
    width: (820 / w) * 100 + '%',
    left: (-x / w) * 100 + '%',
    top: (-y / h) * 100 + '%',
  }
}

function Crop({ source, crop, lazy = true }) {
  return (
    <span className="bk-frame" style={{ aspectRatio: crop[2] + ' / ' + crop[3] }}>
      <img loading={lazy ? 'lazy' : 'eager'} src={source} style={cropStyle(crop)} alt="" />
    </span>
  )
}

function Prints({ item, detail }) {
  return (
    <div className="bk-prints" aria-hidden="true">
      {item.frames.map((crop, i) => (
        <div key={i} className={'bk-print bk-print-' + i}>
          <Crop source={item.shots} crop={crop} lazy={!detail} />
        </div>
      ))}
    </div>
  )
}

function BrowserWindow({ item, en, secondary = false, lazy = true }) {
  const t = copy(en)
  return (
    <span className="bk-window">
      <span className="bk-bar" aria-hidden="true">
        <span />
        {item.domain}
      </span>
      <img
        loading={lazy ? 'lazy' : 'eager'}
        src={secondary ? item.second : item.cover}
        alt={secondary ? item.caption : t('Portada de ', 'Homepage of ') + item.name}
        width="1430"
        height="900"
      />
    </span>
  )
}

function Reel({ item, en }) {
  const node = useRef(null)
  const manualPause = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const [mute, setMute] = useState(true)
  const [error, setError] = useState(false)
  const t = copy(en)
  const play = (element) => element.play().catch(() => setPlaying(false))
  useEffect(() => {
    const el = node.current
    if (!el) return
    manualPause.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let present = false
    const sync = () => {
      if (!present || document.hidden || document.querySelector('dialog[open]')) el.pause()
      else if (!manualPause.current) play(el)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        present = entry.isIntersecting && entry.intersectionRatio >= 0.28
        sync()
      },
      { threshold: [0, 0.28] },
    )
    const dialogs = new MutationObserver(sync)
    document
      .querySelectorAll('dialog')
      .forEach((dialog) => dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] }))
    document.addEventListener('visibilitychange', sync)
    observer.observe(el)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      observer.disconnect()
      dialogs.disconnect()
      el.pause()
    }
  }, [item.reel])
  return (
    <div className="bk-reel" data-ready={ready}>
      {error ? (
        <a href={reelURL(item, item.original)} {...external}>
          {t('Ver en Instagram', 'Watch on Instagram')}
        </a>
      ) : (
        <>
          <Crop source={item.grid} crop={item.poster} lazy={false} />
          <video
            aria-label={'Reel · ' + item.name}
            ref={node}
            muted={mute}
            src={item.reel}
            playsInline
            loop
            preload="metadata"
            onError={() => setError(true)}
            onLoadedData={() => setReady(true)}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={({ currentTarget: el }) => {
              if (el.duration) el.parentNode.style.setProperty('--bk-played', el.currentTime / el.duration)
            }}
          />
          <button
            type="button"
            className="bk-play"
            aria-label={playing ? t('Pausar reel', 'Pause reel') : t('Reproducir reel', 'Play reel')}
            onClick={() => {
              const el = node.current
              manualPause.current = !el.paused
              if (el.paused) play(el)
              else el.pause()
            }}
          >
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <button
            type="button"
            className="bk-sound"
            aria-label={mute ? t('Activar sonido', 'Enable sound') : t('Silenciar', 'Mute')}
            onClick={() => {
              const el = node.current
              el.muted = !el.muted
              setMute(el.muted)
              if (el.paused) {
                manualPause.current = false
                play(el)
              }
            }}
          >
            <Icon name={mute ? 'silent' : 'speaker'} />
          </button>
        </>
      )}
    </div>
  )
}

function reelURL(item, shortcode) {
  return 'https://www.instagram.com/' + item.handle + '/reel/' + shortcode + '/'
}

function CaseCard({ id, item, en }) {
  const t = copy(en)
  return (
    <a
      key={id}
      className={'bk-card bk-' + id}
      href={href(id, en)}
      aria-label={t('Ver caso de ', 'View case study for ') + item.name}
    >
      <div className={'bk-art bk-tile ' + (item.reel ? 'bk-social' : 'bk-web')}>
        {item.reel ? (
          <Prints item={item} />
        ) : id === 'vel' ? (
          <Salon item={item} listing />
        ) : (
          <Passage item={item} listing en={en} />
        )}
        <span className="bk-country">{item.location}</span>
        <span className="bk-card-action">{t('Ver caso', 'View project')}</span>
      </div>
      <div className="bk-card-copy">
        <span className="bk-role">{item.scope}</span>
        <h3>{item.name}</h3>
        <p>{item.summary}</p>
      </div>
    </a>
  )
}

export function CaseIndex({ en }) {
  const t = copy(en)
  const all = cases(en)
  const [choice, choose] = useState('all')
  const matches = order.filter((id) => choice === 'all' || Boolean(all[id].reel) === (choice === 'social'))
  return (
    <section className="bk-index bk-width" id="explorar" aria-labelledby="bk-heading">
      <div className="bk-top">
        <h2 id="bk-heading">
          {t('Casos de éxito', 'Case studies')}
          <i>.</i>
        </h2>
        <div className="bk-filters" role="group" aria-label={t('Filtrar proyectos', 'Filter projects')}>
          {[
            ['all', t('Todos', 'All')],
            ['social', t('Redes y video', 'Social and video')],
            ['web', t('Diseño web', 'Web design')],
          ].map(([value, label]) => (
            <button type="button" key={value} aria-pressed={value === choice} onClick={() => choose(value)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr">
        {matches.length + t(' casos', ' projects')}
      </p>
      <div className="bk-grid" key={choice}>
        {matches.map((id) => (
          <CaseCard key={id} id={id} item={all[id]} en={en} />
        ))}
      </div>
      <div className="pc-more-cases">
        {choice !== 'social' && (
          <a href="#sitios-web">{t('Ver todos los sitios web', 'Explore all websites')}</a>
        )}

        <a href="#marcas">{t('Ver las 35 marcas en redes', 'View 35 social brands')}</a>
      </div>
    </section>
  )
}

function Evidence({ item, en }) {
  const t = copy(en)
  const modal = useRef(null)
  const social = Boolean(item.reel)
  const original = social ? item.grid : item.second
  const more = t('Ampliar captura', 'Enlarge screenshot')
  return (
    <div className="bk-display">
      {social ? (
        <div className="bk-figures">
          {item.proof.map(([tile, code, title]) => {
            const x = (tile % 4) * 205 + 2
            const y = Math.floor(tile / 4) * 319 + 507
            return (
              <a key={code} href={reelURL(item, code)} {...external}>
                <Crop source={item.grid} crop={[x, y, 201, 313]} />
                <span>{title}</span>
              </a>
            )
          })}
        </div>
      ) : (
        <button
          type="button"
          className="bk-expand"
          onClick={() => modal.current.showModal()}
          aria-label={more}
        >
          <BrowserWindow item={item} secondary en={en} />
        </button>
      )}
      <div className="bk-caption">
        <span>{social ? t('Instagram · 16 dic 2026', 'Instagram · 16 Dec 2026') : item.caption}</span>
        <button type="button" onClick={() => modal.current.showModal()}>
          {more}
          <svg viewBox="0 0 20 20" fill="none" width="17" height="17" aria-hidden="true">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M12.5 12.5L18 18M5 8h6M8 5v6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <dialog
        className="bk-dialog"
        aria-label={more + ' · ' + item.name}
        ref={modal}
        onClick={(evt) => {
          if (evt.target === evt.currentTarget) evt.currentTarget.close()
        }}
      >
        <div className="bk-dialog-title">
          <strong>{item.name}</strong>
          <button
            type="button"
            onClick={() => modal.current.close()}
            aria-label={t('Cerrar captura', 'Close screenshot')}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="bk-pan" tabIndex={0} aria-label={t('Captura original', 'Original screenshot')}>
          <img
            loading="lazy"
            src={original}
            alt={social ? 'Instagram · @' + item.handle : item.caption}
            width={social ? 820 : 1430}
            height={social ? 1460 : 900}
          />
        </div>
      </dialog>
    </div>
  )
}

// Photographs framed from the original public site captures.
const scenes = {
  room: [753, 111, 675, 705],
  cloth: [1020, 211, 152, 188],
  kyoto: [772, 292, 206, 282],
  fuji: [1011, 334, 167, 237],
  temple: [1211, 374, 124, 202],
}
function Photo({ item, subject, lazy = false }) {
  const [x, y, w, h] = scenes[subject]
  return (
    <span className={'bk-photo bk-' + subject} style={{ aspectRatio: w + '/' + h }}>
      <img
        loading={lazy ? 'lazy' : 'eager'}
        alt=""
        src={subject === 'cloth' ? item.second : item.cover}
        style={{ width: (1430 / w) * 100 + '%', left: (-x / w) * 100 + '%', top: (-y / h) * 100 + '%' }}
      />
    </span>
  )
}

function Passage({ item, en, listing = false }) {
  const t = copy(en)
  const [focus, set] = useState(1)
  const views = [
    ['kyoto', t('Kioto', 'Kyoto')],
    ['fuji', t('Monte Fuji', 'Mount Fuji')],
    ['temple', t('Maruyama', 'Maruyama')],
  ]
  return (
    <div
      className="bk-places"
      role={listing ? undefined : 'group'}
      aria-label={listing ? undefined : t('Elegí una postal del sitio', 'Choose a postcard from the site')}
    >
      <svg viewBox="0 0 640 220" aria-hidden="true">
        <path
          d="M1 205Q115 -5 348 93T639 26"
          fill="none"
          stroke="#b8392a"
          strokeDasharray="4 7"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      {views.map(([subject, label], i) => {
        const inside = (
          <>
            <Photo item={item} subject={subject} lazy={listing} />
            <span>{label}</span>
          </>
        )
        return listing ? (
          <span className="bk-postcard" key={subject}>
            {inside}
          </span>
        ) : (
          <button
            type="button"
            key={subject}
            className="bk-postcard"
            aria-pressed={focus === i}
            onClick={() => set(i)}
          >
            {inside}
          </button>
        )
      })}
    </div>
  )
}
function Salon({ item, listing = false }) {
  return (
    <div className="bk-salon" aria-hidden="true">
      <Photo item={item} subject="room" lazy={listing} />
      <Photo item={item} subject="cloth" lazy={listing} />
    </div>
  )
}
function Stage({ id, item, en }) {
  const t = copy(en)
  const actions = (
    <div className="bk-links">
      <a className="bk-primary" href="#recorrido">
        {t('Ver el caso', 'Read the case')}
      </a>
      <a className="bk-under" {...external} href={item.url || reelURL(item, item.original)}>
        {item.reel ? t('Ver en Instagram', 'View on Instagram') : t('Visitar sitio', 'Visit site')}
      </a>
    </div>
  )
  const text = (
    <>
      <p>{item.lead}</p>
      {actions}
    </>
  )
  const content = () => {
    if (id === 'cho')
      return (
        <>
          <h1>
            Cholita <em>Café</em>
          </h1>
          <div className="bk-tea">
            <Prints item={item} detail />
            <Reel item={item} en={en} />
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <path d="M53 80Q33 46 57 26M71 85Q98 60 98 35M36 90L9 69" />
            </svg>
          </div>
          <div className="bk-text">{text}</div>
        </>
      )
    if (id === 'gao')
      return (
        <>
          <div className="bk-text">
            <h1>
              Gaori <strong>Sushi</strong>
            </h1>
            {text}
          </div>
          <div className="bk-sushi">
            <Prints item={item} detail />
            <Reel item={item} en={en} />
          </div>
        </>
      )
    if (id === 'vel')
      return (
        <>
          <div className="bk-text">
            <h1>
              Velvet <em>Interiores</em>
            </h1>
            {text}
          </div>
          <Salon item={item} />
        </>
      )
    return (
      <>
        <h1>
          Ruta<span>X</span>Asia
        </h1>
        <Passage item={item} en={en} />
        <div className="bk-text">{text}</div>
      </>
    )
  }
  return (
    <section className="bk-stage">
      <div className="bk-width">
        <div className="bk-meta">
          <a className="bk-back" href={href('work', en) + '#explorar'}>
            {t('Portafolio', 'Portfolio')}
          </a>
          <div className="bk-type">
            {item.type} <span /> {item.location}
          </div>
        </div>
        <div className="bk-set">{content()}</div>
      </div>
    </section>
  )
}

function InFocus({ id, item, en }) {
  const t = copy(en)
  const [index, select] = useState(0)
  const data = {
    cho: [
      [
        t('Textura', 'Texture'),
        t(
          'En el primer plano, el chocolate y la crema ocupan la imagen. Queda apenas un borde de plato verde.',
          'The close-up fills the screen with chocolate and cream. A thin rim of green plate remains.',
        ),
      ],
      [
        t('Mesa', 'Table'),
        t(
          'Vista desde arriba, la misma vajilla une los distintos postres. La sombra de la ventana deja ver a qué hora se sirve la merienda.',
          'Shot from above, the same plates tie different pastries together. Window shadows give a sense of the time of day.',
        ),
      ],
      [
        t('Escala', 'Scale'),
        t(
          'Una mano alrededor del vaso da una referencia de tamaño. El café se ve como lo servirían en tu mesa.',
          'A hand around the glass gives a sense of scale. You see the coffee as it would arrive at your table.',
        ),
      ],
    ],
    gao: [
      [
        t('Producto', 'Product'),
        t(
          'El fondo negro separa el verde de la palta y el blanco del arroz. Aun sin sonido, se distinguen las capas del roll.',
          'The black background separates the green avocado and white rice. Even on mute, you can make out each layer.',
        ),
      ],
      [
        t('Variedad', 'Variety'),
        t(
          'Al agrupar las piezas, la mirada pasa de una a otra y podés comparar los rellenos antes de elegir.',
          'A group shot lets your eye move between pieces to compare fillings before choosing.',
        ),
      ],
      [
        t('Diseño', 'Design'),
        t(
          'Un corte por la mitad deja espacio para el texto. El amarillo de la marca aparece también en la tipografía.',
          'A cross-section leaves room for the copy. The lettering picks up the brand’s signature yellow.',
        ),
      ],
    ],
    vel: [
      [
        t('Cotizar', 'Get a quote'),
        t(
          'Para quien ya tiene una foto de su sillón, el botón verde abre una conversación por WhatsApp desde la portada.',
          'If you already have a photo of your sofa, the green button opens a WhatsApp conversation directly from the homepage.',
        ),
        18,
        70,
      ],
      [
        t('Explorar', 'Browse'),
        t(
          'Si todavía estás eligiendo, «Ver proyectos» te lleva al trabajo del taller antes de pedir una cotización.',
          'If you’re still deciding, “Ver proyectos” takes you to completed work before you ask for a quote.',
        ),
        32,
        70,
      ],
      [
        t('Confiar', 'Trust'),
        t(
          'Al lado de la trayectoria del taller se lee «En casa». El muestrario llega a tu domicilio para que veas los colores con tu propia luz.',
          'Next to the workshop’s history, “En casa” explains a benefit. You can see the fabrics under the lighting in your own home.',
        ),
        28,
        80,
      ],
    ],
    rut: [
      [
        t('Fechas', 'Dates'),
        t(
          'El viajero compara las dos fechas de salida del circuito Sakura antes de abrir el itinerario.',
          'Travellers can compare both departure dates for the Sakura tour before opening the itinerary.',
        ),
        19,
        56,
      ],
      [
        t('Duración', 'Duration'),
        t(
          'La duración del viaje figura junto a las fechas. Podés comprobar si los doce días entran en tus vacaciones.',
          'Trip length sits beside the dates, so you can tell if a twelve-day itinerary fits your holiday.',
        ),
        31,
        56,
      ],
      [
        t('Paradas', 'Stops'),
        t(
          'Cada postal lleva el nombre de un lugar. Podés pasar de una imagen del Monte Fuji al nombre que querés recordar.',
          'Each postcard names a place. A picture of Mount Fuji becomes a destination you can remember by name.',
        ),
        73,
        34,
      ],
    ],
  }[id]
  const entry = data[index]
  return (
    <div className="bk-note">
      <h3>
        {item.reel
          ? t('Cómo se lee una foto', 'Reading a photograph')
          : t('Una visita a la portada', 'Inside the homepage')}
      </h3>
      <div
        className="bk-switch"
        role="group"
        aria-label={
          item.reel
            ? t('Cambiar de encuadre', 'Choose a shot')
            : t('Explorar la portada', 'Explore the homepage')
        }
      >
        {data.map(([title], i) => (
          <button key={title} type="button" aria-pressed={i === index} onClick={() => select(i)}>
            {title}
          </button>
        ))}
      </div>
      <div className="bk-observation" key={entry[0]}>
        {item.reel ? (
          <Crop source={item.shots} crop={item.frames[index]} />
        ) : (
          <a
            href={item.url}
            {...external}
            aria-label={t('Visitar sitio de ', 'Visit website of ') + item.name}
          >
            <BrowserWindow item={item} en={en} />
            <span className="bk-indicator" style={{ left: entry[2] + '%', top: entry[3] + '%' }} />
          </a>
        )}
        <p aria-live="polite">{entry[1]}</p>
      </div>
    </div>
  )
}

export function CaseDetail({ id, en }) {
  const t = copy(en)
  const all = cases(en)
  const item = all[id]
  const next = order[(order.indexOf(id) + 1) % order.length]
  return (
    <article className={'bk-page bk-' + id}>
      <Stage id={id} item={item} en={en} />
      <Studio id={id} en={en} />
      <section id="caso" className="bk-width bk-story">
        <div>
          <span className="bk-role">{item.scope}</span>
          <h2>{item.summary}</h2>
        </div>
        <div className="bk-steps">
          <h3>{t('El desafío', 'The challenge')}</h3>
          <p>{item.challenge}</p>
          <h3>{t('Qué hicimos', 'Our approach')}</h3>
          <p>{item.work}</p>
          <InFocus en={en} item={item} id={id} />
        </div>
      </section>
      <section className="bk-width bk-results">
        <div className="bk-writing">
          <span className="bk-role">{t('El resultado', 'The result')}</span>
          <h2>
            {item.resultHeading}
            <i>.</i>
          </h2>
          <p>{item.outcome}</p>
          <a
            className="bk-under"
            href={
              item.reel
                ? 'https://www.instagram.com/' + item.handle + '/reels/'
                : item.destination || item.url
            }
            {...external}
          >
            {item.reel ? '@' + item.handle : item.action}
          </a>
        </div>
        <Evidence item={item} en={en} />
      </section>
      <div className="bk-width bk-question">
        <h2>
          {item.reel
            ? t('¿Qué filmamos para tu marca?', 'What could we film for your brand?')
            : t('¿Pensamos tu sitio?', 'Planning your website?')}
        </h2>
        <div className="bk-links">
          <a className="bk-primary" href={enquiryHref(en, item.service)}>
            {t('Hablemos', 'Let’s talk')}
          </a>
          <a className="pc-old-back" href={href('work', en) + '#marcas'}>
            {t('Casos de redes', 'Social projects')} ↗
          </a>
          <a className="bk-under" href={href(item.service, en)}>
            {item.link}
          </a>
        </div>
      </div>
      <div className={'bk-next bk-' + next}>
        <div className="bk-next-inner bk-width">
          <div className="bk-peek" aria-hidden="true">
            {all[next].reel ? (
              <Crop source={all[next].shots} crop={all[next].frames[0]} />
            ) : (
              <Photo item={all[next]} subject={next === 'vel' ? 'room' : 'kyoto'} lazy />
            )}
          </div>
          <a href={href(next, en)} className="bk-next-link">
            <span className="bk-role">{t('Siguiente caso', 'Next project')}</span>
            <span className="bk-name">{all[next].name}</span>
          </a>
        </div>
      </div>
    </article>
  )
}
