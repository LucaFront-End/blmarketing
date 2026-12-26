import React, { useId, useState } from 'react'
import './tableCost.css'

const example = { spend: '60000', booked: '20', attended: '15', margin: '' }

// Keep cents exact even when multiplying a margin by many seated parties.
function cents(input) {
  const match = /^(\d{1,14})(?:[.,](\d{1,2}))?$/.exec(input)
  if (!match) return null
  const value = BigInt(match[1] + (match[2] || '').padEnd(2, '0'))
  return value <= Number.MAX_SAFE_INTEGER ? value : null
}

export function tableCost({ spend, booked, attended, margin = '' }, en) {
  const amount = cents(spend)
  if (amount === null) {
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
  const reservations = BigInt(booked)
  const seated = BigInt(attended)
  if (seated > reservations) {
    return {
      error: 'attended',
      message: en ? 'Seated parties cannot exceed confirmed bookings.' : 'Los grupos que asistieron no pueden superar las reservas confirmadas.',
    }
  }
  const locale = en ? 'en-US' : 'es-AR'
  const money = value => {
    const whole = (value / 100n).toLocaleString(locale)
    const fraction = value % 100n
    return 'ARS ' + whole + (fraction ? (en ? '.' : ',') + String(fraction).padStart(2, '0') : '')
  }
  const result = {}
  if (seated) {
    result.total = money((amount + seated / 2n) / seated)
  } else {
    result.message = en ? 'At least one party must attend to calculate the cost.' : 'Hace falta al menos una mesa ocupada para calcular el costo.'
  }
  if (reservations) {
    const tenths = (seated * 1000n + reservations / 2n) / reservations
    result.rate = (Number(tenths) / 10).toLocaleString(locale) + '%'
  }
  if (margin === '') return result

  const contribution = cents(margin)
  if (contribution === null) {
    return {
      ...result,
      error: 'margin',
      marginError: en ? 'Enter a margin like 5000.50 or leave it blank.' : 'Ingresá un margen como 5000,50 o dejalo vacío.',
    }
  }
  result.breakEven = contribution
    ? ((amount + contribution - 1n) / contribution).toLocaleString(locale)
    : amount ? (en ? 'Unreachable at zero margin' : 'No se cubre con margen cero') : '0'
  const balance = contribution * seated - amount
  result.balance = money(balance < 0n ? -balance : balance)
  result.balanceLabel = balance < 0n
    ? (en ? 'Ad spend shortfall' : 'Falta para cubrir la pauta')
    : balance > 0n
      ? (en ? 'Left after ad spend' : 'Queda tras pagar la pauta')
      : (en ? 'Ad spend covered exactly' : 'Pauta cubierta sin saldo')
  return result
}

export function TableCost({ en }) {
  const [values, setValues] = useState(example)
  const id = useId()
  const { error, message, total, rate, breakEven, balanceLabel, balance, marginError } = tableCost(values, en)
  const label = en ? 'Cost per occupied table' : 'Costo por mesa ocupada'
  const fields = {
    spend: en ? 'Ad spend' : 'Inversión en pauta',
    booked: en ? 'Confirmed bookings' : 'Reservas confirmadas',
    attended: en ? 'Parties seated' : 'Grupos que asistieron',
    margin: en ? 'Margin per table (optional)' : 'Margen por mesa (opcional)',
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
            inputMode={key === 'spend' || key === 'margin' ? 'decimal' : 'numeric'}
            required={key !== 'margin'}
            placeholder={key === 'margin' ? (en ? 'e.g. 5000' : 'Ej. 5000') : undefined}
            value={values[key]}
            aria-invalid={error === key}
            aria-describedby={error === key ? id + '-error' : key === 'margin' ? id + '-hint' : undefined}
            onChange={event => setValues({ ...values, [key]: event.target.value.trim() })}
          />
        </label>
      ))}
      <small id={id + '-hint'}>
        {en ? 'Use the average bill per table minus variable costs, before ads. Fixed costs still need to be covered.' : 'Usá el ticket promedio por mesa menos los costos variables, antes de la pauta. Todavía hay que cubrir los gastos fijos.'}
      </small>
      <output aria-atomic="true" className={error && !marginError ? 'table-cost-error' : undefined}>
        {message && <span id={error && !marginError ? id + '-error' : undefined}>{message}</span>}
        {total && <span className="table-cost-primary"><span>{label}</span><b>{total}</b></span>}
        {rate && <span><span>{en ? 'Booking attendance rate' : 'Tasa de asistencia'}</span><b>{rate}</b></span>}
        {marginError && <span className="table-cost-error" id={id + '-error'}>{marginError}</span>}
        {breakEven && <span><span>{en ? 'Tables to cover ad spend' : 'Mesas para cubrir la pauta'}</span><b>{breakEven}</b></span>}
        {balance && <span><span>{balanceLabel}</span><b>{balance}</b></span>}
      </output>
    </div>
  )
}
