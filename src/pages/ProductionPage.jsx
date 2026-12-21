import React, { useRef, useEffect, useState } from 'react'
import { caseKey, productions } from './productionRoutes.js'
import { href, enquiryHref } from './routes.js'
import { Clip, Picture } from './FeaturedReels.jsx'
import { Editorial } from './ClientAlbum.jsx'
import { Studio } from './Studio.jsx'
import { Icon } from '../components/Icon.jsx'
import { Badge } from './Badge.jsx'
import { ToolNote } from './ToolNote.jsx'
import stories from './caseStories.json'
import './production.css'
import { Edit } from './Edit.jsx'
import { directions } from './directions.js'
import { Backdrop } from './Backdrop.jsx'
import cues from './caseCues.json'
import './kinetic.css'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const ids = Object.keys(stories)
const roster = (en) => href('work', en) + '#marcas'
const tFor = (en) => (es, eng) => (en ? eng : es)
function Film({ item, en }) {
  const t = tFor(en)
  const host = useRef(null)
  const memory = useRef({ time: 0, paused: false })
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const node = host.current
    if (!node || item.permalink || item.photoOnly) return
    let inside = false
    const refresh = () =>
      setSeen(
        inside &&
          !document.hidden &&
          !document.querySelector('dialog[open],html[data-sailing],.bn-panel:not([hidden]),.bl-nav[data-mobile=true]'),
      )
    const watch = new IntersectionObserver(
      ([hit]) => {
        inside = hit.isIntersecting && hit.intersectionRatio >= 0.23
        refresh()
      },
      { threshold: [0, 0.23] },
    )
    watch.observe(node)
    const changes = new MutationObserver(refresh)
    changes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-sailing'] })
    const nav = document.querySelector('.bl-nav')
    if (nav)
      changes.observe(nav, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-mobile', 'hidden'],
      })
    document.addEventListener('visibilitychange', refresh)
    return () => {
      watch.disconnect()
      changes.disconnect()
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [item])
  const still = (
    <img className="pc-still" src={item.base + '.webp'} alt={item.access[+en]} fetchPriority="high" />
  )
  return (
    <div className="pc-film" id="estreno" ref={host}>
      {item.photoOnly ? (
        still
      ) : item.permalink ? (
        <a className="pc-original" href={item.permalink} {...external}>
          {still}
          <span>
            <Icon name="play" />
            {t('Ver reel en Instagram', 'Watch on Instagram')} ↗
          </span>
        </a>
      ) : (
        <Clip item={item} history={memory.current} visible={seen} en={en} />
      )}
    </div>
  )
}

function Stage({ story, step, en, children, onSelect }) {
  const { item, data, direction } = story
  const { world, run, reveal } = direction
  const { brand } = item
  const t = tFor(en),
    l = +en
  const root = useRef(null)
  const labels = cues[item.id]

  const size = Math.min(12, 76 / Math.max(6, ...data.breaks.map((s) => s.length)))
  const xx = Array.from(run, (v) => (v === 'L' ? 26 : v === 'R' ? 72 : 50))
  const css = {
    '--start': xx[0],
    '--mid': xx[1],
    '--end': xx[2],
    '--title': size,
    '--total': Math.min(14, 149 / brand.name.length),
  }
  const jump = (n) => {
    const el = root.current.closest('.studio'),
      h = el.offsetHeight - el.firstElementChild.offsetHeight
    if (h < 2) return onSelect(n)
    window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY + h * [0, 0.51, 0.97][n],
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
    })
  }
  const project = item.editorial
    ? t('Ver el plan', 'View the plan')
    : item.photoOnly
      ? t('Ver las fotos', 'View photos')
      : t('Ver el reel', 'View reel')
  return (
    <div className="km" ref={root} data-run={run[0]} data-reveal={reveal} data-world={world} style={css}>
      {run[0] === 'C' && (
        <div className="km-wings" aria-hidden="true">
          {[0, 1].map((n) => (
            <div key={n}>
              <Picture item={item} n={n} en={en} />
            </div>
          ))}
        </div>
      )}
      <div className="km-field">
        <Backdrop world={world} />
        {children}
      </div>
      <div className="km-bar">
        <a href={roster(en)} className="pc-back">
          ← {t('Portafolio', 'Portfolio')}
        </a>
        <span>{brand.role[l]}</span>
      </div>
      <div className="km-head">
        <h1 aria-label={brand.name}>
          {data.breaks.map((line, i) => (
            <span key={line}>
              {i ? ' ' : ''}
              {line}
            </span>
          ))}
          <i>.</i>
        </h1>
        <p>{data.lead[l]}</p>
        <div className="km-sub">{data.title[l]}</div>
      </div>
      {[0, 1].map((i) => (
        <div className="km-panel" data-side={run[i + 1]} data-n={i} key={i} aria-hidden={step !== i + 1}>
          <div className="km-window">
            {item.editorial ? (
              <div className="km-letter">
                <Badge mark={data.mark} />
                <strong>
                  {i
                    ? t('¿Envíos y fulfillment son lo mismo?', 'Is shipping the same as fulfilment?')
                    : data.line[l]}
                </strong>
              </div>
            ) : (
              <Picture item={item} en={en} n={i} large />
            )}
          </div>
          <div className="km-caption">
            <small>{brand.name}</small>
            <h2>{data.labels[i][l]}</h2>
          </div>
        </div>
      ))}
      <div className="km-guide">
        <div className="km-chapters" role="group" aria-label={t('Momentos del recorrido', 'Scenes')}>
          {labels.map((label, i) => (
            <button
              type="button"
              key={i}
              onClick={() => jump(i)}
              aria-current={step === i ? 'step' : undefined}
              aria-label={label[l]}
            >
              <span />
            </button>
          ))}
          <b key={step}>{labels[step][l]}</b>
        </div>
        <a className="km-see" href={item.editorial ? '#resultado' : '#estreno'}>
          {!item.editorial && <img alt="" src={item.base + '.webp'} />}
          {project}
          <span>↓</span>
        </a>
      </div>
    </div>
  )
}
function Compare({ data, item, en }) {
  const t = tFor(en)
  const [position, move] = useState(53)
  return (
    <div className="pc-compare" style={{ '--edge': position + '%' }}>
      <div className="pc-comparative">
        <Picture item={item} n={1} en={en} large />
        <Picture item={item} n={0} en={en} large />
        <div className="pc-split" aria-hidden="true">
          <b>↔</b>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label={t('Comparar las dos vistas', 'Compare the two views')}
          onChange={(e) => move(Number(e.target.value))}
        />
      </div>
      <div className="pc-smallActions">
        <button
          type="button"
          aria-pressed={position === 100}
          onClick={() => move(position === 100 ? 53 : 100)}
        >
          ← {data.labels[0][+en]}
        </button>
        <button type="button" aria-pressed={position === 0} onClick={() => move(position === 0 ? 53 : 0)}>
          {data.labels[1][+en]} →
        </button>
      </div>
    </div>
  )
}

function Looks({ data, item, en }) {
  const [chosen, select] = useState(0)
  return (
    <div className="pc-looks" data-look={chosen}>
      {[0, 1].map((i) => (
        <button type="button" aria-pressed={chosen === i} onClick={() => select(i)} key={i}>
          <span>
            <Picture item={item} n={i} en={en} large />
          </span>
          <b>{data.labels[i][+en]}</b>
        </button>
      ))}
    </div>
  )
}

function Result({ data, item, en }) {
  const t = tFor(en)
  const [shown, set] = useState(0)
  const service = item.editorial || item.permalink || item.photoOnly ? 'social' : 'film'
  return (
    <section className="pc-result pc-shell" id="resultado">
      <div className="pc-report">
        <div className="pc-eyebrow">
          <span />
          {item.editorial ? t('El plan', 'The plan') : t('El resultado', 'The result')}
        </div>
        <h2>
          {data.title[+en]}
          {!/[?!.]$/.test(data.title[+en]) && <i>.</i>}
        </h2>
        <p>{data.outcome[+en]}</p>
        <ToolNote id={caseKey(item)} en={en} />
        <div className="pc-actions">
          {item.brand.url && (
            <a href={item.brand.url} {...external} className="pc-network">
              {item.brand.network === 'facebook' ? 'Facebook' : 'Instagram'} ↗
            </a>
          )}
          <a href={enquiryHref(en, service)} className="pc-btn">
            {t('Hablemos de tu marca', 'Talk about your brand')} ↗
          </a>
          <a className="pc-network" href={href(service, en)}>
            {service === 'film'
              ? t('Producción audiovisual', 'Video production')
              : t('Redes sociales', 'Social media')}{' '}
            ↗
          </a>
        </div>
      </div>
      {item.editorial ? (
        <div className="pc-demo">
          <Editorial t={t} />
        </div>
      ) : data.theme === 'draft' ? (
        <Compare item={item} en={en} data={data} />
      ) : data.theme === 'atelier' ? (
        <Looks item={item} en={en} data={data} />
      ) : (
        <div className="pc-proposal">
          <div className="pc-composition">
            <div className="pc-quotes">
              <span className="pc-overline">{t('Idea para una historia', 'Story concept')}</span>
              <strong>{data.line[+en]}</strong>
              <Badge mark={data.mark} />
            </div>
            <div className="pc-resultPic" key={shown}>
              <Picture item={item} n={shown} en={en} large />
            </div>
          </div>
          <div className="pc-smallActions">
            <button type="button" onClick={() => set(1 - shown)}>
              <span>↻</span> {t('Ver otra foto', 'See other photo')}
            </button>
            <span>{item.brand.name}</span>
          </div>
        </div>
      )}
    </section>
  )
}
function More({ item, en }) {
  const t = tFor(en)
  const slot = ids.indexOf(item.id)
  const next = productions['story-' + ids[(slot + 1) % ids.length]]
  return (
    <div className="pc-other">
      <div className="pc-shell pc-bottom">
        <a className="pc-back" href={roster(en)}>
          ← {t('Todos los casos', 'All cases')}
        </a>
        <a className="pc-next" href={href(caseKey(next), en)}>
          {!next.editorial && <img loading="lazy" alt="" src={next.base + '-a-sm.webp'} />}
          <span>
            <small>{t('Siguiente caso', 'Next case')}</small>
            {next.brand.name}
          </span>
          <b>↗</b>
        </a>
      </div>
    </div>
  )
}

export function ProductionPage({ id, item, en }) {
  const data = stories[item.id],
    direction = directions[item.id]
  return (
    <article
      className="pc-page kinetic"
      data-brand={item.id}
      data-theme={data.theme}
      style={{
        '--pc-paper': item.tone,
        '--pc-ink': data.accent,
        '--pc-angle': '0deg',
        '--glow': '#' + direction.glow,
        '--rhythm':
          ({
            gantry: 343,
            roof: 333,
            tower: 282,
            sundae: 308,
            check: 308,
            dish: 279,
            chart: 339,
            pulse: 286,
            window: 275,
            wheel: 290,
            runway: 344,
            tickets: 350,
            street: 340,
            shutter: 312,
            vintage: 307,
            parcel: 285,
          }[direction.world] || 323) + 'svh',
      }}
    >
      <Studio id={id} en={en} stage={Stage} content={{ data, item, direction }} />
      <div className="km-content" id="piezas">
        <p className={'km-lead pc-shell' + (direction.run[0] === 'C' ? '' : ' is-mobile')}>
          {data.lead[+en]}
        </p>
        {item.id === 'miguel' && (
          <p className="pc-shell">
            {en
              ? 'Past listing. Availability may have changed.'
              : 'Propiedad de archivo. La disponibilidad puede haber cambiado.'}
          </p>
        )}
        <Edit item={item} data={data} en={en} edit={direction.edit} Film={Film} />
      </div>
      <Result data={data} item={item} en={en} />
      <More item={item} en={en} />
    </article>
  )
}
