import React, { useState } from 'react'
import { enquiryHref, href } from './routes.js'
import { coverageCost } from './searchCoverage.js'
import './searchCoverage.css'

export function SearchCoverage({ en, mx }) {
  const t = (es, eng) => (en ? eng : es)
  const currency = mx ? 'MXN' : 'ARS'
  const [values, setValues] = useState([mx ? '2400' : '120000', '12', '4'])
  const labels = [
    t('Pauta en ', 'Ad spend in ') + currency,
    t('Consultas', 'Enquiries'),
    t('Fuera de zona', 'Out of area'),
  ]
  const invalid = values.some(v => !/^\d+$/.test(v))
  const costs = invalid ? null : coverageCost(...values.map(Number))
  const format = new Intl.NumberFormat(en ? 'en-US' : mx ? 'es-MX' : 'es-AR', {
    style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  })
  return (
    <section className="md-block search-coverage" aria-labelledby="coverage-title">
      <div>
        <span className="sv-small">{t('Google Ads · Calculadora', 'Google Ads · Calculator')}</span>
        <h2 id="coverage-title">{t('¿Cuánto cuesta una consulta de tu zona?', 'What does a local enquiry cost?')}</h2>
        <p>{t(
          'El taller recibió 12 pedidos de presupuesto. Cuatro pedían retirar el sillón fuera del recorrido del flete. ¿Qué cambia si contás solo los que puede atender?',
          'The workshop received 12 quote requests. Four pickups were outside its delivery area. What changes when you count only the jobs it can reach?',
        )}</p>
        <p>{t(
          'Usá la inversión y las consultas de una misma campaña y período. Contá cada pedido una vez, aunque haya varios mensajes. Dividimos la pauta por las consultas dentro de la zona, antes de saber cuántas terminaron en venta.',
          'Use ad spend and enquiries from the same campaign and period. Count each request once, even if it took several messages. We divide spend by in-area enquiries, before checking how many became sales.',
        )}</p>
        {!mx && <a className="bl-text-link" href={href('delViso', en)}>
          {t('Comparar recorridos de reparto en Del Viso', 'Compare delivery routes in Del Viso')} ↗
        </a>}
      </div>
      <div className="coverage-panel">
        <span className="sv-small">{t('Ejemplo editable · Datos ficticios', 'Editable example · Sample data')}</span>
        <div className="coverage-fields">
          {labels.map((label, i) => (
            <label key={i}>{label}
              <input type="text" inputMode="numeric" autoComplete="off" value={values[i]}
                aria-invalid={!/^\d+$/.test(values[i]) || (i === 1 && !Number(values[i])) ||
                  (i === 2 && Number(values[2]) > Number(values[1]))}
                aria-describedby="coverage-format"
                onChange={e => {
                  const next = e.target.value
                  setValues(prev => prev.map((v, j) => i === j ? next : v))
                }} />
            </label>
          ))}
        </div>
        <small id="coverage-format">{t('Números enteros sin puntos ni comas.', 'Use whole numbers without separators.')}</small>
        <output aria-live="polite" aria-atomic="true">
          {!costs ? t(
            'Usá solo dígitos en los tres campos. Necesitás al menos una consulta y las de fuera de zona no pueden superar el total.',
            'Use digits only in all three fields. Enter at least one enquiry and keep out-of-area enquiries at or below the total.',
          ) : <>
            <span>{t('Por consulta', 'Per enquiry')} <b>{format.format(costs.perEnquiry)}</b></span>
            <span>{t('Dentro de zona', 'In area')} <b>{costs.served} / {Number(values[1])}</b></span>
            {costs.perLocal === null
              ? t('Todas quedaron fuera de zona. Todavía no se puede calcular un costo local.', 'All requests were outside the service area. A local cost cannot be calculated yet.')
              : <span>{t('Por consulta local', 'Per local enquiry')} <b>{format.format(costs.perLocal)}</b></span>}
          </>}
        </output>
        <details>
          <summary>{t('¿Qué revisaría BL en la campaña?', 'What would BL check in the campaign?')}</summary>
          <p>{t(
            'Primero compararíamos la localidad escrita en la búsqueda con la dirección de retiro que pidió la persona. Si difieren, antes de excluir un barrio probaríamos aclarar el recorrido en el anuncio y pedir la localidad de retiro en la web.',
            'We would compare the place named in the search with the pickup location requested. If they differ, we would test listing the service area in the ad and asking for the pickup town on the site before excluding a neighbourhood.',
          )}</p>
          <a className="bl-text-link" href={enquiryHref(en, 'google', mx)}>
            {t('Revisar mi campaña con BL', 'Review my campaign with BL')} ↗
          </a>
        </details>
      </div>
    </section>
  )
}
