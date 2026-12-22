import React, { useId, useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import { localOutcomeData } from './localOutcomeData.js'
import './localOutcome.css'

// Start blank. An empty numerator is not the same as a measured zero.
function outcome(total, part, en) {
  const invalid = [total, part].findIndex((s) => s !== '' && !/^\d{1,8}$/.test(s))
  if (invalid !== -1) {
    return { invalid, text: en ? 'Use up to eight digits, without separators.' : 'Usá hasta ocho dígitos, sin separadores.' }
  }
  if (total && !Number(total)) {
    return { invalid: 0, text: en ? 'The first count must be at least one.' : 'La primera cantidad debe ser mayor que cero.' }
  }
  if (!total || !part) {
    return { text: en ? 'Enter both counts for the same group.' : 'Ingresá ambos datos del mismo grupo.' }
  }
  if (Number(part) > Number(total)) {
    return { invalid: 1, text: en ? 'The second count cannot exceed the first.' : 'La segunda cantidad no puede superar la primera.' }
  }
  const ratio = Number(part) / Number(total)
  const format = new Intl.NumberFormat(en ? 'en-GB' : 'es-AR', { style: 'percent', maximumFractionDigits: 1 })
  const percent = ratio > 0 && ratio < .001 ? '< ' + format.format(.001)
    : ratio > .999 && ratio < 1 ? '> ' + format.format(.999)
    : format.format(ratio)
  return { ratio, percent, text: en ? part + ' out of ' + total : part + ' de ' + total }
}

export function LocalOutcome({ id, en }) {
  const title = useId()
  const response = useId()
  const [counts, setCounts] = useState(['', ''])
  const item = localOutcomeData[id]?.[en ? 'en' : 'es']
  if (!item) return null
  const result = outcome(counts[0], counts[1], en)
  return (
    <section className="sp-bound bl-outcome" aria-labelledby={title}>
      <div>
        <div className="fd-tag">
          <Icon name="report" />
          {en ? 'Measure your campaign' : 'Medí tu campaña'}
        </div>
        <h2 id={title}>{item.question}</h2>
        <p>{item.instructions}</p>
      </div>
      <div className="bl-outcome-panel">
        <div className="bl-outcome-counts">
          {[item.total, item.part].map((name, index) => (
            <label key={index}>
              {name}
              <input
                type="text"
                autoComplete="off"
                inputMode="numeric"
                value={counts[index]}
                placeholder="—"
                aria-invalid={result.invalid === index}
                aria-describedby={response}
                onChange={(event) => {
                  const next = counts.slice()
                  next[index] = event.target.value.trim()
                  setCounts(next)
                }}
              />
            </label>
          ))}
        </div>
        <div className="bl-outcome-value" id={response} role="status" aria-atomic="true">
          {result.percent && <strong>{result.percent}</strong>}
          <span>{result.text}</span>
        </div>
        <div className="bl-outcome-track" aria-hidden="true">
          <div style={{ transform: 'scaleX(' + (result.ratio ?? 0) + ')' }} />
        </div>
        <p>{item.test}</p>
      </div>
    </section>
  )
}
