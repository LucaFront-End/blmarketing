import React, { useEffect, useRef, useState } from 'react'
import { showPilot } from './pilotScene.js'
import { clients, logoURL } from '../components/clients.js'

export function PagePilot({ scene, en }) {
  const surface = useRef(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const shell = surface.current
    let stop,
      closed = false
    const lost = () => {
      closed = true
      stop?.()
      setLive(false)
    }
    window.addEventListener('bl-context-lost', lost)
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
    return () => {
      closed = true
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
