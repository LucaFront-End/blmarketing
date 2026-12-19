import React, { useState } from 'react'
import { campaigns, picture } from './campaignData.js'
import { href } from './routes.js'
import { Studio } from './Studio.jsx'
import './campaign.css'

const say = (en) => (es, eng) => (en ? eng : es)
const arrow = <span aria-hidden="true">↗</span>
const external = { target: '_blank', rel: 'noopener noreferrer' }
function printAlt(c, en) {
  return c.id === 'devre'
    ? say(en)(
        'Un modelo lanza al aire un regalo de Devré',
        'A model tosses a small gift in the air for Devré',
      )
    : say(en)(
        'El robot violeta Niya Sonar 60 sobre el agua',
        'The violet Niya Sonar 60 pool cleaner over the water',
      )
}

export function CampaignShelf({ en }) {
  const t = say(en)
  return (
    <section className="bc-shelf sp-bound" aria-labelledby="campanas">
      <h2 id="campanas">
        {t('De redes a la tienda', 'From social to store')}
        <i>.</i>
      </h2>
      <div>
        {Object.entries(campaigns).map(([id, c]) => (
          <a href={href(id, en)} key={id} data-brand={c.id}>
            <img loading="lazy" src={picture(c, 'portada')} alt="" />
            <div>
              <small>{t('Redes y web', 'Social & web')}</small>
              <strong>{c.name}</strong>
            </div>
            {arrow}
          </a>
        ))}
      </div>
    </section>
  )
}

function Ribbon() {
  return (
    <svg
      className="bc-ribbon"
      viewBox="0 0 1400 750"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        id="bc-thread"
        d="M-35 665 C 185 539 409 835 575 573 C 694 355 404 351 528 559 S 897 751 980 415 S 944 65 852 204 C 764 339 1209 246 1440 107"
        pathLength="1"
      />
      <use href="#bc-thread" />
    </svg>
  )
}
function Sonar() {
  return (
    <div className="bc-sonar" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <b key={i} style={{ '--n': i }} />
      ))}
      <div>
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ '--n': i }} />
        ))}
      </div>
    </div>
  )
}

function goTo(event, index, select) {
  const studio = event.currentTarget.closest('.studio')
  const travel = studio.offsetHeight - studio.firstElementChild.offsetHeight
  if (travel <= 1) select(index)
  else
    window.scrollTo({
      top: window.scrollY + studio.getBoundingClientRect().top + travel * [0, 0.49, 0.965][index],
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
}

function Journey({ story: c, en, children, step, onSelect }) {
  const fashion = c.id === 'devre',
    t = say(en)
  const names = [t('El caso', 'Overview'), t('Redes', 'Social'), t('Tienda', 'Store')]
  return (
    <div className="bc-scene">
      {fashion ? <Ribbon /> : <Sonar />}
      <a className="bc-back" href={href('work', en) + '#campanas'}>
        <span aria-hidden="true">←</span> {t('Portafolio', 'Portfolio')}
      </a>
      <div className="bc-caption">
        <strong>
          {step === 0 ? t('Redes y web', 'Social & web') : c.name} <b> / </b>{' '}
          {step === 0 ? 'Argentina' : names[step]}
        </strong>
        <div className="bc-lines">
          {c.beats.map((line, n) => {
            const Tag = n === 0 ? 'h1' : 'h2'
            return (
              <div key={line[0]} data-now={n === step}>
                <Tag>
                  {line[+en]}
                  <i>.</i>
                </Tag>
                <p>{line[2 + +en]}</p>
              </div>
            )
          })}
        </div>
        <a className="bc-jump" href="#piezas">
          {t('Ver las piezas', 'Explore the work')} <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="bc-art" aria-hidden="true">
        <div className="bc-hero">
          <img src={picture(c, 'portada')} alt="" fetchPriority="high" />
        </div>
        <div className="bc-pair">
          {c.posts.map(([shot]) => (
            <img key={shot} src={picture(c, shot)} alt="" />
          ))}
        </div>
        <div className="bc-browser">
          <img src={picture(c, 'web')} alt="" />
        </div>
      </div>
      {children}
      <div className="bc-switch" role="group" aria-label={t('Momentos del caso', 'Case chapters')}>
        {names.map((name, n) => (
          <button type="button" key={name} aria-pressed={step === n} onClick={(e) => goTo(e, n, onSelect)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

function Social({ c, en }) {
  const t = say(en),
    fashion = c.id === 'devre'
  return (
    <section className="bc-social sp-bound" id="piezas">
      <div className="bc-brief">
        <small>{fashion ? t('Instagram · Carruseles', 'Instagram · Carousels') : 'Instagram · Reels'}</small>
        <h2>
          {fashion
            ? t('El regalo es la pista', 'The gift is the clue')
            : t('Una duda por reel', 'One question per reel')}
          <i>.</i>
        </h2>
        <p>
          {fashion
            ? t(
                'El plano abierto muestra cómo combinar la chomba. El retrato deja ver la caída de la solapa del saco. El fondo oliva hace que las dos fotos se reconozcan como parte de la misma campaña.',
                'A green box with a red bow sets the occasion. The polo and the blazer suggest two different styles. A close-up shows the lapel, while a wider shot shows how to pair the outfit.',
              )
            : t(
                'Antes de comprar, la pregunta es qué trae la caja. Después, cómo cuidar la boya. Hay un reel para cada momento para que se pueda volver al tutorial sin tener que buscarlo dentro de un video largo.',
                'A shopper wants to see what comes in the box. A pool owner needs a closer look at the float. Each cover tells viewers what they will learn before they press play.',
              )}
        </p>
      </div>
      <div className="bc-prints">
        {c.posts.map(([shot, url, es, eng]) => (
          <a key={shot} href={url} {...external}>
            <img loading="lazy" src={picture(c, shot)} width="301" height="404" alt={t(es, eng)} />
            <span>
              {fashion ? t('Ver publicación', 'View post') : t('Ver reel', 'Watch reel')} {arrow}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Store({ c, en }) {
  const [index, choose] = useState(0)
  const t = say(en),
    fashion = c.id === 'devre'
  return (
    <section className="bc-store" id="tienda">
      <div className="sp-bound">
        <div className="bc-brief">
          <small>
            {t('Diseño web', 'Web design')} · {new URL(c.url).hostname.replace('www.', '')}
          </small>
          <h2>
            {fashion
              ? t('La misma vidriera', 'A familiar storefront')
              : t('¿Por dónde empiezo?', 'Where do I start?')}
            {fashion && <i>.</i>}
          </h2>
          <p>
            {fashion
              ? t(
                  'En la portada, el modelo lanza el paquete al aire. Es el mismo gesto de regalar que aparece en el feed, ahora en un encuadre horizontal. El producto comparte espacio con el mensaje de la campaña.',
                  'On the homepage, a model tosses a parcel into the air. The gift motif from the feed now plays out in a wide frame, with room for the campaign message.',
                )
              : index === 0
                ? t(
                    '¿Cuánto dura una carga? ¿Limpia las paredes? ¿Cómo esquiva obstáculos? La portada reúne las respuestas al lado de la foto y da acceso a la ficha del robot.',
                    'The homepage pairs the robot with three details to help visitors decide whether to take a closer look. A button leads to the product page.',
                  )
                : t(
                    'Para quien busca otra cosa, el catálogo agrupa las familias por nombre y foto. Se puede reconocer un envase o ir directo a la categoría de robots.',
                    'The catalogue groups product families by name and photo. Shoppers can recognise familiar packaging or head straight to the robot category.',
                  )}
          </p>
          {!fashion && (
            <div className="bc-choice" role="group" aria-label={t('Vistas de la tienda', 'Store views')}>
              {[t('Portada', 'Home'), t('Categorías', 'Categories')].map((name, i) => (
                <button key={i} type="button" aria-pressed={index === i} onClick={() => choose(i)}>
                  {name}
                </button>
              ))}
            </div>
          )}
          <a className="bc-jump" href={c.url} {...external}>
            {t('Visitar la tienda', 'Visit the store')} {arrow}
          </a>
        </div>
        <figure>
          <div className="bc-browser">
            <img
              src={picture(c, index ? 'menu' : 'web')}
              alt={
                index
                  ? t(
                      'Categorías de Nataclor con cloro, líquidos y robots',
                      'Nataclor product categories for chlorine, liquids and robots',
                    )
                  : printAlt(c, en)
              }
              loading="lazy"
            />
          </div>
          <figcaption>
            {fashion
              ? t(
                  'Campaña de archivo. La promoción corresponde a la fecha de la captura.',
                  'Campaign archive. The offer shown applies to the date of capture.',
                )
              : t('Captura de la tienda de Nataclor.', 'Nataclor storefront capture.')}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export function CampaignPage({ id, en }) {
  const c = campaigns[id],
    t = say(en),
    next = id === 'story-devre' ? 'story-nataclor' : 'story-devre'
  return (
    <article className="bc-page" data-brand={c.id}>
      <Studio id={id} en={en} content={c} stage={Journey} />
      <Social c={c} en={en} />
      <Store c={c} en={en} />
      <div role="navigation" className="bc-next sp-bound" aria-label={t('Otros casos', 'More case studies')}>
        <a href={href('about', en) + '#marcas'}>← {t('Todas las marcas', 'All brands')}</a>
        <a href={href(next, en)}>
          <small>{t('Siguiente caso', 'Next case')}</small>
          {campaigns[next].name} {arrow}
        </a>
      </div>
    </article>
  )
}
