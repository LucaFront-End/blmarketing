import React, { useState } from 'react'
import { csv } from '../tools/csv.js'
import { addGeoRound, compareSource, geoByPlatform, geoRound, geoSample, geoSheet, geoSummary, guideSheets } from './guideSheets.js'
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
  const [need, setNeed] = useState('')
  const [place, setPlace] = useState('')
  const [site, setSite] = useState('')
  const [notice, setNotice] = useState('')
  const platforms = geoByPlatform(rows)
  function prepare() {
    const round = geoRound(need, place, en)
    if (!round.length) {
      setNotice(t('Completá la tarea y la localidad.', 'Enter a task and location.'))
      return
    }
    const next = addGeoRound(rows, round, en)
    if (!next.added) {
      setNotice(t('Estas preguntas ya están en el registro.', 'These questions are already in your log.'))
      return
    }
    setRows(next.rows)
    setIndex(next.index)
    setNotice(t(`Agregamos ${next.added} filas. Elegí una respuesta abajo para empezar.`, `Added ${next.added} rows. Select an answer below to start.`))
  }
  const current = rows[index]
  const comparison = compareSource(site, current.url || '')
  const feedback = {
    invalid: t('Revisá las dos direcciones. Usá un dominio o un enlace web completo.', 'Check both addresses. Use a domain or a full web link.'),
    same: t('Coincide el dominio. Confirmá que la página respalde lo que dice la respuesta.', 'The domain matches. Check whether the page supports the answer.'),
    subdomain: t('Es un subdominio. Comprobá quién publica esa página antes de contarla.', 'This is a subdomain. Check who publishes that page before counting it.'),
    other: t('La fuente está en otro dominio. Si es un directorio, el enlace que aparece en la ficha no cuenta como cita directa de la IA.', 'The source is on another domain. A link inside a directory listing does not count as a direct AI citation.'),
  }[comparison]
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
      <div className="jn-builder">
        <h3>{t('Armá una prueba para tu negocio', 'Set up a test for your business')}</h3>
        <p>{t(
          'Escribí qué busca tu cliente, sin nombrar tu marca. Vas a tener tres preguntas para probar en ChatGPT y en el Modo IA de Google.',
          'Describe your customer’s task without naming your brand. Get three questions to try on both ChatGPT and Google AI Mode.',
        )}</p>
        <div className="jn-geo-pair">
          <label>{t('Necesito…', 'I need to…')}
            <input type="text" autoComplete="off" maxLength={120} placeholder={t('filmar reels en mi local', 'film reels in my store')}
              value={need} onChange={e => { setNeed(e.target.value); setNotice('') }} />
          </label>
          <label>{t('¿Dónde?', 'Where?')}
            <input type="text" autoComplete="off" maxLength={80} placeholder="Pilar, Buenos Aires"
              value={place} onChange={e => { setPlace(e.target.value); setNotice('') }} />
          </label>
        </div>
        <button type="button" onClick={prepare}>{t('Preparar preguntas', 'Prepare questions')} ↓</button>
        <small role="status">{notice}</small>
      </div>
      <p>{t(
        'Hacé cada prueba en una conversación nueva. Abrí las fuentes y completá los dos controles. Si no recibís una respuesta de IA, dejá la fila pendiente. Solo contamos las filas revisadas.',
        'Run each test in a new conversation. Open the sources and answer both checks. If you get no AI response, leave it pending. Only reviewed rows count.',
      )}</p>
      <div className="jn-results" role="status" aria-atomic="true">
        <div>{t('Revisadas', 'Reviewed')}<b>{reviewed} / {rows.length}</b></div>
        <div>{t('Menciones', 'Mentions')}<b>{percent(mentions)}</b></div>
        <div>{t('Citas al sitio', 'Site citations')}<b>{percent(citations)}</b></div>
      </div>
      {platforms.length > 1 && <ul className="jn-compare">
        {platforms.map(group => (
          <li key={group.platform}>
            <strong>{group.platform || t('Sin plataforma', 'Platform missing')} · {group.reviewed}/{group.total}</strong>
            <span>{t('Menciones', 'Mentions')} {percent(group.mentions)} · {t('Citas', 'Citations')} {percent(group.citations)}</span>
          </li>
        ))}
      </ul>}
      <div className="jn-geo-nav">
        <label>
          {t('Respuesta', 'Answer')}
          <select value={index} onChange={event => setIndex(+event.target.value)}>
            {rows.map((row, i) => (
              <option key={i} value={i}>
                {row.mention && row.citation ? '✓ ' : ''}{i + 1} · {row.platform ? row.platform + ' · ' : ''}{row.question || t('Sin pregunta', 'No question')}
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
        <div className="jn-geo-pair">
          <label>{t('Tu sitio para comparar', 'Your website for comparison')}
            <input inputMode="url" autoComplete="off" placeholder="ejemplo.com.ar" value={site} onChange={e => setSite(e.target.value)} />
          </label>
          <label>{t('URL final de la fuente', 'Final source URL')}
            <input type="url" placeholder="https://…" autoComplete="off" {...field('url')} />
          </label>
        </div>
        <small>{t('Comparamos los dominios en tu dispositivo. El registro sigue siendo manual.', 'We compare domains on your device. You still decide what to record.')}</small>
        <output className="jn-source-result" aria-live="polite">{feedback}</output>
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
