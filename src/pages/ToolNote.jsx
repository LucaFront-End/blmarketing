import React from 'react'
import { href } from './routes.js'
import './toolNote.css'

// Each pair of brackets marks a link, in the order of the destination IDs.
// Keep the example on the page where the reader faces that decision.
const notes = {
  geoCheck: [
    ['keywordMap', 'landingAudit'],
    'Guardá cada pregunta en tu [mapa de palabras clave]. Si una respuesta cita una página que no resuelve la duda, [revisá la página de destino] antes de repetir la consulta.',
    'Add each question to your [keyword map]. If an answer cites a page that leaves the question unresolved, [review the landing page] before running the check again.',
  ],
  joseCPaz: [
    ['wholesalePrice', 'reorderPoint'],
    'Revisá el [precio mayorista] y definí [cuándo reponer] los bultos que más rotan antes de ofrecer entregas semanales.',
    'Check your [wholesale price] and decide [when to reorder] fast-moving cases before offering weekly deliveries.',
  ],
  garin: [
    ['productAudit', 'b2bPersona'],
    'Con el [perfil del comprador industrial] a mano, revisá la [ficha de producto] como si tuvieras que pedir una cotización para planta.',
    'Use the [business buyer profile] and check the [product page] as if you were requesting a quote for your plant.',
  ],
  maschwitz: [
    ['shootPlan', 'hookRate'],
    'Llevá el guion a la [lista de tomas] y, cuando publiques, compará [cuánta gente sigue mirando] después del inicio.',
    'Turn the script into a [shot list] and check [how many viewers stay] after the opening seconds.',
  ],
  donTorcuato: [
    ['adMatches', 'mapsLink'],
    'Probá las [concordancias de Google Ads] para el servicio que ofrecés y enviá con el turno el [mapa del taller].',
    'Try [Google Ads match types] for the service you offer and share the [workshop map] with each booking.',
  ],
  generalPacheco: [
    ['leadQuality', 'quoteFunnel'],
    'Calculá el [costo por consulta calificada] contando las tiendas que podés atender y revisá [cuántas cotizaciones se aceptaron].',
    'Calculate [cost per qualified enquiry] for shops you can serve and check [how many quotes were accepted].',
  ],
  benavidez: [
    ['cateringQuote', 'salesFollowup'],
    'Con la lista de invitados, armá el [presupuesto de catering] y prepará el [seguimiento de la propuesta] después de la visita.',
    'Use the guest count to prepare a [catering quote] and plan a [sales follow-up] after the venue tour.',
  ],
  olivos: [
    ['dishPrice', 'waLink'],
    'Calculá el [costo por porción] del combo y dejá un [enlace a WhatsApp] para elegir el horario de retiro.',
    'Work out your [cost per portion] and share a [WhatsApp link] to choose a collection time.',
  ],
  florida: [
    ['landingAudit', 'quickReplies'],
    'Probá si desde la [página del servicio] se puede elegir una modalidad de reunión. Prepará una [respuesta breve] para confirmar el horario.',
    'Check that the [service page] lets visitors choose a meeting format. Set up a [quick reply] to confirm the time.',
  ],
  acassuso: [
    ['reelScript', 'imageAlt'],
    'Pasá las preguntas de la visita al [guion del recorrido] y escribí [descripciones accesibles] para las fotos de los ambientes.',
    'Use viewing questions in the [tour video script] and write [accessible descriptions] for each room photo.',
  ],
  villaBallester: [
    ['contentCalendar', 'promoPacks'],
    'Marcá los cierres de pedidos en el [calendario de contenido] y compará el margen de los [combos de regalo].',
    'Put order deadlines on your [content calendar] and compare margins on [gift bundles].',
  ],
  bellaVista: [
    ['dishPrice', 'menuSign'],
    'Antes de elegir el plato del anuncio, calculá su [costo por porción]. Para el salón, prepará un [cartel con el QR de la carta].',
    'Before choosing a dish for the ad, check its [cost per serving]. Then create a [menu QR sign] for the dining room.',
  ],
  grandBourg: [
    ['mapsLink', 'shootPlan'],
    'Verificá el [enlace al mapa] desde la vereda y sumá la entrada y el timbre a tu [lista de tomas].',
    'Check the [map link] from the pavement and add the entrance and doorbell to your [shot list].',
  ],
  tortuguitas: [
    ['adMatches', 'quoteFunnel'],
    'Revisá las [concordancias de búsqueda] y calculá qué porcentaje de tus [presupuestos terminó en venta].',
    'Review [search match types] and find out how many of your [quotes turned into sales].',
  ],
  delViso: [
    ['freeShipping', 'quickReplies'],
    'Probá [desde qué importe podés bonificar el envío] y dejá las condiciones de descarga en una [respuesta rápida de WhatsApp].',
    'Find your [free delivery threshold] and prepare a [WhatsApp quick reply] with unloading requirements.',
  ],
  martinez: [
    ['productAudit', 'waLink'],
    'Revisá si la [ficha de producto] incluye medidas y armá un [enlace a WhatsApp] con el nombre del modelo.',
    'Check the [product page] for measurements and make a [WhatsApp link] that includes the model name.',
  ],
  sanFernando: [
    ['leadQuality', 'landingAudit'],
    'Revisá si la [página de destino] pide las medidas necesarias y medí el [costo por consulta calificada].',
    'Check that your [landing page] asks for the dimensions you need and track [cost per qualified enquiry].',
  ],
  vicenteLopez: [
    ['reorderPoint', 'returnCosts'],
    'Calculá [cuándo reponer cada talle] y cuánto te cuestan los [cambios y devoluciones].',
    'Estimate [when to restock each size] and the cost of [exchanges and returns].',
  ],
  delivery: [
    ['averageOrder', 'deliveryMargin'],
    'Primero compará el [ticket promedio] de cada canal. Para un mismo combo, usá la [calculadora de margen por pedido] con tus comisiones y costos de reparto.',
    'Compare [average order value] by channel first. Then use the [delivery margin calculator] for the same meal with your own fees and delivery costs.',
  ],
  chatSales: [
    ['leadQuality', 'quickReplies'],
    'Medí el [costo por consulta calificada] y prepará [respuestas rápidas de WhatsApp] para las dos preguntas que más se repiten.',
    'Track your [cost per qualified lead] and prepare [WhatsApp quick replies] for the two questions you get most often.',
  ],
  budget: [
    ['landingAudit', 'leadQuality'],
    'Antes de pagar el primer clic, [probá la página de destino] con las medidas de un placard. Al cierre del mes, calculá el [costo por consulta calificada] y comparalo con tu límite.',
    'Before paying for a click, [test the landing page] with sample wardrobe measurements. At the end of the month, compare your [cost per qualified enquiry] with your limit.',
  ],
  shoot: [
    ['voiceRead', 'hookRate'],
    'Si la voz tapa el sonido de la cafetera, [dividí el guion por tomas] y dejá una pausa. Al publicar, [revisá la retención del reel] para ver dónde pierde audiencia.',
    'If the voiceover drowns out the coffee machine, [split the script into shots] and leave a pause. After posting, [check audience retention] to see where viewers drop off.',
  ],
  tables: [
    ['dishPrice', 'averageOrder'],
    'Para probar un menú de miércoles, calculá el [costo por porción] y simulá cómo cambia el [ticket promedio] si una de cada cuatro mesas suma un postre.',
    'For a Wednesday set menu, work out the [cost per serving] and see how [average order value] changes if one in four tables adds dessert.',
  ],
  maps: [
    ['keywordMap', 'seoClicks'],
    'Agrupá las consultas de cada zona en un [mapa de palabras clave]. Con las impresiones de Search Console, [estimá los clics adicionales] si mejora el título de una página.',
    'Group local queries in a [keyword map]. Use impressions from Search Console to [estimate extra clicks] if a new page title improves the click-through rate.',
  ],
  social: [
    ['igAudit', 'socialCount'],
    'Abrí tu perfil desde otro celular y seguí la [auditoría de Instagram]. Después, probá la primera línea del próximo post en el [contador de caracteres].',
    'Open your profile on another phone and follow the [Instagram audit]. Then try the opening line of your next post in the [character counter].',
  ],
  film: [
    ['voiceRead', 'shootPlan'],
    '¿Quién va a hablar a cámara? Pasale el [guion de locución] y reservá un momento para probar el audio en tu [plan de rodaje].',
    'Who will be on camera? Share the [voiceover script] with them and set aside time for a sound check in your [shoot plan].',
  ],
  meta: [
    ['roasFloor', 'frequency'],
    'Con el margen de un pedido, calculá el [ROAS de equilibrio]. Si repetís el anuncio, revisá [cuántas veces lo ve cada persona] en promedio.',
    'Use the margin on one order to find your [break-even ROAS]. If the ad runs again, check [how often each person sees it] on average.',
  ],
  google: [
    ['adMatches', 'landingAudit'],
    'Elegí una búsqueda real, probá las [concordancias de Google Ads] y usá el [checklist de la landing] para verificar que el visitante pueda pedir lo que buscó.',
    'Pick a real query, try the [Google Ads match types] and use the [landing page checklist] to verify that visitors can request what they searched for.',
  ],
  web: [
    ['webp', 'landingAudit'],
    'Probá [convertir las fotos a WebP] y abrí la página desde el celular. Con el [checklist de la landing] podés seguir una consulta hasta que llegue a ventas.',
    'Try [converting your photos to WebP] and open the page on your phone. Use the [landing page checklist] to trace a test enquiry through to sales.',
  ],
  seo: [
    ['serpPreview', 'seoClicks'],
    'Elegí una página que ya tenga impresiones. [Probá otro título] y simulá [cuántos clics podrías sumar] con una tasa de clics distinta.',
    'Choose a page that already gets impressions. [Preview a different title] and estimate [how many extra clicks] a change in click-through rate could bring.',
  ],
  contenido: [
    ['ideaBank', 'contentCalendar'],
    'Guardá las dudas que llegan por mensaje en el [banco de ideas] y pasá las que más se repiten al [calendario de redes].',
    'Save questions from your inbox in the [content idea bank] and move recurring ones to your [social media calendar].',
  ],
  captacion: [
    ['landingAudit', 'salesFollowup'],
    'Antes de activar la pauta, usá el [checklist de la landing] para enviar una consulta de prueba. Acordá con tu equipo cómo hacer el [seguimiento de cada presupuesto].',
    'Before turning on ads, use the [landing page checklist] to send a test enquiry. Agree with your team on [how to follow up on each quote].',
  ],
  escala: [
    ['utmLink', 'quoteFunnel'],
    'Identificá el origen de cada visita con [enlaces UTM] y compará la [tasa de cierre de presupuestos] de Meta y Google por separado.',
    'Tag each traffic source with [UTM links] and compare [quote close rates] for Meta and Google separately.',
  ],
  measure: [
    ['quickReplies', 'quoteFunnel'],
    'Prepará [respuestas rápidas de WhatsApp] para las preguntas frecuentes. Si ya enviaste precios, [calculá la tasa de cierre] dejando aparte los presupuestos abiertos.',
    'Prepare [WhatsApp quick replies] for common questions. If you have sent quotes, [work out your close rate] without counting open ones as losses.',
  ],
  pilar: [
    ['shootPlan', 'instaFit'],
    'Si tenés una hora antes de abrir, armá tu [lista de tomas] y probá cómo queda una misma [foto en formato de historia y de post].',
    'If you have an hour before opening, draw up a [shot list] and try the same [photo as a story and a feed post].',
  ],
  sanMiguel: [
    ['mapsLink', 'qrWa'],
    'Prepará un [enlace de Google Maps] para cada local y un [QR de WhatsApp] con el nombre de la sucursal en el mensaje.',
    'Prepare a [Google Maps link] for each location and a [WhatsApp QR code] with the branch name in the message.',
  ],
  gastro: [
    ['menuSign', 'deliveryMargin'],
    'En el salón, llevá la carta a cada mesa con un [cartel QR]. Para los pedidos a domicilio, [compará el margen por app y por venta directa].',
    'At the restaurant, put a [menu QR sign] on each table. For delivery, [compare the margins on app and direct orders].',
  ],
  mexico: [
    ['productAudit', 'reorderPoint'],
    'Si vendes en línea, antes de grabar una promoción [revisa la ficha del producto] y calcula el [punto de reorden] de la talla o el color que vas a mostrar.',
    'If you sell online, [check the product page] and calculate the [reorder point] for the size or colour you plan to feature before filming a promotion.',
  ],
  zonaNorte: [
    ['shootPlan', 'leadQuality'],
    'Para preparar la visita, armá una [hoja de rodaje]. Después de publicar, compará el [costo por consulta calificada] entre las localidades que atendés.',
    'Prepare a [shooting plan] before our visit. After launch, compare the [cost per qualified enquiry] across your service areas.',
  ],
  nordelta: [
    ['salesFollowup', 'quoteFunnel'],
    'Después de llevar las muestras, registrá el [seguimiento del presupuesto] y medí [cuántas cotizaciones terminan en obra].',
    'After the sample visit, record your [quote follow-up] and measure [how many quotes turn into projects].',
  ],
  escobar: [
    ['reorderPoint', 'inventoryTurns'],
    'Antes de promocionar la maceta de 30 cm, calculá [cuándo reponer ese tamaño] si se demora el proveedor y revisá [cuántos días de stock te quedan].',
    'Before promoting the 30 cm pot, check [when to reorder that size] if a supplier runs late and [how many days of stock remain].',
  ],
  tigre: [
    ['mapsLink'],
    'Creá un [enlace con indicaciones al muelle] y probalo desde el celular antes de incluirlo en la confirmación de la reserva.',
    'Create a [link with directions to the dock] and try it on a phone before including it in the booking confirmation.',
  ],
  sanIsidro: [
    ['mapsLink', 'vcard'],
    'Al confirmar el turno, compartí [cómo llegar a la sede elegida] y una [tarjeta de contacto] para guardar el número del estudio.',
    'When confirming an appointment, share [directions to the chosen office] and a [contact card] so clients can save the number.',
  ],
  'story-vespucio': [
    ['reorderPoint', 'wholesalePrice'],
    '¿Vendés por caja? Calculá el [punto de pedido] de cada variedad y estimá un [precio mayorista con margen para el comercio].',
    'Do you sell by the case? Calculate a [reorder point] for each variety and work out a [wholesale price that allows for the retailer’s margin].',
  ],
}

export function ToolNote({ id, en }) {
  const note = notes[id]
  if (!note) return null
  const parts = note[en ? 2 : 1].split(/\[([^\]]+)\]/)
  return (
    <p className="bl-tool-note">
      {parts.map((part, i) => {
        if (i % 2 === 0) return part
        const target = note[0][(i - 1) / 2]
        return <a key={target} href={href(target, en)}>{part}</a>
      })}
    </p>
  )
}
