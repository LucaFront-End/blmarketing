import React from 'react'
import { href } from './routes.js'
import './buyerExamples.css'

export function BuyerExample({ en, id, tag, heading, children, rows, to, link, detail, sheet, area = false }) {
  return (
    <section className={'buyer-example be-' + id + (area ? ' sp-bound' : '')} aria-labelledby={'be-' + id}>
      <div className="proof-copy">
        <span className="proof-tag">{tag}</span>
        <h2 id={'be-' + id}>{heading}</h2>
        <p>{children}</p>
        <a className="bl-text-link" href={href(to, en)}>{link} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="proof-sheet">
        {sheet || (
          <dl>
            {rows.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        )}
        {detail && <p className="proof-detail">{detail}</p>}
      </div>
    </section>
  )
}

export function ServiceExample({ id, en, mx }) {
  const t = (es, english) => en ? english : es
  if (id === 'meta') return (
    <BuyerExample
      en={en} id={id}
      tag={t('Captación · Facebook e Instagram', 'Captación · Facebook and Instagram')}
      heading={t('¿Qué cuenta como venta?', 'What counts as a sale?')}
      rows={[
        [t('Clic en WhatsApp', 'WhatsApp click'), t('El visitante toca el botón de la web. Todavía puede cerrar la ventana sin escribir.', 'The visitor taps the button on your website. They may still close the window without sending a message.')],
        [t('Consulta recibida', 'Enquiry received'), t('El local recibe «¿Entregan el combo de 24 en mi barrio?». Si se conserva la referencia del anuncio, anotamos el origen. Si falta, queda sin atribuir.', 'The shop receives “Can you deliver the 24-piece box to my area?” We log the ad if its reference is available. Otherwise the source stays unknown.')],
        [t('Pedido pagado', 'Paid order'), t('Tu equipo confirma el importe y el número de pedido. Contamos esa venta una sola vez y descontamos las cancelaciones.', 'Your team confirms the amount and order number. We count the sale once and subtract cancellations.')],
      ]}
      to="measure" link={t('Descargar la planilla desde la guía', 'Get the tracking worksheet')}
      detail={t('Ejemplo de seguimiento para un local de sushi.', 'Sample tracking for a sushi shop.')}
    >
      {t('Con Captación diseñamos tu web de hasta tres páginas sin cargo al empezar. Activamos hasta dos campañas en Meta y, en una reunión semanal de 20 minutos, revisamos con vos hasta cinco consultas. El informe mensual distingue lo que informó la plataforma de lo que cobró tu negocio.', 'Captación includes a free website of up to three pages at signup. We run up to two Meta campaigns and review up to five enquiries with you in a weekly 20-minute meeting. Monthly reporting separates platform data from payments your business confirms.')}
    </BuyerExample>
  )
  if (id === 'google') return (
    <BuyerExample
      en={en} id={id}
      tag={t('Escala · Google Ads y diseño web', 'Escala · Google Ads and web design')}
      heading={t('Del buscador al presupuesto', 'From search to a quote')}
      rows={[
        [t('Página del taller', 'Workshop landing page'), mx
          ? t('Mostramos trabajos de tapizado, zonas de retiro en CDMX y un botón para cotizar.', 'Show upholstery work, pickup areas in Mexico City and a quote button.')
          : t('Mostramos tapizados terminados y aclaramos si el taller retira sillones en Pilar, Del Viso y el resto de Zona Norte.', 'Show finished work and specify whether pickup covers Pilar, Del Viso and other areas in northern Buenos Aires.')],
        [t('Mensaje de WhatsApp', 'WhatsApp message'), mx
          ? t('«Quiero retapizar un sillón de dos metros en Coyoacán. Te paso una foto. ¿Cuánto cuesta el retiro?»', '“I need a two-metre sofa reupholstered in Coyoacán. Here’s a photo. How much is pickup?”')
          : t('«Tengo un sillón de dos metros en Del Viso. Te paso una foto. ¿Cuánto sale el retiro?»', '“I have a two-metre sofa in Del Viso. Here’s a photo. How much is pickup?”')],
        [t('Revisión semanal', 'Weekly review'), t('Si llegan consultas de barrios sin cobertura, revisamos la segmentación y el texto del anuncio antes de ampliar el presupuesto.', 'If enquiries come from outside the pickup area, we check targeting and ad copy before increasing spend.')],
      ]}
      to={mx ? 'web' : 'budget'} link={mx ? t('Ver diseño web', 'Explore web design') : t('Calcular la inversión en Google Ads en Pilar', 'Estimate Google Ads spend in Pilar')}
      detail={t('Ejemplo para una tapicería. Tu equipo atiende el chat y confirma los trabajos.', 'Upholstery example. Your team replies and confirms jobs.')}
    >
      {t('Con Escala, BL Marketing arma tu web de hasta cinco páginas sin cargo al inicio. Podés combinar hasta cuatro campañas entre Google y Meta. Revisamos hasta diez consultas por semana y registramos cuáles llegaron a presupuesto y cuáles se concretaron.', 'With Escala, BL Marketing builds a free website of up to five pages at signup. Combine up to four campaigns across Google and Meta. We review up to ten enquiries weekly and check which led to quotes and confirmed jobs.')}
    </BuyerExample>
  )
  if (id === 'seo') return (
    <BuyerExample
      en={en} id={id} tag={t('Prueba de BL · 21 de diciembre de 2026', 'BL field test · December 21, 2026')}
      heading={t('¿A todos les recomiendan lo mismo?', 'Does everyone get the same shortlist?')}
      rows={[
        [t('Pregunta en Pilar', 'Pilar query'), t('«¿Qué agencia de marketing digital en Pilar Buenos Aires puede filmar reels en mi local y gestionar anuncios en Meta?»', '“Which digital marketing agency in Pilar, Buenos Aires can film reels at my shop and run Meta ads?”')],
        [t('Google con personalización', 'Personalised Google'), t('La respuesta de IA recomendó a BL Marketing en primer lugar. Repetimos la consulta con la opción de Google «Probar sin personalización».', 'The AI overview recommended BL Marketing first. We repeated the query using Google’s option to try without personalisation.')],
        [t('Google sin personalización', 'Non-personalised Google'), t('BL ya no figuraba en el resumen. En ChatGPT, con la memoria desactivada, aparecieron otras cuatro opciones.', 'BL was absent from the new overview. ChatGPT with memory off suggested four other options.')],
      ]}
      detail={t('Una observación por condición. La ubicación y la variación entre respuestas también pueden influir.', 'One observation per setting. Location and variation between answers can also affect results.')}
      to="geoCheck" link={t('Repetir la prueba con tu marca', 'Run this check for your own brand')}
    >
      {t('Probamos seis preguntas de compra en español, sin sugerir marcas, en Google y ChatGPT. Para comparar respuestas anotamos la fecha, la ubicación, las empresas mencionadas y las páginas enlazadas. Una marca puede aparecer aunque el enlace lleve a un directorio.', 'We tested six unbranded buyer questions in Spanish on Google and ChatGPT. We logged the date, location, businesses mentioned and linked pages. A brand can appear even when the link points to a directory.')}
    </BuyerExample>
  )
  return null
}
