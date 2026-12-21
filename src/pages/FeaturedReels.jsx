import { caseKey } from './productionRoutes.js'
import React, { useState, useRef, useEffect } from 'react'
import { Icon } from '../components/Icon.jsx'
import { shoots, activeShoot, inView } from './shoots.js'
import gaoriReel from '../reels/gaori.mp4?url'
import { href } from './routes.js'
import './shoots.css'

function useRail(host, frame) {
  const [index, select] = useState(0)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const root = host.current,
      pin = frame.current,
      screen = pin.querySelector('.rf-screen')
    let ticket = 0,
      inside = false,
      last = 0
    const read = () => {
      ticket = 0
      if (root.querySelector('dialog[open]')) return
      const rect = root.getBoundingClientRect()
      const card = pin.getBoundingClientRect()
      const span = rect.height - card.height
      const distance = card.top - rect.top
      const next = activeShoot(distance, span, last)
      if (next !== last) {
        last = next
        select(next)
      }
      if (rect.bottom >= 0 && rect.top <= innerHeight)
        pin.style.setProperty('--rf-drift', String(span ? distance / span - 0.5 : 0))
    }
    const queue = () => {
      if (!ticket) ticket = requestAnimationFrame(read)
    }
    const sync = () =>
      setVisible(
        inside &&
          !document.hidden &&
          !document.documentElement.hasAttribute('data-sailing') &&
          !document.querySelector('.bl-nav[data-mobile="true"],dialog[open],.bl-nav .bn-panel:not([hidden])'),
      )
    const view = new IntersectionObserver(
      (entries) => {
        for (const e of entries) inside = e.isIntersecting && inView(e.intersectionRatio, inside)
        sync()
      },
      { threshold: [0, 0.21, 0.46, 1] },
    )
    view.observe(screen)
    const approach = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: '400px 0px',
    })
    approach.observe(screen)
    const resize = new ResizeObserver(queue)
    resize.observe(root)
    resize.observe(pin)
    const flags = new MutationObserver(sync)
    flags.observe(document.documentElement, { attributes: true, attributeFilter: ['data-sailing'] })
    const menu = document.querySelector('.bl-nav')
    if (menu)
      flags.observe(menu, {
        attributes: true,
        childList: true,
        subtree: true,
        attributeFilter: ['data-mobile', 'hidden'],
      })
    document
      .querySelectorAll('dialog')
      .forEach((d) => flags.observe(d, { attributes: true, attributeFilter: ['open'] }))
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    read()
    return () => {
      resize.disconnect()
      view.disconnect()
      approach.disconnect()
      flags.disconnect()
      cancelAnimationFrame(ticket)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
  function choose(n) {
    if (index === n && visible) return
    const root = host.current,
      pin = frame.current
    const offset = parseFloat(getComputedStyle(pin).top)
    const span = root.offsetHeight - pin.offsetHeight
    const y = Math.min(0.98, Math.max(0.02, n / (shoots.length - 1))) * span
    window.scrollTo({
      top: window.scrollY + root.getBoundingClientRect().top - offset + y,
      behavior: 'instant',
    })
  }
  return { index, visible, near, choose }
}

// Only the selected film gets a player. Wait briefly before requesting its bytes
// so passing a chapter during a fast scroll only shows its cover.
export function Clip({ item, visible, en, history }) {
  const ref = useRef(null)
  const [playing, show] = useState(false)
  const [muted, silence] = useState(true)
  const [error, failed] = useState(false)
  const t = (es, eng) => (en ? eng : es)
  const name = item.brand.name
  const url = item.id === 'gaori' ? gaoriReel : item.base + '.mp4'
  const play = (el) => {
    if (!el.paused) return
    if (!el.hasAttribute('src')) el.src = url
    el.play().catch(() => {
      if (el.paused) show(false)
    })
  }
  useEffect(() => {
    const el = ref.current
    const restore = () => {
      if (history.time > 0 && history.time < el.duration) el.currentTime = history.time
    }
    el.addEventListener('loadedmetadata', restore)
    return () => {
      el.removeEventListener('loadedmetadata', restore)
      el.pause()
      el.removeAttribute('src')
      el.load()
    }
  }, [history])
  useEffect(() => {
    const el = ref.current
    if (!visible) {
      el.pause()
      el.muted = true
      silence(true)
      return
    }
    const timer = setTimeout(() => {
      if (!history.paused) play(el)
    }, 140)
    return () => {
      clearTimeout(timer)
      el.pause()
    }
  }, [visible, history])
  function toggle() {
    const el = ref.current
    if (error) {
      failed(false)
      el.load()
    }
    history.paused = !el.paused
    if (history.paused) el.pause()
    else play(el)
  }
  function volume() {
    const el = ref.current
    el.muted = !el.muted
    silence(el.muted)
    if (!el.muted && el.paused) {
      history.paused = false
      play(el)
    }
  }
  return (
    <div className="rf-clip">
      <video
        ref={ref}
        src={url}
        muted={muted}
        loop
        playsInline
        preload="none"
        width="576"
        height="1024"
        poster={item.base + '.webp'}
        aria-label={item.access[+en]}
        onPlaying={() => show(true)}
        onPause={() => show(false)}
        onError={() => {
          if (ref.current?.hasAttribute('src')) {
            failed(true)
            show(false)
          }
        }}
        onTimeUpdate={(e) => {
          const el = e.currentTarget
          if (el.duration) {
            history.time = el.currentTime
            el.parentElement.style.setProperty('--played', String(el.currentTime / el.duration))
          }
        }}
      />
      <div className="rf-controls">
        <button
          type="button"
          aria-label={
            (playing ? t('Pausar reel de ', 'Pause reel for ') : t('Reproducir reel de ', 'Play reel for ')) +
            name
          }
          onClick={toggle}
        >
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <span className="rf-elapsed" aria-hidden="true" />
        {!item.silent && (
          <button
            type="button"
            onClick={volume}
            aria-label={(muted ? t('Activar sonido de ', 'Unmute ') : t('Silenciar ', 'Mute ')) + name}
          >
            <Icon name={muted ? 'silent' : 'speaker'} />
          </button>
        )}
      </div>

      {error && (
        <button type="button" className="rf-retry" onClick={toggle}>
          {t('Reintentar', 'Try again')}
        </button>
      )}
    </div>
  )
}

export function Picture({ item, n, large = false, en }) {
  const label = large ? item.captions[n][+en] : ''
  if (item.posts) {
    const [x, y, w, h] = item.posts[n]
    return (
      <span
        className="rf-post"
        style={{ aspectRatio: w + '/' + h }}
        role={large ? 'img' : undefined}
        aria-label={label || undefined}
      >
        <img
          alt=""
          draggable={false}
          src="/assets/m_gaorigg.jpg"
          style={{ width: (820 / w) * 100 + '%', left: (-x / w) * 100 + '%', top: (-y / h) * 100 + '%' }}
        />
      </span>
    )
  }
  return (
    <img
      className="rf-still"
      alt={label}
      src={item.base + (n ? '-b' : '-a') + (large ? '' : '-sm') + '.webp'}
      draggable={false}
      decoding="async"
    />
  )
}

function Index({ en, index, choose }) {
  const t = (es, eng) => (en ? eng : es)
  const dialog = useRef(null)
  const [opened, setOpened] = useState(false)
  function jump(i) {
    dialog.current.close()
    requestAnimationFrame(() => choose(i))
  }
  return (
    <>
      <button
        type="button"
        className="rf-index"
        aria-haspopup="dialog"
        onClick={() => {
          setOpened(true)
          dialog.current.showModal()
        }}
      >
        <svg
          viewBox="0 0 20 20"
          width="18"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          {[1, 11].flatMap((x) =>
            [1, 11].map((y) => (
              <rect key={x + '-' + y} x={x + 0.8} y={y + 0.8} width="6.4" height="6.4" rx="1.6" />
            )),
          )}
        </svg>
        {t('Ver los ' + shoots.length, 'All ' + shoots.length + ' reels')}
      </button>
      <dialog
        ref={dialog}
        className="rf-library"
        aria-labelledby="rf-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="rf-library-inner">
          <div className="rf-bar">
            <h3 id="rf-title">
              {t('Reels destacados', 'Featured reels')}
              <i>.</i>
            </h3>
            <button
              type="button"
              aria-label={t('Cerrar galería', 'Close gallery')}
              onClick={() => dialog.current.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          {opened && (
            <div className="rf-grid">
              {shoots.map((s, i) => (
                <button key={s.id} type="button" aria-pressed={i === index} onClick={() => jump(i)}>
                  <span style={{ background: s.tone }}>
                    <img src={s.base + '-index.webp'} alt="" decoding="async" />
                    <Icon name={i === index ? 'video' : 'play'} />
                  </span>
                  {s.brand.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}

export function FeaturedReels({ en, Mark }) {
  const t = (es, eng) => (en ? eng : es)
  const host = useRef(null),
    frame = useRef(null),
    menu = useRef(null),
    modal = useRef(null)
  const [photo, pick] = useState(null)
  const { index: target, visible, near, choose } = useRail(host, frame)
  const [index, display] = useState(0)
  const memory = useRef(shoots.map(() => ({ paused: false, time: 0 })))
  const start = useRef(null)
  const item = shoots[index]
  function swipe(e) {
    if (!start.current) return
    const touch = e.changedTouches[0]
    const dx = touch.clientX - start.current.clientX,
      dy = touch.clientY - start.current.clientY
    start.current = null
    if (Math.abs(dx) > 46 && Math.abs(dx) > 1.6 * Math.abs(dy)) choose(wrap(index + (dx < 0 ? 1 : -1)))
  }
  useEffect(() => {
    if (!near) return
    let current = true
    const next = shoots[target]
    const images = [
      next.base + '.webp',
      ...(next.posts ? ['/assets/m_gaorigg.jpg'] : [next.base + '-a-sm.webp', next.base + '-b-sm.webp']),
    ]
    const ready = () => {
      if (current) display(target)
    }
    // Keep the previous composition until the new stills can be painted.
    const load = images.map((src) => {
      const img = new Image()
      img.src = src
      return img.decode()
    })
    const fallback = setTimeout(ready, 550)
    Promise.allSettled(load).then(() => {
      clearTimeout(fallback)
      ready()
    })
    return () => {
      current = false
      clearTimeout(fallback)
    }
  }, [target, near])
  useEffect(() => {
    if (!near || navigator.connection?.saveData || index !== target) return
    const timer = setTimeout(() => {
      const next = shoots[index + 1]
      if (!next) return
      for (const suffix of next.posts ? ['.webp'] : ['.webp', '-a-sm.webp', '-b-sm.webp']) {
        const photo = new Image()
        photo.fetchPriority = 'low'
        photo.src = next.base + suffix
      }
    }, 520)
    return () => clearTimeout(timer)
  }, [near, index, target])
  const wrap = (n) => (n + shoots.length) % shoots.length
  function key(e) {
    const n = { ArrowLeft: wrap(index - 1), ArrowRight: wrap(index + 1), Home: 0, End: shoots.length - 1 }[
      e.key
    ]
    if (n === undefined) return
    e.preventDefault()
    menu.current.children[n].focus({ preventScroll: true })
    choose(n)
  }
  function enlarge(i) {
    pick({ item, i })
    modal.current.showModal()
  }
  return (
    <section className="rf-rail" ref={host} id="reels" aria-label={t('Reels destacados', 'Featured reels')}>
      <div className="rf-pin" ref={frame} style={{ '--rf-color': item.tone }}>
        <div
          className="rf-art"
          onTouchStart={(e) => {
            start.current = e.touches.length === 1 ? e.touches[0] : null
          }}
          onTouchCancel={() => {
            start.current = null
          }}
          onTouchEnd={swipe}
        >
          <div className="rf-orbit" aria-hidden="true">
            <span />
          </div>
          <svg className="rf-spark" width="60" viewBox="0 0 60 60" aria-hidden="true">
            <path fill="#ff9557" d="M30 0Q31 28 60 30Q31 32 30 60Q29 32 0 30Q29 28 30 0" />
          </svg>
          {[0, 1].map((n) => (
            <button
              key={n}
              className={'rf-print rf-print-' + n}
              type="button"
              onClick={() => enlarge(n)}
              aria-label={
                t('Ampliar foto de ', 'Enlarge photo of ') + item.brand.name + ' · ' + item.captions[n][+en]
              }
            >
              {near && <Picture key={item.id} item={item} n={n} en={en} />}
              <span>
                <Icon name="plus" />
              </span>
            </button>
          ))}
          <div className="rf-screen">
            {near && (
              <Clip
                key={item.id}
                item={item}
                visible={visible && !photo && target === index}
                en={en}
                history={memory.current[index]}
              />
            )}
          </div>
        </div>
        <div className="rf-details">
          <div className="rf-story" key={index} aria-live="polite" aria-atomic="true">
            <div className="rf-kicker">
              <Icon name="video" />
              {t('Reels destacados', 'Featured reels')}{' '}
              <span>
                {index + 1} / {shoots.length}
              </span>
            </div>
            <h3 data-long={item.brand.name.length > 13}>{item.brand.name}</h3>
            <p>{item.copy[+en]}</p>
            <div className="rf-links">
              <a href={item.brand.url} target="_blank" rel="noopener noreferrer">
                <Mark name={item.brand.network} />
                {item.brand.network === 'facebook'
                  ? t('Ver en Facebook', 'View on Facebook')
                  : '@' + item.account}
              </a>
              <a className="pc-fullLink" href={href(caseKey(item), en)}>
                {t('Ver caso', 'View case')} ↗
              </a>
            </div>
          </div>
          <div className="rf-strip">
            <Index index={index} choose={choose} en={en} />
            <div
              className="rf-picks"
              ref={menu}
              onKeyDown={key}
              role="group"
              aria-label={t('Elegí un reel', 'Choose a reel')}
            >
              {shoots.map((s, n) => (
                <button
                  type="button"
                  key={s.id}
                  aria-pressed={index === n}
                  title={s.brand.name}
                  tabIndex={index === n ? 0 : -1}
                  aria-label={t('Ver reel de ', 'See reel for ') + s.brand.name}
                  onClick={() => choose(n)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <dialog
        className="rf-light"
        ref={modal}
        onClose={() => pick(null)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close()
        }}
        aria-label={t('Fotografía del proyecto', 'Project photograph')}
      >
        {photo && (
          <figure>
            <Picture item={photo.item} n={photo.i} large en={en} />
            <figcaption>{photo.item.brand.name}</figcaption>
            <button
              type="button"
              aria-label={t('Cerrar foto', 'Close photo')}
              onClick={() => modal.current.close()}
            >
              <Icon name="close" />
            </button>
          </figure>
        )}
      </dialog>
    </section>
  )
}
