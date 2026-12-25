import React, { useEffect, useRef, useState } from 'react'
import { Studio } from './Studio.jsx'
import { Icon } from '../components/Icon.jsx'
import { href, label, enquiryHref } from './routes.js'
import { north } from './northData.js'
import { localAreas, localIDs } from './localAreas.js'
import { LocalOrbit } from './LocalOrbit.jsx'
import { Seats, Freight, Pickup } from './LocalNumbers.jsx'
import { activities } from './LocalActivities.jsx'
import { ToolNote } from './ToolNote.jsx'
import { LocalOutcome } from './LocalOutcome.jsx'
import './fields.css'
import './north.css'

// The artwork uses the same scroll clock as the pilot. No extra render loop.
function Place({ id, step }) {
  return (
    <div className="field-visuals nt-art" aria-hidden="true">
      <LocalOrbit id={id} step={step} />
      {id === 'nordelta' && (
        <>
          <div className="nt-plan">
            <svg viewBox="0 0 460 460" fill="none" stroke="currentColor" strokeWidth="2">
              <path
                d="M79 184V70h302v81m0 57v182H79V240M79 264h87V70m0 230v90m0-78h128m43 0h44M256 70v75h125"
                strokeWidth="7"
              />
              <path d="M79 184a56 56 0 0 1 56 56H79m302-88a56 56 0 0 0-56 56h56m-87 104v44a44 44 0 0 0 44-44" />
              <path
                d="M79 45h302M79 34v22m302-22v22M56 70v320M45 70h22m-22 320h22"
                strokeDasharray="4 3"
              />
              <g className="nt-sofa" strokeWidth="3">
                <rect x="192" y="327" width="85" height="45" rx="10" />
                <path d="M205 327v30h59v-30m-30 30v-30" />
              </g>
            </svg>
          </div>
          <div className="nt-fan">
            <b />
            <b />
            <b />
          </div>
        </>
      )}
      {id === 'zonaNorte' && (
        <>
          <div className="fd-globe" />
          <div className="fd-track"><b /><b /></div>
          <svg className="nt-orbit" viewBox="0 0 500 500" fill="none" stroke="currentColor">
            <path id="nt-route" d="M48 284C-30 58 385 7 445 164S294 482 117 402Q66 378 48 284Z" pathLength="1" />
            <use href="#nt-route" strokeWidth="3" strokeDasharray="1" strokeDashoffset="calc(1 - var(--flight))" />
            {[[48,284],[97,113],[289,61],[445,164],[383,346],[117,402]].map(([cx,cy]) =>
              <circle key={cx} cx={cx} cy={cy} r="9" fill="white" strokeWidth="4" />
            )}
          </svg>
        </>
      )}
      {id === 'escobar' && (
        <>
          <div className="nt-flower">
            {Array.from({ length: 12 }, (_, i) => (
              <b key={i} style={{ '--nt-i': i }} />
            ))}
          </div>
          <div className="nt-leaves">
            <b />
            <b />
          </div>
        </>
      )}
      {id === 'tigre' && (
        <svg viewBox="0 0 500 500" className="nt-delta" fill="none" strokeLinecap="round">
          <circle cx="250" cy="250" r="206" fill="#cbebfc" />
          <g className="nt-sun">
            <circle cx="373" cy="94" r="47" fill="#ffb76e" />
            <circle cx="373" cy="94" r="56" stroke="#ffa767" />
          </g>
          <g stroke="#fff" strokeWidth="3">
            <path d="M328 59q-111 28-140 104T35 259m28-103q85-19 121 15m70-123q-18 55-66 64" />
            <path d="M421 146q-116 57-109 150T157 432m248-39q-25-77-95-103m-28 162q8-71-47-58m84-93 138-68" />
          </g>
          <path
            d="M30 382C134 430 107 275 238 281S322 82 470 144"
            stroke="#699ac8"
            strokeDasharray="3 8"
            strokeWidth="2"
          />
          <path
            className="nt-trace"
            d="M30 382C134 430 107 275 238 281S322 82 470 144"
            pathLength="1"
            stroke="#215d90"
            strokeWidth="4"
          />
          <circle cx="30" cy="382" r="10" fill="#215d90" />
          <circle cx="470" cy="144" r="10" fill="#215d90" />
          <g className="nt-boat">
            <path d="M325 391h83l-25 20h-39z" fill="#153e59" />
            <path d="M369 383v-57l-37 57z" fill="#fff" />
            <path d="M376 345v38h24z" fill="#fe955b" />
          </g>
        </svg>
      )}
      {id === 'sanIsidro' && (
        <>
          <div className="nt-clock">
            <svg viewBox="0 0 400 400">
              <circle
                cx="200"
                cy="200"
                r="182"
                fill="none"
                stroke="currentColor"
                strokeWidth="15"
                pathLength="60"
                strokeDasharray=".14 .86"
              />
              <circle
                cx="200"
                cy="200"
                r="177"
                fill="none"
                stroke="currentColor"
                strokeWidth="27"
                pathLength="12"
                strokeDasharray=".04 .96"
              />
              <path
                className="nt-hand"
                d="M200 200V26"
                stroke="#7760b9"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="nt-time">
            <Icon name="schedule" />
            {['09:30', '12:00', '16:30'][step]}
          </div>
        </>
      )}
      <svg className="fd-stars" viewBox="0 0 500 500">
        <path d="M70 73q0 22 22 22-22 0-22 22 0-22-22-22 22 0 22-22m379 229q0 14 14 14-14 0-14 14 0-14-14-14 14 0 14-14" />
      </svg>
    </div>
  )
}

function NorthStage({ id, en, children, step, story, onSelect }) {
  const data = north[id]
  const flight = useRef(null)
  useEffect(() => {
    const node = flight.current
    const studio = node.closest('.studio')
    const words = node.querySelector('.field-words')
    const controls = node.querySelector('.field-controls')
    const fit = () => {
      if (studio.classList.contains('field-tall')) return
      const head = document.querySelector('.bl-nav')?.offsetHeight || 80
      const height = Math.max(...Array.from(words.children, (item) => item.scrollHeight))
      const stacked = innerWidth <= 740 || innerWidth / innerHeight <= 0.9
      const shortLandscape = innerHeight <= 620 && innerWidth / innerHeight >= 1.2
      const available =
        stacked && !shortLandscape
          ? words.clientHeight
          : Math.min(controls.offsetTop - words.offsetTop, words.offsetTop - head) * 2 - 12
      if (height > available) studio.classList.add('field-tall')
    }
    const resize = () => {
      studio.classList.remove('field-tall')
      fit()
    }
    const observer = new ResizeObserver(fit)
    Array.from(words.children).forEach((node) => observer.observe(node))
    window.addEventListener('resize', resize)
    fit()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])
  function jump(i) {
    const root = flight.current.closest('.studio')
    const span = root.offsetHeight - root.firstElementChild.offsetHeight
    if (span <= 1) return onSelect(i)
    const top = scrollY + root.getBoundingClientRect().top + (i ? (span * (i + 0.46)) / 3 : 0)
    window.scrollTo({
      top,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  return (
    <div className="field-flight" ref={flight}>
      <div className="fd-world" aria-hidden="true" />
      <Place id={id} step={step} />
      {children}
      <div className="field-words">
        {story.map(([tag, title, lead], i) => {
          const H = i ? 'h2' : 'h1'
          const active = step === i
          return (
            <div className="field-copy" key={tag} aria-hidden={!active} data-active={active}>
              <div className="fd-locator">
                <Icon name={data.icon} />
                {data.focus[+en]}
              </div>
              <H>
                {title}
                {!title.endsWith('?') && <i>.</i>}
              </H>
              <p>{lead}</p>
              <div className="fd-action">
                <a className="btn" href="#ejemplos" tabIndex={active ? 0 : -1}>
                  {data.example[+en]}
                </a>
                <a className="fd-anchor" href={enquiryHref(en, id)} tabIndex={active ? 0 : -1}>
                  {en ? 'Talk to BL' : 'Hablar con BL'}
                </a>
              </div>
            </div>
          )
        })}
      </div>
      <div
        className="field-controls"
        style={{ '--step': step }}
        role="group"
        aria-label={en ? 'Select a scene' : 'Elegí una escena'}
      >
        {story.map(([tag], i) => (
          <button type="button" key={tag} onClick={() => jump(i)} aria-pressed={step === i}>
            {tag}
          </button>
        ))}
        <div className="field-bar" aria-hidden="true" />
      </div>
    </div>
  )
}

function Options({ title, choices, value, set }) {
  return (
    <div className="nt-options" role="group" aria-label={title}>
      <b>{title}</b>
      {choices.map((v, i) => (
        <button type="button" key={v} aria-pressed={i === value} onClick={() => set(i)}>
          {v}
        </button>
      ))}
    </div>
  )
}

function Brief({ en }) {
  const [piece, choose] = useState(0)
  const [style, pick] = useState(0)
  const es = ['un sillón de 1,80 m', 'seis sillas de comedor', 'una cabecera de 1,60 m']
  const eng = ['a 1.8 m sofa', 'six dining chairs', 'a 1.6 m headboard']
  return (
    <div className="nt-tool">
      <Options
        title={en ? 'Furniture' : 'Pieza'}
        value={piece}
        set={choose}
        choices={en ? ['Sofa', 'Chairs', 'Headboard'] : ['Sillón', 'Sillas', 'Cabecera']}
      />
      <Options
        title={en ? 'Fabric' : 'Tela'}
        value={style}
        set={pick}
        choices={en ? ['Easy care', 'Fine texture'] : ['Fácil limpieza', 'Textura fina']}
      />
      <div className="nt-reply" aria-live="polite">
        <Icon name="chat" />
        <p>
          {en
            ? 'Hi, I’d like to reupholster ' +
              eng[piece] +
              ' in Nordelta. Can you bring ' +
              (style ? 'fine textured samples' : 'easy-care fabrics') +
              ' to my home?'
            : 'Hola, quiero retapizar ' +
              es[piece] +
              ' en Nordelta. ¿Me podrían traer muestras de ' +
              (style ? 'telas de textura fina' : 'telas fáciles de limpiar') +
              ' a casa?'}
        </p>
      </div>
    </div>
  )
}
function Reel({ en }) {
  const [long, set] = useState(0)
  const shots = long
    ? [
        ['00–04', 'Abrí con la maceta en un balcón.', 'Open on the pot on a balcony.'],
        [
          '04–12',
          'Acercá la cámara a la hoja y usá una mano como referencia.',
          'Move in on the leaf and use a hand for scale.',
        ],
        [
          '12–24',
          'Mostrá dos tamaños juntos y medí el diámetro de la maceta de 30 cm.',
          'Show two sizes together and measure the diameter of the 30 cm pot.',
        ],
        [
          '24–30',
          'Cerrá con las zonas de entrega y cómo consultar el stock.',
          'Close on delivery areas and how to check stock.',
        ],
      ]
    : [
        ['00–03', 'Abrí con una hoja junto a la mano.', 'Open with a leaf next to a hand.'],
        [
          '03–09',
          'Alejá la cámara y señalá los 30 cm de diámetro.',
          'Pull back and show the 30 cm diameter.',
        ],
        [
          '09–15',
          'Mostrá la planta en el balcón e invitá a consultar por retiro.',
          'Show the plant on a balcony and invite people to ask about collection.',
        ],
      ]
  return (
    <div className="nt-tool">
      <Options
        title={en ? 'Reel length' : 'Duración'}
        value={long}
        set={set}
        choices={['15 s', '30 s']}
      />
      <ol className="nt-script" aria-live="polite">
        {shots.map(([time, es, eng]) => (
          <li key={time}>
            <b>{time} s</b>
            <span>{en ? eng : es}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Boat({ en }) {
  const [count, set] = useState(2)
  const next = count > 3
  const caption = en ? 'Passengers' : 'Pasajeros'
  return (
    <div className="nt-tool">
      <div className="nt-passengers">
        <b>{caption}</b>
        <button
          type="button"
          aria-label={en ? 'One fewer passenger' : 'Quitar un pasajero'}
          disabled={count === 1}
          onClick={() => set(count - 1)}
        >
          −
        </button>
        <output aria-label={caption}>{count}</output>
        <button
          type="button"
          aria-label={en ? 'One more passenger' : 'Sumar un pasajero'}
          disabled={count === 8}
          onClick={() => set(count + 1)}
        >
          +
        </button>
      </div>
      <div className="nt-seats" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <b
            key={i}
            data-state={i < 5 ? 'booked' : next ? 'empty' : i < 5 + count ? 'group' : 'empty'}
          />
        ))}
      </div>
      <div className="nt-reply" aria-live="polite">
        <Icon name="schedule" />
        <p>
          {next
            ? en
              ? 'Only three seats left at 11 am. Offer the 3 pm boat for the whole group of ' +
                count +
                '.'
              : 'A las 11 quedan solo tres lugares. Ofrecé la salida de las 15 para las ' +
                count +
                ' personas juntas.'
            : en
              ? 'The group fits on the 11 am departure. Confirm the meeting point and arrival time before taking payment.'
              : 'Hay lugar en la salida de las 11. Confirmá el muelle y el horario de llegada antes de cobrar la reserva.'}
        </p>
      </div>
    </div>
  )
}

function Diary({ en }) {
  const [mode, choose] = useState(0)
  const [time, pick] = useState(1)
  const locations = ['San Isidro', 'Martínez', 'Online']
  return (
    <div className="nt-tool">
      <Options title={en ? 'Meeting' : 'Modalidad'} choices={locations} value={mode} set={choose} />
      <Options
        title={en ? 'Availability' : 'Disponibilidad'}
        choices={en ? ['Morning', 'Afternoon'] : ['Mañana', 'Tarde']}
        value={time}
        set={pick}
      />
      <div className="nt-reply" aria-live="polite">
        <Icon name="schedule" />
        <p>
          {en
            ? 'I’d like a first appointment ' +
              (mode === 2 ? 'online' : 'in ' + locations[mode]) +
              '. Do you have any ' +
              (time ? 'afternoon' : 'morning') +
              ' slots?'
            : 'Quiero coordinar una primera reunión ' +
              (mode === 2 ? 'online' : 'en ' + locations[mode]) +
              '. ¿Tienen algún horario disponible por la ' +
              (time ? 'tarde' : 'mañana') +
              '?'}
        </p>
      </div>
    </div>
  )
}

function Arrival({ en }) {
  const [car, travel] = useState(0)
  const [dark, light] = useState(0)
  const shots = en ? [
    car ? 'Start on the approach and show the nearest cross street, filmed from the pavement.' : 'Walk from a recognisable corner to the gate in one take.',
    dark ? 'Show how the street number looks after dark. Add a close-up of the doorbell.' : 'Keep the street number and sign in the same shot, avoiding glare.',
    'Follow the path to reception before opening. End on a still frame labelled Grand Bourg.',
  ] : [
    car ? 'Desde la vereda, filmá la esquina que se ve al llegar en auto y mostrá el nombre de la calle.' : 'Caminá desde una esquina reconocible hasta el portón en una toma continua.',
    dark ? 'Mostrá cómo se ve la numeración de noche. Sumá un primer plano del timbre.' : 'Encuadrá la altura y el cartel de la sede juntos, cuidando que se lean a contraluz.',
    'Recorré el acceso hasta recepción antes de que lleguen los pacientes. Cerrá con una placa que diga Grand Bourg.',
  ]
  return (
    <div className="nt-tool">
      <Options title={en ? 'Arrival' : 'Llegada'} value={car} set={travel} choices={en ? ['Walking', 'Driving'] : ['A pie', 'En auto']} />
      <Options title={en ? 'Light' : 'Luz'} value={dark} set={light} choices={en ? ['Daylight', 'After dark'] : ['De día', 'De noche']} />
      <ol className="nt-shots" aria-live="polite" aria-atomic="true">
        {shots.map((shot, i) => <li key={i}><b>0{i + 1}</b> {shot}</li>)}
      </ol>
    </div>
  )
}

function Rental({ en }) {
  const [task, pick] = useState(0)
  const [yard, set] = useState(0)
  const points = en ? [
    task ? 'Stacking pallets · weight, dimensions and top shelf height.' : 'Unloading trucks · weight, pallet size and loading platform height.',
    yard ? 'Yard · floor surface, slope and turning space.' : 'Warehouse · clear doorway height, aisle width and site restrictions.',
    'Delivery to Tortuguitas · site entrance, dates, receiving hours and rental term.',
  ] : [
    task ? 'Apilado · peso, medidas del pallet y altura del último estante.' : 'Descarga de camiones · peso, medidas del pallet y altura de la plataforma.',
    yard ? 'Playón · superficie, pendiente y espacio para maniobrar.' : 'Depósito · altura libre del portón, ancho del pasillo y restricciones de la planta.',
    'Entrega en Tortuguitas · acceso, fecha, horario de recepción y días de alquiler.',
  ]
  return (
    <div className="nt-tool">
      <Options title={en ? 'Task' : 'Tarea'} choices={en ? ['Unload', 'Stack'] : ['Descargar', 'Apilar']} value={task} set={pick} />
      <Options title={en ? 'Site' : 'Espacio'} choices={en ? ['Warehouse', 'Yard'] : ['Depósito', 'Playón']} value={yard} set={set} />
      <ul aria-live="polite" aria-atomic="true" className="nt-checklist">
        {points.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  )
}

function Measurements({ en, boat = false }) {
  const [item, choose] = useState(0)
  const [room, select] = useState(0)
  const [sizes, change] = useState(boat ? ['6,5', '2,3'] : ['320', '240'])
  const [date, pick] = useState('')
  const labels = boat
    ? (en ? ['Length (m)', 'Beam (m)'] : ['Eslora (m)', 'Manga (m)'])
    : (en ? ['Room length (cm)', 'Room width (cm)'] : ['Largo del ambiente (cm)', 'Ancho del ambiente (cm)'])
  const valid = sizes.every(s => /^\d{1,5}([,.]\d{1,2})?$/.test(s) && Number(s.replace(',', '.')) > 0)
  const size = sizes.map(s => en ? s.replace(',', '.') : s.replace('.', ',')).join(' × ')
  const when = date ? (en ? date : date.split('-').reverse().join('/')) : en ? 'a flexible date' : 'fecha a definir'
  const message = boat
    ? en
      ? 'I’m looking for storage in San Fernando for a boat measuring ' + size + ' m, starting on ' + when + '. Could you check availability and arrange a visit?'
      : 'Busco guarda en San Fernando para una lancha de ' + size + ' m, con ingreso ' + (date ? 'el ' : 'en ') + when + '. ¿Pueden revisar el cupo y coordinar una visita?'
    : en
      ? 'I’d like to see ' + (item ? 'sofas' : 'tables') + ' in Martínez. My ' + (room ? 'dining room' : 'living room') + ' measures ' + size + ' cm. Which models can I try in store?'
      : 'Quiero ir a ver ' + (item ? 'sillones' : 'mesas') + ' a Martínez. Mi ' + (room ? 'comedor' : 'living') + ' mide ' + size + ' cm. ¿Qué modelos puedo probar en el local?'
  return (
    <div className="nt-tool">
      {!boat && <>
        <Options title={en ? 'Furniture' : 'Mueble'} choices={en ? ['Table', 'Sofa'] : ['Mesa', 'Sillón']} value={item} set={choose} />
        <Options title={en ? 'Room' : 'Ambiente'} choices={en ? ['Living room', 'Dining room'] : ['Living', 'Comedor']} value={room} set={select} />
      </>}
      <div className="nt-size">
        {labels.map((name, i) => <label key={i}>{name}
          <input inputMode="decimal" value={sizes[i]} maxLength={8}
            onChange={e => change(sizes.map((s, j) => i === j ? e.target.value : s))} />
        </label>)}
        {boat && <label>{en ? 'Preferred arrival (optional)' : 'Fecha de ingreso (opcional)'}
          <input type="date" value={date} onChange={e => pick(e.target.value)} />
        </label>}
      </div>
      <div className="nt-reply" aria-live="polite" aria-atomic="true">
        <Icon name="chat" />
        <p>{valid ? message : en ? 'Enter two positive measurements with up to two decimal places.' : 'Ingresá dos medidas mayores que cero con hasta dos decimales.'}</p>
      </div>
    </div>
  )
}

const areas = [
  ['pilar', 'Consultorios y profesionales', 'Practices and professionals'],
  ['sanMiguel', 'Comercios y cafeterías', 'Shops and cafés'],
  ['nordelta', 'Interiorismo y proyectos a medida', 'Interiors and bespoke design'],
  ['escobar', 'Viveros y paisajismo', 'Nurseries and landscaping'],
  ['tigre', 'Turismo y reservas', 'Tourism and bookings'],
  ['sanIsidro', 'Servicios con varias sedes', 'Multi-location services'],
  ...localIDs.map(id => [id, ...localAreas[id].topic]),
].sort(([a],[b]) => label(a, false).localeCompare(label(b, false), 'es'))

function AreaPlan({ en }) {
  const [place, choose] = useState(() => areas.findIndex(([id]) => id === 'pilar'))
  const [goal, select] = useState(0)
  const city = label(areas[place][0], en)
  const paths = en ? [
    ['meta', 'Show how to find your entrance in ' + city + ' and give people a reason to visit this week. Ask new customers which video they saw and count visits by ad.'],
    ['google', 'Try searches for your service in ' + city + '. Ask for the job location, size and timeline. Compare travel cost and accepted quotes.'],
    ['web', 'Show available dates and how to get to your location in ' + city + '. Test the booking form on mobile and compare bookings with attendance.'],
  ] : [
    ['meta', 'Mostrá cómo llegar al local en ' + city + ' y un motivo para ir esta semana. Preguntá a los clientes nuevos qué video vieron y contá las visitas por anuncio.'],
    ['google', 'Probá búsquedas de tu servicio en ' + city + '. Pedí zona, medidas y plazo del trabajo. Compará costo de traslado y presupuestos aceptados.'],
    ['web', 'Mostrá los horarios disponibles y cómo llegar a tu sede en ' + city + '. Probá la reserva desde el celular y compará los turnos pedidos con las asistencias.'],
  ]
  const [service, plan] = paths[goal]
  return (
    <div className="nt-tool">
      <label className="nt-city">{en ? 'Location' : 'Localidad'}
        <select aria-label={en ? 'Location' : 'Localidad'} value={place} onChange={event => choose(Number(event.target.value))}>
          {areas.map(([key], index) => <option key={key} value={index}>{label(key, en)}</option>)}
        </select>
      </label>
      <Options title={en ? 'Goal' : 'Objetivo'} value={goal} set={select}
        choices={en ? ['Store visits', 'Quotes', 'Bookings'] : ['Visitas al local', 'Presupuestos', 'Reservas']} />
      <div className="nt-reply" aria-live="polite" aria-atomic="true">
        <Icon name="target" />
        <div>
          <strong>{label(service, en)}</strong>
          <p>{plan}</p>
          <a className="fd-anchor" href={href(areas[place][0], en)}>{en ? 'Explore ' : 'Ver guía de '}{city} ↗</a>
        </div>
      </div>
    </div>
  )
}

const plain = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')
const aliases = {
  nordelta: 'Tigre', joseCPaz: 'Jose Paz', vicenteLopez: 'Munro',
  garin: 'Parque Industrial B2B', donTorcuato: 'Mecánica automotriz',
  villaBallester: 'San Martín', generalPacheco: 'ecommerce', maschwitz: 'gastronomía café',
}
function AreaLinks({ en }) {
  const [search, filter] = useState('')
  const query = plain(search)
  const filtered = areas.filter(([id, es, eng]) => {
    const district = localAreas[id]?.district || ''
    return [label(id, en), district, en ? eng : es, aliases[id] || ''].some(term => plain(term).includes(query))
  })
  return (
    <section className="sp-bound nt-areas" id="localidades">
      <div className="fd-detail">
        <div className="fd-tag">{en ? 'Local guides' : 'Guías por localidad'}</div>
        <h2>{en ? 'Find your area or industry' : 'Buscá tu zona o tu rubro'}<i>.</i></h2>
        <p>{en ? 'We visit by appointment. Each guide explores one business example and the decisions behind it.' : 'Coordinamos las visitas con cada negocio. Elegí un ejemplo por localidad o por rubro para ver cómo lo trabajaríamos.'}</p>
        <a className="fd-anchor" href={href('seo', en) + '#seo-local'}>
          {en ? 'Local SEO for branches and mobile services' : 'SEO local para sucursales y servicios a domicilio'} ↗
        </a>
      </div>
      <div className="nt-search">
        <input type="search" aria-label={en ? 'Search by area or industry' : 'Buscar por zona o rubro'} value={search}
          onChange={event => filter(event.target.value)}
          placeholder={en ? 'Try Tigre, cafés or logistics' : 'Probá con Tigre, cafeterías o logística'} />
        <span role="status">{filtered.length} {en ? (filtered.length === 1 ? 'guide' : 'guides') : (filtered.length === 1 ? 'guía' : 'guías')}</span>
      </div>
      {!filtered.length && <p className="nt-empty">
        {en ? 'Try the district name or ' : 'Probá con el nombre del partido o '}
        <button type="button" onClick={() => filter('')}>{en ? 'show every guide' : 'ver todas las guías'}</button>.
      </p>}
      <div className="nt-locations">
        {filtered.map(([id, es, eng]) => (
          <a key={id} href={href(id, en)}>
            <strong>{label(id, en)} <span aria-hidden="true">↗</span></strong>
            {localAreas[id]?.district && <small>{localAreas[id].district}</small>}
            <span>{en ? eng : es}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

const nearby = {
  bellaVista: ['joseCPaz', 'villaBallester'],
  escobar: ['maschwitz', 'garin'],
  tigre: ['generalPacheco', 'donTorcuato'],
  nordelta: ['benavidez'],
  sanIsidro: ['acassuso'],
  vicenteLopez: ['florida', 'olivos'],
  tortuguitas: ['generalPacheco', 'garin'],
  garin: ['maschwitz'],
  generalPacheco: ['donTorcuato', 'benavidez'],
  donTorcuato: ['generalPacheco'],
  benavidez: ['generalPacheco'],
  maschwitz: ['garin'],
  joseCPaz: ['grandBourg'],
  villaBallester: ['florida'],
  florida: ['olivos', 'villaBallester'],
  olivos: ['florida', 'acassuso'],
  acassuso: ['martinez', 'olivos'],
}

const demos = {
  ...activities,
  zonaNorte: AreaPlan, nordelta: Brief, escobar: Reel, tigre: Boat, sanIsidro: Diary,
  bellaVista: Seats, grandBourg: Arrival, delViso: Freight, tortuguitas: Rental,
  sanFernando: Measurements, martinez: Measurements, vicenteLopez: Pickup,
}
const prompts = {
  joseCPaz: ['¿Qué necesita saber el comercio?', 'What does the shop need to know?'],
  garin: ['¿Cómo te encuentra el área de compras?', 'How do buyers find you?'],
  maschwitz: ['Del paseo a tu café', 'From a stroll to your café'],
  donTorcuato: ['¿Dónde dejo el auto?', 'Where do I drop off the car?'],
  generalPacheco: ['¿Dónde se retiran los paquetes?', 'Where are parcels collected?'],
  benavidez: ['Una entrada para cada momento', 'Guest arrivals and supplier access'],
  olivos: ['¿Dónde se retira el pedido?', 'Where do we collect the order?'],
  florida: ['¿Cómo llego al estudio?', 'How do I find the office?'],
  acassuso: ['¿A pasos del tren o cerca del río?', 'Near the station or the river?'],
  villaBallester: ['Una fecha, varios comercios', 'One occasion, several shops'],
  bellaVista: ['¿Cómo se reconoce el restaurante?', 'How will guests recognise the restaurant?'],
  grandBourg: ['¿Es la sede correcta?', 'Is this the right branch?'],
  delViso: ['¿De qué lado queda la obra?', 'Which way is the site?'],
  tortuguitas: ['¿Dónde se entrega el equipo?', 'Where does the equipment go?'],
  sanFernando: ['¿Cómo se coordina una visita?', 'How do you arrange a visit?'],
  martinez: ['De la pantalla al showroom', 'From screen to showroom'],
  vicenteLopez: ['¿Dónde retiro la compra?', 'Where can I pick it up?'],
  zonaNorte: ['¿Cómo coordinamos el rodaje?', 'How do we plan a shoot?'],
  nordelta: ['¿Showroom o visita a domicilio?', 'Showroom or home visit?'],
  escobar: ['Un calendario atado al stock', 'A calendar built around stock'],
  tigre: ['¿Desde dónde sale el paseo?', 'Which dock does the boat leave from?'],
  sanIsidro: ['¿A qué sede tengo que ir?', 'Which office should I visit?'],
}

export function NorthPage({ id, en = false, mx = false }) {
  const data = north[id]
  const { project, ref: reference } = data
  const Demo = demos[id]
  const lang = +en
  const city = label(id, en)
  return (
    <div className={'field nt nt-' + id}>
      <Studio
        id={id}
        en={en}
        mx={mx}
        scene={data.scene}
        stage={NorthStage}
        content={data.steps[en ? 'en' : 'es']}
      />
      <section className="nt-sample sp-bound" id="ejemplos">
        <div className="fd-detail">
          <div className="fd-tag">
            <Icon name={data.icon} />
            {en ? 'Interactive example' : 'Ejemplo interactivo'}
          </div>
          <h2>{data.title[lang]}</h2>
          <p>{data.intro[lang]}</p>
          <small>
            {en
              ? 'Simulation only. Nothing is sent or booked.'
              : 'Es una simulación. No se envían mensajes ni se hacen reservas.'}
          </small>
        </div>
        <Demo en={en} id={id} boat={id === 'sanFernando'} />
      </section>
      {id === 'zonaNorte' && <AreaLinks en={en} />}
      <section className="nt-road sp-bound">
        <div className="fd-detail">
          <div className="fd-tag">
            {en ? 'Working in ' : 'Cómo trabajamos en '}
            {city}
          </div>
          <h2>{prompts[id][lang]}</h2>
          <p>{data.local[lang]}</p>
          {id === 'bellaVista' && <a className="fd-anchor" href={href('story-tredici', en)}>
            {en ? 'Watch the Tredici shoot' : 'Ver el rodaje de Tredici'} ↗
          </a>}
          <ToolNote id={id} en={en} />
          {reference && <a className="fd-anchor" href={reference[0]} rel="noopener noreferrer" target="_blank">
            {reference[1 + lang]} ↗
          </a>}
        </div>
        <ol>
          {data.services.map(([to, es, eng], i) => (
            <li key={to}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>
                  <a href={href(to, en)}>{label(to, en)} ↗</a>
                </h3>
                <p>{en ? eng : es}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <LocalOutcome key={id} id={id} en={en} />
      <section className="nt-case sp-bound">
        <a href={href(project.route, en)} className="nt-screen" aria-label={project.name}>
          <img loading="lazy" decoding="async" src={'/assets/' + project.image} alt="" />
        </a>
        <div className="fd-detail">
          <div className="fd-tag">{en ? 'From our portfolio' : 'Del portafolio de BL'}</div>
          <h2>
            {project.name}
            <i>.</i>
          </h2>
          <p>{project.note[lang]}</p>
          <a className="fd-anchor" href={href(project.route, en)}>
            {en ? 'See the project' : 'Ver el caso'} ↗
          </a>
          {id === 'tortuguitas' && <p>
            {en ? 'For a product catalogue example, see ' : 'Para ver cómo conectamos un reel de producto con el catálogo, mirá '}
            <a className="fd-anchor" href={href('story-nataclor', en)}>Nataclor ↗</a>
          </p>}
        </div>
      </section>
      <section className="fd-plan sp-bound">
        <div>
          <div className="fd-tag">{en ? 'Based in Pilar' : 'Base en Pilar'}</div>
          <h2>
            {en ? 'Your business in ' : 'Tu negocio en '}
            {city}
            <i>.</i>
          </h2>
        </div>
        <div>
          <p>{data.ask[lang]}</p>
          <div className="fd-action">
            <a className="btn" href={enquiryHref(en, id)}>
              {en ? 'Talk to BL' : 'Hablemos'}
            </a>
            <a className="fd-anchor" href={href('plans', en)}>
              {en ? 'Compare plans' : 'Comparar planes'}
            </a>
          </div>
        </div>
      </section>
      {nearby[id] && <nav className="nt-around sp-bound" aria-label={en ? 'Nearby areas' : 'Otras zonas cercanas'}>
        <h2>{en ? 'Nearby guides' : 'Guías cercanas'}</h2>
        {nearby[id].map(key => <a key={key} href={href(key, en)}>
          <span>{label(key, en)} ↗</span>{localAreas[key].topic[lang]}
        </a>)}
      </nav>}
      <div className="nt-other sp-bound">
        <a className="fd-anchor" href={href(data.next, en)}>
          {en ? 'Explore ' : 'Conocé '}
          {label(data.next, en)} ↗
        </a>
        {id !== 'zonaNorte' && <a className="fd-anchor" href={href('zonaNorte', en)}>
          {en ? 'All Zona Norte guides' : 'Todas las guías de Zona Norte'} ↗
        </a>}
        <a className="fd-anchor" href={href('blog', en)}>
          {en ? 'Read our blog' : 'Leer el blog'} ↗
        </a>
      </div>
    </div>
  )
}
