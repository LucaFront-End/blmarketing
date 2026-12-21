import React, { useState } from 'react'
import { Studio } from './Studio.jsx'
import { href } from './routes.js'
import { ToolNote } from './ToolNote.jsx'
import './enquiries.css'

function Story({ en, children, step, story }) {
  const [caption, title, detail] = story[step]
  return (
    <div className="eq-hero">
      <div className="eq-moat" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {children}
      <div className="eq-title">
        <span>{en ? 'BL guide' : 'Guía de BL'}</span>
        <h1>
          {en ? 'Tracking WhatsApp enquiries' : 'Cómo medir consultas de WhatsApp'}
          <i>.</i>
        </h1>
        <a className="fd-anchor" href="#calculadora">
          {en ? 'Try the calculator' : 'Probar la calculadora'}
        </a>
      </div>
      <div className="eq-meter" aria-hidden="true">
        {story.map(([stage, num], i) => (
          <div key={stage} data-chosen={i === step}>
            <b>{num}</b>
            <span>{stage}</span>
          </div>
        ))}
      </div>
      <div className="eq-detail" aria-live="polite">
        <b>
          {title} {caption.toLowerCase()}
        </b>
        <p>{detail}</p>
      </div>
    </div>
  )
}

export function Enquiries({ en }) {
  const [data, update] = useState(['100', '34', '8'])
  const t = (es, eng) => (en ? eng : es)
  const [clicks, chats, sales] = data.map(Number)
  const valid =
    data.every((x) => x !== '' && Number.isSafeInteger(Number(x)) && Number(x) >= 0) &&
    clicks >= chats &&
    chats >= sales
  const rate = (n, d) =>
    !valid || !d
      ? '—'
      : new Intl.NumberFormat(en ? 'en-US' : 'es-AR', {
          style: 'percent',
          maximumFractionDigits: 1,
        }).format(n / d)
  return (
    <div className="eq">
      <Studio id="measure" en={en} stage={Story} scene="contact" />
      <section className="sp-bound eq-grid" id="calculadora">
        <div>
          <h2>
            {t('De la consulta a la venta', 'From chat to sale')}
            <i>.</i>
          </h2>
          <p>
            {t(
              'Probá con tus datos de un mismo período y una misma campaña. Contá cada persona una sola vez por etapa. Los valores iniciales son un ejemplo.',
              'Use unique people at each stage of one campaign over the same period. The starting values are an example.',
            )}
          </p>
          <p>
            {t(
              'Un clic sólo indica que alguien abrió el canal. Para contar una consulta, comprobá que llegó un mensaje. Anotá la venta cuando tu negocio la confirme.',
              'A click only means someone opened the channel. Count an enquiry when the message arrives and a sale when your business confirms it.',
            )}
          </p>
          <a
            className="fd-anchor"
            download
            href={en ? '/recursos/bl-whatsapp-en.csv' : '/recursos/bl-whatsapp-es.csv'}
          >
            {t('Descargar planilla de seguimiento (CSV)', 'Download tracking template (CSV)')}
          </a>
        </div>
        <div className="eq-cal">
          {[
            t('Personas que hicieron clic', 'People who clicked'),
            t('Consultas recibidas', 'Enquiries received'),
            t('Ventas confirmadas', 'Confirmed sales'),
          ].map((label, i) => (
            <label key={label}>
              {label}
              <input
                inputMode="numeric"
                min="0"
                step="1"
                type="number"
                value={data[i]}
                onChange={(e) => update(data.map((v, n) => (n === i ? e.target.value : v)))}
              />
            </label>
          ))}
          <output aria-live="polite">
            {valid ? (
              <>
                {t('Del clic al chat', 'Click to chat')}
                <b>{rate(chats, clicks)}</b>
                {t('Del chat a la venta', 'Chat to sale')}
                <b>{rate(sales, chats)}</b>
              </>
            ) : (
              <span>
                {t(
                  'Usá números enteros desde cero. Cada etapa puede tener como máximo tantas personas como la anterior.',
                  'Use whole numbers starting at zero. Each step can have at most as many people as the previous one.',
                )}
              </span>
            )}
          </output>
          <button className="fd-anchor" onClick={() => update(['100', '34', '8'])}>
            {t('Restablecer ejemplo', 'Reset example')}
          </button>
        </div>
      </section>
      <section className="sp-bound eq-grid">
        <h2>
          {t('Qué revisar primero', 'What to check first')}
          <i>.</i>
        </h2>
        <div>
          <h3>{t('Hay clics y pocos mensajes', 'Few messages after clicks')}</h3>
          <p>
            {t(
              'Probá el enlace desde un teléfono. Verificá el número y cuánto tiene que escribir el cliente. Un mensaje corto con el producto ya elegido facilita el primer contacto.',
              'Test the link on a phone. Check the number and how much typing is needed. A short message naming the product can make it easier to reach out.',
            )}
          </p>
          <h3>{t('Hay mensajes y pocas ventas', 'Few sales after messages')}</h3>
          <p>
            {t(
              'Anotá el motivo por el que se frenó cada conversación. Si se repiten las dudas por horarios, cobertura o disponibilidad, respondelas en la página o el anuncio.',
              'Record why each conversation stopped. If people often ask about availability, hours or delivery areas, answer those questions in the ad or on the page.',
            )}
          </p>
          <ToolNote id="measure" en={en} />
          <div className="br-links">
            <a href={href('meta', en)}>Meta Ads</a>
            <a href={href('google', en)}>Google Ads</a>
            <a href={href('captacion', en)}>Captación</a>
          </div>
        </div>
      </section>
    </div>
  )
}
