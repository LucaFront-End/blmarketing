import React, { useState } from 'react'
import { enquiryHref, href } from './routes.js'
import { guideSheets } from './guideSheets.js'
import { afterCancellations, sampleChats, sampleOrders } from './metaOrders.js'
import './metaDecisions.css'

function OrderTest({ en }) {
  const [cancelled, setCancelled] = useState(0)
  const { deliveredA, deliveredB, change } = afterCancellations(cancelled)
  const t = (es, eng) => (en ? eng : es)
  const result = change === null
    ? t('Se cancelaron todos los pedidos de B. Sin entregas no podemos calcular el costo por pedido.', 'All orders from B were cancelled. With no deliveries, there’s no cost per delivered order to compare.')
    : change === 0
      ? t('Empate. Los dos anuncios cuestan lo mismo por entrega.', 'Both ads cost the same per delivered order.')
      : t('Con B, gastás un ', 'With B, you spend ') + Math.abs(change) +
        (change < 0 ? t('% menos en publicidad por entrega que con A.', '% less per delivery than with A.') : t('% más en publicidad por entrega que con A.', '% more per delivery than with A.'))
  return (
    <div className="md-test">
      <table aria-label={t('Pedidos entregados por anuncio', 'Delivered orders by ad')}>
        <thead>
          <tr>
            <th scope="col">{t('Anuncio', 'Ad')}</th><th scope="col">Chats</th>
            <th scope="col">{t('Pedidos', 'Orders')}</th><th scope="col">{t('Entregas', 'Delivered')}</th>
          </tr>
        </thead>
        <tbody>
          {[deliveredA, deliveredB].map((delivered, i) => (
            <tr key={i}>
              <th scope="row">{i ? 'B' : 'A'}</th><td>{sampleChats[i]}</td>
              <td>{sampleOrders[i]}</td><td><strong>{delivered}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
      <label>
        {t('Cancelaciones de B', 'Cancelled orders from B')} <span aria-hidden="true">{cancelled} / {sampleOrders[1]}</span>
        <input type="range" value={cancelled} min="0" max={sampleOrders[1]} step="1"
          onChange={(e) => setCancelled(Number(e.target.value))} />
      </label>
      <output aria-live="polite">{result}</output>
    </div>
  )
}

export function MetaDecisions({ en }) {
  const t = (es, eng) => (en ? eng : es)
  const sheet = guideSheets.chatSales.slug[+en]
  return (
    <>
      <section className="md-block">
        <div>
          <span className="sv-small">{t('Simulación · Datos ficticios', 'Simulation · Sample data')}</span>
          <h2>{t('¿Y si cancelan pedidos?', 'What if customers cancel?')}</h2>
          <p>{t(
            'El local entregó todos los pedidos del anuncio A. Mové el control para cancelar algunos de B y fijate cuándo cambia la decisión.',
            'The restaurant delivered every order from ad A. Move the slider to cancel orders from B and see when your decision changes.',
          )}</p>
          <p>{t(
            'Para saber cuánto pagaste en publicidad por cada entrega, dividí la inversión de cada anuncio por los pedidos que llegaron a destino. Los dos anuncios siguen con el mismo presupuesto.',
            'Divide each ad’s spend by the orders actually delivered to find the ad cost per delivery. Both ads still have the same spend.',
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
          <p>{t(
            'Así adaptaríamos la promoción de 24 piezas para un local de Pilar.',
            'Here’s how we’d adapt the 24-piece offer for a restaurant in Pilar, Argentina.',
          )}</p>
          <p><strong>Facebook Ads.</strong> {t(
            '«¿Pasás por Pilar a la vuelta del trabajo?» En el feed mostraríamos la caja completa y hasta qué hora podés pasar a buscarla.',
            '“Passing through Pilar on your way home from work?” The feed ad would show the full box and the latest pickup time.',
          )}</p>
          <p><strong>Instagram Ads.</strong> {t(
            'En un reel repartiríamos las piezas en dos platos para mostrar la porción. Cerraríamos con el horario y un botón para pedir por WhatsApp.',
            'In a Reel we’d split the pieces between two plates to show portion sizes, then show the pickup hours and a button to order on WhatsApp.',
          )}</p>
          <a className="bl-text-link" href={enquiryHref(en, 'meta')}>
            {t('Revisar mi campaña con BL', 'Review my campaign with BL')} ↗
          </a>
        </div>
        <div>
          <details open>
            <summary>{t('¿Qué hace una agencia de Facebook Ads?', 'What does a Facebook Ads agency do?')}</summary>
            <p>{t(
              'En BL Marketing gestionamos campañas de Meta Ads en Argentina. Acordamos a quién llegar, producimos las piezas y configuramos la medición. En el ejemplo de Pilar, te mostraríamos cuánto se invirtió en cada versión, qué pedidos pudimos asociar con ella y qué probaríamos en la siguiente tanda.',
              'BL Marketing manages Meta Ads campaigns in Argentina. We agree on the audience, produce the ads and set up tracking. For the Pilar example, we’d show spend by version, which orders we could match to each one and what we’d test next.',
            )}</p>
            <p>{t(
              'Para probar el informe con tus números, usá una fila por anuncio y el mismo período para ambos. En el ejemplo de la planilla, cada anuncio costó $60.000. A generó 60 chats y seis pedidos pagos. B generó 30 chats y nueve pedidos pagos. Si cada venta aporta $10.000 antes de pauta, A cubre la inversión y a B le quedan $30.000. Probá qué pasa si a B le devuelven tres pedidos.',
              'Try the report with one row per ad over the same period. In the worksheet example, each ad cost ARS 60,000. A got 60 chats and B only 30. Yet B brought in nine paid orders and A brought in six. At ARS 10,000 per sale before ads, B contributes ARS 30,000 after ad spend and A breaks even. Try entering three returns for B.',
            )}</p>
            <p><a href={'/recursos/' + sheet + '.csv'} download>
              {t('Descargar la planilla de ventas por anuncio', 'Download the sales worksheet by ad')} · CSV ↓
            </a></p>
          </details>
          <details>
            <summary>{t('¿Cómo sé si vendí por Facebook Ads o por Instagram Ads?', 'How do I tell Facebook Ads sales from Instagram Ads sales?')}</summary>
            <p>{t(
              'Probá ambos anuncios desde el celular. Para el combo, el chat podría abrir con «Vi las 24 piezas en Facebook. ¿Puedo pasar a las 20?» En el reel usá el mismo mensaje con Instagram. Para reservar una mesa, ofrecé otro acceso que pida día y cantidad de personas.',
              'Try both ads on your phone. For pickup, the chat could open with “I saw the 24-piece box on Facebook. Can I pick it up at 8 pm?” Use the same message with Instagram for the Reel. Give table bookings a separate link asking for the date and party size.',
            )}</p>
            <p>{t(
              'En el registro del local, anotá la fuente junto al número de pedido y marcá si se entregó. Si el cliente cambió el mensaje y no podés identificar el origen, dejalo sin atribuir. ',
              'Log the source next to the order number and mark whether it was delivered. If the customer edited the message and the source is unclear, leave it unattributed. ',
            )}<a href={href('measure', en)}>{t('Ver cómo registrar consultas y ventas', 'See how to log enquiries and sales')}</a>.</p>
            <p>{t('En nuestra ', 'In our ')}<a href={href('observatory', en) + '#pilar'}>{t('muestra de 24 restaurantes de Pilar', 'sample of 24 restaurants in Pilar')}</a>{t(
              ', 17 páginas tenían WhatsApp y en 9 el botón o el mensaje indicaba que servía para reservar. Revisamos los accesos públicos, sin hacer pedidos.',
              ', 17 pages linked to WhatsApp and 9 explicitly mentioned bookings in the button or prefilled message. We checked public links without placing orders.',
            )}</p>
          </details>
          <details>
            <summary>{t('¿Cómo comparo la propuesta de un consultor con la de una agencia?', 'How do I compare a consultant’s proposal with an agency’s?')}</summary>
            <p>{t(
              'Pedí a ambos un ejemplo de informe y una lista de tareas. ¿Quién filma y edita? ¿Quién revisa los pedidos con tu equipo? ¿Qué cambiaría si aumentan los chats y bajan las ventas? Con esas respuestas podés comparar los honorarios y el trabajo que quedaría a tu cargo.',
              'Ask both for a sample report and a breakdown of responsibilities. Who films and edits? Who checks orders with your team? What would they change if chats rose but sales fell? Compare the fees alongside the work your team would still need to do.',
            )}</p>
          </details>
          <details>
            <summary>{t('¿Qué necesito para cambiar de agencia?', 'What do I need to switch agencies?')}</summary>
            <p>{t(
              'Antes del cambio, verificá que tu negocio conserve el control de la página, Instagram y la cuenta publicitaria. Pedí el historial de campañas y un registro de los pedidos del mismo período. En la primera revisión comparamos un anuncio con sus conversaciones y ventas. Para dar acceso al equipo usá permisos de Meta y conservá tu contraseña.',
              'First verify your business controls its Page, Instagram profile and ad account. Request the campaign history and an order log for the same period. In the first review we match one ad to conversations and sales. Grant access through Meta permissions and keep your password private.',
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
            <p>{t('Sí. Desde ', 'Yes. From ')}<a href={href('pilar', en)}>Pilar</a>{t(' coordinamos ', ' we arrange ')}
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
