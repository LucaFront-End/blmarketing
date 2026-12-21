import React, { useState } from 'react'
import { csv } from '../tools/csv.js'
import { geoSample, geoSheet, geoSummary, guideSheets } from './guideSheets.js'
import './geoLog.css'

function download(rows, en, name) {
  const data = csv(geoSheet(rows, en), en)
  const file = new Blob([data], { type: 'text/csv;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = name
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}

export function GeoLog({ en }) {
  const t = (es, english) => en ? english : es
  const [rows, setRows] = useState(() => geoSample(en))
  const [index, setIndex] = useState(0)
  const current = rows[index]
  const { reviewed, mentions, citations } = geoSummary(rows)
  const format = new Intl.NumberFormat(t('es-AR', 'en-GB'), { style: 'percent', maximumFractionDigits: 1 })
  const percent = share => share === null ? '—' : format.format(share)
  const field = key => ({
    value: current[key] ?? '',
    onChange: event => setRows(rows.map((row, i) => i === index ? { ...row, [key]: event.target.value } : row)),
  })
  function repeat() {
    setRows([...rows, { question: current.question, area: current.area }])
    setIndex(rows.length)
  }
  function remove() {
    setRows(rows.filter((_, i) => i !== index))
    setIndex(Math.min(index, rows.length - 2))
  }
  const sheet = guideSheets.geoCheck
  const name = sheet.slug[+en] + '.csv'
  // The static worksheet works without JavaScript. With JS, export locally
  // on demand so user-entered text never appears in a link or a request.
  const template = import.meta.env.DEV
    ? 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv(sheet.rows[+en], en))
    : '/recursos/' + name
  return (
    <div className="jn-geo">
      <p>{t(
        'Usá una fila por respuesta. Cambiá las preguntas de ejemplo por las de tu negocio. Solo contamos las filas con un sí o un no en ambas preguntas de control.',
        'Use one row per answer. Replace the examples with questions about your business. Only rows with a yes or no for both checks count.',
      )}</p>
      <div className="jn-results" role="status" aria-atomic="true">
        <div>{t('Revisadas', 'Reviewed')}<b>{reviewed} / {rows.length}</b></div>
        <div>{t('Menciones', 'Mentions')}<b>{percent(mentions)}</b></div>
        <div>{t('Citas al sitio', 'Site citations')}<b>{percent(citations)}</b></div>
      </div>
      <div className="jn-geo-nav">
        <label>
          {t('Respuesta', 'Answer')}
          <select value={index} onChange={event => setIndex(+event.target.value)}>
            {rows.map((row, i) => (
              <option key={i} value={i}>
                {i + 1} · {row.platform || row.question || t('Sin pregunta', 'No question')}
                {row.mention && row.citation ? ' ✓' : ''}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={repeat}>+ {t('Repetir pregunta', 'Repeat question')}</button>
      </div>
      <label>
        {t('Pregunta exacta', 'Exact question')}
        <textarea rows={3} autoComplete="off" {...field('question')} />
      </label>
      <div className="jn-geo-pair">
        <label>{t('Fecha', 'Date')}<input type="date" {...field('date')} /></label>
        <label>{t('Plataforma', 'Platform')}<input autoComplete="off" {...field('platform')} /></label>
      </div>
      <div className="jn-geo-pair">
        {[
          ['mention', t('¿Nombra a tu marca?', 'Does it name your brand?')],
          ['citation', t('¿Verificaste una cita a tu dominio?', 'Did you verify a citation to your domain?')],
        ].map(([key, question]) => (
          <label key={key}>{question}
            <select {...field(key)}>
              <option value="">{t('Pendiente', 'Pending')}</option>
              <option value="yes">{t('Sí', 'Yes')}</option>
              <option value="no">No</option>
            </select>
          </label>
        ))}
      </div>
      <details>
        <summary>{t('Localidad, fuente y exactitud', 'Location, source and accuracy')}</summary>
        <div className="jn-geo-pair">
          <label>{t('Localidad', 'Locality')}<input autoComplete="off" {...field('area')} /></label>
          <label>{t('Exactitud de los datos', 'Accuracy of facts')}
            <select {...field('accuracy')}>
              <option value="">{t('Sin evaluar', 'Not checked')}</option>
              {t(['Correctos', 'Parciales', 'Incorrectos', 'Sin datos'], ['Accurate', 'Partial', 'Inaccurate', 'No facts'])
                .map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        </div>
        <label>{t('URL de la fuente', 'Source URL')}<input type="url" autoComplete="off" {...field('url')} /></label>
      </details>
      <div className="jn-download">
        <a href={template} download={name} onClick={event => {
          event.preventDefault()
          download(rows, en, name)
        }}>{t('Descargar registro CSV', 'Download CSV log')} ↓</a>
        {rows.length > 1 && <button type="button" onClick={remove}>{t('Quitar fila', 'Remove row')}</button>}
        <small>{t(
          'La revisión es manual. Los datos quedan en esta página. Descargá todas las filas antes de salir.',
          'This is a manual review. Your entries stay on this page. Download all rows before leaving.',
        )}</small>
      </div>
    </div>
  )
}
