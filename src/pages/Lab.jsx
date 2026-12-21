import React, { useState } from 'react'
import { estimate } from './editions.js'
import { blogPosts } from './blogPosts.js'
import { directDifference, guideSheets } from './guideSheets.js'
import { csv } from '../tools/csv.js'
import { GeoLog } from './GeoLog.jsx'

const chatReview = [
  ['Usamos el mismo plazo y la misma definición de venta para A y B.', 'A and B share one review window and one definition of a sale.'],
  ['Cada pedido figura una sola vez y lo vinculamos con el anuncio cuando hay evidencia.', 'We count each order once and only assign it to an ad when we have evidence.'],
  ['Separamos las conversaciones sin origen y los pedidos pendientes.', 'We separate unknown sources and pending orders.'],
  ['Descontamos devoluciones y registramos los costos que no recuperamos.', 'We deduct returns and record any unrecovered costs.'],
  ['Comparamos aporte después de pauta y costo por venta.', 'We compare contribution after ad spend and cost per sale.'],
]

function Courier({ en }) {
  const [ride, setRide] = useState(1500)
  const [ad, setAd] = useState(0)
  const delta = directDifference(ride, ad)
  const money = (n) => '$' + n.toLocaleString(en ? 'en-US' : 'es-AR')
  return (
    <div className="jn-courier">
      <p>{en ? 'Try the 12,000 ARS order above. The app leaves 4,000. Payment costs 500 on direct orders.' :
        'Usamos el combo de $12.000 del ejemplo. La app deja $4.000 y el cobro directo cuesta $500.'}</p>
      <label>{en ? 'Delivery covered by the shop' : 'Envío que absorbe el local'} · {money(ride)}
        <input type="range" min="0" max="5000" step="100" value={ride} onChange={e => setRide(+e.target.value)} />
      </label>
      <label>{en ? 'Direct ad spend per order' : 'Pauta por pedido directo'} · {money(ad)}
        <input type="range" min="0" max="3000" step="100" value={ad} onChange={e => setAd(+e.target.value)} />
      </label>
      <output aria-live="polite">
        {delta === 0
          ? (en ? 'Both channels contribute the same amount.' : 'Los dos canales dejan el mismo aporte.')
          : (delta > 0 ? 'WhatsApp' : en ? 'The app' : 'La app') + (en ? ' contributes ' : ' deja ') +
            money(Math.abs(delta)) + (en ? ' more per order.' : ' más por pedido.')}
      </output>
    </div>
  )
}

function Download({ id, en }) {
  const sheet = guideSheets[id]
  const name = sheet.slug[+en] + '.csv'
  const link = import.meta.env.DEV
    ? 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv(sheet.rows[+en], en))
    : '/recursos/' + name
  return (
    <div className="jn-download">
      <a href={link} download={name}>{en ? 'Download the worksheet' : 'Descargá la planilla'} ↓</a>
      <small>{en ? 'CSV for Excel or Sheets. Replace the sample data and keep the formulas in ' :
        'CSV para Excel o Sheets. Reemplazá el ejemplo y conservá las fórmulas en '}
        {id === 'delivery' ? (en ? 'H and J.' : 'H y J.') : (en ? 'F and I.' : 'F e I.')}
      </small>
    </div>
  )
}

function Checklist({ id, en }) {
  const jobs = id === 'chatSales' ? chatReview.map(pair => pair[+en]) :
    id === 'shoot'
      ? blogPosts.shoot[en ? 'en' : 'es'].sections[1].table
          .slice(1)
          .map(([time, task]) => time + ' min · ' + task)
      : en
        ? [
            'I meet customers in person and can explain the service I deliver on site.',
            'My name matches my business. I chose a specific primary category.',
            'I hid my address if customers cannot visit and listed only the areas I serve.',
            'I checked my website, phone and hours on a mobile device.',
            'I track where each enquiry came from and whether it turned into a visit.',
          ]
        : [
            'Atiendo en persona y puedo explicar qué servicio presto en cada visita.',
            'Usé el nombre real del negocio y elegí una categoría principal específica.',
            'Oculté mi dirección si no recibo clientes y marqué solo las zonas que cubro.',
            'Revisé desde el celular el sitio, el teléfono y los horarios publicados.',
            'Registro la localidad de cada consulta y si terminó en una visita.',
          ]
  const [done, set] = useState([])
  return (
    <>
      <div className="jn-meter">
        <progress value={done.length} max={jobs.length} />
        <span aria-live="polite">
          {done.length} / {jobs.length}
        </span>
      </div>
      {jobs.map((job, i) => (
        <label className="jn-task" key={i}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={(e) => set(e.target.checked ? [...done, i] : done.filter((x) => x !== i))}
          />
          {job}
        </label>
      ))}
      <button type="button" className="jn-reset" onClick={() => set([])}>
        {en ? 'Start again' : 'Empezar de nuevo'}
      </button>
    </>
  )
}

const setup = {
  budget: {
    initial: [60000, 20, 4, 50000],
    es: [
      'Disponible por venta ($)',
      'Cierre (%)',
      'Ventas buscadas',
      'Gastos sin pauta ($)',
      'Pauta mensual máxima',
      'Pauta por consulta',
      'Promedio diario¹',
    ],
    en: [
      'Available per sale ($)',
      'Close rate (%)',
      'Target sales',
      'Non-media costs ($)',
      'Monthly ad budget',
      'Ad spend per enquiry',
      'Daily average¹',
    ],
  },
  tables: {
    initial: [96000, 12, 8, 24],
    es: [
      'Inversión ($)',
      'Reservas confirmadas',
      'Mesas que vinieron',
      'Comensales presentes',
      'Asistencia de reservas',
      'Costo por mesa atendida',
      'Costo por comensal',
    ],
    en: [
      'Spend ($)',
      'Confirmed bookings',
      'Parties seated',
      'Guests seated',
      'Booking attendance',
      'Cost per party seated',
      'Cost per guest',
    ],
  },
}
function Calculator({ id, en }) {
  const { initial } = setup[id]
  const budget = id === 'budget'
  const names = setup[id][en ? 'en' : 'es']
  const [values, set] = useState(initial)
  const numbers = estimate(id, values)
  const format = new Intl.NumberFormat(en ? 'en-GB' : 'es-AR', { maximumFractionDigits: 2 })
  return (
    <>
      <p>
        {en
          ? 'Replace the example with your own figures in ARS.'
          : 'Probá con tus números en pesos argentinos.'}
      </p>
      <div className="jn-fields">
        {values.map((v, i) => (
          <label key={i}>
            {names[i]}
            <input
              type="number"
              min={i === 0 || (budget && i === 3) ? 0 : i === 1 && budget ? 0.01 : 1}
              step={i === 0 || (budget && i !== 2) ? 0.01 : 1}
              max={budget && i === 1 ? 100 : undefined}
              value={v}
              onChange={(e) => set(values.map((x, j) => (j === i ? e.target.value : x)))}
            />
          </label>
        ))}
      </div>
      <div aria-live="polite">
        {numbers ? (
          <div className="jn-results">
            {numbers.map((x, i) => (
              <div key={i}>
                {names[4 + i]}
                <b>{!budget && i === 0 ? format.format(x) + ' %' : '$' + format.format(x)}</b>
              </div>
            ))}
          </div>
        ) : (
          <p role="alert">
            {budget
              ? en
                ? 'Check sales, a close rate above 0 and up to 100%, and costs within budget.'
                : 'Revisá las ventas, el cierre mayor a 0 y hasta 100 % y que los gastos entren en el presupuesto.'
              : en
                ? 'Check that at least one party attended, within the bookings and guest totals.'
                : 'Verificá que haya asistido al menos una mesa y que las mesas atendidas no superen las reservas ni los comensales.'}
          </p>
        )}
      </div>
      {budget && (
        <small>
          {en
            ? '¹ Estimate for a full month at a constant budget, divided by 30.4.'
            : '¹ Estimación para un mes completo sin cambios de presupuesto. Se divide el monto mensual por 30,4.'}
        </small>
      )}
      <button className="jn-reset" type="button" onClick={() => set(initial)}>
        {en ? 'Restore example' : 'Restaurar ejemplo'}
      </button>
    </>
  )
}

export function Lab(props) {
  if (props.id === 'geoCheck') return <GeoLog en={props.en} />
  if (guideSheets[props.id]) return (
    <>
      {props.id === 'delivery' ? <Courier {...props} /> : <Checklist {...props} />}
      <Download {...props} />
    </>
  )
  return setup[props.id] ? <Calculator {...props} /> : <Checklist {...props} />
}
