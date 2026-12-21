import React, { useEffect, useRef, useState } from 'react'
import { showPilot } from './pilotScene.js'
import { journalIDs, resourceIDs } from './routes.js'
import { clients, logoURL } from '../components/clients.js'

export function PagePilot({ scene, en }) {
  const surface = useRef(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const shell = surface.current
    const page = shell.closest('main')?.dataset.page
    let stop,
      frame,
      closed = false
    const lost = () => {
      closed = true
      stop?.()
      setLive(false)
    }
    window.addEventListener('bl-context-lost', lost)
    function start() {
      if (closed) return
      showPilot(shell, scene, () => {
        if (!closed) setLive(true)
      })
        .then((dispose) => {
          if (closed) dispose()
          else stop = dispose
        })
        .catch(() => {
          if (!closed) setLive(false)
        })
    }
    // Give a direct visit one paint for the cover before requesting WebGL.
    // An in-flight route change needs its destination pose immediately.
    if (
      (journalIDs.includes(page) || resourceIDs.includes(page)) &&
      !document.documentElement.hasAttribute('data-sailing') &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(start)
      })
    } else start()
    return () => {
      closed = true
      if (frame !== undefined) cancelAnimationFrame(frame)
      window.removeEventListener('bl-context-lost', lost)
      stop?.()
    }
  }, [scene])
  return (
    <div className="pp-space" ref={surface} data-ready={live} data-scene={scene}>
      {scene === 'about' && (
        <div hidden>
          {clients.map((c) => (
            <img key={c.name} src={logoURL(c)} alt="" />
          ))}
        </div>
      )}
      <img
        className="pp-poster"
        src="/assets/orbit/hero-s.webp"
        width="685"
        height="685"
        alt={en ? 'BL astronaut' : 'Astronauta de BL'}
        draggable="false"
      />
      {live && (
        <button
          type="button"
          className="pp-replay"
          aria-label={en ? 'Animate the astronaut' : 'Animar al astronauta'}
        />
      )}
    </div>
  )
}
