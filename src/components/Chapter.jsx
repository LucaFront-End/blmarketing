import React, { useEffect } from 'react'
import { watchChapterMedia } from './chapterMedia.js'
import './chapterMedia.css'

// The outer landmark never leaves normal document flow. The frame can then
// move independently without changing anchors, text order or deep links.
export function Chapter({ id, children, anchor }) {
  return (
    <div className="leg" id={id}>
      {anchor && <span className="wf-anchor" id={anchor} aria-hidden="true" />}
      <div className="act">
        <div className="dock" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}

const places = [
  ['portada', 'Inicio', 'Home'],
  ['agencia', 'Agencia', 'About'],
  ['serv-0', 'Contenido', 'Content'],
  ['serv-1', 'Publicidad', 'Advertising'],
  ['serv-2', 'Diseño web', 'Web design'],
  ['proyectos', 'Proyectos', 'Work'],
  ['ideas', 'Campañas', 'Campaigns'],
  ['resenas', 'Postales', 'Postcards'],
  ['planes', 'Planes', 'Plans'],
  ['preguntas', 'Preguntas', 'FAQ'],
  ['contacto', 'Contacto', 'Contact'],
]
export function Atmosphere({ en }) {
  useEffect(() => watchChapterMedia(document.querySelectorAll('.leg')), [])
  return (
    <>
      <div className="cosmos" aria-hidden="true">
        <div className="upper-sky" />
        <canvas className="starfield" />
        <div className="ice-moon" />
        <div className="amber-planet" />
        <div className="mist" />
        <div className="cloud-bank" />
        <div className="beam" aria-hidden="true">
          <div className="shaft" />
          <span />
        </div>
        <div className="pathway">
          <div className="meridian">
            <span className="cinder" />
          </div>
          <div className="meridian small">
            <span className="moonlet" />
          </div>
          <div className="miniplanet">
            <div className="worldball" />
            <span className="hoop" />
          </div>
          <div className="orbshadow" />
        </div>
      </div>
      <div className="atlas" role="navigation" aria-label={en ? 'Explore scenes' : 'Explorar escenas'}>
        {places.map(([id, es, english]) => (
          <button
            key={id}
            type="button"
            data-place={id}
            aria-label={en ? english : es}
            onClick={() => {
              document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
            }}
          >
            <span>{en ? english : es}</span>
          </button>
        ))}
      </div>
    </>
  )
}
