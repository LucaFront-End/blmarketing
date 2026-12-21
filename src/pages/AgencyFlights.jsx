import React from 'react'
import { Shot } from './Shot.jsx'
import { href, label } from './routes.js'
import { clients, logoURL, badgeStyle, caseLabel } from '../components/clients.js'
import './agency.css'

// The actual service descriptions move past the lens, without tabs or scene swaps.
function Campaign({ en, story, children }) {
  const next = ['film', 'meta', 'web']
  return (
    <div className="ag-road">
      <svg className="ag-path" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 690 135 C 700 290 280 300 280 500 S 710 670 710 874" />
        <path d="M 690 135 C 700 290 280 300 280 500 S 710 670 710 874" pathLength="1" />
      </svg>
      {story.map(([kicker, name, desc], i) => (
        <section key={kicker}>
          <div className="ag-words">
            <b>{kicker}</b>
            <h2>
              {name}
              <i>.</i>
            </h2>
            <p>{desc}</p>
            <a href={href(next[i], en)}>{label(next[i], en)}</a>
          </div>
          <div className="ag-plate">
            <Shot name={['toast', 'coffee', 'dessert'][i]} />
            <b>{(en ? ['12 PM', 'Nearby', 'Table for two'] : ['12 h', 'En tu zona', 'Mesa para dos'])[i]}</b>
          </div>
        </section>
      ))}
      {children}
    </div>
  )
}
function BrandWorld({ children, en, step }) {
  return (
    <div className="ag-cosmos">
      <div className="ag-num" aria-hidden="true">
        +200
      </div>
      <div className="ag-rim" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="ag-brands">
        {clients.map((client, i) => (
          <a
            key={client.file}
            href={href(client.page, en)}
            tabIndex={step === 0 ? -1 : undefined}
            aria-label={caseLabel(client, en)}
            style={{
              '--j': i,
              '--column': i % 4,
              '--row': Math.floor(i / 4),
              '--outer': Number(i % 4 === 0 || i % 4 === 3),
              background: client.base,
            }}
          >
            <img src={logoURL(client)} alt={client.name} style={badgeStyle(client)} />
          </a>
        ))}
      </div>
      <h2>
        <span className="sr">+200 </span>
        {en ? 'Brands in our orbit' : 'Marcas en nuestra órbita'}
        <i>.</i>
      </h2>
      <div className="ag-final">
        <h3>{en ? 'Two countries. One team.' : 'Dos países. Un equipo.'}</h3>
        <p>
          {en
            ? 'We film in Pilar, San Miguel and Zona Norte. In Mexico, we direct your team remotely.'
            : 'Filmamos en Pilar, San Miguel y Zona Norte. En México dirigimos los rodajes a distancia.'}
        </p>
        <a href="#explorar">{en ? 'See how we work' : 'Conocé cómo trabajamos'}</a>
      </div>
      {children}
    </div>
  )
}

function Pair({ en, children }) {
  return (
    <div className="ag-pair">
      <div className="ag-split">
        <div className="ag-half">
          <a href={href('cho', en)}>Cholita Café</a>
          <div>
            <Shot name="cake" />
          </div>
          <b>{en ? 'Soft light' : 'Luz suave'}</b>
        </div>
        <div className="ag-half">
          <a href={href('gao', en)}>Gaori Sushi</a>
          <div>
            <Shot name="roll" />
          </div>
          <b>{en ? 'High contrast' : 'Alto contraste'}</b>
        </div>
      </div>
      <h2>
        {en ? 'Two ways to frame a dish' : 'Dos maneras de mirar un plato'}
        <i>.</i>
      </h2>
      <a className="ag-exit" href="#explorar">
        {en ? 'See all work' : 'Ver todos los proyectos'}
      </a>
      {children}
    </div>
  )
}

export function AgencyFlights(props) {
  if (props.id === 'services') return <Campaign {...props} />
  if (props.id === 'work') return <Pair {...props} />
  return <BrandWorld {...props} />
}
