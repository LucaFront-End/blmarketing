import React, { useState, useMemo, useEffect, useRef } from 'react'
import { sites, formats, srcFor, homeShot } from './webWork.js'
import { href, enquiryHref } from './routes.js'
import { Studio } from './Studio.jsx'
import './webShowcase.css'

const say = (en) => (es, eng) => (en ? eng : es)
const normalize = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
function Visit({ entry, en }) {
  const t = say(en)
  return (
    <a
      href={href(entry.id, en)}
      className="ww-tile"
      style={{ '--wash': entry.tint }}
      aria-label={t('Ver proyecto de ', 'Explore ') + entry.name}
    >
      <span className="ww-poster">
        <img
          loading="lazy"
          alt={t('Portada de ', 'Homepage of ') + entry.name}
          src={homeShot(entry, true)}
          srcSet={homeShot(entry, true) + ' 640w, ' + homeShot(entry) + ' 1248w'}
          sizes="(max-width:575px) 89vw,(max-width:990px) 44vw,29vw"
          width="640"
          height="360"
        />
      </span>
      <strong>{entry.name}</strong>
      <small>
        {formats[entry.format][+en]} · {entry.field[+en]}
      </small>
    </a>
  )
}

export function WebCollection({ en }) {
  const t = say(en)
  const [query, search] = useState(''),
    [category, choose] = useState('all')
  const [open, expand] = useState(false)
  const rows = useMemo(
    () =>
      sites.filter(
        (p) =>
          (category === 'all' || p.format === category) &&
          normalize([p.name, ...p.field, ...formats[p.format]].join(' ')).includes(normalize(query)),
      ),
    [category, query],
  )
  const clear = () => {
    search('')
    choose('all')
    expand(false)
  }
  const partial = !open && !query && category === 'all'
  return (
    <section className="ww" id="sitios-web" aria-labelledby="ww-title">
      <div className="bk-width">
        <div className="ww-lead">
          <div>
            <a className="ww-back" href="#marcas">
              {t('Volver a redes', 'Back to social')}
            </a>
            <h2 id="ww-title">
              {t('Sitios web', 'Web projects')}
              <i>.</i>
            </h2>
          </div>
          <label className="ww-find">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6" />
            </svg>
            <input
              type="search"
              placeholder={t('Buscar marca o rubro', 'Search by brand or industry')}
              aria-label={t('Buscar sitio web por marca o rubro', 'Find a website by brand or industry')}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
        </div>
        <div className="ww-filters" role="group" aria-label={t('Tipo de proyecto web', 'Website type')}>
          {Object.entries(formats).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                choose(key)
                expand(false)
              }}
              aria-pressed={category === key}
            >
              {label[+en]}
            </button>
          ))}
          <span role="status">
            {rows.length === 1 ? t('1 proyecto', '1 project') : rows.length + t(' proyectos', ' projects')}
          </span>
        </div>
        <div className="ww-wall" data-partial={partial}>
          {rows.map((entry) => (
            <Visit entry={entry} en={en} key={entry.id} />
          ))}
        </div>
        {!rows.length ? (
          <div className="ww-empty">
            <p>{t('No encontramos proyectos con esa búsqueda.', 'No projects match your search.')}</p>
            <button type="button" onClick={clear}>
              {t('Restablecer filtros', 'Clear filters')}
            </button>
          </div>
        ) : null}
        {rows.length > 6 && category === 'all' && !query && (
          <div className="ww-more">
            {partial ? (
              <button type="button" onClick={() => expand(true)}>
                {t('Ver los ' + sites.length + ' proyectos web', 'See all ' + sites.length + ' web projects')}
              </button>
            ) : (
              <a href="#sitios-web" onClick={() => expand(false)}>
                {t('Mostrar destacados', 'Show highlights')}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function ScreenScene({ story, step, en, children, onSelect }) {
  const entry = story,
    t = say(en),
    l = +en
  const stage = useRef(null)
  const move = (n) => {
    const el = stage.current.closest('.studio'),
      distance = el.offsetHeight - el.firstElementChild.offsetHeight
    if (distance <= 1) {
      onSelect(n)
      return
    }
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY + distance * [0, 0.5, 0.97][n],
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  const labels = [t('Portada', 'Cover'), ...entry.steps.map((s) => s[l])]
  return (
    <div className="ws-stage" ref={stage} data-format={entry.format}>
      <a className="ws-back" href={href('work', en) + '#sitios-web'}>
        {t('Todos los sitios', 'All websites')}
      </a>
      <span className="ws-kind">{formats[entry.format][l]}</span>
      <div className="ws-brand">
        <div className="ws-kicker">{entry.field[l]}</div>
        <h1
          style={{
            '--name': Math.min(
              10.8,
              74 / Math.max(...entry.name.split(' ').map((w) => w.length), entry.name.length > 21 ? 10 : 6),
            ),
          }}
        >
          {entry.name}
          <i>.</i>
        </h1>
        <p>{entry.lead[l]}</p>
      </div>
      <div className="ws-film" aria-hidden="true">
        {[0, 1].map((n) => (
          <div className={'ws-visual ws-v' + n} key={n}>
            <img
              src={n === 0 ? homeShot(entry) : srcFor(entry, n)}
              alt=""
              decoding="async"
              fetchPriority={n === 0 ? 'high' : 'auto'}
            />
          </div>
        ))}
      </div>
      <div className="ws-copy" aria-live="polite">
        {step > 0 && (
          <div key={step}>
            <div className="ws-kicker">{entry.name}</div>
            <h2>{entry.steps[step - 1][l]}</h2>
            <p>{entry.steps[step - 1][l + 2]}</p>
          </div>
        )}
      </div>
      {children}
      <div className="ws-bottom">
        <div className="ws-dots" role="group" aria-label={t('Escenas', 'Scenes')}>
          {labels.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => move(i)}
              aria-current={step === i ? 'step' : undefined}
              aria-label={s}
            >
              <span />
            </button>
          ))}
          <span>{labels[step]}</span>
        </div>
        <a className="ws-button" href="#proyecto">
          {entry.url ? t('Explorar la web', 'Explore the site') : t('Ver diseño', 'View project')}
        </a>
      </div>
    </div>
  )
}

function Device({ mobile }) {
  return (
    <svg
      fill="none"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {mobile ? (
        <>
          <rect x="6" y="2" width="12" height="20" rx="3" />
          <path d="M10 18h4" />
        </>
      ) : (
        <>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M12 17v4m-5 0h10" />
        </>
      )}
    </svg>
  )
}
function Seal({ open, src, label }) {
  const held = useRef(null)
  const stop = () => clearTimeout(held.current)
  useEffect(() => stop, [])
  return (
    <button
      type="button"
      className="ws-seal"
      onPointerDown={(e) => {
        if (e.button === 0) {
          stop()
          held.current = setTimeout(open, 520)
        }
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onClick={open}
      aria-label={label}
    >
      <img src={src} alt="" />
    </button>
  )
}
function Exhibition({ entry, en }) {
  const l = +en,
    t = say(en)
  const [live, connect] = useState(false),
    [mobile, device] = useState(false),
    [width, set] = useState(0),
    [photo, see] = useState(entry.slug === 'invitacion-xv' ? 0 : -1),
    [loaded, ready] = useState(false)
  const host = useRef(null)
  const [src, select] = useState(entry.url)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => set(e.contentRect.width))
    ro.observe(host.current)
    return () => ro.disconnect()
  }, [])
  const size = mobile ? 390 : 1366,
    scale = Math.min(width / size, 1)
  function choose(url) {
    if (live && src === url) return
    select(url)
    ready(false)
    if (!live) device(window.innerWidth < 670)
    connect(true)
  }
  return (
    <section className="ws-exhibit bk-width" id="proyecto">
      <div className="ws-title">
        <div>
          <div className="ws-kicker">{entry.name}</div>
          <h2>
            {src ? t('Probá la web', 'Try the site') : t('En detalle', 'A closer look')}
            <i>.</i>
          </h2>
        </div>
        {src ? (
          <a className="ws-open" href={src} target="_blank" rel="noopener noreferrer external">
            {t('Abrir demo en otra pestaña', 'Open demo in a new tab')}
          </a>
        ) : null}
      </div>
      <p className="ws-lead">{entry.lead[l]}</p>
      {['invitacion-xv', 'bruce-medica', 'hagash', 'dilo-digital'].includes(entry.slug) && (
        <p className="ws-hint">
          {t(
            'Incluye ilustraciones de la interfaz preparadas para el portafolio.',
            'Includes interface illustrations made for this portfolio.',
          )}
        </p>
      )}
      <div className="ws-tools">
        <div className="ws-tabs" role="group" aria-label={t('Vista del proyecto', 'Project view')}>
          <button
            type="button"
            aria-pressed={!live && photo === -1}
            onClick={() => {
              see(-1)
              connect(false)
            }}
          >
            {t('Portada', 'Homepage')}
          </button>
          {[0, 1].map((n) => (
            <button
              type="button"
              key={n}
              aria-pressed={!live && photo === n}
              onClick={() => {
                see(n)
                connect(false)
              }}
            >
              {entry.steps[n][l]}
            </button>
          ))}
          {src && (
            <button type="button" aria-pressed={live && src === entry.url} onClick={() => choose(entry.url)}>
              {entry.alt ? t('Versión actual', 'Latest version') : t('Demo interactiva', 'Interactive demo')}
            </button>
          )}
          {entry.alt && (
            <button type="button" aria-pressed={live && src === entry.alt} onClick={() => choose(entry.alt)}>
              {t('Primera versión', 'First version')}
            </button>
          )}
        </div>
        {live && (
          <div className="ws-device" role="group" aria-label={t('Tamaño de pantalla', 'Screen size')}>
            {[false, true].map((size) => (
              <button
                key={String(size)}
                type="button"
                aria-pressed={size === mobile}
                onClick={() => device(size)}
                aria-label={size ? t('Celular', 'Phone') : t('Computadora', 'Desktop')}
              >
                <Device mobile={size} />
                {size ? t('Celular', 'Phone') : t('Compu', 'Desktop')}
              </button>
            ))}
          </div>
        )}
      </div>
      <div ref={host} className="ws-viewport" data-live={live}>
        {live ? (
          <div
            className="ws-mat"
            style={{ width: size * scale, height: Math.round((mobile ? 816 : 850) * scale) }}
          >
            {!loaded && (
              <span className="ws-loading" role="status">
                {t('Abriendo el proyecto…', 'Opening project…')}
              </span>
            )}
            <iframe
              key={src}
              onLoad={() => ready(true)}
              src={src}
              title={entry.name + ' · ' + t('Vista del sitio', 'Live preview')}
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="no-referrer"
              width={size}
              height={mobile ? 816 : 850}
              style={{ transform: 'scale(' + scale + ')', opacity: loaded ? 1 : 0 }}
            />
          </div>
        ) : photo === -1 ? (
          <img
            className="ws-home-shot"
            src={homeShot(entry)}
            width="1248"
            height="702"
            alt={t('Portada de ', 'Homepage of ') + entry.name}
          />
        ) : (
          <div className="ws-feature" key={photo}>
            {entry.slug === 'invitacion-xv' && !photo ? (
              <Seal
                src={srcFor(entry, 0)}
                label={t('Abrir invitación', 'Open invitation')}
                open={() => see(1)}
              />
            ) : (
              <img src={srcFor(entry, photo)} alt={entry.name + ' · ' + entry.steps[photo][l]} />
            )}
            <div>
              <h3>{entry.steps[photo][l]}</h3>
              <p>{entry.steps[photo][l + 2]}</p>
              {src ? (
                <button className="ws-button" type="button" onClick={() => choose(entry.url)}>
                  {t('Abrir demo', 'Launch demo')}
                </button>
              ) : (
                <button type="button" className="ws-open" onClick={() => see(1 - photo)}>
                  {t('Ver otra imagen', 'See another image')}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {live && (
        <p className="ws-hint">
          {t(
            'Vista previa del proyecto. Para navegar sin restricciones, abrí la demo en otra pestaña.',
            'Project preview. For the full experience, open the demo in a new tab.',
          )}
        </p>
      )}
    </section>
  )
}
export function Website({ entry, en }) {
  const t = say(en)
  const similar = sites.filter((p) => p.format === entry.format && p.id !== entry.id)
  const next = similar.concat(sites.filter((p) => p.format !== entry.format)).slice(0, 3)
  return (
    <article className="ws" style={{ '--wash': entry.tint }}>
      <Studio id={entry.id} en={en} stage={ScreenScene} content={entry} />
      <Exhibition en={en} entry={entry} />
      <div className="ws-next bk-width">
        <div className="ws-title">
          <h2>
            {t('Otros proyectos', 'More projects')}
            <i>.</i>
          </h2>
          <a className="ws-open" href={href('work', en) + '#sitios-web'}>
            {t('Ver todos los sitios', 'All websites')}
          </a>
        </div>
        <div className="ww-wall">
          {next.map((p) => (
            <Visit key={p.id} entry={p} en={en} />
          ))}
        </div>
        <a className="ws-button" href={enquiryHref(en, 'web')}>
          {t('Hablemos de tu web', 'Discuss your website')}
        </a>
      </div>
    </article>
  )
}
