import React, { useEffect, useRef, useState } from 'react'
import { PagePilot } from './PagePilot.jsx'
import { caseIDs, label, packageIDs } from './routes.js'
import { track, clamp, visualProgress } from './flight.js'
import chapters from './stories.json'
import './studio.css'
import { CaseFlights } from './CaseFlights.jsx'
import { SignalFlights } from './SignalFlights.jsx'
import { PlanFlights } from './PlanFlights.jsx'
import { AgencyFlights } from './AgencyFlights.jsx'
import { CraftFlights } from './CraftFlights.jsx'

const immersive = ['film', 'social', 'web']

// The stage owns scroll measurements only. Each page owns its layout,
// interaction, rhythm and the physical position of the astronaut.
function director(id) {
  if (caseIDs.includes(id)) return CaseFlights
  if (packageIDs.includes(id) || id === 'plans') return PlanFlights
  if (['meta', 'google', 'seo', 'contact'].includes(id)) return SignalFlights
  if (immersive.includes(id)) return CraftFlights
  return AgencyFlights
}

export function Studio({ id, en, mx, scene, stage, content }) {
  const root = useRef(null)
  const [step, select] = useState(0)
  const local = Boolean(stage) || caseIDs.includes(id) || immersive.includes(id)
  const Route = stage || director(id)
  const story = content || chapters[id][en ? 'en' : 'es']
  useEffect(() => {
    const el = root.current
    const pin = el.firstElementChild
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0,
      prev = 0,
      shown = null,
      entry = -1
    function draw(now) {
      raf = 0
      const box = el.getBoundingClientRect()
      const h = pin.offsetHeight
      const goal = track(box.top, box.height - h, h, +el.dataset.step)
      const dt = prev ? Math.min(48, now - prev) : 16
      prev = now
      if (
        shown === null ||
        reduced.matches ||
        box.top >= h ||
        box.bottom <= 0 ||
        Math.abs(goal.p - shown) > 0.42
      )
        shown = goal.p
      else shown += (goal.p - shown) * (1 - Math.exp(-dt / 63))
      if (Math.abs(goal.p - shown) < 0.00012) shown = goal.p
      else raf = requestAnimationFrame(draw)
      if (entry === goal.entry && visualProgress.get(el) === shown) return
      entry = goal.entry
      visualProgress.set(el, shown)
      const segment = Math.min(2, Math.floor(shown * 3))
      const set = (name, n) => el.style.setProperty('--' + name, n.toFixed(5))
      set('entry', entry)
      set('flight', shown)
      set('beat', shown * 3 - segment)
      set('step', segment)
      // Monotone, reversible cues. Unlike --beat these do not reset at cuts.
      set('lift', Math.sin(shown * Math.PI))
      set('cross', Math.sin(2 * Math.PI * shown))
      set('unfold', clamp((shown - 0.1) / 0.32))
      set('land', clamp((shown - 0.57) / 0.31))
      select(segment)
    }
    const queue = () => {
      if (!raf) {
        prev = 0
        raf = requestAnimationFrame(draw)
      }
    }
    const observer = new ResizeObserver(queue)
    observer.observe(pin)
    observer.observe(el)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    reduced.addEventListener('change', queue)
    draw(performance.now())
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      reduced.removeEventListener('change', queue)
      visualProgress.delete(el)
    }
  }, [])
  return (
    <section
      id="recorrido"
      className="studio"
      ref={root}
      data-studio={id}
      data-step={step}
      data-side={
        ['about', 'web', 'meta', 'escala', 'work', 'rut', 'contenido'].includes(id) ? 'left' : 'right'
      }
      aria-label={label(id, en)}
    >
      <div className="trip-pin">
        <Route id={id} en={en} mx={mx} step={step} onSelect={select} story={story}>
          <div className="studio-dock">
            {local ? (
              <PagePilot scene={scene || id} en={en} />
            ) : (
              <>
                <img className="studio-still" alt="" src="/assets/orbit/hero-s.webp" />
                <button
                  className="studio-action"
                  type="button"
                  aria-label={en ? 'Replay the gesture' : 'Repetir el gesto'}
                />
              </>
            )}
          </div>
        </Route>
      </div>
    </section>
  )
}
