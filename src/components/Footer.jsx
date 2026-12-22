import React, { useState } from 'react'
import { enquiryHref, menuFields, href, label, packageIDs, serviceIDs } from '../pages/routes.js'
import { mail, whatsApp } from './Contact.jsx'
import { Icon } from './Icon.jsx'
import { Arrow } from './Header.jsx'
import { AnalyticsPreference } from './AnalyticsPreference.jsx'
import './footer.css'

const groups = [
  {
    id: 'agency',
    title: ['Agencia', 'Agency'],
    links: ['about', 'work', 'marcas', 'sitios-web', 'resenas', 'preguntas', 'contact'],
  },
  { id: 'services', links: [...serviceIDs, 'gastro'] },
  { id: 'plans', links: packageIDs },
  { id: 'resources', title: ['Recursos', 'Resources'], links: ['blog', 'tools', 'observatory', 'measure'] },
  { id: 'areas', title: ['Zonas', 'Areas'], links: menuFields.filter((id) => id !== 'gastro') },
]
const names = {
  zonaNorte: ['Zona Norte · Ver todas', 'Zona Norte · All areas'],
  marcas: ['Casos de redes', 'Social media cases'],
  'sitios-web': ['Proyectos web', 'Web projects'],
  resenas: ['Reseñas', 'Reviews'],
  preguntas: ['Preguntas frecuentes', 'Common questions'],
  tools: ['Herramientas gratis', 'Free tools'],
  gastro: ['Marketing gastronómico', 'Restaurant marketing'],
  measure: ['Medir consultas de WhatsApp', 'Track WhatsApp enquiries'],
}

function FooterLinks({ en, page, contact, mx }) {
  const [open, setOpen] = useState({})
  const url = (key) => {
    if (key === 'marcas' || key === 'sitios-web') return (page === 'work' ? '' : href('work', en)) + '#' + key
    if (key === 'resenas' || key === 'preguntas') return (page === 'home' ? '' : href('home', en)) + '#' + key
    if (key === 'contact') return contact
    return href(key, en) + (mx && (key === 'plans' || packageIDs.includes(key)) ? '?pais=mx' : '')
  }
  return (
    <div role="navigation" aria-label={en ? 'Footer' : 'Pie de página'} className="bf-map">
      {groups.map(({ id, title, links }) => {
        const heading = title ? title[+en] : label(id, en)
        const active = !!open[id]
        return (
          <div className={'bf-group bf-' + id} key={id}>
            <h3>
              <span>
                {title ? heading : <a href={url(id)}>{heading} <Arrow diagonal /></a>}
              </span>
              <button
                type="button"
                aria-expanded={active}
                aria-controls={'bf-' + id}
                onClick={() => setOpen((previous) => ({ ...previous, [id]: !previous[id] }))}
              >
                {heading}<Icon name="plus" />
              </button>
            </h3>
            <ul id={'bf-' + id}>
              {!title && (
                <li className="bf-overview">
                  <a href={url(id)}>{id === 'plans' ? (en ? 'Compare plans' : 'Comparar paquetes') : (en ? 'All services' : 'Ver servicios')}</a>
                </li>
              )}
              {links.map((key) => (
                <li key={key}>
                  <a href={url(key)} aria-current={page === key ? 'page' : undefined}>
                    {names[key]?.[+en] ?? label(key, en)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

function LiftOff({ en }) {
  return (
    <a className="bf-launch" href="#home" data-footer-launch="">
      <span className="bf-dock" data-footer-dock="" aria-hidden="true">
        <span className="bf-orbit" />
        <span className="bf-moon" />
        <span className="bf-glint" />
        <img width="685" height="685" loading="lazy" src="/assets/orbit/hero-s.webp" alt="" />
      </span>
      <span className="bf-return">
        {en ? 'Back to top' : 'Volver arriba'}
        <Arrow />
      </span>
    </a>
  )
}

export function Footer({ en, page = 'home', mx = false }) {
  const contact = page === 'contact' ? '#consulta' : enquiryHref(en, page, mx)
  const brand = page === 'home' || page === 'contact'
  const logo = (
    <a className="bf-logo" href={page === 'home' ? '#home' : href('home', en)} aria-label={'BL Marketing · ' + label('home', en)}>
      <img width="416" height="107" loading="lazy" src="/assets/bl.svg" alt="BL Marketing" />
    </a>
  )
  return (
    <footer role="contentinfo" className="bl-footer">
      <div className="bf-sky">
        <div className="bf-wrap bf-flight">
          <div className="bf-intro">
            {brand ? logo : (
              <a className="bf-talk" href={contact}>
                {en ? 'Let’s talk' : 'Hablemos'}<i>.</i>
                <span><Arrow diagonal /></span>
              </a>
            )}
            <div className="bf-contact">
              <a href={whatsApp(en)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp · +54 9 11 2654 7874">
                <Icon name="wa" /> +54 9 11 2654 7874 <Arrow diagonal />
              </a>
              {mail && <a href={'mailto:' + mail}>{mail}</a>}
            </div>
          </div>
          <LiftOff en={en} />
        </div>
      </div>
      <div className="bf-wrap">
        <FooterLinks en={en} page={page} contact={contact} mx={mx || page === 'mexico'} />
        <div className="bf-legal">
          {brand ? <span>© BL Marketing</span> : logo}
          <AnalyticsPreference en={en} />
          <span><Icon name="world" /> Pilar, Buenos Aires · Argentina</span>
        </div>
      </div>
    </footer>
  )
}
