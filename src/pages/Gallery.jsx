import React, { useEffect, useRef, useState } from 'react'
import { href, label, caseIDs } from './routes.js'
import { PagePilot } from './PagePilot.jsx'
import { Shot } from './Shot.jsx'
import './gallery.css'
export function Gallery({ en }) {
  const host = useRef(null)
  const [selected, select] = useState(0)
  const t = (es, eng) => (en ? eng : es)
  const project = caseIDs[selected]
  const shots = ['cake', 'sushi', 'chair', 'japan']
  const stories = [
    t('El color de la vajilla como firma visual.', 'A recognisable palette in every plate.'),
    t('Mostrar un pedido, pieza por pieza.', 'A sushi order, piece by piece.'),
    t('Del catálogo al presupuesto de tapicería.', 'From interiors catalogue to upholstery quote.'),
    t('Una ruta por Japón, día por día.', 'A day-by-day journey through Japan.'),
  ]
  const read = () => {
    const el = host.current
    if (!el) return 0
    return Math.min(
      1,
      Math.max(
        0,
        -el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - el.firstElementChild.offsetHeight),
      ),
    )
  }
  useEffect(() => {
    const el = host.current
    let frame = 0
    const draw = () => {
      frame = 0
      if (el.offsetHeight <= el.firstElementChild.offsetHeight) return
      const x = read()
      select(Math.min(3, Math.floor(x * 4)))
      el.style.setProperty('--gl', x)
    }
    const next = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    window.addEventListener('scroll', next, { passive: true })
    window.addEventListener('resize', next)
    draw()
    return () => {
      window.removeEventListener('scroll', next)
      window.removeEventListener('resize', next)
      cancelAnimationFrame(frame)
    }
  }, [])
  const choose = (n) => {
    const el = host.current
    const h = el.offsetHeight - el.firstElementChild.offsetHeight
    if (h > 0)
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY + ((n + 0.24) * h) / 4,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    select(n)
  }
  return (
    <div ref={host} className="gl-trip" data-project={project}>
      <section className="gl-gallery">
        <div className="jl-sky">
          <span />
          <span />
          <span />
        </div>
        <div className="gl-copy">
          <h1>
            {label('work', en)}
            <i>.</i>
          </h1>
          <div key={project} className="gl-text">
            <h2>{label(project, en)}</h2>
            <p>{stories[selected]}</p>
            <a href={href(project, en)} className="jl-cta">
              {t('Ver el caso', 'View case')}
            </a>
          </div>
        </div>
        <div className="gl-collage">
          <div className="gl-window" key={project}>
            <Shot name={shots[selected]} />
          </div>
          <div className="jl-pilot">
            <PagePilot scene="work" en={en} />
          </div>
        </div>
        <div className="gl-tray" role="group" aria-label={t('Proyecto destacado', 'Featured project')}>
          {caseIDs.map((key, i) => (
            <button type="button" key={key} aria-pressed={i === selected} onClick={() => choose(i)}>
              <span>
                <Shot name={shots[i]} />
              </span>
              {label(key, en)}
            </button>
          ))}
        </div>
        <div className="gl-explore">
          <a href="#sitios-web">{t('Sitios web', 'Websites')}</a>
          <a href="#clientes">{t('Marcas en redes', 'Brands on social')}</a>
          <a href="#explorar">{t('Casos de éxito', 'Case studies')}</a>
        </div>
      </section>
    </div>
  )
}
