import React, { useEffect, useRef, useState } from 'react'
import { blogPosts } from './blogPosts.js'
import { editions, published, coverPath } from './editions.js'
import { articleIDs, enquiryHref, href, label } from './routes.js'
import { Studio } from './Studio.jsx'
import { Arrow } from '../components/Header.jsx'
import { Lab } from './Lab.jsx'
import { ToolNote } from './ToolNote.jsx'
import './journal.css'

const featured = ['geoCheck', 'delivery', 'chatSales']
const next = {
  pilar: 'budget',
  google: 'budget',
  measure: 'budget',
  captacion: 'budget',
  sanMiguel: 'shoot',
  film: 'shoot',
  social: 'shoot',
  contenido: 'shoot',
  gastro: 'delivery',
  tigre: 'tables',
  nordelta: 'tables',
  meta: 'chatSales',
  'story-pitburger': 'delivery',
  'story-tarento': 'delivery',
  'story-valencio': 'chatSales',
  'story-cool': 'chatSales',
  escobar: 'maps',
  zonaNorte: 'maps',
  sanIsidro: 'maps',
  seo: 'geoCheck',
  benavidez: 'geoCheck',
  web: 'maps',
}
const postFor = (id, en) => blogPosts[id][en ? 'en' : 'es']
const palette = (id) => ({ '--jt': editions[id].tone, '--jd': editions[id].dark })
const num = (n) => String(n).padStart(2, '0')
function Stamp({ post, en }) {
  const words = post.sections.flatMap((s) => [
    s.title,
    ...s.paragraphs,
    ...(s.items || []),
    ...(s.table || []).flat(),
  ])
  const minutes = Math.ceil([post.lead, ...words, post.takeaway].join(' ').split(/\s+/).length / 200)
  return (
    <span className="jn-stamp">
      {post.kicker} <i /> {minutes} min
    </span>
  )
}

function StoryCover({ id, en, children }) {
  const post = postFor(id, en)
  return (
    <div className="jn-story sp-bound" style={palette(id)}>
      <div className="jn-line">
        <a href={href('blog', en)}>← Blog</a>
        <Stamp post={post} en={en} />
      </div>
      <div className="jn-intro">
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <div>
          <a href="#nota" className="jn-btn">
            {en ? 'Read guide' : 'Leer guía'} <Arrow />
          </a>
          <a href="#practica" className="jn-quick">
            {editions[id].tool[+en]} ↘
          </a>
        </div>
      </div>
      <div className="jn-art">
        <div className="jn-orbit" aria-hidden="true">
          <b>✦</b>
          <b>✦</b>
        </div>
        <img src={coverPath(id)} alt="" fetchPriority="high" />
        {children}
      </div>
    </div>
  )
}

function JournalFlight({ story, step, en, children }) {
  const pick = story[step]
  const post = postFor(pick, en)
  return (
    <div className="jn-frame sp-bound" style={palette(pick)}>
      <div className="jn-word">
        <div className="jn-kick">
          <b>✳</b> {en ? 'BL Marketing blog' : 'Blog de BL Marketing'}
        </div>
        <h1>
          Marketing
          <br />
          {en ? 'up close' : 'de cerca'}
          <i>.</i>
        </h1>
        <p>
          {en
            ? 'Practical guides for local businesses. Work out your ad spend, plan a shoot or fill a quiet dinner service.'
            : 'Guías para negocios de Zona Norte. Hacé números antes de invertir, prepará un rodaje o llená un turno tranquilo.'}
        </p>
        <a href="#notas" className="jn-btn">
          {en ? 'Explore all guides' : 'Ver las guías'} <Arrow />
        </a>
      </div>
      <div className="jn-space">
        <div className="jn-planet" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="jn-path" aria-hidden="true">
          <b>✦</b>
          <b>✦</b>
          <b>✦</b>
        </div>
        <div className="jn-print" aria-hidden="true">
          <img key={pick} src={coverPath(pick, true)} alt="" />
          <i>✳</i>
        </div>
        {children}
      </div>
      <a className="jn-now" href={href(pick, en)}>
        <span>
          <small>{post.kicker}</small>
          <strong>{post.title}</strong>
        </span>
        <Arrow diagonal />
      </a>
    </div>
  )
}

function Card({ id, en }) {
  const post = postFor(id, en)
  return (
    <a className="jn-card" href={href(id, en)} style={palette(id)}>
      <div className="jn-cover" aria-hidden="true">
        <div className="jn-halo" />
        <img src={coverPath(id)} alt="" loading="lazy" />
        <span className="jn-mark">✳</span>
        <b>{num(articleIDs.indexOf(id) + 1)}</b>
        <span className="jn-open">
          <Arrow diagonal />
        </span>
      </div>
      <Stamp post={post} en={en} />
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </a>
  )
}

export function ReadNext({ id, en }) {
  const pick = next[id]
  if (!pick) return null
  const post = postFor(pick, en)
  return (
    <aside className="sp-bound jn-related" style={palette(pick)}>
      <a href={href(pick, en)}>
        <img src={coverPath(pick, true)} loading="lazy" alt="" />
        <span>
          <small>
            {en ? 'From the blog' : 'Del blog'} · {post.kicker}
          </small>
          <strong>{post.title}</strong>
        </span>
        <Arrow diagonal />
      </a>
    </aside>
  )
}

function AllPosts({ en, except }) {
  const [filter, select] = useState(null)
  const visible = articleIDs.filter((id) => id !== except && (!filter || id === filter))
  return (
    <section id="notas" className="sp-bound jn-list">
      <div className="jn-heading">
        <h2>
          {except ? (en ? 'Keep reading' : 'Seguí leyendo') : en ? 'All guides' : 'Las guías'}
          <i>.</i>
        </h2>
        {!except && (
          <div className="jn-filter" role="group" aria-label={en ? 'Topics' : 'Temas'}>
            {[null, ...articleIDs].map((id) => (
              <button type="button" key={id || 'all'} onClick={() => select(id)} aria-pressed={filter === id}>
                {id ? postFor(id, en).kicker.split(' · ')[0] : en ? 'All' : 'Todas'}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={'jn-grid' + (except ? ' jn-more' : '')}>
        {visible.map((id) => (
          <Card id={id} en={en} key={id} />
        ))}
      </div>
      <a className="jn-guide" href={href('tools', en)}>
        <span>
          <small>{en ? 'Free marketing tools' : 'Herramientas gratuitas'}</small>
          <strong>
            {en
              ? 'Explore calculators, builders and templates'
              : 'Explorá las calculadoras, generadores y plantillas'}
          </strong>
        </span>
        <Arrow diagonal />
      </a>
      <a className="jn-sheet" href={href('measure', en)}>
        {en ? 'Track enquiries and sales on WhatsApp' : 'Medí consultas y ventas por WhatsApp'} ↗
      </a>
    </section>
  )
}

function Article({ id, en }) {
  const post = postFor(id, en)
  const body = useRef(null)
  const [active, set] = useState(0)
  const [expanded, toggle] = useState(false)
  useEffect(() => {
    const parts = [...body.current.querySelectorAll('[data-chapter]')]
    const read = () => {
      let current = 0
      parts.forEach((part, i) => {
        if (part.getBoundingClientRect().top <= innerHeight * 0.34) current = i
      })
      set(current)
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [id, en])
  const tool = editions[id].tool[en ? 1 : 0]
  return (
    <article className="sp-bound jn-article" style={palette(id)} id="nota">
      <aside>
        <button
          type="button"
          className="jn-toggle"
          aria-expanded={expanded}
          aria-controls="indice"
          onClick={() => toggle(!expanded)}
        >
          {en ? 'On this page' : 'En esta guía'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <strong className="jn-back">{en ? 'On this page' : 'En esta guía'}</strong>
        <div className="jn-track">
          <span style={{ width: ((active + 1) / (post.sections.length + 1)) * 100 + '%' }} />
        </div>
        <div
          id="indice"
          data-open={expanded}
          className="jn-toc"
          role="navigation"
          aria-label={en ? 'On this page' : 'En esta guía'}
        >
          {[...post.sections.map((s) => s.title), tool].map((title, i) => (
            <a
              key={i}
              aria-current={i === active ? 'location' : undefined}
              href={i === post.sections.length ? '#practica' : '#cap-' + (i + 1)}
            >
              <b>{i === post.sections.length ? '✳' : num(i + 1)}</b>
              {title}
            </a>
          ))}
        </div>
      </aside>
      <div className="jn-prose" ref={body}>
        <div className="jn-author">
          {id === 'geoCheck' ? <a href={href('about', en)}>BL Marketing</a> : 'BL Marketing'} ·{' '}
          <time dateTime={published(id)}>
            {new Date(published(id) + 'T12:00:00Z').toLocaleDateString(en ? 'en-GB' : 'es-AR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              timeZone: 'UTC',
            })}
          </time>
        </div>
        <p className="jn-lead">{post.lead}</p>
        {post.sections.map((s, i) => (
          <section id={'cap-' + (i + 1)} data-chapter="" key={i}>
            <span className="jn-ch" aria-hidden="true">
              {num(i + 1)}
            </span>
            <h2>{s.title}</h2>
            {s.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
            {s.table && (
              <div className="jn-table" tabIndex={0} role="region" aria-label={s.title}>
                <table aria-label={s.title}>
                  <thead>
                    <tr>
                      {s.table[0].map((h, j) => (
                        <th scope="col" key={j}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.slice(1).map((row, j) => (
                      <tr key={j}>
                        {row.map((cell, k) =>
                          k === 0 ? (
                            <th scope="row" key={k}>
                              {cell}
                            </th>
                          ) : (
                            <td key={k}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.items && (
              <ul>
                {s.items.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
            )}
            {s.example && (
              <p className="jn-example">
                {s.example.text}{' '}
                <a href={href(s.example.area, en)}>{s.example.action}</a>.
              </p>
            )}
            {i === post.sections.length - 1 && <ToolNote id={id} en={en} />}
          </section>
        ))}
        <section className="jn-lab" id="practica" data-chapter="">
          <h2>
            <i>✳</i>
            {tool}
          </h2>
          <Lab id={id} en={en} />
        </section>
        <p className="jn-summary">{post.takeaway}</p>
        <section className="jn-tools">
          <h3>{en ? 'Put it to work' : 'Para llevarlo a la práctica'}</h3>
          {{
            geoCheck: ['localSeo', 'serpPreview'],
            budget: ['adBudget', 'compareAds'],
            shoot: ['shootPlan', 'reelScript'],
            maps: ['localSeo', 'utmLink'],
            tables: ['occupancy', 'waLink'],
            delivery: ['deliveryMargin', 'dishPrice'],
            chatSales: ['compareAds', 'metaProfit'],
          }[id].map((k) => (
            <a key={k} href={href(k, en)}>
              {label(k, en)}
              <Arrow diagonal />
            </a>
          ))}
        </section>
        <section className="jn-links">
          <h3>{en ? 'Sources' : 'Fuentes'}</h3>
          {post.sources.map(({ url, label }) => (
            <a href={url} target="_blank" rel="noopener noreferrer external" key={url}>
              {label} ↗
            </a>
          ))}
          <h3>{en ? 'Explore with BL' : 'Conocé el trabajo de BL'}</h3>
          {blogPosts[id].related.map((k) => (
            <a key={k} href={href(k, en)}>
              {label(k, en)} →
            </a>
          ))}
        </section>
        <a className="jn-btn" href={enquiryHref(en, editions[id].service)}>
          {en ? 'Talk about my business' : 'Hablemos de mi negocio'} <Arrow diagonal />
        </a>
      </div>
    </article>
  )
}

export function Journal({ id, en }) {
  const index = id === 'blog'
  return (
    <div className="jn" data-edition={id}>
      <Studio
        id={id}
        en={en}
        stage={index ? JournalFlight : StoryCover}
        content={featured}
        scene={index ? 'services' : editions[id].scene}
      />
      {!index && <Article en={en} id={id} />}
      <AllPosts en={en} except={index ? null : id} />
    </div>
  )
}
