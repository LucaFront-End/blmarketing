import React, { useState, useRef, useEffect } from 'react'
import { Icon } from '../components/Icon.jsx'
import { Shot } from './Shot.jsx'
import { label, intro, href } from './routes.js'
import gaori from '../reels/gaori.mp4?url'
import './craft.css'

function Take({ en }) {
  const [playing, setPlaying] = useState(false)
  const manual = useRef(null)
  const toggle = () => {
    const video = media.current
    manual.current = video.paused
    if (video.paused) video.play().catch(() => setPlaying(false))
    else video.pause()
  }
  const media = useRef(null)
  useEffect(() => {
    const video = media.current
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const run = () => {
      if (visible && (manual.current ?? !reduced.matches) && !document.hidden) video.play().catch(() => {})
      else video.pause()
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        run()
      },
      { threshold: 0.1 },
    )
    observer.observe(video)
    document.addEventListener('visibilitychange', run)
    reduced.addEventListener('change', run)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', run)
      reduced.removeEventListener('change', run)
      video.pause()
    }
  }, [])

  return (
    <div className="cin-movie">
      <Shot name="roll" />
      <video
        muted
        loop
        playsInline
        preload="none"
        ref={media}
        src={gaori}
        aria-label="Gaori Sushi"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <b>REC</b>
      <button
        aria-label={playing ? (en ? 'Pause reel' : 'Pausar reel') : en ? 'Play reel' : 'Reproducir reel'}
        type="button"
        onClick={toggle}
      >
        <Icon name={playing ? 'pause' : 'play'} />
      </button>
    </div>
  )
}

function Film({ id, en, step, children }) {
  const t = (es, eng) => (en ? eng : es)
  return (
    <div className="cin-set">
      <div className="cin-sprockets" aria-hidden="true">
        {['cake', 'sushi', 'coffee', 'dessert', 'roll', 'sushi', 'toast', 'cake', 'coffee', 'roll'].map(
          (name, i) => (
            <div key={i}>
              <Shot name={name} />
            </div>
          ),
        )}
      </div>
      <h1>
        {label(id, en)}
        <i>.</i>
      </h1>
      <div className="cin-frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <Take en={en} />
      <div className="cin-take" aria-hidden="true">
        {Array.from({ length: 87 }, (_, n) => (
          <i key={n} style={{ height: 22 + 74 * Math.abs(Math.cos(n * 0.24) * Math.sin(n * 14)) + '%' }} />
        ))}
      </div>
      <div className="cin-scene" key={step}>
        {step === 0 ? (
          <>
            <p>{intro(id, en)}</p>
            <a href="#explorar">{t('Ver los reels', 'Watch the reels')}</a>
          </>
        ) : step === 1 ? (
          <>
            <h2>
              {t('Un plano para cada sabor', 'A shot for every flavour')}
              <i>.</i>
            </h2>
            <p>
              {t(
                'En Gaori abrimos la caja en cámara. En un solo plano se entiende el tamaño del pedido y qué trae el combinado.',
                'At Gaori we open the box on camera. A single wide shot shows what’s included and the size of the order.',
              )}
            </p>
          </>
        ) : (
          <>
            <h2>
              {t('El corte final', 'The final cut')}
              <i>.</i>
            </h2>
            <p>
              {t(
                'Montamos el reel en vertical. Mirá dónde aparece la oferta y cuánto espacio queda para ver las piezas.',
                'We edit the reel vertically. Watch where the offer appears and how much space it leaves for the sushi.',
              )}
            </p>
            <a href={href('gao', en)}>{t('Ver el caso Gaori', 'See the Gaori case')}</a>
          </>
        )}
      </div>
      <div className="cin-iris" aria-hidden="true" />
      {children}
    </div>
  )
}

function Social({ en, id, step, children }) {
  const [pick, select] = useState(null)
  const t = (es, eng) => (en ? eng : es)
  const picks = [t('Dulce', 'Sweet'), t('Salado', 'Savoury')]
  return (
    <div className="sf-feed">
      <h1>
        {t('Redes', 'Social')}{' '}
        <span>
          {t('sociales', 'media')}
          <i>.</i>
        </span>
      </h1>
      <div className="sf-stream" aria-hidden="true">
        {['table', 'dessert', 'toast', 'cake', 'coffee', 'roll'].map((name, i) => (
          <div key={name} className={'sf-tile sf-p' + i}>
            <Shot name={name} />
          </div>
        ))}
      </div>
      <div className="sf-begin">
        <p>{intro(id, en)}</p>
      </div>
      <div className="sf-post">
        <div className="sf-post-image">
          <Shot name={pick === 1 ? 'toast' : pick === 0 ? 'cake' : 'dessert'} />
          <span />
          <span />
          <span />
        </div>
        <div className="sf-poll">
          <b>{t('¿Dulce o salado?', 'Sweet or savoury?')}</b>
          <div>
            {picks.map((option, i) => (
              <button
                key={option}
                type="button"
                aria-pressed={pick === i}
                onClick={() => select(i)}
                tabIndex={step === 2 ? 0 : -1}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="sf-question" aria-hidden={step !== 1}>
        <h2>{t('¿Qué pedimos para dos?', 'Enough for two?')}</h2>
        <p>
          {t(
            'Elegimos una pregunta del mostrador y la convertimos en un carrusel con opciones para compartir.',
            'We turn a question at the counter into a carousel of dishes made for sharing.',
          )}
        </p>
      </div>
      <div className="sf-reply" aria-hidden={step !== 2}>
        <h2>
          {t('Elegí el próximo reel', 'Choose the next reel')}
          <i>.</i>
        </h2>
        <p aria-live="polite">
          {pick === null
            ? t(
                'Probá la encuesta. Tu respuesta cambia lo que filmaríamos en la cafetería.',
                'Try the poll. Your choice changes what we’d shoot at the café.',
              )
            : pick === 0
              ? t(
                  'Abrimos con la primera cucharada y cerramos con dos cafés y la torta para compartir.',
                  'Start with the first spoonful and finish with two coffees and cake to share.',
                )
              : t(
                  'Mostramos el corte de la tostada y terminamos con el brunch completo visto desde arriba.',
                  'Open with a cut through the toast, then show the whole brunch from overhead.',
                )}
        </p>
        <a href="#explorar" tabIndex={step === 2 ? 0 : -1}>
          {t('Armar la semana', 'Plan the week')}
        </a>
      </div>
      {children}
    </div>
  )
}

function Web({ id, en, step, children }) {
  const t = (es, eng) => (en ? eng : es)
  const [asia, setAsia] = useState(false)
  return (
    <div className="wf-drawing">
      <div className="wf-grid" aria-hidden="true" />
      <div className="wf-frame">
        <div className="wf-toolbar">
          <i />
          <i />
          <i />
          <b>{step === 0 ? 'BL Marketing' : asia ? 'RutaXAsia' : 'Velvet Interiores'}</b>
          <Icon name="world" />
        </div>
        <div className="wf-screen">
          <div className="wf-start">
            <h1>
              {label(id, en)}
              <i>.</i>
            </h1>
            <p>{intro(id, en)}</p>
            <a tabIndex={step === 0 ? 0 : -1} href="#explorar">
              {t('Probar el diseño', 'Try the design')}
            </a>
          </div>
          <div className="wf-guide" aria-hidden="true">
            <span />
            <i />
            <i />
            <i />
          </div>
          <div className="wf-wipe">
            <img
              src={asia ? '/assets/ruta.jpg' : '/assets/velvet.jpg'}
              alt={asia ? 'RutaXAsia' : 'Velvet Interiores'}
            />
          </div>
          <div className="wf-responsive">
            <div>
              <Shot name={asia ? 'japan' : 'chair'} />
            </div>
            <b>{asia ? 'RutaXAsia' : 'Velvet Interiores'}</b>
            <a tabIndex={step === 2 ? 0 : -1} href={href(asia ? 'rut' : 'vel', en)}>
              {t('Ver proyecto', 'View project')}
            </a>
          </div>
        </div>
      </div>
      <svg className="wf-pointer" viewBox="0 0 66 78" aria-hidden="true">
        <path
          d="M4 6Q3 2 7 4L59 47Q63 51 58 51L36 51L23 72Q20 76 19 71Z"
          fill="#fc8153"
          stroke="white"
          strokeWidth="4"
        />
      </svg>
      <div className="wf-result" aria-hidden={step === 0}>
        <h2>
          {step === 1
            ? t('De boceto a sitio', 'From sketch to site')
            : t('Al alcance del pulgar', 'Within thumb’s reach')}
          <i>.</i>
        </h2>
        <p>
          {step === 1
            ? t(
                'Probá los dos proyectos. La primera imagen tiene que responder a lo que vino a buscar tu cliente.',
                'Try both designs. The first image should answer the visitor’s main question.',
              )
            : t(
                'En móvil, el proyecto y la acción principal tienen que entrar en la misma pantalla.',
                'On mobile, the project and its main action should fit on the same screen.',
              )}
        </p>
        <button tabIndex={step === 0 ? -1 : 0} type="button" onClick={() => setAsia(!asia)}>
          {t('Ver ', 'Show ')}
          {asia ? 'Velvet Interiores' : 'RutaXAsia'}
        </button>
      </div>
      {children}
    </div>
  )
}
export function CraftFlights(props) {
  if (props.id === 'film') return <Film {...props} />
  if (props.id === 'social') return <Social {...props} />
  return <Web {...props} />
}
