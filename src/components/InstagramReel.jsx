import React, { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'

// A mounted chapter may still be behind the active one during the 3D flight.
// Only start playback while the phone is visible and BL's showreel is closed.
function useScreen(ref) {
  const [visible, change] = useState(false)
  useEffect(() => {
    const node = ref.current
    const leg = node.closest('.leg')
    const slide = leg?.querySelector('.act')
    let inFrame = false
    const sync = () => {
      const directed = document.documentElement.classList.contains('directed')
      const present =
        !directed || (leg?.classList.contains('present') && slide?.classList.contains('readable'))
      change(Boolean(inFrame && present && !document.hidden && !document.querySelector('dialog[open]')))
    }
    const screen = new IntersectionObserver(
      ([entry]) => {
        inFrame = entry.isIntersecting && entry.intersectionRatio >= 0.44
        sync()
      },
      { threshold: [0, 0.44] },
    )
    screen.observe(node)
    const observer = new MutationObserver(sync)
    for (const target of [leg, slide, document.documentElement, ...document.querySelectorAll('dialog')]) {
      if (target) observer.observe(target, { attributes: true, attributeFilter: ['class', 'open'] })
    }
    document.addEventListener('visibilitychange', sync)
    return () => {
      screen.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [ref])
  return visible
}

// Import only URLs. The actual videos load once the phone becomes visible.
const files = import.meta.glob('../reels/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' })

function InstagramPlayer({ item, lang }) {
  const frame = useRef(null)
  useEffect(() => {
    const node = frame.current
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      node.style.setProperty('--ig-width', width / 326)
      node.style.setProperty('--ig-height', height / (width / 326 || 1) + 'px')
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="ig-player" ref={frame}>
      <iframe
        scrolling="no"
        title={(lang ? 'Instagram reel by ' : 'Reel de Instagram de ') + item.brand}
        src={'https://www.instagram.com/reel/' + item.instagram + '/embed/'}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  )
}
function InlineVideo({ src, item, lang, fail }) {
  const player = useRef(null)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(true)
  useEffect(() => {
    const node = player.current
    node.muted = true
    node.play().catch(() => setPaused(true))
    return () => node.pause()
  }, [])
  function toggleSound() {
    const node = player.current
    node.muted = !node.muted
    setMuted(node.muted)
  }
  function toggle() {
    const node = player.current
    if (node.paused) node.play().catch(() => setPaused(true))
    else node.pause()
  }
  return (
    <>
      <video
        className="bl-original"
        src={src}
        ref={player}
        autoPlay
        muted={muted}
        playsInline
        loop
        aria-label={'Reel · ' + item.brand}
        onError={fail}
        onPlaying={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onTimeUpdate={({ currentTarget: el }) => {
          if (el.duration) el.parentElement.style.setProperty('--played', el.currentTime / el.duration)
        }}
      />
      <button
        type="button"
        className="play-shot"
        onClick={toggle}
        aria-label={paused ? (lang ? 'Play reel' : 'Reproducir reel') : lang ? 'Pause reel' : 'Pausar reel'}
      >
        <Icon name={paused ? 'play' : 'pause'} />
      </button>
      <button
        type="button"
        className="play-shot audio-shot"
        onClick={toggleSound}
        aria-label={
          muted
            ? lang
              ? 'Turn on reel sound'
              : 'Activar sonido del reel'
            : lang
              ? 'Mute reel'
              : 'Silenciar reel'
        }
      >
        <Icon name={muted ? 'silent' : 'speaker'} />
      </button>
      <span className="video-position" aria-hidden="true" />
    </>
  )
}
export function InstagramReel({ item, lang, children }) {
  const phone = useRef(null)
  const active = useScreen(phone)
  const [failed, fail] = useState(false)
  const source = files['../reels/' + item.id + '.mp4'] || files['../reels/' + item.id + '.webm']
  return (
    <div className="film-phone original" ref={phone}>
      <div className="glass-screen" data-hosted={active && source && !failed ? true : false}>
        {children}
        {active &&
          (source && !failed ? (
            <InlineVideo src={source} item={item} lang={lang} fail={() => fail(true)} />
          ) : (
            <InstagramPlayer item={item} lang={lang} />
          ))}
        <a
          className="original-link"
          href={'https://www.instagram.com/' + item.handle + '/reel/' + item.instagram + '/'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="play" />
          {lang ? 'Open on Instagram' : 'Ver en Instagram'}
        </a>
      </div>
    </div>
  )
}
