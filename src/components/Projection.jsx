import React, { useState, useEffect, useRef } from 'react'
import { InstagramReel } from './InstagramReel.jsx'
import { Icon } from './Icon.jsx'

// Scale the selected area to cover its frame without resampling the source file.
function Photo({ crop }) {
  const { src, x, y, w, h, width, height } = crop
  return (
    <span className="scene-photo" aria-hidden="true">
      <img
        alt=""
        loading="lazy"
        draggable="false"
        src={src}
        width={width}
        height={height}
        style={{
          width: 'max(' + (100 * width) / w + 'cqw, ' + (100 * width) / h + 'cqh)',
          transform:
            'translate(' + (-100 * (x + w / 2)) / width + '%, ' + (-100 * (y + h / 2)) / height + '%)',
        }}
      />
    </span>
  )
}
export function Mark({ item }) {
  return (
    <span className={'campaign-mark ' + item.id} aria-hidden="true">
      {item.avatar ? <Photo crop={item.avatar} /> : 'V'}
    </span>
  )
}
function Glyph({ name, fill = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="ico"
      aria-hidden="true"
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {name === 'heart' && (
        <path d="M12 21C9 18 2 14 2 8.4a5.4 5.4 0 0 1 10-3 5.4 5.4 0 0 1 10 3C22 14 15 18 12 21Z" />
      )}
      {name === 'save' && <path d="M5 3.8q0-1.4 1.4-1.4h11.2Q19 2.4 19 3.8V22l-7-4.5L5 22Z" />}
      {name === 'film' && (
        <>
          <rect x="2.3" y="2.3" width="19.4" height="19.4" rx="5" />
          <path d="M2.5 8h19M7 2.5 10.4 8m3.1-5.5L16.9 8m-6.7 3.7 5 2.9-5 2.9Z" />
        </>
      )}
      {name === 'loud' && (
        <>
          <path d="M4 9h4l11-5v15L8 14H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2ZM8 9v5m-3 0 1.5 6h3L8 14m13-5 1-.6m-1 5.7 1 .6" />
        </>
      )}
      {name === 'bag' && (
        <>
          <path d="M4 7.8h16L21 21H3ZM8 10V6a4 4 0 0 1 8 0v4" />
        </>
      )}
      {name === 'tick' && <path d="m4 12 5 5 11-11" strokeWidth="2.6" />}
    </svg>
  )
}
function Reel({ item, lang, signals, setSignals }) {
  const [paused, pause] = useState(null)
  const [reduced, reduce] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => reduce(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  const stopped = paused ?? reduced
  const toggle = (bit) => setSignals(signals ^ bit)
  return (
    <div className="film-phone" data-paused={stopped} data-started={paused !== null}>
      <div className="glass-screen">
        <div className="reel-cuts" aria-hidden="true">
          {item.reel.map((crop, n) => (
            <div className="reel-shot" key={n}>
              <Photo crop={crop} />
            </div>
          ))}
        </div>
        <div className="reel-shade" />
        <div className="reel-label">
          <Glyph name="film" />
          Reels
        </div>
        <button
          type="button"
          className="play-shot"
          onClick={() => pause(!stopped)}
          aria-label={
            stopped ? (lang ? 'Play reel' : 'Reproducir reel') : lang ? 'Pause reel' : 'Pausar reel'
          }
        >
          <Icon name={stopped ? 'play' : 'pause'} />
        </button>
        <div className="reel-tools">
          <button
            type="button"
            aria-label={lang ? 'Like this reel' : 'Me gusta este reel'}
            aria-pressed={!!(signals & 1)}
            onClick={() => toggle(1)}
          >
            <Glyph name="heart" fill={!!(signals & 1)} />
          </button>
          <button
            type="button"
            aria-label={lang ? 'Save in this demo' : 'Guardar en esta demo'}
            aria-pressed={!!(signals & 2)}
            onClick={() => toggle(2)}
          >
            <Glyph name="save" fill={!!(signals & 2)} />
          </button>
        </div>
        <div className="reel-hook">{item.hook[lang]}</div>
        <div className="reel-byline">
          <Mark item={item} />
          <span>{item.handle}</span>
        </div>
        <div className="film-time" />
      </div>
    </div>
  )
}

function Advert({ item, lang, visit }) {
  return (
    <div className="sponsor">
      <div className="post-head">
        <Mark item={item} />
        <div>
          <b>
            {item.name}
            <span>{item.brand.slice(item.name.length)}</span>
          </b>
          <small>
            {lang ? 'Sponsored' : 'Publicidad'} <Icon name="world" />
          </small>
        </div>
        <span className="broadcast">
          <Glyph name="loud" />
        </span>
      </div>
      <div className="post-art">
        <Photo crop={item.shot} />
        <div className="print-title">{item.heading[lang]}</div>
        <div className="print-stamp">{item.stamp[lang]}</div>
      </div>
      <div className="post-footer">
        <span>{item.offer[lang]}</span>
        <button type="button" className="buy-spot" onClick={visit}>
          {item.cta[lang]}
        </button>
      </div>
    </div>
  )
}
function Landing({ item, lang }) {
  const [option, pick] = useState(0)
  const [done, finish] = useState(false)
  const options = item.options[lang]
  return (
    <div className="landing-preview">
      <div className="address-strip" aria-hidden="true">
        <span className="traffic" />
        <span className="sample-url">
          <Icon name="world" />
          {item.id}.demo
        </span>
      </div>
      <div className="site-header">
        <strong>{item.name}</strong>
        <span>{item.id === 'velvet' ? 'Interiores' : item.id === 'gaori' ? 'Sushi' : 'Brunch & Coffee'}</span>
      </div>
      <div className="sample-hero">
        <Photo crop={item.hero} />
        <div className="hero-line">
          <b>{item.product[lang]}</b>
          <span>{item.prompt[lang]}</span>
        </div>
      </div>
      <div className="mini-order">
        {done ? (
          <div className="web-receipt" role="status">
            <b>{item.result[lang]}</b>
            <span>
              {item.summary[lang]} · {options[option]}
            </span>
          </div>
        ) : (
          <div className="sample-options" role="group" aria-label={item.product[lang]}>
            {options.map((name, n) => (
              <button key={name} type="button" aria-pressed={option === n} onClick={() => pick(n)}>
                {name}
              </button>
            ))}
          </div>
        )}
        <button type="button" className="finish-demo" onClick={() => finish(!done)}>
          <Glyph name={done ? 'tick' : 'bag'} />
          {done ? (lang ? 'Try again' : 'Volver a probar') : item.action[lang]}
        </button>
      </div>
    </div>
  )
}

export function Projection({ item, stage, go, en }) {
  const [signals, remember] = useState(0)
  const frame = useRef(null)
  const reachedByKeyboard = useRef(false)
  useEffect(() => {
    if (stage === 2 && reachedByKeyboard.current)
      frame.current.querySelector('.sample-options button')?.focus({ preventScroll: true })
    reachedByKeyboard.current = false
  }, [stage])
  const lang = Number(en)
  return (
    <div
      className="phone-frame"
      ref={frame}
      data-frame={stage}
      data-client={item.id}
      role="group"
      aria-label={item.brand}
    >
      <div className="projection-surface" key={stage}>
        {stage === 0 &&
          (item.instagram ? (
            <InstagramReel item={item} lang={lang}>
              <Photo crop={item.cover} />
            </InstagramReel>
          ) : (
            <Reel item={item} lang={lang} signals={signals} setSignals={remember} />
          ))}
        {stage === 1 && (
          <Advert
            item={item}
            lang={lang}
            visit={(e) => {
              reachedByKeyboard.current = e.detail === 0
              go(2)
            }}
          />
        )}
        {stage === 2 && <Landing item={item} lang={lang} />}
      </div>
    </div>
  )
}
