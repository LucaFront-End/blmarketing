import React, { useEffect, useRef, useState } from 'react'
import { webProjects, homeShot, sites } from '../pages/webWork.js'
import { href } from '../pages/routes.js'

const choices = [
  [
    'securiva',
    'Securiva',
    'Tecnología',
    'Technology',
    'Una pieza en movimiento revela lo que a simple vista se escapa.',
    'A moving sculpture brings hidden details into view.',
  ],
  [
    'grupo-cab',
    'Grupo CAB',
    'Interiorismo',
    'Interiors',
    'Del plano al espacio terminado. Podés comparar las dos versiones del sitio.',
    'From a drawing to a finished room. Explore both versions of the site.',
  ],
  [
    'josepja',
    'Josepja',
    'Tienda online',
    'Online store',
    'El catálogo empieza por el espacio que querés amueblar.',
    'The catalogue starts with the space you want to furnish.',
  ],
  [
    'dilo-digital',
    'Dilo Digital',
    'Estudio creativo',
    'Creative studio',
    'Un personaje 3D te recibe y una rueda te deja recorrer los proyectos.',
    'A 3D character greets you before you spin through the studio’s projects.',
  ],
]

export function WebFlight({ en }) {
  const [which, show] = useState(0)
  const root = useRef(null)
  const active = webProjects['site-' + choices[which][0]]
  useEffect(() => {
    const el = root.current
    const follow = (ev) => show(Math.max(0, ev.detail - 1))
    el.addEventListener('bl-follow', follow)
    return () => el.removeEventListener('bl-follow', follow)
  }, [])
  function pick(i) {
    const el = root.current
    if (!document.documentElement.classList.contains('directed')) show(i)
    el.dispatchEvent(new CustomEvent('bl-select', { bubbles: true, detail: i + 1 }))
  }
  function key(e, i) {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (i + d + choices.length) % choices.length
    root.current.querySelectorAll('button')[n].focus({ preventScroll: true })
    pick(n)
  }
  const word = (es, eng) => (en ? eng : es)
  return (
    <div
      className="wf"
      ref={root}
      role="region"
      aria-label={word('Diseño web destacado', 'Selected websites')}
    >
      <span data-web-step="" hidden />
      <div className="wf-inner">
        <div className="wf-title">
          <h2>
            {word('Sitios web', 'Web design')}
            <i>.</i>
          </h2>
          <a href={href('work', en) + '#sitios-web'}>
            {word('Ver las ' + sites.length + ' webs', 'All ' + sites.length + ' sites')}
          </a>
        </div>
        <div className="wf-surface">
          <span className="wf-target" aria-hidden="true" />
          <a
            className="wf-demo"
            href={active.url}
            target="_blank"
            rel="noopener noreferrer external"
            aria-label={
              word('Abrir la demo de ', 'Open the demo for ') +
              active.name +
              word(' en otra pestaña', ' in a new tab')
            }
          >
            {choices.map(([slug, name], i) => {
              const entry = webProjects['site-' + slug]
              return (
                <div className="wf-slide" data-active={i === which} key={slug} aria-hidden={i !== which}>
                  <div className="wf-window">
                    <div className="wf-chrome" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <small>{name}</small>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="3" y="5" width="18" height="14" rx="3" />
                        <path d="M3 10h18M8 10v9" />
                      </svg>
                    </div>
                    <img
                      src={homeShot(entry)}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      alt={word('Portada de ', 'Homepage of ') + name}
                      width="1248"
                      height="702"
                    />
                  </div>
                  <div className="wf-phone">
                    <img
                      src={'/assets/portadas/' + slug + '-mobile.webp'}
                      width="365"
                      height="790"
                      decoding="async"
                      loading="lazy"
                      fetchPriority="low"
                      alt={word('Vista móvil de ', 'Mobile layout of ') + name}
                    />
                  </div>
                </div>
              )
            })}
          </a>
          <div className="wf-ping" aria-hidden="true" />
        </div>
        <div className="wf-copy" aria-live="polite" aria-atomic="true">
          <div key={active.slug} className="wf-caption">
            <p>{choices[which][en ? 3 : 2]}</p>
            <h3>
              {choices[which][1]}
              <i>.</i>
            </h3>
            <span>{choices[which][en ? 5 : 4]}</span>
          </div>
          <a className="wf-case" href={href(active.id, en)}>
            {word('Ver proyecto', 'View project')}
          </a>
        </div>
        <div className="wf-list" role="group" aria-label={word('Elegir sitio', 'Select website')}>
          {choices.map(([slug, name], i) => (
            <button
              key={slug}
              type="button"
              data-web-step=""
              aria-pressed={i === which}
              onClick={() => pick(i)}
              onKeyDown={(e) => key(e, i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
