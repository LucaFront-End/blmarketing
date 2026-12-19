import React from 'react'
import { Instruments } from './Instruments.jsx'
import './signalFlights.css'

function Street() {
  const roofs = [94, 153, 104, 182, 114, 140, 88, 124, 113, 168, 126, 97, 148, 188, 122, 92, 146, 178]
  return (
    <div className="sig-city" aria-hidden="true">
      <div className="sig-night" />
      <div className="sig-sun" />
      <svg viewBox="0 0 1200 270" className="sig-horizon" preserveAspectRatio="xMidYMax slice">
        <defs>
          <pattern id="sig-glass" width="16" height="19" patternUnits="userSpaceOnUse">
            <path d="M0 0h8v10H0Z" fill="#ffdc85" />
          </pattern>
          <g id="sig-lamp" strokeWidth="6" stroke="#173556" fill="none">
            <path d="M-4 0V-115q0-14 18-14h15" />
            <path d="M19-129h27" strokeWidth="10" strokeLinecap="round" />
            <path className="sig-lit" d="M30-123-17 0H112L40-123" stroke="none" fill="#ffcf75" />
          </g>
        </defs>
        <g className="sig-skyline">
          {roofs.map((h, i) => (
            <g key={i} transform={`translate(${76 * i - 69} ${270 - h})`}>
              <rect width="80" height={h} fill={['#345477', '#213f61', '#295072'][i % 3]} />
              {i % 3 === 0 && (
                <path d="M14 0V-16H54V0M29-16V-35" fill="#345477" stroke="#345477" strokeWidth="4" />
              )}
              <rect x="10" y="12" width="55" height={h - 24} fill="url(#sig-glass)" className="sig-lit" />
            </g>
          ))}
        </g>
        <path fill="#173556" d="M0 239H1200V270H0ZM0 184H95V197H174V255H0ZM1014 253V163H1113V194H1200V258Z" />
        <path d="M0 197H97M1020 185H1104" stroke="#ef9d84" strokeWidth="7" />
        <use href="#sig-lamp" x="226" y="247" />
        <use href="#sig-lamp" x="938" y="247" />
      </svg>
      <svg
        className="sig-rider"
        viewBox="0 0 126 100"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g stroke="#e4faff" strokeWidth="4">
          <circle cx="25" cy="72" r="21" />
          <circle cx="100" cy="72" r="21" />
          <path d="M25 72 48 42H89L60 72H25M60 72 39 35M100 72 82 29H96" stroke="#ffae59" />
        </g>
        <path d="M48 37 71 13 91 32" stroke="#fb764c" strokeWidth="13" />
        <circle cx="80" cy="9" r="8" fill="#10283e" />
        <path d="M45 38 65 51 55 72" stroke="#10283e" strokeWidth="10" />
      </svg>
    </div>
  )
}

function Dusk({ en, story, step, children }) {
  const [query, copy] = (
    en
      ? [
          [
            'bike shop open now',
            'Someone has a flat at a quarter to seven. Can your workshop still take their bike?',
          ],
          [
            'urgent bike repairs',
            'Work back from closing time. Allow enough time for the trip to the shop and the repair.',
          ],
          [
            'bike repairs near me',
            'Check calls from your ads in the last hour. If riders keep arriving late, try stopping ads earlier.',
          ],
        ]
      : [
          [
            'bicicletería abierta ahora',
            'Son las siete menos cuarto y alguien pinchó una rueda. ¿Todavía podés recibir otra bici en el taller?',
          ],
          [
            'arreglo urgente de bicis',
            'Descontá del horario de cierre lo que lleva el viaje al taller y la reparación. Ahí conviene pausar el anuncio.',
          ],
          [
            'arreglar bici cerca de mí',
            'Revisá las llamadas de la última hora. Si los ciclistas llegan después del cierre, probá pausar la campaña antes.',
          ],
        ]
  )[step]
  return (
    <div className="sig-scene sig-dusk">
      <Street />
      <div className="sig-query">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3">
          <circle cx="13" cy="13" r="10" />
          <path d="M20 20 30 30" />
        </svg>
        <span key={step} className="sig-enter">
          {query}
        </span>
      </div>
      <Instruments id="google" />
      {children}
      <div className="sig-curb">
        <div className="sig-enter" key={step}>
          <h2>{story[step][1]}</h2>
          <p>{copy}</p>
        </div>
      </div>
    </div>
  )
}

function Salsa({ step, story, en, children }) {
  const [kind, headline, copy] = (
    en
      ? [
          [
            'Salsa for beginners',
            story[0][1],
            'Look at the messages your dance school gets. Do people stop replying after this question?',
          ],
          ['Sample ad', 'Come solo!', 'Join our beginner salsa class. We switch partners after every song.'],
          [
            'First class',
            'Which ad brought you in?',
            'Ask new dancers at check-in. Compare the ads by how many people came to dance.',
          ],
        ]
      : [
          [
            'Salsa para principiantes',
            story[0][1],
            'Revisá los mensajes de tu escuela. ¿Cuántas conversaciones terminan con esta pregunta?',
          ],
          [
            'Anuncio de ejemplo',
            '¡Vení sin pareja!',
            'Sumate a la clase de salsa para principiantes. Cambiamos de pareja en cada canción.',
          ],
          [
            'Primera clase',
            '¿Qué anuncio te trajo?',
            'Preguntales a los alumnos nuevos. Después compará cuánta gente vino a bailar por cada anuncio.',
          ],
        ]
  )[step]
  return (
    <div className="sig-scene sig-salsa">
      <div className="sig-lights" aria-hidden="true" />
      <div className="sig-beams" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} style={{ '--n': i }} />
        ))}
      </div>
      <div className="sig-floor" aria-hidden="true" />
      <div className="sig-music" aria-hidden="true">
        {['♫', '♪', '✦', '♫', '✦', '♪'].map((note, i) => (
          <span key={i} style={{ '--n': i }}>
            {note}
          </span>
        ))}
      </div>
      <Instruments id="meta" />
      {children}
      <div className="sig-boxoffice">
        <div key={step} className="sig-print">
          <div>
            <strong>{kind}</strong>
            <h2>{headline}</h2>
          </div>
          <p>{copy}</p>
        </div>
      </div>
    </div>
  )
}

function Scan({ en, story, step, children }) {
  const [tag, title, copy] = (
    en
      ? [
          [
            'Outdoor wedding',
            story[0][1],
            'If it rains, can everyone move inside? The couple needs an answer before booking a tour.',
          ],
          [
            'The floor plan',
            'Count the seats',
            'Check the layout with the dance floor in place. How many tables fit under the roof?',
          ],
          [
            'Sample answer',
            '36 seats indoors',
            'Six tables of six leave the dance floor clear. Check that the AI answer matches the venue’s floor plan.',
          ],
        ]
      : [
          [
            'Boda al aire libre',
            story[0][1],
            '¿Entran todos bajo techo? Una pareja que busca dónde casarse necesita saberlo antes de visitar el salón.',
          ],
          [
            'Plano del salón',
            'Contá las sillas',
            'Revisá la distribución con la pista de baile armada. ¿Cuántas mesas entran bajo techo?',
          ],
          [
            'Ejemplo de respuesta',
            '36 lugares bajo techo',
            'Seis mesas de seis dejan la pista libre. Verificá que la respuesta de la IA coincida con el plano del salón.',
          ],
        ]
  )[step]
  return (
    <div className="sig-scene sig-scan">
      <div className="sig-survey" aria-hidden="true">
        <Instruments id="seo" />
        <div className="sig-shadow" />
        <div className="sig-rain" />
        <div className="sig-laser" />
        <div className="sig-crosshair">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      {children}
      <div className="sig-annotation">
        <div key={step} className="sig-enter">
          <strong>{tag}</strong>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
      </div>
    </div>
  )
}

function Letter({ en, step, children }) {
  return (
    <div className="sig-scene sig-mail">
      <div className="sig-postmark" aria-hidden="true">
        <svg viewBox="0 0 180 112" fill="none" stroke="currentColor" strokeWidth="3">
          <circle cx="56" cy="56" r="52" />
          <circle cx="56" cy="56" r="41" />
          <path d="M36 43 73 43 73 69 36 69ZM37 44 55 56 72 44" />
          {[0, 12, 24].map((y) => (
            <path key={y} transform={`translate(0 ${y})`} d="M84 44q15-9 30 0t30 0 30 0" />
          ))}
        </svg>
      </div>
      <div className="sig-envelope" aria-hidden={step === 2}>
        <div className="sig-back" />
        <div className="sig-note">
          <strong>{en ? 'Sample message' : 'Mensaje de ejemplo'}</strong>
          <h2>{en ? 'Hi BL!' : '¡Hola, BL!'}</h2>
          <p>
            {en
              ? 'Our pottery studio opens in Palermo in May.'
              : 'En mayo abrimos un taller de cerámica en Palermo.'}
          </p>
          <p>
            {en ? 'Can you help us fill the morning class?' : '¿Nos ayudan a llenar el turno de la mañana?'}
          </p>
        </div>
        <div className="sig-front" />
        <div className="sig-flap" />
      </div>
      <div className="sig-glider" aria-hidden="true">
        <svg viewBox="0 0 360 280">
          <path d="M10 124 351 15 135 179Z" fill="#fffefa" />
          <path d="M135 179 351 15 158 266Z" fill="#dc774e" />
          <path d="M158 266 177 197 351 15Z" fill="#a74740" />
          <path d="M160 183 351 15 283 248Z" fill="#ffdeb3" />
        </svg>
      </div>
      {children}
      {step === 2 && (
        <div className="sig-sent sig-enter">
          <h2>{en ? 'What’s on your mind?' : '¿Qué tenés en mente?'}</h2>
          <p>
            {en
              ? 'Tell us what you’re planning and when you’d like to start.'
              : 'Contanos qué querés hacer y cuándo te gustaría empezar.'}
          </p>
        </div>
      )}
      <a className="sig-write" href="#consulta">
        {en ? 'Write my message' : 'Armar mi mensaje'} <span aria-hidden="true">↑</span>
      </a>
    </div>
  )
}

const scenes = { google: Dusk, meta: Salsa, seo: Scan, contact: Letter }

export function SignalFlights({ id, en, story, step, children }) {
  const Scene = scenes[id]
  return (
    <Scene en={en} story={story} step={step}>
      {children}
    </Scene>
  )
}
