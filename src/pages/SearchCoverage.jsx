import React, { useEffect, useRef, useState } from 'react'
import { enquiryHref, href } from './routes.js'
import { coverageCost, quoteCost } from './searchCoverage.js'
import './searchCoverage.css'

function BusinessQuotes({ en, spend, served, format }) {
  const t = (es, eng) => en ? eng : es
  const panel = useRef(null)
  useEffect(() => {
    const openQuoteCalculator = () => {
      if (location.hash === '#b2b' && panel.current) panel.current.open = true
    }
    openQuoteCalculator()
    window.addEventListener('hashchange', openQuoteCalculator)
    return () => window.removeEventListener('hashchange', openQuoteCalculator)
  }, [])
  const [quoted, setQuoted] = useState('3')
  const [pending, setPending] = useState('2')
  const result = /^\d+$/.test(quoted) && /^\d+$/.test(pending)
    ? quoteCost(spend, served, Number(quoted), Number(pending))
    : null
  return (
    <details className="coverage-b2b" id="b2b" ref={panel}>
      <summary>{t('Google Ads B2B en Buenos Aires · ¿Cuánto cuesta llegar a cotizar?', 'B2B Google Ads in Buenos Aires · What does a quote cost?')}</summary>
      <p>{t(
        'Probá los números de arriba con un alquiler de autoelevadores. Compras puede escribir desde Capital y pedir la entrega en Tortuguitas. Para decidir si el pedido entra en zona, usá la dirección de la planta.',
        'Try the figures above with a forklift rental. A buyer in Buenos Aires city may need delivery in Tortuguitas. Use the factory address to decide whether the request is in your service area.',
      )}</p>
      <p id="b2b-hint">{t(
        'De las consultas de tu zona, contá las que ya recibieron precio y las que siguen en evaluación. Si reenviaste el presupuesto, contalo una sola vez.',
        'Of the local enquiries, count those already quoted and those still under review. Count revised quotes only once.',
      )}</p>
      <div className="coverage-fields">
        {[[t('Con presupuesto', 'Quoted'), quoted, setQuoted], [t('Pendientes', 'Pending'), pending, setPending]].map(([label, value, setValue]) => (
          <label key={label}>{label}
            <input type="text" inputMode="numeric" autoComplete="off" value={value}
              aria-invalid={served != null && !result} aria-describedby="b2b-hint b2b-cost"
              onChange={e => setValue(e.target.value)} />
          </label>
        ))}
      </div>
      <output id="b2b-cost" aria-live="polite" aria-atomic="true">
        {served == null ? t('Revisá primero los datos de arriba.', 'Check the campaign figures above first.')
          : !result ? t('Ingresá cantidades enteras desde cero. La suma no puede superar las consultas de tu zona.', 'Enter whole numbers starting at zero. Their sum cannot exceed local enquiries.')
          : <>
            <span>{t('Sin cotizar y fuera de evaluación', 'Closed without a quote')} <b>{result.other}</b></span>
            <span>{t('Costo por presupuesto enviado', 'Cost per quote sent')} <b>{result.current == null ? t('Aún sin cotizaciones', 'No quotes yet') : format.format(result.current)}</b></span>
            {Number(pending) > 0 && <span>{t('Si cotizás todos los pendientes', 'If all pending requests get quotes')} <b>{format.format(result.ifAllQuoted)}</b></span>}
          </>}
      </output>
      <p>{t(
        'Dividimos la pauta total por los pedidos que recibieron precio. El escenario con pendientes mantiene la misma inversión. Compará campañas con el mismo plazo de seguimiento y verificá por separado qué alquileres se cerraron.',
        'We divide total ad spend by the requests that received quotes. The pending scenario holds spend constant. Compare campaigns over the same follow-up window and verify completed rentals separately.',
      )}</p>
      <a className="bl-text-link" href={href('tortuguitas', en)}>{t('Preparar un pedido para la planta en Tortuguitas', 'Prepare a request for the Tortuguitas plant')} ↗</a>
      <a className="bl-text-link" href={href('quoteFunnel', en)}>{t('Medir cuántos presupuestos terminaron en venta', 'Measure how many quotes became sales')} ↗</a>
    </details>
  )
}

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
        <p>
          {t('¿Cómo sabés si el anuncio trajo trabajo? En la ', 'Did the ad bring in a job? Use the ')}
          <a className="bl-text-link" href={href('leads', en)}>
            {t('planilla de seguimiento de ventas', 'sales follow-up spreadsheet')}
          </a>
          {t(
            ' anotá el origen, la localidad y quién sigue cada pedido. Si el cliente manda las medidas mañana, actualizá la misma fila. Al cierre del mes, filtrá por Google Ads y compará los presupuestos enviados con los trabajos confirmados.',
            ' to log the source, town and owner of each request. If the customer sends measurements tomorrow, update the same row. At month end, filter by Google Ads and compare quotes sent with jobs won.',
          )}
        </p>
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
        {!mx && <BusinessQuotes en={en} spend={Number(values[0])} served={costs?.served} format={format} />}
      </div>
    </section>
  )
}
