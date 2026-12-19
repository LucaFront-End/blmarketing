import { caseKey } from './productionRoutes.js'
import React, { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import { Clip, Picture } from './FeaturedReels.jsx'
import { href } from './routes.js'
import './ClientAlbum.css'

// Keep the native dialog mounted for focus restoration and for the gallery's
// playback observer. Its media are mounted only while it is open.
export function ClientAlbum({ item, dialog, onDismiss, en, Mark }) {
  return (
    <dialog
      ref={dialog}
      className="bl-album"
      aria-labelledby="album-title"
      onClose={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}
    >
      {item && <AlbumBody key={item.id} dialog={dialog} item={item} en={en} Mark={Mark} />}
    </dialog>
  )
}

function AlbumBody({ item, en, dialog, Mark }) {
  const t = (es, eng) => (en ? eng : es)
  const brand = item.brand
  const [zoom, setZoom] = useState(null)
  const [visible, setVisible] = useState(!document.hidden)
  const history = useRef({ paused: false, time: 0 })
  const origin = useRef(null)
  const close = useRef(null)
  const back = useRef(null)
  const swipe = useRef(null)
  const enlarged = zoom !== null
  function restore() {
    setZoom(null)
    requestAnimationFrame(() => origin.current?.focus({ preventScroll: true }))
  }
  useEffect(() => {
    const node = dialog.current
    const sync = () => setVisible(node.open && !document.hidden)
    document.addEventListener('visibilitychange', sync)
    node.addEventListener('close', sync)
    if (!node.open) node.showModal()
    node.scrollTop = 0
    close.current?.focus({ preventScroll: true })
    sync()
    return () => {
      document.removeEventListener('visibilitychange', sync)
      node.removeEventListener('close', sync)
    }
  }, [dialog])
  useEffect(() => {
    if (!enlarged) return
    const node = dialog.current
    const escape = (e) => {
      e.preventDefault()
      restore()
    }
    node.addEventListener('cancel', escape)
    back.current?.focus({ preventScroll: true })
    return () => node.removeEventListener('cancel', escape)
  }, [enlarged, dialog])
  const selectOther = (step = 1) =>
    setZoom((i) => {
      const count = item.photoOnly ? 3 : 2
      return (i + step + count) % count
    })
  return (
    <div
      className="al-shell"
      style={{ '--tone': item.tone }}
      onKeyDown={(e) => {
        if (enlarged && ['ArrowRight', 'ArrowLeft'].includes(e.key)) {
          e.preventDefault()
          selectOther(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <button
        type="button"
        ref={close}
        className="al-close"
        onClick={() => dialog.current.close()}
        aria-label={t('Cerrar galería de ', 'Close gallery for ') + brand.name}
      >
        <Icon name="close" />
      </button>
      {item.editorial ? (
        <Editorial t={t}>
          <a className="al-case" href={href(caseKey(item), en)} onClick={() => dialog.current.close()}>
            {t('Ver caso', 'View case')} ↗
          </a>
        </Editorial>
      ) : (
        <div className="al-board" inert={enlarged} aria-hidden={enlarged}>
          <div className="al-heading">
            <p>
              <span />
              {brand.role[+en]}
            </p>
            <h3 id="album-title" data-long={brand.name.length > 15}>
              {brand.name}
              <i>.</i>
            </h3>
          </div>
          <div className="al-player">
            {item.photoOnly ? (
              <button
                className="al-original al-photo"
                type="button"
                aria-label={
                  t('Ampliar foto de ', 'Enlarge photo of ') + brand.name + ' · ' + item.access[+en]
                }
                onClick={(e) => {
                  origin.current = e.currentTarget
                  setZoom(2)
                }}
              >
                <img src={item.base + '.webp'} alt="" />
                <span className="al-plus">
                  <Icon name="plus" />
                </span>
              </button>
            ) : item.permalink ? (
              <a className="al-original" href={item.permalink} target="_blank" rel="noopener noreferrer">
                <img src={item.base + '.webp'} alt={item.access[+en]} />
                <span>
                  <Icon name="play" />
                  {t('Ver reel en Instagram', 'Watch on Instagram')} ↗
                </span>
              </a>
            ) : (
              <Clip item={item} en={en} visible={visible && !enlarged} history={history.current} />
            )}
          </div>
          <div className="al-photos">
            {[0, 1].map((n) => (
              <button
                key={n}
                type="button"
                onClick={(e) => {
                  origin.current = e.currentTarget
                  setZoom(n)
                }}
                aria-label={
                  (item.id === 'vespucio'
                    ? t('Ampliar pieza de ', 'Enlarge artwork from ')
                    : t('Ampliar foto de ', 'Enlarge photo of ')) +
                  brand.name +
                  ' · ' +
                  item.captions[n][+en]
                }
              >
                <Picture item={item} n={n} en={en} />
                <span className="al-plus">
                  <Icon name="plus" />
                </span>
              </button>
            ))}
          </div>
          <div className="al-foot">
            <a className="al-case" href={href(caseKey(item), en)} onClick={() => dialog.current.close()}>
              {t('Ver caso', 'View case')} ↗
            </a>
            {item.id === 'miguel' && (
              <p>
                {t(
                  'Publicación de archivo. La propiedad puede no estar disponible.',
                  'Archived listing. The property may no longer be available.',
                )}
              </p>
            )}
            {item.id === 'gaori' && (
              <p>{t('Campaña finalizada de Sushi Day.', 'Past Sushi Day campaign.')}</p>
            )}
            {brand.url && (
              <a href={brand.url} target="_blank" rel="noopener noreferrer">
                <Mark name={brand.network} />
                {brand.network === 'facebook'
                  ? t('Ver en Facebook', 'View on Facebook')
                  : '@' + brand.account}
              </a>
            )}
          </div>
        </div>
      )}
      {enlarged && (
        <div
          className="al-zoom"
          onTouchStart={(e) => {
            swipe.current = e.touches.length === 1 ? e.touches[0] : null
          }}
          onTouchCancel={() => (swipe.current = null)}
          onTouchEnd={(e) => {
            if (!swipe.current) return
            const point = e.changedTouches[0],
              x = point.clientX - swipe.current.clientX,
              y = point.clientY - swipe.current.clientY
            swipe.current = null
            if (Math.abs(x) > 46 && Math.abs(x) > 1.5 * Math.abs(y)) selectOther(x < 0 ? 1 : -1)
          }}
        >
          <div className="al-top">
            <button type="button" ref={back} onClick={restore}>
              {item.photoOnly ? (
                t('Volver a la galería', 'Back to gallery')
              ) : (
                <>
                  <Icon name="video" />
                  {t('Volver al reel', 'Back to reel')}
                </>
              )}
            </button>
          </div>
          <div className="al-full" key={zoom}>
            {zoom === 2 ? (
              <img src={item.base + '.webp'} alt={item.access[+en]} className="rf-still" />
            ) : (
              <Picture item={item} n={zoom} large en={en} />
            )}{' '}
          </div>
          <div className="al-nav">
            <span aria-live="polite">{(zoom === 2 ? item.access : item.captions[zoom])[+en]}</span>
            <button type="button" onClick={() => selectOther()}>
              {item.id === 'vespucio' ? t('Otra pieza', 'Other artwork') : t('Otra foto', 'Other photo')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export function Editorial({ t, children }) {
  const [cards, showCards] = useState(false)
  const [picked, pick] = useState(null)
  const [page, to] = useState(0)
  const slides = [
    <p key="cover">
      ¿Envíos y fulfillment son lo mismo? <em>¡Descubrí sus diferencias!</em>
    </p>,
    <p key="compare">
      <b>Distribución</b>Traslado de los pedidos hasta sus destinatarios.<b>Fulfillment</b>Almacenamiento,
      preparación y despacho de productos.
    </p>,
    <p key="end">
      ¿Cuál necesita tu e-commerce? <em>En Envíos Flex contamos con ambos servicios.</em>
    </p>,
  ]
  return (
    <div className="al-plan" data-cards={cards}>
      <div className="al-tabs">
        <button type="button" aria-pressed={!cards} onClick={() => showCards(false)}>
          {t('Historia', 'Story')}
        </button>
        <button type="button" aria-pressed={cards} onClick={() => showCards(true)}>
          {t('Carrusel', 'Carousel')}
        </button>
      </div>
      <div className="al-story" lang="es">
        <div className="al-progress" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <svg
          viewBox="0 0 96 74"
          className="al-package"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M28 19L56 5 85 19 85 51 56 66 28 51Z M28 19L56 34 85 19 M56 34V66 M42 12L71 26 71 38 M18 28H8M17 39H3M20 50H12" />
        </svg>
        <p>¡Queremos conocer más sobre tu tienda!</p>
        <div className="al-question">
          ¿Vendés exclusivamente online o también tenés un local físico?
          {['Exclusivamente online', 'Online y local físico'].map((choice, i) => (
            <button type="button" key={choice} aria-pressed={picked === i} onClick={() => pick(i)}>
              {choice}
              {picked === i ? ' ✓' : ''}
            </button>
          ))}
        </div>
        <small>{t('Vista previa de historia', 'Story preview')}</small>
      </div>
      <div className="al-heading">
        <p>
          <span />
          {t('Planificación editorial', 'Content planning')}
        </p>
        <h3 id="album-title">
          Envíos Flex<i>.</i>
        </h3>
      </div>
      <div className="al-cards">
        <div lang="es" className="al-page" data-slide={page} aria-live="polite">
          {slides[page]}
        </div>
        <div className="al-paging">
          <span>
            {t('Carrusel', 'Carousel')} · {page + 1} / 3
          </span>
          <button
            type="button"
            aria-label={t('Placa anterior', 'Previous slide')}
            onClick={() => to((page + 2) % 3)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label={t('Placa siguiente', 'Next slide')}
            onClick={() => to((page + 1) % 3)}
          >
            →
          </button>
        </div>
      </div>
      <small className="al-note">
        {t(
          'Textos del plan de redes, adaptados para esta muestra.',
          'Social content drafts adapted for this preview.',
        )}
        {children}
      </small>
    </div>
  )
}
