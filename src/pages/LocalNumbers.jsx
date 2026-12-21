import React, { useId, useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import './localNumbers.css'

function validValue(value, { min = 0, money }) {
  if (value === '' || Number(value) < min) return false
  const n = Number(value)
  if (!money) return Number.isSafeInteger(n)
  return Number.isSafeInteger(Math.round(n * 100)) && Number(n.toFixed(2)) === n
}

export function Calculator({ en, title, fields, calculate }) {
  const reply = useId()
  const [values, setValues] = useState(() => fields.map((field) => String(field.initial)))
  const invalid = fields.findIndex((field, i) => !validValue(values[i], field))
  let result
  if (invalid !== -1) {
    const { label, money, min = 0 } = fields[invalid]
    const hint = money
      ? en ? 'Enter a non-negative amount with up to two decimals.' : 'Ingresá un monto desde cero con hasta dos decimales.'
      : en ? `Enter a whole number of ${min} or more.` : `Ingresá un número entero de ${min} o más.`
    result = { error: invalid, detail: label + '. ' + hint }
  } else {
    result = calculate(...values.map(Number))
  }
  const { error, total, caption, detail, fill } = result
  return (
    <div className="nt-tool nt-numbers" role="group" aria-label={title}>
      <div className="nt-number-fields">
        {fields.map(({ label, min = 0, money }, i) => (
          <label key={i}>
            {label}
            <input
              type="number"
              inputMode={money ? 'decimal' : 'numeric'}
              step={money ? 0.01 : 1}
              min={min}
              required
              value={values[i]}
              aria-invalid={error === i}
              aria-describedby={error === i ? reply : undefined}
              onChange={(event) => {
                const next = values.slice()
                next[i] = event.target.value
                setValues(next)
              }}
            />
          </label>
        ))}
      </div>
      <div className="nt-reply" id={reply} role="status" aria-atomic="true">
        <Icon name="report" />
        <div>
          {error === undefined && (
            <strong>{total} {caption}</strong>
          )}
          {fill !== undefined && (
            <div className="nt-number-bar" aria-hidden="true">
              <span style={{ width: fill * 100 + '%' }} />
            </div>
          )}
          <p>{detail}</p>
        </div>
      </div>
    </div>
  )
}

export function Seats({ en }) {
  return (
    <Calculator
      en={en}
      title={en ? 'Restaurant capacity' : 'Capacidad del salón'}
      fields={[
        { label: en ? 'Seats per sitting' : 'Lugares por turno', initial: 32, min: 1 },
        { label: en ? 'Sittings' : 'Turnos', initial: 1, min: 1 },
        { label: en ? 'Total guests booked' : 'Personas con reserva en total', initial: 26 },
        { label: en ? 'Total no-shows' : 'Ausencias en total', initial: 3 },
      ]}
      calculate={(seats, sittings, booked, absent) => {
        const capacity = seats * sittings
        if (!Number.isSafeInteger(capacity)) {
          return { error: 1, detail: en ? 'Check the number of seats and sittings.' : 'Revisá los lugares y turnos.' }
        }
        if (booked > capacity) {
          return { error: 2, detail: en ? `Bookings exceed capacity (${capacity}). Check each sitting.` : `Las reservas superan la capacidad (${capacity}). Revisá cada turno.` }
        }
        if (absent > booked) {
          return { error: 3, detail: en ? 'No-shows cannot exceed guests booked.' : 'Las ausencias no pueden superar las personas con reserva.' }
        }
        const attended = booked - absent
        const free = capacity - attended
        return {
          total: free,
          caption: en ? (free === 1 ? 'empty seat' : 'empty seats') : (free === 1 ? 'cubierto libre' : 'cubiertos libres'),
          fill: free / capacity,
          detail: en
            ? `Bookings filled ${attended} of ${capacity} seats. Before service, you had ${capacity - booked} left to book. Check each sitting before advertising.`
            : `Las reservas cubrieron ${attended} de ${capacity} lugares. Antes de abrir, tenías ${capacity - booked} sin reservar. Revisá cada turno antes de pautar.`,
        }
      }}
    />
  )
}

export function Freight({ en }) {
  const pesos = new Intl.NumberFormat(en ? 'en-US' : 'es-AR', { maximumFractionDigits: 2 })
  return (
    <Calculator
      en={en}
      title={en ? 'Delivery cost per order' : 'Flete por pedido'}
      fields={[
        { label: en ? 'Base trip (ARS)' : 'Viaje base (ARS)', initial: 36000, money: true },
        { label: en ? 'Unloading (ARS)' : 'Descarga (ARS)', initial: 6000, money: true },
        { label: en ? 'Detours (ARS)' : 'Desvíos (ARS)', initial: 3000, money: true },
        { label: en ? 'Orders on this trip' : 'Pedidos del viaje', initial: 2, min: 1 },
      ]}
      calculate={(trip, unloading, detours, orders) => {
        const cents = [trip, unloading, detours].reduce((sum, cost) => sum + Math.round(cost * 100), 0)
        if (!Number.isSafeInteger(cents)) {
          return { error: 0, detail: en ? 'Check your trip costs.' : 'Revisá los costos del viaje.' }
        }
        const cost = cents / 100
        return {
          total: 'ARS ' + pesos.format(cost / orders),
          caption: en ? 'per order' : 'por pedido',
          detail: en
            ? `The full trip costs ARS ${pesos.format(cost)}, split equally. Check truck capacity and unloading times before grouping orders.`
            : `El viaje cuesta ARS ${pesos.format(cost)} en total y se divide en partes iguales. Antes de agrupar pedidos, verificá carga y horarios de descarga.`,
        }
      }}
    />
  )
}

export function Pickup({ en }) {
  return (
    <Calculator
      en={en}
      title={en ? 'Stock for one size' : 'Stock de un talle'}
      fields={[
        { label: en ? 'Starting stock' : 'Stock inicial del talle', initial: 14 },
        { label: en ? 'Unpaid holds' : 'Apartadas sin pagar', initial: 3 },
        { label: en ? 'Sold and handed over' : 'Vendidas y entregadas', initial: 5 },
        { label: en ? 'Paid, awaiting collection' : 'Pagadas por retirar', initial: 2 },
      ]}
      calculate={(stock, held, sold, pending) => {
        const free = stock - held - sold - pending
        if (free < 0) {
          return {
            error: held > stock ? 1 : held + sold > stock ? 2 : 3,
            detail: en
              ? 'More units are committed than you had in stock. Pause the ad and count each item only once.'
              : 'Comprometiste más prendas que el stock inicial. Pausá la pauta y revisá que cada prenda figure una sola vez.',
          }
        }
        return {
          total: free,
          caption: en ? (free === 1 ? 'unit available' : 'units available') : (free === 1 ? 'prenda disponible' : 'prendas disponibles'),
          fill: stock ? free / stock : 0,
          detail: free === 0
            ? en ? 'Pause ads for this size until a hold expires or stock arrives.' : 'Pausá la pauta de este talle hasta que se libere un apartado o repongas stock.'
            : en ? 'Advertise up to this quantity. Keep paid orders separate until collection.' : 'Pautá hasta esa cantidad. Guardá por separado las prendas pagadas que quedan por retirar.',
        }
      }}
    />
  )
}
