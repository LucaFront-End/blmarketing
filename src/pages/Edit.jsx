import React, { useEffect, useRef, useState } from 'react'
import { Picture } from './FeaturedReels.jsx'
import { Icon } from '../components/Icon.jsx'
import './edit.css'

const editions = {
  workshop: ['En producción', 'In production'],
  diary: ['Diario de rodaje', 'Shoot diary'],
  table: ['La puesta en escena', 'Setting the scene'],
  spread: ['La colección', 'The collection'],
  poster: ['En primer plano', 'Up close'],
  window: ['Puntos de vista', 'Perspectives'],
  poll: ['La pregunta inicial', 'The opening question'],
}

// The gallery shares the site’s native dialog, keyboard controls and image crops.
function Gallery({ item, en, selected, select }) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const t = (es, eng) => (en ? eng : es)
  const other = () => select((i) => 1 - i)
  useEffect(() => {
    if (selected !== null && !dialog.current.open) dialog.current.showModal()
  }, [selected])
  return (
    <dialog
      className="pc-light ce-viewer"
      ref={dialog}
      aria-label={item.brand.name}
      onClose={() => select(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        e.preventDefault()
        other()
      }}
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? e.touches[0] : null
      }}
      onTouchCancel={() => {
        touch.current = null
      }}
      onTouchEnd={(e) => {
        const start = touch.current
        touch.current = null
        if (!start || e.touches.length) return
        const end = e.changedTouches[0]
        const dx = Math.abs(end.clientX - start.clientX)
        if (dx > 48 && dx > 1.5 * Math.abs(end.clientY - start.clientY)) other()
      }}
    >
      {selected !== null && (
        <figure>
          <Picture item={item} n={selected} en={en} large />
          <button
            className="pc-dismiss"
            type="button"
            onClick={() => dialog.current.close()}
            aria-label={t('Cerrar foto', 'Close photo')}
          >
            <Icon name="close" />
          </button>
          <figcaption>
            <button type="button" onClick={other} aria-label={t('Foto anterior', 'Previous photo')}>
              ←
            </button>
            <span aria-live="polite">{item.captions[selected][+en]}</span>
            <button type="button" onClick={other} aria-label={t('Siguiente foto', 'Next photo')}>
              →
            </button>
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}

export function Edit({ item, data, en, edit, Film }) {
  const [selected, select] = useState(null)
  const format = item.editorial ? 'poll' : Object.hasOwn(editions, edit) ? edit : 'poster'
  const t = (es, eng) => (en ? eng : es)
  const l = +en
  const photo = (n) => (
    <figure className={'ce-photo ce-' + (n ? 'b' : 'a')}>
      <button
        className="ce-zoom"
        type="button"
        aria-haspopup="dialog"
        aria-label={t('Ampliar foto', 'Enlarge photo') + ' · ' + item.captions[n][l]}
        onClick={() => select(n)}
      >
        <Picture item={item} n={n} en={en} large />
        <span className="ce-more" aria-hidden="true">
          <Icon name="plus" />
        </span>
      </button>
      <figcaption>
        <span className="ce-index" aria-hidden="true">
          0{n + 1}
        </span>
        <h3>{data.labels[n][l]}</h3>
        <p>{data.frames[n][l]}</p>
      </figcaption>
    </figure>
  )
  return (
    <section className="ce-edit" data-edit={format} aria-label={editions[format][l]}>
      <div className="ce-layout">
        <div className="ce-question">
          <div className="ce-label">
            <i aria-hidden="true" />
            {editions[format][l]}
          </div>
          <h2>{data.question[l]}</h2>
        </div>
        <p className="ce-answer">{data.idea[l]}</p>
        {format !== 'poll' && (
          <>
            <div className="ce-movie">
              <div className="ce-projector">
                {format === 'poster' && (
                  <span className="ce-poster" aria-hidden="true">
                    {data.breaks.map((part, i) => (
                      <span key={i}>{part}</span>
                    ))}
                  </span>
                )}
                <Film item={item} en={en} />
              </div>
            </div>
            {photo(0)}
            {photo(1)}
            <Gallery item={item} en={en} selected={selected} select={select} />
          </>
        )}
      </div>
    </section>
  )
}
