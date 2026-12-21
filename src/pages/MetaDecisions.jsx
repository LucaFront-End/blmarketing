import React, { useState } from 'react'
import { enquiryHref, href } from './routes.js'
import './metaDecisions.css'

// Same media spend for both ads. Compare cost per order, not cost per message.
function OrderTest({ en }) {
  const [orders, setOrders] = useState(5)
  const difference = Math.round(Math.abs(3 / orders - 1) * 100)
  const t = (es, eng) => (en ? eng : es)
  const result = orders === 3
    ? t('Empate. Cada pedido cuesta lo mismo en ambos anuncios.', 'A tie. Both ads have the same cost per order.')
    : t('Con B, cada pedido cuesta un ', 'With B, each order costs ') + difference +
      (orders > 3 ? t('% menos que con A.', '% less than with A.') : t('% más que con A.', '% more than with A.'))
  return (
    <div className="md-test">
      <div className="md-row">
        <b>{t('Anuncio', 'Ad')}</b><span>WhatsApp</span><span>{t('Pedidos', 'Orders')}</span>
      </div>
      <div className="md-row"><b>A</b><span>36 chats</span><strong>3</strong></div>
      <div className="md-row"><b>B</b><span>20 chats</span><strong>{orders}</strong></div>
      <label>
        {t('Cambiá los pedidos de B', 'Adjust orders from B')}
        <input type="range" value={orders} min="1" max="10" step="1"
          onChange={(e) => setOrders(Number(e.target.value))} />
      </label>
      <output aria-live="polite">{result}</output>
    </div>
  )
}

export function MetaDecisions({ en }) {
  const t = (es, eng) => (en ? eng : es)
  return (
    <>
      <section className="md-block">
        <div>
          <span className="sv-small">{t('Simulación · Datos ficticios', 'Simulation · Sample data')}</span>
          <h2>{t('¿Qué anuncio te conviene?', 'Which ad is worth keeping?')}</h2>
          <p>{t(
            'Imaginá que invertiste lo mismo en los dos anuncios de sushi. El primero generó más chats. Si los pedidos dejan el mismo margen, ¿en cuál pagaste menos por vender?',
            'Imagine you spent the same amount on both sushi ads. The first one started more chats. If every order has the same margin, which ad cost less per sale?',
          )}</p>
          <p>{t(
            'Dividí la inversión de cada anuncio por los pedidos confirmados. Antes de subir el presupuesto, repetí la prueba en días comparables y descontá cancelaciones.',
            'Divide each ad’s spend by its confirmed orders. Before increasing the budget, repeat the test on comparable days and account for cancellations.',
          )}</p>
          <a className="bl-text-link" href={href('metaProfit', en)}>
            {t('Calcular la rentabilidad de mi campaña', 'Check my campaign’s profitability')} ↗
          </a>
        </div>
        <OrderTest en={en} />
      </section>
      <section className="md-block md-questions">
        <div>
          <span className="sv-small">{t('Antes de contratar', 'Before hiring an agency')}</span>
          <h2>{t('Publicidad en Facebook e Instagram', 'Facebook and Instagram ads')}<i>.</i></h2>
          <a className="bl-text-link" href={enquiryHref(en, 'meta')}>
            {t('Revisar mi campaña con BL', 'Review my campaign with BL')} ↗
          </a>
        </div>
        <div>
          <details open>
            <summary>{t('¿Qué incluye la gestión de Meta Ads?', 'What does Meta Ads management cover?')}</summary>
            <p>{t(
              'Revisamos la cuenta, preparamos los anuncios y acordamos qué cuenta como venta. Cada semana cruzamos las consultas con los pedidos que registró tu equipo. En el informe separamos lo invertido, los contactos útiles y el costo por cliente.',
              'We review your account, make the ads and agree on what counts as a sale. Each week we check enquiries against the orders your team logged. Reports separate spend, qualified contacts and cost per customer.',
            )}</p>
          </details>
          <details>
            <summary>{t('¿Cuánto conviene invertir en Argentina?', 'How much should I spend in Argentina?')}</summary>
            <p>{t(
              'Partimos de lo que te queda por venta después de producto, comisiones y envío. Si podés destinar el 30 % de ese margen a pauta y cerrás una de cada cinco consultas, el límite por consulta es el 6 % del margen. Es un ejemplo. Al presupuestar separamos honorarios e inversión en Meta.',
              'Start with what remains per sale after product costs, fees and shipping. If 30% of that margin is available for ads and one in five enquiries converts, your ceiling per enquiry is 6% of the margin. This is an example. We quote agency fees separately from media spend.',
            )}</p>
          </details>
          <details>
            <summary>{t('¿WhatsApp, formulario o tienda online?', 'WhatsApp, a form or an online store?')}</summary>
            <p>{t(
              'Para reservar una mesa, pedimos fecha y cantidad de personas por WhatsApp. Para cotizar un mueble, un formulario puede pedir medidas y zona. Si vendés online, probamos una compra de punta a punta y contrastamos el registro con los pedidos de la tienda.',
              'For a table booking, we ask for a date and party size on WhatsApp. A furniture quote form can ask for dimensions and area. For online sales we test a full purchase and compare tracking against store orders.',
            )}</p>
          </details>
          <details>
            <summary>{t('¿Me sirve más Meta Ads o Google Ads?', 'Should I start with Meta Ads or Google Ads?')}</summary>
            <p>{t(
              'Si la gente todavía no conoce tu menú del mediodía, probaríamos un reel para quienes están cerca. Si alguien ya busca un servicio puntual en Pilar, podemos captar ese pedido con ',
              'If few people know your lunch menu, we would test a reel nearby. If someone is already looking for a specific service in Pilar, we can reach them with ',
            )}<a className="bl-text-link" href={href('google', en)}>Google Ads</a>.</p>
          </details>
          <details>
            <summary>{t('¿Pueden filmar los anuncios en mi local?', 'Can you film the ads at my business?')}</summary>
            <p>{t('Sí. Desde Pilar coordinamos ', 'Yes. From Pilar we arrange ')}
              <a className="bl-text-link" href={href('zonaNorte', en)}>{t('rodajes en Zona Norte', 'shoots across Zona Norte')}</a>.
              {t(' Si también necesitás redes y web, consultá qué incluye el ', ' If you also need social media and a website, explore the ')}
              <a className="bl-text-link" href={href('captacion', en)}>{t('plan Captación', 'Captación plan')}</a>.
            </p>
          </details>
        </div>
      </section>
    </>
  )
}
