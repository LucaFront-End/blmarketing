import React, { useId, useState } from 'react'
import './tableCost.css'

const example = { spend: '60000', booked: '20', attended: '15' }

export function tableCost({ spend, booked, attended }, en) {
  const amount = Number(spend.replace(',', '.'))
  if (!/^\d+([.,]\d{1,2})?$/.test(spend) || !Number.isSafeInteger(Math.round(amount * 100))) {
    return {
      error: 'spend',
      message: en ? 'Enter an amount like 60000 or 60000.50.' : 'Ingresá un monto como 60000 o 60000,50.',
    }
  }
  for (const [key, count] of Object.entries({ booked, attended })) {
    if (!/^\d+$/.test(count) || !Number.isSafeInteger(Number(count))) {
      return { error: key, message: en ? 'Enter a whole number of zero or more.' : 'Ingresá un número entero desde cero.' }
    }
  }
  if (Number(attended) > Number(booked)) {
    return {
      error: 'attended',
      message: en ? 'Seated parties cannot exceed confirmed bookings.' : 'Los grupos que asistieron no pueden superar las reservas confirmadas.',
    }
  }
  if (Number(attended) === 0) {
    return { message: en ? 'At least one party must attend to calculate the cost.' : 'Hace falta al menos una mesa ocupada para calcular el costo.' }
  }
  const cost = amount / Number(attended)
  return { total: 'ARS ' + cost.toLocaleString(en ? 'en-US' : 'es-AR', { maximumFractionDigits: 2 }) }
}

export function TableCost({ en }) {
  const [values, setValues] = useState(example)
  const id = useId()
  const { error, message, total } = tableCost(values, en)
  const label = en ? 'Cost per occupied table' : 'Costo por mesa ocupada'
  const fields = {
    spend: en ? 'Ad spend' : 'Inversión en pauta',
    booked: en ? 'Confirmed bookings' : 'Reservas confirmadas',
    attended: en ? 'Parties seated' : 'Grupos que asistieron',
  }
  const changed = Object.keys(example).some(key => values[key] !== example[key])
  return (
    <div id="costo-mesa" className="table-cost" role="group" aria-label={label}>
      <div className="table-cost-top">
        <span>{changed ? (en ? 'Your figures' : 'Tus datos') : (en ? 'Sample figures' : 'Datos de ejemplo')} · ARS</span>
        <button type="button" disabled={!changed} onClick={() => setValues(example)}>
          {en ? 'Reset' : 'Reiniciar'}
        </button>
      </div>
      {Object.entries(fields).map(([key, text]) => (
        <label key={key}>
          {text}
          <input
            type="text"
            inputMode={key === 'spend' ? 'decimal' : 'numeric'}
            required
            value={values[key]}
            aria-invalid={error === key}
            aria-describedby={error === key ? id : undefined}
            onChange={event => setValues({ ...values, [key]: event.target.value.trim() })}
          />
        </label>
      ))}
      <output id={id} aria-atomic="true" className={error ? 'table-cost-error' : undefined}>
        {message || <><span>{label}</span><b>{total}</b></>}
      </output>
    </div>
  )
}
