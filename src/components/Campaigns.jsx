import React, { useState, useEffect, useRef } from 'react'
import { Projection, Mark } from './Projection.jsx'
import { concepts } from './campaignData.js'

const stages = [
  ['Reel', 'Reel'],
  ['Anuncio', 'Ad'],
  ['Web', 'Website'],
]
export function Campaigns({ en }) {
  const root = useRef(null)
  const [business, pick] = useState(0)
  const [stage, select] = useState(0)
  const item = concepts[business],
    lang = Number(en)
  useEffect(() => {
    const node = root.current
    function sync(e) {
      select(e.detail)
    }
    node.addEventListener('bl-follow', sync)
    return () => node.removeEventListener('bl-follow', sync)
  }, [])
  function go(n) {
    select(n)
    root.current.dispatchEvent(new CustomEvent('bl-select', { detail: n, bubbles: true }))
  }
  function switchBusiness(n) {
    pick(n)
    if (n !== business) root.current.dispatchEvent(new Event('bl-flash'))
  }
  return (
    <section ref={root} className="lab chapter" data-business={business}>
      <div className="bounds campaign-grid">
        <div className="studio-top">
          <h2 className="headline2">
            {en ? 'An idea in action' : 'Una idea en acción'}
            <i>.</i>
          </h2>
          <div className="business" role="group" aria-label={en ? 'Choose a brand' : 'Elegí una marca'}>
            {concepts.map((c, n) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={n === business}
                onClick={() => switchBusiness(n)}
              >
                <Mark item={c} />
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="projector-space" aria-hidden="true" />
        <div className="examples">
          <Projection key={business} item={item} stage={stage} go={go} en={en} />
        </div>
        <div className="studio-note">
          <div
            className="film-cues"
            role="group"
            aria-label={en ? 'Campaign stages' : 'Etapas de la campaña'}
          >
            {stages.map((names, n) => (
              <button type="button" key={n} aria-pressed={stage === n} onClick={() => go(n)}>
                <span>{names[lang]}</span>
              </button>
            ))}
          </div>
          <div className="script" aria-live="polite">
            <p key={stage + '-' + business}>{item.story[stage][lang]}</p>
          </div>
          <small>
            {stage === 0 && item.instagram
              ? (en ? 'Original reel · @' : 'Reel original · @') + item.handle
              : en
                ? 'Sample campaign · No real orders'
                : 'Campaña de muestra · Sin pedidos reales'}
          </small>
        </div>
      </div>
    </section>
  )
}
