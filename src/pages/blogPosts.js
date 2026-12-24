import { delivery, chatSales } from './salesGuides.js'
import { geoCheck } from './geoGuide.js'

const budget = {
  es: {
    slug: 'cuanto-invertir-google-ads-pilar',
    title: '¿Cuánto invertir en Google Ads en Pilar?',
    description:
      'Calculá el costo máximo por consulta y el presupuesto de Google Ads para tu negocio en Pilar con un ejemplo en pesos y tres escenarios de cierre.',
    kicker: 'Google Ads · Pilar',
    lead: 'A un taller de muebles le quedan cuatro fechas de instalación este mes. ¿Cuánto puede pagar por una consulta que llegue desde Google? Con los números de una venta y los últimos presupuestos, podés estimarlo antes de activar la campaña.',
    sections: [
      {
        title: 'Buscá una venta que repetirías',
        paragraphs: [
          'Elegí un trabajo habitual y recuperá lo que realmente cobraste. Descontá materiales, mano de obra variable, comisiones y entrega. En Pilar, cotizar un mueble con colocación en Villa Rosa puede dejar un margen distinto al de una venta con retiro por el taller.',
          'En este ejemplo ficticio, todos los importes están en pesos argentinos. El taller quiere reservar $180.000 por instalación para cubrir estructura y ganancia. La diferencia marca el máximo que puede destinar a conseguir esa venta.',
        ],
        table: [
          ['Por instalación', 'Pesos'],
          ['Ingreso neto', '$600.000'],
          ['Costos variables', '−$360.000'],
          ['Margen antes de captar al cliente', '$240.000'],
          ['Reserva para estructura y ganancia', '−$180.000'],
          ['Disponible para captar la venta', '$60.000'],
        ],
      },
      {
        title: 'Poné un límite a cada consulta',
        paragraphs: [
          'De los últimos 20 pedidos de presupuesto que el taller podía atender, 4 terminaron en una instalación. Para calificar, el pedido tenía que incluir el tipo de mueble, las medidas aproximadas y una localidad dentro de la zona de entrega. Contá una vez cada proyecto, aunque escriban tres personas de la misma casa.',
          'La tasa de cierre fue de 4 ÷ 20 = 20 %. Multiplicá los $60.000 disponibles por ese 20 % y obtenés un costo máximo de $12.000 por consulta calificada. En publicidad se lo suele llamar CPL, por sus siglas en inglés.',
          'Si tus cifras anteriores vienen de recomendaciones, usalas con cautela. Alguien que recién descubre el taller en Google podría tardar más en decidir. Mirá qué pasa si cerrás menos ventas.',
        ],
        table: [
          ['Cierre', 'CPL máximo', 'Consultas para 4 ventas'],
          ['10 %', '$6.000', '40'],
          ['20 %', '$12.000', '20'],
          ['25 %', '$15.000', '16'],
        ],
      },
      {
        title: 'Traducí los cuatro cupos a un presupuesto',
        paragraphs: [
          'Cuatro instalaciones por $60.000 dan un techo de $240.000 para captar esos trabajos. Si destinás $50.000 a gestión, producción y otros costos de la campaña, quedan $190.000 para anuncios. Al 20 % de cierre, tu límite de pauta por consulta baja a $9.500.',
          'En una campaña de búsqueda estándar con presupuesto diario promedio y un mes completo sin cambios, Google suele aplicar un límite mensual de 30,4 veces ese presupuesto. Con $6.250 diarios, el límite sería $190.000. En un día puntual podría cobrar hasta $12.500. Revisá el informe de presupuesto si arrancás a mitad de mes o cambiás el importe.',
        ],
      },
      {
        title: 'Revisá qué búsquedas trajeron pedidos viables',
        paragraphs: [
          'Arrancá con un servicio que tenga cupo, por ejemplo placares a medida con instalación en Pilar. Mostrá en la página un trabajo similar y pedí localidad, medidas y plazo. Guardá esas respuestas en tu registro comercial.',
          'Cuando los presupuestos de la primera tanda se hayan resuelto, dividí la inversión en anuncios por los pedidos calificados y compará el resultado con los $9.500. Después verificá cuánto costó cada venta sumando todos los gastos de captación.',
        ],
        items: [
          'Si llegan pedidos de reparación y solo fabricás muebles nuevos, revisá los términos de búsqueda y las exclusiones.',
          'Si las consultas sirven y los presupuestos se enfrían, revisá la demora de respuesta y qué incluye la cotización.',
          'Si se ocuparon las cuatro fechas, publicá el próximo plazo disponible antes de aumentar la inversión.',
        ],
      },
    ],
    takeaway:
      'El dato que más cambia tu presupuesto es cuántas consultas terminan en una venta cobrable. Volvé a hacer la cuenta cuando cambien los costos, la capacidad del taller o la tasa de cierre.',
    sources: [
      {
        url: 'https://support.google.com/google-ads/answer/10486637?hl=es-419',
        label: 'Google Ads · Límites de inversión',
      },
      {
        url: 'https://support.google.com/google-ads/answer/11459091?hl=es-419',
        label: 'Google Ads · Consultas calificadas y convertidas',
      },
    ],
  },
  en: {
    slug: 'google-ads-budget-pilar',
    title: 'How much should you spend on Google Ads in Pilar?',
    description:
      'Work out an affordable cost per qualified enquiry and a Google Ads budget for your Pilar business with a worked example in Argentine pesos.',
    kicker: 'Google Ads · Pilar',
    lead: 'A furniture workshop has room for four more installations this month. How much can it pay for an enquiry from Google? One recent sale and a batch of past quotes can give you a starting point before you launch.',
    sections: [
      {
        title: 'Find a job you would take again',
        paragraphs: [
          'Choose a typical job and start with what you actually collected. Deduct materials, variable labour, fees and delivery. For a workshop in Pilar, fitting a wardrobe in Villa Rosa might leave a different margin from a piece the buyer collects.',
          'All figures in this fictional example are in Argentine pesos. The workshop sets aside ARS 180,000 per installation for overhead and profit. The balance is the most it can spend to win the job.',
        ],
        table: [
          ['Per installation', 'ARS'],
          ['Net revenue', '600,000'],
          ['Variable costs', '−360,000'],
          ['Margin before acquisition', '240,000'],
          ['Overhead and profit allowance', '−180,000'],
          ['Available to win the job', '60,000'],
        ],
      },
      {
        title: 'Set a ceiling for each enquiry',
        paragraphs: [
          'Of the last 20 suitable quote requests, 4 became installations. To qualify, each request had to specify the type of furniture, approximate measurements and a location within the delivery area. Count each project once, even if three people in the household get in touch.',
          'The close rate was 4 ÷ 20 = 20%. Multiply the ARS 60,000 allowance by 20% and you get a maximum cost per qualified lead, or CPL, of ARS 12,000.',
          'Treat a close rate based on referrals as a starting assumption. People discovering the workshop on Google may take longer to decide. Here is what a few different outcomes would look like.',
        ],
        table: [
          ['Close rate', 'Max CPL in ARS', 'Enquiries for 4 sales'],
          ['10%', '6,000', '40'],
          ['20%', '12,000', '20'],
          ['25%', '15,000', '16'],
        ],
      },
      {
        title: 'Turn four available slots into a budget',
        paragraphs: [
          'Four installations at ARS 60,000 each give you a total acquisition ceiling of ARS 240,000. Set aside ARS 50,000 for management, creative work and other campaign costs, leaving ARS 190,000 for ads. At a 20% close rate, the ad spend ceiling per qualified enquiry drops to ARS 9,500.',
          'For a typical Search campaign with an unchanged average daily budget over a full calendar month, Google generally limits monthly charges to 30.4 times that budget. ARS 6,250 a day would cap the month at ARS 190,000. On a single day, charges could reach ARS 12,500. Check the budget report if you start mid-month or change the amount.',
        ],
      },
      {
        title: 'Check which searches brought viable jobs',
        paragraphs: [
          'Start with a service you can deliver, such as fitted wardrobes in Pilar. Show a similar job on the page and ask for the neighbourhood, measurements and deadline. Keep those details in your sales records.',
          'Once the first batch of quotes has reached a decision, divide ad spend by qualified enquiries. Compare that figure with ARS 9,500. Then include every acquisition expense when checking the cost of each completed sale.',
        ],
        items: [
          'If you only build new furniture and people ask for repairs, review your search terms and negative keywords.',
          'If suitable enquiries stall after the quote, check response times and whether the scope is clear.',
          'If all four slots are taken, publish the next available date before increasing spend.',
        ],
      },
    ],
    takeaway:
      'The share of enquiries that become paying jobs can change your budget significantly. Run the numbers again when your costs, capacity or close rate change.',
    sources: [
      {
        url: 'https://support.google.com/google-ads/answer/10486637?hl=en',
        label: 'Google Ads · Spending limits',
      },
      {
        url: 'https://support.google.com/google-ads/answer/11459091?hl=en',
        label: 'Google Ads · Qualified and converted leads',
      },
    ],
  },
  related: ['pilar', 'google', 'measure'],
}

const shoot = {
  es: {
    slug: 'filmar-reels-san-miguel-muniz',
    title: 'Cómo filmar tres reels en una hora en San Miguel y Muñiz',
    description:
      'Un plan de rodaje para comercios de San Miguel y Muñiz con tomas, tiempos y tres guiones para grabar en una hora sin frenar la atención del local.',
    kicker: 'Producción · San Miguel y Muñiz',
    lead: '“¿Llego a buscar algo rico antes de tomarme el tren?” Esa pregunta vale tres videos para una cafetería. Podés mostrar cómo elegir, qué pasa en la barra y dónde retirar sin perderte. Reservá esta hora para grabar. La edición viene después.',
    sections: [
      {
        title: 'Empezá por la pregunta de mostrador',
        paragraphs: [
          'Imaginá una cafetería que toma pedidos en San Miguel y también tiene un punto de retiro en Muñiz. Antes de filmar, pedile a quien atiende que te diga qué pregunta se repitió ayer. Escribila tal como la escuchó.',
          'Para esta jornada elegimos el retiro de una merienda. Hacé la toma en una sola sucursal y nombrala en pantalla. Si el otro local tiene una entrada distinta, guardá ese plano para el día que estés ahí.',
        ],
        items: [
          'Elegí dos productos que puedan prepararse en la misma tanda.',
          'Acordá con una persona del equipo qué tarea va a mostrar y en qué momento puede parar.',
          'Revisá el encuadre para que no aparezcan caras de clientes, tickets con nombres ni pantallas de cobro.',
        ],
      },
      {
        title: 'Armá el recorrido antes de poner el reloj',
        paragraphs: [
          'Recorré el camino de la entrada al mostrador. Buscá una superficie con luz pareja y probá si se entiende una frase mientras funciona el molino. Si tapa las voces, grabá la explicación en un rincón tranquilo y reservá el ruido de la máquina para el plano de café.',
          'Filmá en vertical 9:16. Dejá el producto cerca del centro y espacio para subtítulos. Si después usás el reel como anuncio, revisá las zonas seguras de Meta para que los botones no tapen la dirección o el precio.',
        ],
        table: [
          ['Minutos', 'Material que necesitás'],
          ['0–8', 'Fachada, referencia de calle y entrada desde la vereda.'],
          ['8–20', 'Dos meriendas juntas y un detalle de cada una.'],
          ['20–35', 'Café, armado de la bolsa y sonido de la preparación.'],
          ['35–48', 'Recorrido hasta el retiro y entrega con alguien del equipo.'],
          ['48–60', 'Una frase por video, tomas faltantes y revisión de audio.'],
        ],
      },
      {
        title: 'Tres guiones que podés llevar al local',
        paragraphs: [
          'Usá el plano que responde la pregunta en los primeros segundos. Para que cada pieza tenga su propio ritmo, abrí una con el producto, otra con las manos y la última con la calle.',
        ],
        items: [
          'Elegir · “¿Qué merienda aguanta el viaje?” Mostrá las dos opciones, abrí cada envase y señalá cuál se puede comer caminando. Cerrá con el nombre que figura en la carta.',
          'Pedir · “¿Qué preparamos cuando avisás que estás llegando?” Mostrá el pedido sin datos personales, el café y el cierre de la bolsa. Contá con cuánta anticipación conviene escribir según el horario real.',
          'Retirar · “¿Pediste en Muñiz? Entrá por acá”. Arrancá en una referencia visible, seguí hasta el mostrador e indicá qué dato tiene que dar la persona para retirar.',
        ],
      },
      {
        title: 'Hacé la prueba antes de guardar el equipo',
        example: {
          area: 'grandBourg',
          text: 'Si filmás la entrada de un consultorio, probá el video con alguien que llega al último turno. ¿Todavía se distingue el número de la puerta cuando apagan la luz de la vidriera de al lado? Cambiá la hora y la forma de llegar para ver qué tendrías que volver a grabar.',
          action: 'Probar el guion de llegada en Grand Bourg',
        },
        paragraphs: [
          'Pasale el celular sin sonido a alguien que no estuvo en el rodaje. Preguntale qué pediría, en qué sucursal lo buscaría y qué le falta saber. Todavía tenés unos minutos para grabar el plano que resuelva la duda.',
          'Al editar, separá el material en tres carpetas por pregunta. Después de publicar, anotá durante una semana qué consultan por mensaje. Si persiste la confusión entre sucursales, probá mostrar el barrio en la primera toma y repetilo en el enlace de pedido.',
        ],
      },
    ],
    takeaway:
      'Si se llena el local, liberá la barra. Filmá la entrada, los envases y las explicaciones. Volvé a la preparación cuando el equipo pueda trabajar cómodo.',
    sources: [
      {
        url: 'https://business.facebook.com/business/learn/video/reels-best-practices?locale=en_GB',
        label: 'Meta · Formato, sonido y zonas seguras para anuncios en Reels (en inglés)',
      },
    ],
  },
  en: {
    slug: 'shoot-reels-san-miguel-muniz',
    title: 'How to shoot three reels in one hour in San Miguel and Muñiz',
    description:
      'A one-hour filming plan for shops in San Miguel and Muñiz, with a shot list and three reel scripts that fit around customers and staff.',
    kicker: 'Production · San Miguel and Muñiz',
    lead: '“Can I pick something up before I catch my train?” That one question gives a café three short videos. Show how to choose, what happens behind the counter and where to collect the order. The hour covers filming. Editing comes later.',
    sections: [
      {
        title: 'Start with a question from the counter',
        paragraphs: [
          'Imagine a café that takes orders in San Miguel and has a second pickup point in Muñiz. Before filming, ask the person behind the counter which question came up several times yesterday. Write it down in the customer’s own words.',
          'Today’s shoot follows an afternoon snack order. Film at one branch and put its name on screen. If the other shop has a different entrance, save that shot for your next visit.',
        ],
        items: [
          'Pick two products the team can prepare in the same batch.',
          'Agree with a team member on the task they will demonstrate and a good time to pause.',
          'Frame out customers’ faces, names on receipts and payment screens.',
        ],
      },
      {
        title: 'Walk the route before starting the clock',
        paragraphs: [
          'Walk from the entrance to the counter. Look for a surface with even light and test a line of dialogue while the grinder runs. If it drowns out speech, record the explanation somewhere quieter and save the sound of the grinder for a coffee close-up.',
          'Shoot vertically at 9:16. Keep the product near the centre and leave room for captions. If you turn the reel into an ad, check Meta’s safe zones so the interface leaves the address and price visible.',
        ],
        table: [
          ['Minutes', 'Footage to capture'],
          ['0–8', 'Shopfront, street landmark and approach from the pavement.'],
          ['8–20', 'Two snacks together, then one detail of each.'],
          ['20–35', 'Coffee, packing the bag and natural preparation sounds.'],
          ['35–48', 'The route to pickup and a handover with a staff member.'],
          ['48–60', 'One line per video, missing shots and an audio check.'],
        ],
      },
      {
        title: 'Three scripts to take to the shoot',
        paragraphs: [
          'Put the shot that answers the question in the opening seconds. Give each piece a different rhythm by starting one with the product, another with hands at work and the last with the street.',
        ],
        items: [
          'Choosing · “Which snack travels best?” Show the two options, open each package and point out which is easy to eat on the move. Finish with its name on the menu.',
          'Ordering · “What do we do when you tell us you’re nearly here?” Show an order with no personal details, the coffee and the bag being sealed. Explain how far ahead to message at different times of day.',
          'Collecting · “Ordered in Muñiz? Here’s the entrance.” Start at a visible landmark, follow the route to the counter and explain what to tell the person handling pickup.',
        ],
      },
      {
        title: 'Check the footage before packing up',
        example: {
          area: 'grandBourg',
          text: 'If you’re filming the entrance to a clinic, show the clip to someone coming in for the last appointment. Can they still spot the street number after the shop next door switches off its lights? Change the lighting and how the visitor arrives to see which shots to retake.',
          action: 'Try the Grand Bourg clinic shot list',
        },
        paragraphs: [
          'Hand the phone to someone who missed the shoot and turn the sound off. Ask what they would order, which branch they would visit and what they still need to know. There is still time to capture a missing detail.',
          'When editing, sort clips into folders named after the three questions. For a week after publishing, keep a tally of questions in messages. If people still mix up the two branches, try putting the neighbourhood in the opening shot and repeating it on the order link.',
        ],
      },
    ],
    takeaway:
      'If the café fills up, clear the counter. Film the entrance, packaging and spoken lines first. Return to preparation when the team has room to work.',
    sources: [
      {
        url: 'https://business.facebook.com/business/learn/video/reels-best-practices?locale=en_GB',
        label: 'Meta · Format, sound and safe zones for Reels ads',
      },
    ],
  },
  related: ['sanMiguel', 'film', 'social'],
}

const tables = {
  es: {
    slug: 'reservas-restaurantes-tigre-nordelta',
    title: 'Reservas en Tigre y Nordelta para los turnos más flojos',
    description:
      'Cómo promocionar un turno de tu restaurante en Tigre o Nordelta y medir reservas, cancelaciones, mesas ocupadas y costo por comensal.',
    kicker: 'Gastronomía · Tigre y Nordelta',
    lead: 'El sábado a la noche tenés lista de espera y el miércoles a las ocho te sobran mesas. Antes de ofrecer un descuento a todo el mundo, elegí un solo turno y seguí cada reserva hasta que el equipo levante la mesa.',
    sections: [
      {
        title: 'Elegí el hueco exacto del salón',
        example: {
          area: 'bellaVista',
          text: 'Probá con un turno de 32 lugares. Si reservaron 26 personas y faltaron 3, quedaron 9 lugares vacíos. Solo 6 estaban libres antes de abrir. ¿Te conviene anunciar esos 6 o confirmar primero las reservas para recuperar mesas a tiempo?',
          action: 'Simular otro turno en el restaurante de Bella Vista',
        },
        paragraphs: [
          'Sacá del sistema los últimos cuatro miércoles comparables. Para la franja de las 20, contá cuántos comensales podías recibir y cuántos vinieron. Marcá feriados, tormentas y eventos privados para que una noche rara no defina la campaña.',
          'Si tenés dos locales, hacé una cuenta por sede. En Tigre centro, una pareja que termina un paseo puede necesitar saber si llega caminando. En Nordelta, alguien que organiza una cena familiar puede querer confirmar el acceso y si hay mesas para seis. Probá esas preguntas con el equipo de recepción antes de escribir el anuncio.',
        ],
      },
      {
        title: 'Hacé que la reserva empiece en el anuncio',
        paragraphs: [
          'Mostrá el salón a la hora que querés vender, un plato que salga ese día y cómo se llega al local. Publicá solo lo que el equipo pueda sostener. Si la cocina cierra temprano un miércoles, aclaralo antes de pedir una seña.',
          'Un ejemplo para adaptar sería “Miércoles a las 20 en Tigre centro. Mirá el menú para dos y elegí mesa adentro o en el patio”. En la página de reserva dejá esa sede y ese turno preseleccionados. Si se agotan, ofrecé la siguiente opción y pausá la pieza que anuncia lugares.',
        ],
      },
      {
        title: 'Seguí la mesa desde el enlace hasta el salón',
        paragraphs: [
          'Usá una etiqueta corta por anuncio. Para una historia de Instagram podés distinguir la fuente con utm_source=instagram, el medio con utm_medium=paid_social, la campaña con utm_campaign=tigre_miercoles y la versión con utm_content=patio. Usá otra campaña para Nordelta.',
          'Comprobá con una reserva de prueba si el sistema conserva el origen. En WhatsApp, podés abrir con “¿Hay lugar para el miércoles en el patio de Tigre?” y registrar el origen al confirmar. Si el cliente borra el mensaje y no sabés de dónde vino, anotá “sin identificar”.',
        ],
        items: [
          'Asigná una referencia interna por reserva. Al cambiar el horario, actualizá el mismo registro.',
          'Guardá por separado la cantidad de personas previstas y la cantidad que asistió. Al cierre, marcá asistencia, cancelación o ausencia sin aviso.',
          'Mantené los datos de contacto en el sistema de reservas. Dejá nombres, teléfonos y mensajes fuera de los enlaces y de Analytics.',
        ],
      },
      {
        title: 'Hacé la cuenta cuando termine el servicio',
        paragraphs: [
          'En este ejemplo ficticio de cuatro miércoles, el restaurante invirtió $96.000 argentinos. Las 12 reservas confirmadas se repartieron así al cierre de cada turno.',
        ],
        table: [
          ['Resultado', 'Reservas', 'Asistentes'],
          ['Asistieron', '8', '24'],
          ['Cancelaron', '3', '0'],
          ['No se presentaron', '1', '0'],
          ['Total', '12', '24'],
        ],
        items: [
          'Costo por reserva confirmada · $96.000 ÷ 12 = $8.000.',
          'Costo por reserva que asistió · $96.000 ÷ 8 = $12.000.',
          'Costo por comensal presente · $96.000 ÷ 24 = $4.000.',
        ],
      },
      {
        title: 'Decidí qué cambiar el próximo miércoles',
        paragraphs: [
          'Que 24 personas hayan reservado desde el anuncio no significa que hayas sumado 24 cubiertos. Si antes venían 50 personas en cuatro miércoles y ahora vinieron 62 en total, la diferencia observada es de 12. Con ese supuesto, la inversión por cubierto extra sería de $8.000. El clima, los eventos y las reservas que cambiaron de día también influyen.',
          'Compará esa cifra con lo que deja un cubierto después de los costos variables. Si la mayoría de las bajas llegó sobre la hora, antes de gastar más probá un recordatorio con una opción simple para liberar la mesa. Medí cuántas de esas mesas volvés a ocupar.',
        ],
      },
    ],
    takeaway:
      'Llevá dos cuentas distintas al cierre del turno. Una muestra cuánta gente llegó por el anuncio. La otra muestra cuánto creció el salón completo frente a noches comparables.',
    sources: [
      {
        url: 'https://support.google.com/analytics/answer/10917952?hl=es-419',
        label: 'Google Analytics · Enlaces de campaña con parámetros UTM',
      },
      {
        url: 'https://support.google.com/analytics/answer/6366371?hl=es-419',
        label: 'Google Analytics · Cómo evitar el envío de información personal',
      },
    ],
  },
  en: {
    slug: 'restaurant-bookings-tigre-nordelta',
    title: 'How to fill quiet shifts in Tigre and Nordelta restaurants',
    description:
      'Promote a quiet restaurant shift in Tigre or Nordelta and track bookings, cancellations, occupied tables and ad spend per diner who actually arrives.',
    kicker: 'Restaurants · Tigre and Nordelta',
    lead: 'Saturday night has a waiting list and Wednesday at eight has tables to spare. Before offering everyone a discount, choose one sitting and follow its bookings all the way to the end of service.',
    sections: [
      {
        title: 'Find the precise gap in your dining room',
        example: {
          area: 'bellaVista',
          text: 'Say you have 32 seats, reservations for 26 diners and 3 no-shows. You ended up with 9 empty seats, but only 6 were available before opening. Would you advertise those 6 or confirm bookings first to free up tables in time?',
          action: 'Try a different sitting at the Bella Vista restaurant',
        },
        paragraphs: [
          'Pull the last four comparable Wednesdays from your booking system. For the 8 pm sitting, count available seats and actual diners. Flag holidays, storms and private events so one unusual evening does not drive the campaign.',
          'Run the numbers separately for each location. In central Tigre, a couple finishing a day out may want to know if they can walk to dinner. In Nordelta, someone organising a family meal may ask about access and tables for six. Check these assumptions with the host before writing the ad.',
        ],
      },
      {
        title: 'Start the booking in the ad',
        paragraphs: [
          'Show the room at the hour you want to fill, a dish available that day and how to reach the venue. Only promise what the team can deliver. If the kitchen closes early on Wednesdays, say so before asking for a deposit.',
          'Try a line like “Wednesday at 8 in central Tigre. See the menu for two and choose between the dining room and the patio.” Preselect that branch and time on the booking page. Once it sells out, offer the next available time and pause the ad promising seats.',
        ],
      },
      {
        title: 'Follow the booking from link to table',
        paragraphs: [
          'Label each ad. For an Instagram Story, you could use utm_source=instagram for the source, utm_medium=paid_social for the channel, utm_campaign=tigre_miercoles for the campaign and utm_content=patio for the version. Give Nordelta a separate campaign.',
          'Make a test booking to see if the source survives. For WhatsApp, try a prefilled question such as “Any tables left on the Tigre patio for Wednesday?” and record the source at confirmation. If the diner clears the message and the source is unclear, mark it unknown.',
        ],
        items: [
          'Use one internal reference per booking. When the time changes, update the same record.',
          'Keep expected and actual guest counts separate. After service, mark each booking as seated, cancelled or a no-show.',
          'Keep contact information in the booking system. Leave names, phone numbers and messages out of links and Analytics.',
        ],
      },
      {
        title: 'Run the numbers after service',
        paragraphs: [
          'In this fictional example, the restaurant spent ARS 96,000 across four Wednesdays. Here is what happened to the 12 confirmed bookings.',
        ],
        table: [
          ['Outcome', 'Bookings', 'Diners'],
          ['Seated', '8', '24'],
          ['Cancelled', '3', '0'],
          ['No-show', '1', '0'],
          ['Total', '12', '24'],
        ],
        items: [
          'Cost per confirmed booking · ARS 96,000 ÷ 12 = ARS 8,000.',
          'Cost per seated booking · ARS 96,000 ÷ 8 = ARS 12,000.',
          'Cost per diner served · ARS 96,000 ÷ 24 = ARS 4,000.',
        ],
      },
      {
        title: 'Decide what to change next Wednesday',
        paragraphs: [
          'Some of those 24 diners might have come anyway. If the restaurant served 50 people across four comparable Wednesdays and now serves 62 in total, the observed difference is 12. On that basis each extra cover cost ARS 8,000. Weather, events and bookings moved from another day can also affect that difference.',
          'Compare that figure with the margin left per diner after variable costs. If most cancellations came at the last minute, try a reminder with a simple option to release the table before raising spend. Track how many of those tables you fill again.',
        ],
      },
    ],
    takeaway:
      'Keep two figures at the end of service. One shows how many guests came through the ad. The other measures how much the whole room grew compared with similar nights.',
    sources: [
      {
        url: 'https://support.google.com/analytics/answer/10917952?hl=en',
        label: 'Google Analytics · Campaign links and UTM parameters',
      },
      {
        url: 'https://support.google.com/analytics/answer/6366371?hl=en',
        label: 'Google Analytics · Keeping personal data out of reports',
      },
    ],
  },
  related: ['gastro', 'tigre', 'nordelta', 'meta', 'measure'],
}

const maps = {
  es: {
    slug: 'seo-local-zona-norte-sin-local',
    title: 'SEO local en Zona Norte sin un local a la calle',
    description:
      'Si visitás a tus clientes en San Isidro o Escobar, aprendé a definir tu cobertura en Google Maps y a crear páginas locales que resuelvan dudas reales.',
    kicker: 'SEO local · Zona Norte',
    lead: 'Una instaladora de cortinas trabaja desde su casa, toma medidas en San Isidro y hace colocaciones en Escobar. ¿Necesita una oficina en cada partido para aparecer en Google? Puede empezar con una sola ficha que explique a quién visita y cómo trabaja.',
    sections: [
      {
        title: 'Ubicá el momento en que atendés en persona',
        paragraphs: [
          'En el ejemplo, la visita para medir y la instalación son parte del servicio. Para un negocio que se traslada hasta los clientes y no recibe público en su base, Google contempla el Perfil de Negocio con área de servicio. La dirección de la casa puede quedar oculta al público.',
          'Si toda la atención ocurre por videollamada, correo o chat y nunca hay contacto presencial con clientes, una empresa exclusivamente online queda fuera de los requisitos de la ficha. En ese caso, podés trabajar la visibilidad de tu sitio en los resultados web.',
        ],
      },
      {
        title: 'Configurá la ficha según tu agenda de visitas',
        paragraphs: [
          'Antes de crear una ficha, buscá el nombre y el teléfono en Maps. Si ya administrás la empresa, revisá ese perfil. Para una sola base operativa, conservá una ficha con las zonas que cubrís de verdad.',
        ],
        items: [
          'Usá el nombre que tus clientes reconocen y elegí la categoría que mejor describe el servicio principal.',
          'Si Google solicita la dirección para verificarte, ingresá tu base real en el proceso privado. Revisá que el perfil público no invite a los clientes a ir a tu casa.',
          'Cargá ciudades o códigos postales donde puedas cumplir los turnos. Google permite hasta 20 áreas y orienta a mantener el límite general a unas dos horas en auto desde la base.',
          'Revisá el teléfono, el horario y el enlace en el celular de otra persona. Comprobá que pueda pedir una visita sin buscar más datos.',
        ],
      },
      {
        title: 'Escribí la página que necesitás antes de salir',
        paragraphs: [
          'Volvé a las últimas visitas y anotá qué preguntas evitaban un viaje en falso. Para la instaladora, estos dos escenarios justificarían información distinta si se repiten en su agenda. Adaptá estos ejemplos a cada obra y consultá los requisitos de acceso con el cliente.',
        ],
        table: [
          ['Visita de ejemplo', 'Qué conviene explicar'],
          [
            'Medición en un departamento de San Isidro',
            'Qué fotos sacar del marco y el techo, quién confirma el acceso al edificio y qué incluye la medición.',
          ],
          [
            'Colocación en una casa de Escobar',
            'Cómo coordinar la llegada, cuánto espacio despejar y qué pasa si falta una pieza y hay que volver.',
          ],
        ],
        items: [
          'Mostrá un trabajo propio con permiso, sin datos que identifiquen la vivienda.',
          'Explicá cuándo se confirma el precio y si la visita se cobra o se descuenta del pedido.',
          'Si solo cambia el nombre de la ciudad, reuní la información en una página de cobertura. Google considera abusivas las páginas casi idénticas creadas para llevar a todos al mismo destino.',
        ],
      },
      {
        title: 'Medí qué localidades terminan en visitas',
        paragraphs: [
          'En Search Console, inspeccioná la URL que publicaste. Cuando aparezca en el índice, filtrá el informe de rendimiento por esa página. Separá consultas con el nombre de tu negocio de búsquedas como “cortinas a medida San Isidro”.',
          'En la agenda, anotá localidad, servicio, origen declarado, visita realizada y presupuesto aceptado. Cada mes compará los pedidos de cada zona con los viajes que sí terminaron en trabajo. Si una página genera consultas fuera de cobertura, poné los límites y días de visita más arriba.',
        ],
      },
    ],
    takeaway:
      'Probá leer la página antes de ir a un domicilio. Si el cliente ya sabe qué preparar y vos podés estimar el traslado, el contenido local resolvió una parte del trabajo.',
    sources: [
      {
        url: 'https://support.google.com/business/answer/13763036?hl=es-419',
        label: 'Google · Requisitos para tener un Perfil de Negocio',
      },
      {
        url: 'https://support.google.com/business/answer/9157481?hl=es-419',
        label: 'Google · Cómo definir las áreas de servicio',
      },
      {
        url: 'https://developers.google.com/search/docs/essentials/spam-policies?hl=es#doorway-abuse',
        label: 'Google Search Central · Abuso de páginas puerta',
      },
    ],
  },
  en: {
    slug: 'local-seo-zona-norte-without-storefront',
    title: 'Local SEO in Zona Norte without a storefront',
    description:
      'If you visit customers in San Isidro or Escobar, learn how to define your Google Maps service area and build local pages that answer real questions.',
    kicker: 'Local SEO · Zona Norte',
    lead: 'A curtain fitter works from home, measures windows in San Isidro and installs curtains in Escobar. Does she need an office in each district to appear on Google? She can start with one profile explaining where she travels and how visits work.',
    sections: [
      {
        title: 'Identify where you meet customers in person',
        paragraphs: [
          'In this example, measuring and fitting both happen on site. Google supports a service-area Business Profile for businesses that travel to customers and do not receive visitors at their base. The home address can stay hidden from the public.',
          'Businesses that serve customers exclusively online through video calls, email or chat with no face-to-face contact are ineligible for a Business Profile. They can still work on their website’s visibility in organic search.',
        ],
      },
      {
        title: 'Match the profile to your appointment book',
        paragraphs: [
          'Before creating a listing, search Maps for your business name and phone number. If you already manage the business, check that profile. For one operating base, keep a single profile with the areas you actually serve.',
        ],
        items: [
          'Use the name customers recognise and choose the category that best describes your main service.',
          'If Google needs an address for verification, enter your actual base in the private process. Make sure the public profile does not invite customers to your home.',
          'Choose cities or postcodes where you can keep appointments. Google allows up to 20 areas and generally recommends a boundary within about two hours’ drive of your base.',
          'Check the phone, hours and website on someone else’s phone. See if they can book a visit without hunting for more information.',
        ],
      },
      {
        title: 'Write the page you need before leaving home',
        paragraphs: [
          'Think back to your last few visits. Which questions saved a wasted trip? For our fitter, these two scenarios would justify separate advice if they came up regularly. Adapt these examples to each job and check access requirements with the customer.',
        ],
        table: [
          ['Example visit', 'What the page should explain'],
          [
            'Measuring a flat in San Isidro',
            'Which photos to take of the frame and ceiling, who confirms building access and what the measuring visit covers.',
          ],
          [
            'Fitting curtains in a house in Escobar',
            'How to arrange arrival, how much space to clear and what happens if a missing part requires a return trip.',
          ],
        ],
        items: [
          'Show your own work with permission and keep the home unidentifiable.',
          'Explain when the price is confirmed and whether you charge for the visit or credit it against the order.',
          'If only the town name changes, keep the information on one coverage page. Google treats near-identical pages designed to funnel everyone to one destination as doorway abuse.',
        ],
      },
      {
        title: 'Track which areas lead to visits',
        paragraphs: [
          'Inspect your published URL in Search Console. Once Google has indexed it, filter the performance report by page. Separate queries containing your name from service searches such as “cortinas a medida San Isidro”.',
          'Record each area, service, reported source, completed visit and accepted quote in your appointment book. Each month, compare enquiries in each area with trips that led to work. If a page attracts requests outside your coverage, move the boundaries and visiting days higher up.',
        ],
      },
    ],
    takeaway:
      'Read your page before heading to an appointment. If customers know what to prepare and you can estimate travel, the page has already done part of the job.',
    sources: [
      {
        url: 'https://support.google.com/business/answer/13763036?hl=en',
        label: 'Google · Business Profile eligibility',
      },
      {
        url: 'https://support.google.com/business/answer/9157481?hl=en',
        label: 'Google · Defining service areas',
      },
      {
        url: 'https://developers.google.com/search/docs/essentials/spam-policies?hl=en#doorway-abuse',
        label: 'Google Search Central · Doorway abuse',
      },
    ],
  },
  related: ['sanIsidro', 'escobar', 'zonaNorte', 'seo'],
}

export const blogPosts = { geoCheck, delivery, chatSales, budget, shoot, tables, maps }
