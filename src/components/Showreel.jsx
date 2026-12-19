import React from 'react'
import { Icon } from './Icon.jsx'
import { projects, Visual } from './Portfolio.jsx'

export function Showreel({ en }) {
  const t = (es, english) => (en ? english : es)
  return (
    <dialog id="show" aria-label="BL Marketing · Showreel">
      <div className="movie">
        <button type="button" className="x" data-close="" aria-label={t('Cerrar', 'Close')}>
          <Icon name="close" />
        </button>
        <div className="sequence">
          <section className="slide opener active">
            <img src="/assets/monograma.svg" alt="BL" width="141" height="95" />
            <b>{t('Proyectos destacados', 'Selected work')}</b>
          </section>
          {projects(en).map(({ id, name, tag }) => (
            <section key={id} className="slide">
              <Visual id={id} />
              <div className="cap">
                <strong>{name}</strong>
                <span>{tag}</span>
              </div>
            </section>
          ))}
          <section className="slide opener fin">
            <img src="/assets/bl.svg" alt="BL Marketing" width="416" height="107" />
            <b>{t('Argentina y México', 'Argentina and Mexico')}</b>
          </section>
        </div>
        <div className="player">
          <button id="toggleMovie" aria-label={t('Pausar', 'Pause')}>
            <Icon name="play" />
            <Icon name="pause" />
          </button>
          <input
            type="range"
            min="0"
            max="18"
            step=".01"
            id="seek"
            aria-label={t('Posición', 'Position')}
            defaultValue="0"
          />
          <span id="timer">00:00 / 00:18</span>
          <button id="music" aria-label={t('Sonido', 'Sound')} aria-pressed="false">
            <Icon name="sound" />
          </button>
        </div>
      </div>
    </dialog>
  )
}
