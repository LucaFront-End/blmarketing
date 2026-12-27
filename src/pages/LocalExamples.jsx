import React from 'react'
import { BuyerExample } from './BuyerExamples.jsx'
import { TableCost } from './TableCost.jsx'
import { href } from './routes.js'
import { adDistricts } from './adDistricts.js'

const sanMiguel = adDistricts.find(item => item.name === 'San Miguel')

export function LocalExample({ id, en }) {
  const t = (es, english) => en ? english : es
  if (id === 'pilar') return (
    <BuyerExample
      area en={en} id={id}
      tag={t('Guion de ejemplo · 15 segundos', 'Sample script · 15 seconds')}
      heading={t('¿Cómo es la primera visita?', 'What’s the first visit like?')}
      rows={[
        ['00—03 s', t('Desde la vereda, filmamos la puerta y un punto de referencia. «¿Es tu primera vez en el consultorio?»', 'From the street, film the entrance and a nearby landmark. “Visiting our office for the first time?”')],
        ['03—10 s', t('Seguimos a la profesional hasta el escritorio. «Cuando llegues, avisá en recepción y te pasamos a buscar».', 'Follow the practitioner to their desk. “Check in at reception and we’ll come get you.”')],
        ['10—15 s', t('Cerramos con el acceso a la agenda. «Elegí el día y consultá los horarios disponibles en Pilar».', 'Show the booking page. “Pick a day and ask about available times in Pilar.”')],
      ]}
      detail={t('Propuesta para un consultorio. Filmamos antes de abrir, sin pacientes ni fichas a la vista.', 'Illustrative concept. Shoot before opening with no patients or records in view.')}
      to="shootPlan" link={t('Preparar mi hoja de rodaje', 'Prepare a shot list')}
    >
      {t('Para un consultorio en Pilar, filmamos el acceso y mostramos dónde estacionar. En la web dejamos el mapa y la agenda de esa sede. En el anuncio de Instagram invitamos a pedir turno.', 'For a practice in Pilar, we film the entrance and show where to park. The website pairs a map with that location’s booking calendar. The Instagram ad invites patients to book.')}
      <br /><br />
      {t('Supongamos que el viernes hay 20 turnos, se reservan 16 y asisten 12 personas. Quedaron cuatro horarios libres y hubo cuatro ausencias. Antes de invertir más, probá un recordatorio con la ubicación y medí la ', 'Say Friday has 20 slots, 16 bookings and 12 visits. Four slots went unbooked and four were no-shows. Before spending more, test a reminder with directions and measure ')}
      <a className="bl-text-link" href={href('occupancy', en)}>{t('ocupación real de la agenda', 'actual appointment occupancy')}</a>.
    </BuyerExample>
  )
  if (id === 'sanMiguel') return (
    <BuyerExample
      area en={en} id={id}
      tag={t('Ejemplo de campaña local · Meta Ads', 'Local campaign example · Meta Ads')}
      heading={t('Un WhatsApp por sucursal', 'Two branches, two chats')}
      rows={[
        [t('San Miguel · Para llevar', 'San Miguel · Takeaway'), t('El reel muestra el café listo para retirar. El mensaje sugerido dice «Paso por San Miguel a las 9. ¿Puedo encargar dos cafés y medialunas?»', 'Show takeaway coffee ready for pickup. Suggested message — “Can I order two coffees and croissants for 9 am in San Miguel?”')],
        [t('Muñiz · Para quedarse', 'Muñiz · Dine in'), t('El video recorre el patio. El mensaje dice «¿Tienen mesa para cuatro este sábado a las 17 en Muñiz?»', 'Show the patio. Suggested message — “Is there a table for four this Saturday at 5 pm in Muñiz?”')],
      ]}
      detail={t('Al cierre, cada sucursal separa pedidos retirados, reservas cumplidas y mensajes que tuvo que derivar.', 'Each branch logs completed pickups, seated parties and chats forwarded to the other location.')}
      to="waLink" link={t('Armar un enlace por sucursal', 'Build a link for each branch')}
    >
      {t('El 22 de diciembre de 2026 revisamos ', 'On 22 December 2026, we reviewed ')}
      <a className="bl-text-link" href={href('observatory', en) + sanMiguel.anchor}>
        {t(`${sanMiguel.total} páginas de restaurantes del partido de San Miguel`, `${sanMiguel.total} restaurant pages in San Miguel district`)}
      </a>
      {t(`. Encontramos WhatsApp en ${sanMiguel.chat}. En ${sanMiguel.booking} de esas ${sanMiguel.chat}, el botón o el mensaje inicial mencionaba la reserva de mesa.`, `. We found WhatsApp on ${sanMiguel.chat}. On ${sanMiguel.booking} of those ${sanMiguel.chat}, the button or opening message mentioned table bookings.`)}
      <br /><br />
      {t('En una cafetería con dos sucursales probaríamos ', 'For a café with two locations we would test ')}
      <a className="bl-text-link" href={href('meta', en) + '#anuncio-whatsapp-san-miguel'}>{t('dos anuncios de WhatsApp', 'two WhatsApp ads')}</a>
      {t('. Antes de activar la pauta, verificamos desde el celular que los pedidos lleguen a San Miguel y las reservas a Muñiz.', '. Before launch, we check on a phone that pickup orders reach San Miguel and table bookings go to Muñiz.')}
    </BuyerExample>
  )
  if (id === 'gastro') return (
    <BuyerExample
      area en={en} id={id}
      tag={t('Calculadora · Publicidad para restaurantes', 'Calculator · Restaurant ads')}
      heading={t('¿Cuánto te costó cada mesa ocupada?', 'What did each seated party cost?')}
      sheet={<TableCost en={en} />}
      to="tables" link={t('Ver la guía de reservas en Tigre y Nordelta', 'Read the Tigre and Nordelta booking guide')}
    >
      {t('Elegí un turno y contá solo las reservas que podés vincular con la campaña. Por ejemplo, si invertiste $60.000 en promocionar el almuerzo y de 20 reservas asistieron 15 grupos, cada mesa ocupada te costó $4.000 en anuncios.', 'Pick a service and count only bookings you can trace to the campaign. For example, if you spent ARS 60,000 promoting lunch and 15 of the 20 parties turned up, each occupied table cost ARS 4,000 in ads.')}
      <br /><br />
      {t('Probá con un margen de $5.000 por mesa. Con 12 mesas cubrís la pauta. Para ver si creció la asistencia, compará el mismo turno y día de la semana con y sin campaña.', 'Try a contribution of ARS 5,000 per table. It takes 12 tables to cover the ads. To see whether attendance grew, compare the same lunch service on the same weekday with and without ads.')}
    </BuyerExample>
  )
  return null
}
