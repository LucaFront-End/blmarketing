import React from 'react'
import { BuyerExample } from './BuyerExamples.jsx'
import { TableCost } from './TableCost.jsx'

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
      {t('Una misma toma de la entrada puede servir para un reel y para un anuncio. En el perfil dejamos las indicaciones para llegar. En la versión de Meta Ads invitamos a pedir turno y revisamos con recepción cuántas consultas terminaron en una reserva.', 'One shot of your entrance can work in a reel and an ad. Give directions on your profile. In the Meta ad, invite people to book and check with reception how many enquiries became appointments.')}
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
      {t('Para una cafetería con dos sucursales, probaríamos dos anuncios con videos y teléfonos distintos. Antes de activar la pauta, abrimos cada anuncio desde un celular y comprobamos con el encargado a qué equipo le llega la consulta.', 'For a two-branch café, we would test two ads with different videos and numbers. Before launch, we open each ad on a phone and confirm with the manager which team receives the enquiry.')}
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
