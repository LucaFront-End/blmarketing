import React, { useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import { Arrow } from '../components/Header.jsx'
import { analytics } from '../measurement.js'
import { href, label, enquiryHref, toolIDs } from '../pages/routes.js'
import { toolMeta as catalog } from './metadata.js'
import { topics, topicOf, suggestions } from './topics.js'
import { searchTools } from './search.js'
import { answers } from './answers.js'
import './generators.css'
import './visuals.css'
import './links.css'
import './textTools.css'
import { csv } from './csv.js'
import { calculateReport, inputs, months } from './monthlyReport.js'
import { Generator, Copy } from './Generators.jsx'
import './tools.css'
import { ingredientCosts } from './ingredientCosts.js'
import { RecipeCosts, recipeLines } from './RecipeCosts.jsx'

// A next step for tools where there is a direct continuation in a BL service.
const applyWith = {
  leads: ['google', 'Calculá el costo de Google Ads por presupuesto enviado', 'Calculate your cost per quote from Google Ads', '#b2b'],
  dishPrice: ['meta', '¿Cuánto podés invertir en anuncios por pedido?', 'How much can you spend on ads per order?'],
  report: ['meta', 'Cómo cruzamos la pauta con las ventas en Meta Ads', 'How we match Meta Ads spend to sales'],
  metaProfit: ['meta', 'Llevá el margen al presupuesto de Meta Ads', 'Plan Meta Ads spend from your margin'],
  compareAds: ['meta', 'Cómo elegir qué anuncio seguir mostrando', 'How to choose which ad to keep running'],
  roasFloor: ['meta', 'Cómo revisamos ventas de Meta Ads', 'How we review sales from Meta Ads'],
  frequency: ['meta', 'Cuándo renovar las piezas de una campaña', 'When to refresh your ad creative'],
  adMatches: ['google', 'Usá estas concordancias en una campaña de búsqueda', 'Apply these match types to a search campaign'],
  keywordClean: ['google', 'Convertí la lista en grupos de anuncios', 'Turn the list into ad groups'],
  seoClicks: ['seo', 'Cómo elegir qué página mejorar primero', 'How to choose which page to improve first'],
  serpPreview: ['seo', 'Revisá qué preguntas responde tu página', 'Check which questions your page answers'],
  productSchema: ['web', 'Cómo organizar las fichas de una tienda', 'Plan your shop’s product pages'],
  waLink: ['web', 'Dónde ubicar WhatsApp en una página de venta', 'Where to put WhatsApp on a sales page'],
  reelScript: ['film', 'Del guion a un rodaje en tu local', 'From your script to an on-site shoot'],
  contentCalendar: ['social', 'Cómo pasar del calendario a las publicaciones', 'From a content plan to published posts'],
}
const types = {
  calculator: ['Calculadoras', 'Calculators', 'Calculadora', 'Calculator'],
  generator: ['Generadores', 'Generators', 'Generador', 'Generator'],
  template: ['Plantillas', 'Templates', 'Plantilla', 'Template'],
}
const symbols = {
  ...Object.fromEntries(toolIDs.map((id) => [id, topics[topicOf[id]][2]])),
  qrWa: 'wa',
  socialCount: 'chat',
  webp: 'world',
  dishPrice: 'report',
  voiceRead: 'speaker',
  adBudget: 'target',
  waLink: 'wa',
  contentCalendar: 'schedule',
  metaProfit: 'report',
  utmLink: 'mouse',
  leads: 'meeting',
  engagement: 'chat',
  ecommerce: 'world',
  lifetime: 'orbit',
  occupancy: 'schedule',
  contentCost: 'video',
  compareAds: 'target',
  quote: 'copy',
  bio: 'chat',
  reelScript: 'video',
  planning: 'target',
  shootPlan: 'play',
  localSeo: 'world',
  brief: 'meeting',
  report: 'report',
}
function ToolCover({ id, en, children }) {
  const item = catalog[id]
  return (
    <div className="tk-hero tk-bound">
      <div>
        {item ? (
          <div className="tk-crumb">
            <a href={href('tools', en)}>← {en ? 'All tools' : 'Herramientas'}</a>
            <span>{types[item.kind][2 + Number(en)]}</span>
          </div>
        ) : (
          <span className="tk-over">
            <b>✳</b> {en ? 'Free to use · No sign-up' : 'Gratis y sin registro'}
          </span>
        )}
        <h1>
          {item ? (
            item.title[+en]
          ) : en ? (
            <>
              Marketing
              <br />
              tools<i>.</i>
            </>
          ) : (
            <>
              Herramientas
              <br />
              de marketing<i>.</i>
            </>
          )}
        </h1>
        <p>
          {item
            ? item.description[+en]
            : en
              ? '100 free tools to set prices, prepare campaigns, design content and turn enquiries into sales.'
              : '100 herramientas para poner precios, preparar campañas, crear contenido y convertir consultas en ventas.'}
        </p>
      </div>
      <div className="tk-art">
        <div className="tk-arc" aria-hidden="true">
          <b>✦</b>
          <b>✦</b>
        </div>
        <span>
          <Icon name={item ? symbols[id] : 'report'} />
        </span>
        {!item && (
          <>
            <span>
              <Icon name="video" />
            </span>
            <span>
              <Icon name="schedule" />
            </span>
          </>
        )}
        {children}
      </div>
    </div>
  )
}
function Tile({ id, en }) {
  const { kind, short, description } = catalog[id]
  return (
    <a className="tk-card" data-type={kind} href={href(id, en)}>
      <div>
        <span>
          <Icon name={symbols[id]} />
        </span>
        {types[kind][2 + Number(en)]}
        <Arrow diagonal />
      </div>
      <h3>{short[+en]}</h3>
      <p>{description[+en]}</p>
    </a>
  )
}

function Library({ en }) {
  const [filter, set] = useState('all')
  const [query, search] = useState('')
  const [topic, selectTopic] = useState('')
  const initial = !query.trim() && !topic && filter === 'all'
  const visible = searchTools(catalog, query, en, (id) =>
    [label(catalog[id].service, en), topics[topicOf[id]][+en], types[catalog[id].kind][+en]].join(' '),
  ).filter((id) => (!topic || topicOf[id] === topic) && (filter === 'all' || filter === catalog[id].kind))
  return (
    <section className="tk-bound tk-library">
      <div className="tk-bar">
        <div role="group" aria-label={en ? 'Filter by type' : 'Filtrar por tipo'}>
          {['all', ...Object.keys(types)].map((type) => (
            <button key={type} type="button" aria-pressed={type === filter} onClick={() => set(type)}>
              {type === 'all' ? (en ? 'All' : 'Todas') : types[type][+en]}
            </button>
          ))}
        </div>
        <select
          className="tk-topic"
          aria-label={en ? 'Select topic' : 'Elegí un tema'}
          value={topic}
          onChange={(e) => selectTopic(e.target.value)}
        >
          <option value="">{en ? 'All topics' : 'Todos los temas'}</option>
          {Object.entries(topics).map(([key, group]) => (
            <option value={key} key={key}>
              {group[+en]}
            </option>
          ))}
        </select>
        <label className="tk-search">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => search(event.target.value)}
            aria-label={en ? 'Search tools' : 'Buscar herramientas'}
            placeholder={en ? 'Try “Instagram”' : 'Probá con “Instagram”'}
          />
        </label>
      </div>
      <h2 className="tk-count" aria-live="polite">
        {initial ? (en ? 'Featured · ' : 'Destacadas · ') : ''}
        {visible.length}{' '}
        {initial
          ? en
            ? 'tools in the library'
            : 'herramientas en la biblioteca'
          : en
            ? visible.length === 1
              ? 'tool'
              : 'tools'
            : visible.length === 1
              ? 'herramienta'
              : 'herramientas'}
      </h2>
      <div className="tk-grid">
        {(initial ? visible.slice(0, 6) : visible).map((id) => (
          <Tile key={id} id={id} en={en} />
        ))}
      </div>
      {initial && (
        <div className="tk-directory">
          <h2>
            {en ? 'Browse by topic' : 'Explorá por tema'}
            <i>.</i>
          </h2>
          {Object.entries(topics).map(([key, group]) => {
            const ids = group[3].split(' ')
            return (
              <details key={key}>
                <summary>
                  <Icon name={group[2]} />
                  {group[+en]}
                  <small>{ids.length}</small>
                </summary>
                <div>
                  {ids.map((k) => (
                    <a key={k} href={href(k, en)}>
                      <span>{catalog[k].title[+en]}</span>
                      <Arrow diagonal />
                    </a>
                  ))}
                </div>
              </details>
            )
          })}
        </div>
      )}
      {!visible.length && (
        <div className="tk-empty">
          <p>
            {en ? 'Try another search or clear the filters.' : 'Probá con otra palabra o borrá los filtros.'}
          </p>
          <button
            type="button"
            className="tk-primary"
            onClick={() => {
              search('')
              set('all')
              selectTopic('')
            }}
          >
            {en ? 'View all tools' : 'Ver todas'}
          </button>
        </div>
      )}
      <a className="tk-end" href={href('blog', en)}>
        {en ? 'Read the marketing guides' : 'Leé las guías de marketing'}
        <Arrow diagonal />
      </a>
    </section>
  )
}

function Calculator({ id, item, en }) {
  const { fields, calculate } = item
  const defaults = Object.fromEntries(fields.map(([key, , , initial]) => [key, String(initial)]))
  const [values, update] = useState(defaults)
  const [currency, pick] = useState('ARS')
  const [recipe, setRecipe] = useState(null)
  const split = id === 'dishPrice' && recipe?.active
  const totals = split ? ingredientCosts(recipe.rows) : null
  const amounts = fields.some((f) => f[4] === 'money')
  const numbers = Object.fromEntries(
    Object.entries(values).map(([key, text]) => {
      const n = text.trim().replace(',', '.')
      return [key, /^(?:\d+\.?\d*|\.\d+)$/.test(n) ? Number(n) : NaN]
    }),
  )
  if (split) numbers.batch = totals.total
  const results = split && totals.total == null
    ? (en ? 'Check the price and both quantities for each ingredient.' : 'Revisá el precio y las dos cantidades de cada ingrediente.')
    : calculate(numbers, en)
  const format = (value, unit) => {
    const digits = unit === 'int' ? 0 : 2
    const options =
      Math.abs(value) > 0 && Math.abs(value) < 0.01 && digits
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: digits }
    const n = value.toLocaleString(en ? 'en-US' : 'es-AR', options)
    return unit === 'money'
      ? currency + ' ' + n
      : unit === 'percent'
        ? n + '%'
        : unit === 'ratio'
          ? n + '×'
          : n
  }
  const valid = Array.isArray(results)
  const lines = valid ? results.map(([name, v, unit]) => [name, format(v, unit)]) : []
  const summary = valid
    ? [
        item.title[+en],
        ...(split ? recipeLines(recipe.rows, totals, format, en) : []),
        ...fields.map((field) => field[en ? 2 : 1] + ' — ' + format(numbers[field[0]], field[4])),
        '',
        ...lines.map((line) => line.join(' — ')),
      ].join('\n')
    : ''
  return (
    <>
      {amounts && (
        <div className="tk-currency">
          <label>
            {en ? 'Currency' : 'Moneda'}
            <select value={currency} onChange={(e) => pick(e.target.value)}>
              {['ARS', 'MXN', 'USD'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <small>
            {en ? 'Labels only. No currency conversion.' : 'Los importes se mantienen al cambiar la moneda.'}
          </small>
        </div>
      )}
      {id === 'dishPrice' && (
        <RecipeCosts {...{ en, currency, recipe, setRecipe, format, totals }} />
      )}
      <div className="tk-fields">
        {fields.map(([key, es, english, , kind]) => (
          <label className="tk-field" key={key}>
            {en ? english : es}
            {kind === 'percent' ? ' (%)' : kind === 'money' ? ' (' + currency + ')' : ''}
            {key === 'batch' && split ? (
              <output className="tk-recipe-total" aria-live="polite">
                {totals.total == null ? '—' : format(totals.total, 'money')}
              </output>
            ) : <input
              inputMode={kind === 'int' ? 'numeric' : 'decimal'}
              maxLength={15}
              value={values[key]}
              onChange={(e) => update({ ...values, [key]: e.target.value })}
            />}
          </label>
        ))}
      </div>
      <small className="tk-note">
        {en
          ? 'Replace the sample numbers with your own, without thousands separators.'
          : 'Reemplazá los datos de ejemplo por los tuyos, sin separador de miles.'}
      </small>
      <div className="tk-output tk-results" aria-live="polite">
        {valid ? (
          lines.map(([name, text]) => (
            <div key={name}>
              <span>{name}</span>
              <strong>{text}</strong>
            </div>
          ))
        ) : (
          <p className="tk-error">{results}</p>
        )}
      </div>
      <div className="tk-actions">
        <Copy en={en} disabled={!valid} text={summary} label={en ? 'Copy results' : 'Copiar resultados'} />
        <button
          type="button"
          className="tk-secondary"
          onClick={() => {
            update(defaults)
            setRecipe(null)
            pick('ARS')
          }}
        >
          {en ? 'Reset example' : 'Restaurar ejemplo'}
        </button>
      </div>
    </>
  )
}

function MonthlyReport({ item, en }) {
  const [edits, setEdits] = useState({})
  const [next, setNext] = useState('')
  const sheet = item.rows[+en]
  const result = calculateReport(sheet, edits, en)
  const edited = Object.keys(edits).length > 0
  const complete = Object.keys(edits).length === inputs.length * months.length
  const summary = result.error ? '' : [
    !edited && (en ? 'Example with fictional data' : 'Ejemplo con datos ficticios'),
    edited && !complete && (en ? 'Draft · Check remaining sample figures' : 'Borrador · Revisá las cifras de ejemplo que quedan'),
    result.summary, result.comparison,
    next.trim() && (en ? 'Next step · ' : 'Próximo paso · ') + next.trim(),
  ].filter(Boolean).join('\n\n')
  return <>
    <h2 className="tk-report-heading">{en ? 'Monthly report for a restaurant client' : 'Informe mensual para un cliente gastronómico'}</h2>
    <p className="tk-note">
      {en ? 'Compare four Wednesdays in each month. Replace all example figures with your own, with no thousands separators. Count diners with bookings only.'
        : 'Compará cuatro miércoles de cada mes. Reemplazá todas las cifras de ejemplo, sin separador de miles. Contá solo a quienes vinieron con reserva.'}
    </p>
    <div className="tk-report-grid">
      {months.map(col => <strong key={col}>{sheet[0][col]}</strong>)}
      {inputs.map(i => <React.Fragment key={i}>
        <span>{sheet[i][0]} · {sheet[i][1]}</span>
        {months.map(col => {
          const key = i + '-' + col
          return <input key={key} aria-label={sheet[i][0] + ' · ' + sheet[0][col]}
            inputMode={i === 2 ? 'decimal' : 'numeric'} autoComplete="off"
            value={edits[key] ?? sheet[i][col]} maxLength={16}
            onChange={event => setEdits({ ...edits, [key]: event.target.value })} />
        })}
      </React.Fragment>)}
    </div>
    <label className="tk-field">
      {en ? 'Next step for the client (optional)' : 'Próximo paso para el cliente (opcional)'}
      <textarea rows={2} maxLength={300} value={next} onChange={e => setNext(e.target.value)}
        placeholder={en ? 'Try a reminder before the shift and review no-shows.' : 'Probar un recordatorio antes del turno y revisar las ausencias.'} />
    </label>
    <div className="tk-output tk-report-copy" aria-live="polite">
      {result.error ? <p className="tk-error">{result.error}</p> : summary}
    </div>
    <div className="tk-actions">
      <Copy en={en} text={summary} label={en ? 'Copy summary' : 'Copiar resumen'} />
      <button className="tk-secondary" type="button" onClick={() => { setEdits({}); setNext('') }}>
        {en ? 'Reset example' : 'Restaurar ejemplo'}
      </button>
    </div>
    {result.rows && <Template item={item} en={en} calculated={edited ? result.rows : null} />}
  </>
}

function Template({ item, en, calculated }) {
  const rows = calculated ?? item.rows[+en]
  const [columns, ...body] = rows
  const filename = item.slug[+en] + '.csv'
  const url = calculated || import.meta.env.DEV
    ? 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv(rows, en))
    : '/recursos/' + filename
  return (
    <>
      <div className="tk-actions">
        <a className="tk-primary" href={url} download={filename}>
          {en ? 'Download CSV' : 'Descargar CSV'} ↓
        </a>
        <Copy
          en={en}
          text={rows.map((row) => row.join('\t')).join('\n')}
          label={en ? 'Copy table' : 'Copiar tabla'}
        />
      </div>
      <p className="tk-note">
        {calculated ? (en
          ? 'The table includes your figures. Sources, actions and owners are examples. The next step you wrote appears only in the summary.'
          : 'La tabla incluye tus cifras. Las fuentes, acciones y responsables son ejemplos. El próximo paso que escribiste se copia solo con el resumen.')
        : en
          ? 'Paste the table into cell A1 of a blank spreadsheet or import the CSV with comma separation. The examples are fictional.'
          : 'Pegá la tabla en la celda A1 de Excel o Google Sheets. Si importás el CSV, elegí punto y coma como separador. Los datos son de ejemplo.'}
      </p>
      <div className="tk-table" tabIndex={0} role="region" aria-label={item.title[+en]}>
        <table>
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th key={i} scope="col">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, n) => (
              <tr key={n}>
                {row.map((value, i) =>
                  i === 0 ? (
                    <th scope="row" key={i}>
                      {value}
                    </th>
                  ) : (
                    <td key={i}>{value}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <small className="tk-note">
        {columns.length} {en ? 'columns' : 'columnas'} · {body.length} {en ? 'rows' : 'filas'} ·{' '}
        {en ? 'Scroll to explore' : 'Deslizá para ver el resto'} →
      </small>
    </>
  )
}

function Detail({ id, en, item, Panel }) {
  return (
    <div className="tk-bound">
      <div className="tk-split">
        <section
          className="tk-work"
          aria-label={item.title[+en]}
          onClick={(e) => {
            if (e.target.closest('button[data-export]:enabled, a[download]')) {
              analytics?.track({ event: 'tool_export_click', page_path: href(id, en) })
            }
          }}
        >
          {Panel ? (
            <Panel id={id} en={en} />
          ) : item.kind === 'calculator' ? (
            <Calculator key={id} id={id} en={en} item={item} />
          ) : item.kind === 'generator' ? (
            <Generator id={id} en={en} />
          ) : id === 'report' ? (
            <MonthlyReport en={en} item={item} />
          ) : (
            <Template item={item} en={en} />
          )}
        </section>
        <aside className="tk-side">
          <h2>{en ? 'How to use it' : item.kind === 'generator' ? 'Cómo usarlo' : 'Cómo usarla'}</h2>
          <p>{item.how[+en]}</p>
          <h3>{en ? 'Example' : 'Un ejemplo'}</h3>
          <p>{item.example[+en]}</p>
          <h3>{en ? 'Keep in mind' : 'Para tener en cuenta'}</h3>
          <p>{item.tip[+en]}</p>
          <div className="tk-share">
            <Copy
              en={en}
              text={'https://blmarketing.com.ar' + href(id, en)}
              label={en ? 'Copy link to this tool' : 'Copiar enlace a la herramienta'}
            />
            <small>{en ? 'The link leaves out your entries.' : 'El enlace no incluye tus datos.'}</small>
          </div>
          <a className="tk-guide" href={href(item.guide, en)}>
            {label(item.guide, en)} <Arrow diagonal />
          </a>
          {applyWith[id] && (
            <a className="tk-guide" href={href(applyWith[id][0], en) + (applyWith[id][3] ?? '')}
              onClick={() => analytics?.track({ event: 'tool_service_click', service: applyWith[id][0], page_path: href(id, en) })}>
              {applyWith[id][1 + Number(en)]} <Arrow diagonal />
            </a>
          )}
        </aside>
      </div>
      {answers[id] && (
        <section className="tk-answer">
          <h2>{answers[id][0][+en]}</h2>
          <p>{answers[id][1][+en]}</p>
        </section>
      )}
      <section className="tk-more">
        <div>
          <h2>
            {en ? 'Next steps' : 'Para seguir'}
            <i>.</i>
          </h2>
          <a href={href('tools', en)}>{en ? 'All tools' : 'Todas las herramientas'} ↗</a>
        </div>
        <div className="tk-grid">
          {suggestions[id].map((k) => (
            <Tile key={k} id={k} en={en} />
          ))}
        </div>
      </section>
      <a className="tk-end" href={enquiryHref(en, item.service)}>
        {en ? 'Talk to BL about ' : 'Hablemos de '}
        {label(item.service, en)}
        <Arrow diagonal />
      </a>
    </div>
  )
}

export function Tools({ id, en, Studio, item, Panel }) {
  return (
    <div className="tk" data-type={item?.kind || 'index'}>
      <Studio id={id} en={en} stage={ToolCover} scene={item?.service || 'services'} content={['tools']} />
      {item ? <Detail id={id} en={en} item={item} Panel={Panel} /> : <Library en={en} />}
    </div>
  )
}
