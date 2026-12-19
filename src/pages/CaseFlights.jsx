import React from 'react'
import { Cut } from './Prints.jsx'
import './caseFlights.css'

function TeaTable({ story, step, children }) {
  const [, title, body] = story[step]
  return (
    <div className="cf-frame cf-tea">
      <div className="cf-linen" aria-hidden="true" />
      <div className="cf-place" aria-hidden="true">
        {['cake', 'desserts', 'brunch'].map((name, i) => (
          <div key={name} className={'cf-dish cf-' + name} style={{ '--slot': i }} data-focus={step === i}>
            <div>
              <Cut name={name} />
            </div>
          </div>
        ))}
        {[0, 1, 2].map((i) => (
          <svg key={i} className="cf-daisy" viewBox="-50 -50 100 100">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                transform={'rotate(' + a + ')'}
                cx="0"
                cy="-24"
                rx="14"
                ry="23"
                fill="#fffdf1"
              />
            ))}
            <circle r="13" fill="#ffb12e" />
          </svg>
        ))}
      </div>
      <h2 key={title}>{title}</h2>
      <p key={body}>{body}</p>
      {children}
    </div>
  )
}

function SushiTrain({ story, step, children }) {
  const [, title, body] = story[step]
  return (
    <div className="cf-frame cf-sushi">
      <div className="cf-bill" key={title}>
        <span aria-hidden="true">0{step + 1}</span>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <div className="cf-track" aria-hidden="true">
        <div className="cf-slats" />
        {['box', 'roll', 'type'].map((name, i) => (
          <div key={name} className={'cf-tray cf-' + name} style={{ '--slot': i }}>
            <Cut name={name} />
          </div>
        ))}
        <div className="cf-stick" />
      </div>
      {children}
    </div>
  )
}

function Drapery({ story, step, children }) {
  const [label, title, body] = story[step]
  return (
    <div className="cf-frame cf-velvet">
      <div className="cf-curtain" aria-hidden="true" />
      <div className="cf-alcove" aria-hidden="true">
        <Cut name="room" />
      </div>
      <div className="cf-colonnade" aria-hidden="true">
        {['sofa', 'curtain', 'cloth'].map((name, i) => (
          <div key={name} style={{ '--slot': i }}>
            <Cut name={name} />
          </div>
        ))}
      </div>
      <div className="cf-sample" aria-hidden="true">
        <Cut name="quote" />
      </div>
      <div className="cf-editorial" key={title}>
        <span>{label}</span>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      {children}
    </div>
  )
}

// The dotted path uses the same two turns and climb as the pilot in CSS.
const route = Array.from({ length: 161 }, (_, n) => {
  const p = n / 160
  const turn = (i) => Math.min(1, Math.max(0, (3 * p - i + 0.32) / 0.64))
  const x = 500 - 265 * Math.cos(Math.PI * (turn(1) + turn(2)))
  return [x.toFixed(2), 760 - 540 * p].join(',')
}).join(' ')

function Japan({ story, step, children }) {
  const [label, title, body] = story[step]
  return (
    <div className="cf-frame cf-japan">
      <div className="cf-contours" aria-hidden="true" />
      <div className="cf-chart">
        <svg className="cf-route" aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <polyline points={route} vectorEffect="non-scaling-stroke" />
          <polyline points={route} vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="cf-hinomaru" aria-hidden="true" />
        {[0, 1, 2].map((i) => (
          <div key={i} className={'cf-mail cf-stop-' + i} style={{ '--slot': i }} aria-hidden="true">
            <Cut name={['kyoto', 'fuji', 'gates'][i]} />
            {i === 1 && (
              <div className="cf-cal">
                <Cut name="dates" />
                <Cut name="length" />
              </div>
            )}
            {i === 2 && (
              <div className="cf-time">
                <Cut name="seasons" />
              </div>
            )}
            <svg className="cf-seal" viewBox="0 0 160 106" stroke="currentColor" fill="none" strokeWidth="3">
              <circle cx="50" cy="53" r="48" />
              <circle cx="50" cy="53" r="41" />
              <circle cx="65" cy="36" r="8" fill="currentColor" />
              <path d="M17 68L42 34H50L80 68ZM30 50L39 46L45 52L51 45L62 48M29 75H64" />
              {[40, 52, 64].map((y) => (
                <path key={y} d={'M87 ' + y + 'q17 -10 34 0t34 0'} />
              ))}
            </svg>
          </div>
        ))}
        {children}
      </div>
      <div className="cf-log" key={title}>
        <div>
          <span>{label}</span>
          <h2>{title}</h2>
        </div>
        <p>{body}</p>
      </div>
    </div>
  )
}

const routes = { cho: TeaTable, gao: SushiTrain, vel: Drapery, rut: Japan }

export function CaseFlights({ id, en, story, step, children }) {
  const Route = routes[id]
  return (
    <Route en={en} story={story} step={step}>
      {children}
    </Route>
  )
}
