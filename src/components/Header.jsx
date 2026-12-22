import React, { useState, useRef, useEffect } from 'react'
import { Icon } from './Icon.jsx'
import {
  caseIDs,
  fieldIDs,
  menuFields,
  serviceIDs,
  packageIDs,
  groupOf,
  href,
  label,
  enquiryHref,
} from '../pages/routes.js'
import './navigation.css'

const groups = { services: serviceIDs, work: caseIDs, plans: packageIDs }
const resources = [
  { id: 'observatory', icon: 'orbit', detail: ['Datos de Zona Norte', 'Research from Zona Norte'] },
  { id: 'blog', icon: 'book', detail: ['Guías de marketing y negocios', 'Marketing and business guides'] },
  { id: 'tools', icon: 'toolbox', detail: ['Calculadoras, QR y plantillas', 'Calculators, QR codes and templates'] },
]
const illustrations = {
  services: 'camera',
  social: 'camera',
  film: 'camera',
  meta: 'ad',
  google: 'ad',
  web: 'web',
  seo: 'web',
  plans: 'orbit/hero-s',
  contenido: 'contenido',
  captacion: 'captacion',
  escala: 'escala',
  work: 'orbit/hero-s',
  cho: 'm_cholitaigg.jpg',
  gao: 'm_gaorigg.jpg',
  vel: 'velvet.jpg',
  rut: 'ruta.jpg',
}
const annotations = {
  social: ['Calendario y gestión', 'Calendar and management'],
  film: ['Guion, rodaje y edición', 'Scripts, shoots and edits'],
  meta: ['Instagram y Facebook', 'Instagram and Facebook'],
  google: ['Campañas de búsqueda', 'Search campaigns'],
  web: ['Sitios y landing pages', 'Sites and landing pages'],
  seo: ['Buscadores e IA', 'Search and AI'],
  cho: ['Café y pastelería', 'Coffee and pastries'],
  gao: ['Cocina japonesa', 'Japanese cuisine'],
  vel: ['Diseño de interiores', 'Interior design'],
  rut: ['Viajes a Japón', 'Trips to Japan'],
  contenido: ['Redes sociales', 'Social media'],
  captacion: ['Redes, Meta y web', 'Social, Meta and web'],
  escala: ['Redes, Meta, Google y web', 'Social, Meta, Google and web'],
}
export function Arrow({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      style={diagonal ? { transform: 'rotate(-45deg)' } : undefined}
    >
      <path
        d="M4 12h16m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
function Chevron() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="m3.5 6 4.5 4.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
function Directory({ group, en, page, close }) {
  const [peek, setPeek] = useState(group)
  const all = {
    services: ['Ver servicios', 'View services'],
    work: ['Ver portafolio', 'View portfolio'],
    plans: ['Comparar paquetes', 'Compare plans'],
  }
  return (
    <div className={'bn-panel bn-' + group} id={'bn-' + group}>
      <a className="bn-preview" href={href(group, en)} onClick={close}>
        <span className="bn-halo" />
        <img
          key={illustrations[peek]}
          width="160"
          height="160"
          data-cover={caseIDs.includes(peek)}
          src={'/assets/' + illustrations[peek] + (caseIDs.includes(peek) ? '' : '.webp')}
          alt=""
        />
        <span>
          {all[group][+en]}
          <Arrow diagonal />
        </span>
      </a>
      <div className="bn-options">
        {group === 'work' && (
          <a
            href={href('work', en) + '#marcas'}
            className="bn-clients"
            onClick={close}
            onFocus={() => setPeek('gao')}
            onPointerEnter={() => setPeek('gao')}
          >
            <span>{en ? 'All social cases' : 'Casos de redes'}</span>
            <small>{en ? '35 brands by industry' : '35 marcas por rubro'}</small>
          </a>
        )}
        {group === 'work' && (
          <a
            href={href('work', en) + '#sitios-web'}
            className="bn-websites"
            onClick={close}
            onFocus={() => setPeek('web')}
            onPointerEnter={() => setPeek('web')}
          >
            <span>{en ? 'Web projects' : 'Sitios web'}</span>
            <small>{en ? 'Design and development' : 'Diseño y desarrollo'}</small>
          </a>
        )}
        {group === 'services' && (
          <div className="bn-field">
            {menuFields.map((key) => (
              <a
                href={href(key, en)}
                onClick={close}
                aria-current={page === key ? 'page' : undefined}
                key={key}
                onFocus={() => setPeek('services')}
                onPointerEnter={() => setPeek('services')}
              >
                {label(key, en)}
              </a>
            ))}
          </div>
        )}
        {groups[group].map((id) => (
          <a
            key={id}
            href={href(id, en)}
            onClick={close}
            aria-current={page === id ? 'page' : undefined}
            onFocus={() => setPeek(id)}
            onPointerEnter={() => setPeek(id)}
          >
            <span>
              {label(id, en)}
              {id === 'captacion' && <b>★ {en ? 'Best seller' : 'Más vendido'}</b>}
            </span>
            <small>{annotations[id][+en]}</small>
            <Arrow diagonal />
          </a>
        ))}
      </div>
    </div>
  )
}

// Keep these two direct links in the initial HTML, including on articles
// and tool pages. The disclosure itself has no separate destination.
function Resources({ en, page, section, active, toggle, hover, close, hide }) {
  return (
    <div
      className="bn-item bn-library"
      data-selected={resources.some(({ id }) => id === section)}
      onPointerEnter={(e) => hover(e, 'resources', 120)}
      onBlur={(e) => {
        if (active && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) hide()
      }}
    >
      <button
        type="button"
        className="bn-resource-toggle"
        aria-expanded={active}
        aria-controls="bn-resources"
        onClick={toggle}
      >
        <span>{en ? 'Resources' : 'Recursos'}</span>
        <Chevron />
      </button>
      <div className="bn-panel bn-resources" id="bn-resources" hidden={!active}>
        {resources.map(({ id, icon, detail }) => (
          <a
            key={id}
            href={href(id, en)}
            aria-current={page === id ? 'page' : undefined}
            data-selected={id === section}
            onClick={close}
          >
            <Icon name={icon} />
            <span>
              {id === 'tools' ? (en ? 'Free tools' : 'Herramientas gratis') : label(id, en)}
              <small>{detail[+en]}</small>
            </span>
            <Arrow diagonal />
          </a>
        ))}
      </div>
    </div>
  )
}

function languageSuffix() {
  const current = new URLSearchParams(location.search)
  const params = new URLSearchParams()
  const project = current.get('proyecto')
  if (fieldIDs.includes(project)) params.set('proyecto', project)
  const service = current.get('servicio')
  if (serviceIDs.includes(service) || packageIDs.includes(service)) params.set('servicio', service)
  if (current.get('pais') === 'mx') params.set('pais', 'mx')
  return (params.size ? '?' + params : '') + location.hash
}
export function Header({ en, page = 'home', mx = false }) {
  const contactTarget = page === 'contact' ? '#consulta' : enquiryHref(en, page, mx)
  const [mobile, setMobile] = useState(false)
  const [opened, setOpened] = useState('')
  const [suffix, setSuffix] = useState('')
  const head = useRef(null),
    timer = useRef(),
    hoverOpen = useRef('')
  const section = groupOf(page)
  function show(key = '', fromHover = false) {
    clearTimeout(timer.current)
    hoverOpen.current = fromHover ? key : ''
    setOpened(key)
  }
  function close() {
    show()
    setMobile(false)
  }
  const hover = (e, id, delay) => {
    if (e.pointerType !== 'mouse' || matchMedia('(max-width: 819px)').matches) return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => show(id, true), delay)
  }
  useEffect(() => {
    if (mobile && opened === 'resources') {
      const menu = head.current.querySelector('#site-map')
      menu.scrollTop = menu.scrollHeight
    }
  }, [mobile, opened])
  useEffect(() => {
    const update = () => setSuffix(languageSuffix())
    update()
    const dismiss = (e) => {
      if (!head.current?.contains(e.target)) close()
    }
    const resize = matchMedia('(max-width:819px)')
    const collapse = () => close()
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    window.addEventListener('hashchange', update)
    window.addEventListener('pageshow', collapse)
    resize.addEventListener('change', collapse)
    return () => {
      clearTimeout(timer.current)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('pageshow', collapse)
      resize.removeEventListener('change', collapse)
    }
  }, [])
  function keydown(event) {
    if (event.key !== 'Escape') return
    const toggle = head.current.querySelector(opened ? '[aria-controls="bn-' + opened + '"]' : '.bn-burger')
    if (opened) show()
    else setMobile(false)
    toggle?.focus({ preventScroll: true })
  }
  return (
    <>
      <a className="skip" href="#home">
        {en ? 'Skip to content' : 'Saltar al contenido'}
      </a>
      <header
        ref={head}
        className="bl-nav"
        data-mobile={mobile}
        onKeyDown={keydown}
        onPointerLeave={(e) => {
          if (opened !== 'languages') hover(e, '', 240)
        }}
      >
        <div className="bn-shell">
          <a
            className="bn-logo"
            href={href('home', en)}
            aria-label={'BL Marketing · ' + label('home', en)}
            onClick={close}
          >
            <img src="/assets/bl.svg" width="416" height="107" alt="BL Marketing" />
          </a>
          <button
            type="button"
            className="bn-burger"
            aria-expanded={mobile}
            aria-controls="site-map"
            aria-label={mobile ? (en ? 'Close menu' : 'Cerrar menú') : en ? 'Menu' : 'Menú'}
            onClick={() => {
              show()
              setMobile(!mobile)
            }}
          >
            <Icon name={mobile ? 'close' : 'menu'} />
          </button>
          <div role="navigation" id="site-map" aria-label={en ? 'Main navigation' : 'Navegación principal'}>
            {['home', 'about', 'services', 'work', 'plans'].map((id) => {
              const has = Boolean(groups[id]),
                active = opened === id
              return (
                <div
                  className="bn-item"
                  data-selected={section === id}
                  key={id}
                  onPointerEnter={(e) => hover(e, has ? id : '', 120)}
                >
                  <a href={href(id, en)} aria-current={page === id ? 'page' : undefined} onClick={close}>
                    {label(id, en)}
                  </a>
                  {has && (
                    <>
                      <button
                        type="button"
                        aria-label={(en ? 'Explore ' : 'Explorar ') + label(id, en)}
                        aria-expanded={active}
                        aria-controls={'bn-' + id}
                        onClick={() => show(active ? '' : id)}
                      >
                        <Chevron />
                      </button>
                      {active && <Directory group={id} page={page} en={en} close={close} />}
                    </>
                  )}
                </div>
              )
            })}
            <Resources
              en={en}
              page={page}
              section={section}
              active={opened === 'resources'}
              hover={hover}
              toggle={() => show(opened === 'resources' && hoverOpen.current !== 'resources' ? '' : 'resources')}
              close={close}
              hide={() => show()}
            />
          </div>
          <div className="bn-end">
            <div className="bn-language">
              <button
                type="button"
                aria-expanded={opened === 'languages'}
                aria-controls="bn-languages"
                aria-label={en ? 'Change language' : 'Cambiar idioma'}
                onClick={() => {
                  setMobile(false)
                  setSuffix(languageSuffix())
                  show(opened === 'languages' ? '' : 'languages')
                }}
              >
                <Icon name="world" />
                {en ? 'EN' : 'ES'}
                <Chevron />
              </button>
              <div id="bn-languages" hidden={opened !== 'languages'}>
                {[false, true].map((english) => (
                  <a
                    key={String(english)}
                    href={href(page === 'missing' ? 'home' : page, english) + suffix}
                    lang={english ? 'en' : 'es'}
                    hrefLang={english ? 'en' : 'es'}
                    aria-current={english === en ? 'page' : undefined}
                    onClick={close}
                  >
                    {english ? 'English' : 'Español'}
                  </a>
                ))}
              </div>
            </div>
            <a className="bn-contact" href={contactTarget} onClick={close}>
              <span>{en ? 'Let’s talk' : 'Hablemos'}</span>
              <Arrow diagonal />
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
