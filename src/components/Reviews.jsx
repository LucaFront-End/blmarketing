import React, { useEffect, useRef, useState } from 'react'
import { ReviewStamp } from './ReviewStamp.jsx'
import { reviews } from './reviewData.js'

const total = reviews.length
const number = (n) => String(n).padStart(2, '0')

function MailOrbit() {
  return (
    <div className="mail-orbit" aria-hidden="true">
      <div className="mail-ring">
        <i />
        <i />
        <i />
      </div>
      <div className="mail-ring mail-inner" />
      {[0, 1, 2].map((n) => (
        <span key={n} className={'mail-letter letter-' + n}>
          <svg viewBox="0 0 80 58" fill="none">
            <rect
              x="2"
              y="2"
              width="76"
              height="54"
              rx="9"
              fill="currentColor"
              stroke="#fff"
              strokeWidth="2"
            />
            <path
              d="M5 52 32 28Q40 21 48 28L75 52"
              fill="#fff"
              fillOpacity=".38"
              stroke="#63588c"
              strokeOpacity=".2"
            />
            <path d="M3 10 34 35Q40 40 46 35L77 10" stroke="#534582" strokeOpacity=".2" strokeWidth="3" />
            <path d="M3 9 34 32Q40 37 46 32L77 9Q76 3 69 3H11Q4 3 3 9" fill="white" fillOpacity=".83" />
            <circle cx="40" cy="32" r="6" fill="#ff8749" stroke="#fff" strokeWidth="1.6" />
          </svg>
        </span>
      ))}
      <i className="letter-glint" />
      <i className="letter-glint" />
    </div>
  )
}

function Arrow({ back, en, turn }) {
  return (
    <button
      type="button"
      className="post-arrow"
      onClick={turn}
      aria-label={
        back ? (en ? 'Previous postcard' : 'Postal anterior') : en ? 'Next postcard' : 'Siguiente postal'
      }
    >
      <svg
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={back ? 'M20 12H4m7-7-7 7 7 7' : 'M4 12h16m-7-7 7 7-7 7'} />
      </svg>
    </button>
  )
}

export function Reviews({ en }) {
  const [index, setIndex] = useState(0)
  const home = useRef(null)
  const down = useRef(null)
  const locale = Number(en)
  useEffect(() => {
    const node = home.current
    const sync = (e) => setIndex(e.detail)
    node.addEventListener('bl-follow', sync)
    return () => node.removeEventListener('bl-follow', sync)
  }, [])
  function turn(n) {
    const next = (n + total) % total
    setIndex(next)
    home.current.dispatchEvent(new CustomEvent('bl-select', { detail: next, bubbles: true }))
  }
  function release(e) {
    if (!down.current) return
    const dx = e.clientX - down.current.x,
      dy = e.clientY - down.current.y
    down.current = null
    if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy)) turn(index + (dx < 0 ? 1 : -1))
  }
  return (
    <section ref={home} className="bounds chapter reviews" data-post={index % 6} aria-labelledby="review-title">
      <h2 id="review-title" className="headline2">
        {en ? 'Reviews' : 'Reseñas'}
        <i>.</i>
      </h2>
      <div className="review-space" aria-hidden="true">
        <MailOrbit />
      </div>
      <div className="review-book">
        <div
          className="review-pile"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            down.current = { x: e.clientX, y: e.clientY }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerUp={release}
          onPointerCancel={() => {
            down.current = null
          }}
        >
          <div className="letter-seal" aria-hidden="true">
            <svg viewBox="0 0 62 42">
              <path
                fill="currentColor"
                d="M26 0C10 3 1 12 1 27c0 9 5 14 13 14s13-6 13-13c0-6-4-11-11-12 2-4 6-7 12-9ZM59 0C43 3 34 12 34 27c0 9 5 14 13 14s13-6 13-13c0-6-4-11-11-12 2-4 6-7 12-9Z"
              />
            </svg>
          </div>
          <div className="review-letters" aria-live="polite" aria-atomic="true">
            {reviews.map((item, n) => {
              const body = item.quote[locale]
              return (
                <article
                  key={item.signature}
                  data-review={n}
                  data-length={body.length > 185 ? 'long' : body.length > 125 ? 'medium' : 'short'}
                  aria-hidden={index !== n}
                  aria-label={(en ? 'Postcard ' : 'Postal ') + (n + 1) + (en ? ' of ' : ' de ') + total}
                >
                  <div className="post-top">
                    <span>{item.area[locale]}</span>
                    <div className="post-stamp" aria-hidden="true">
                      {index === n && <ReviewStamp index={n} />}
                      <svg
                        className="post-ink"
                        viewBox="0 0 104 40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        {[6, 14, 22, 30].map((y) => (
                          <path key={y} d={'M2 ' + y + 'q12 -5 24 0t24 0t24 0t24 0'} />
                        ))}
                      </svg>
                    </div>
                  </div>
                  <blockquote>{body}</blockquote>
                  <div className="review-by">
                    <span className="review-logo" aria-hidden="true">
                      <img
                        src={'/assets/clientes/' + item.logo}
                        style={item.logoStyle}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    </span>
                    <b>{item.signature}</b>
                    <small aria-hidden="true">
                      {number(n + 1)} <span>/</span> {number(total)}
                    </small>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
        <div
          className="post-index"
          role="group"
          aria-label={en ? 'Choose a postcard' : 'Elegí una postal'}
          onKeyDown={(e) => {
            if (e.target.tagName === 'SELECT' || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return
            e.preventDefault()
            const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + total) % total
            turn(next)
          }}
        >
          <Arrow back en={en} turn={() => turn(index - 1)} />
          <label className="post-picker">
            <span>{en ? 'Choose a brand' : 'Elegí una marca'}</span>
            <span>{en ? 'Brands' : 'Marcas'}</span>
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <select value={index} onChange={(e) => turn(Number(e.target.value))}>
              {reviews.map((item, n) => (
                <option key={item.signature} value={n}>
                  {number(n + 1)} · {item.signature}
                </option>
              ))}
            </select>
          </label>
          <Arrow en={en} turn={() => turn(index + 1)} />
        </div>
      </div>
    </section>
  )
}
