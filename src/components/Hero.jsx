import React from 'react'
import { Icon } from './Icon.jsx'
import { href } from '../pages/routes.js'

export function Hero({ en }) {
  const t = (es, english) => (en ? english : es)
  return (
    <section className="intro">
      <div className="sky" aria-hidden="true"></div>
      <div className="bounds opening">
        <div className="headline">
          <div className="eyebrow">
            <Icon name="orbit" />
            {t('Agencia de marketing digital', 'Digital marketing agency')}
          </div>
          <h1>
            <span className="line">
              <span>Marketing</span>
            </span>{' '}
            <span className="line">
              <span>
                {t('en órbita', 'in orbit')}
                <i>.</i>
              </span>
            </span>
          </h1>
          <p className="lead">
            {t('Desde ', 'From ')}<a className="bl-text-link" href={href('pilar', en)}>Pilar</a>
            {t(
              ', creamos contenido, campañas y sitios web para marcas de Argentina y México.',
              ', we create content, ads and websites for brands in Argentina and Mexico.',
            )}
          </p>
          <div className="actions">
            <a className="btn projectbtn" href={en ? '/en/portfolio/' : '/portafolio/'}>
              {t('Ver proyectos', 'View work')}
            </a>
            <button className="reel" data-reel="">
              <span className="playcircle">
                <Icon name="play" />
              </span>
              {t('Ver showreel', 'Showreel')}
            </button>
          </div>
        </div>
        <div className="universe">
          <div className="galaxy">
            <div className="halo" aria-hidden="true"></div>
            <div className="planet" aria-hidden="true">
              <div className="worldball"></div>
              <div className="hoop"></div>
            </div>
            <div className="sat" aria-hidden="true"></div>
            <div className="orbit" aria-hidden="true">
              <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
                <ellipse cx="500" cy="500" rx="499" ry="499" />
              </svg>
              <span className="sun"></span>
              <span className="pearl"></span>
            </div>
            <button
              type="button"
              className="pilot"
              aria-label={t(
                'Girar el astronauta. Arrastrá o usá las flechas.',
                'Turn the astronaut. Drag or use arrow keys.',
              )}
            >
              <img
                className="astro"
                src="/assets/orbit/0.webp"
                srcSet="/assets/orbit/hero-s.webp 685w, /assets/orbit/0.webp 1270w"
                sizes="(max-width: 740px) 86vw, 46vw"
                fetchPriority="high"
                width="1270"
                height="1270"
                alt={t(
                  'El astronauta de BL flota por encima de las nubes.',
                  'The BL astronaut floats above the clouds.',
                )}
                draggable="false"
              />
            </button>
            <div className="orbit near" aria-hidden="true">
              <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
                <path d="M1 500A499 499 0 0 0 999 500" />
              </svg>
              <span className="sun"></span>
              <span className="pearl"></span>
            </div>
          </div>
        </div>
        <div className="footline">
          <a className="explore" href="#agencia">
            <Icon name="mouse" />
            {t('Deslizá para explorar', 'Scroll to explore')}
          </a>
          <button id="journey" type="button" hidden>
            <span className="launch">
              <Icon name="play" />
            </span>
            {t('Ver recorrido 3D', 'Play 3D tour')}
          </button>
          <div className="flight-tools">
            <button
              id="motion"
              type="button"
              role="switch"
              aria-checked="true"
              hidden
              aria-label={t('Vuelo del astronauta al hacer scroll', 'Astronaut flight on scroll')}
            >
              <span className="control-dot" aria-hidden="true"></span>
              <span>{t('Vuelo', 'Flight')}</span>
            </button>
            <button id="audio" aria-label={t('Sonido', 'Sound')} aria-pressed="false">
              <Icon name="sound" />
              <span>
                {t('Sonido', 'Sound')} <b>Off</b>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Stage({ en }) {
  const t = (es, english) => (en ? english : es)
  return (
    <>

      <div id="transport" hidden role="group" aria-label={t('Recorrido 3D', '3D tour')}>
        <button id="hold" type="button">
          <Icon name="pause" />
          <Icon name="play" />
          <span>{t('Pausar', 'Pause')}</span>
        </button>
        <span className="journey-range" aria-hidden="true"></span>
        <button id="finish" type="button" aria-label={t('Salir del recorrido', 'Exit tour')}>
          <Icon name="close" />
        </button>
      </div>
    </>
  )
}
