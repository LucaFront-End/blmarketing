// Only aggregate counts from the same campaign and completed observation window.
// Each language supplies the question, tracking instructions, two counts and a test.
export const localOutcomeData = {
  escobar: {
    es: {
      question: '¿Qué pasa cuando cotizás el envío?',
      instructions: 'Tomá los pedidos de la maceta de 30 cm que llegaron por el reel. Agrupá las cotizaciones por recorrido de reparto y contá cuáles terminaron en una entrega paga.',
      total: 'Envíos cotizados',
      part: 'Entregas cobradas',
      test: 'Si en Garín se caen pedidos al conocer el flete, probá un anuncio con el día de reparto y el precio total para esa zona. Compará recorridos con el mismo stock.',
    },
    en: {
      question: 'What happens after you quote delivery?',
      instructions: 'Take requests for the 30 cm pot featured in the reel. Group delivery quotes by route and count how many led to a paid delivery.',
      total: 'Delivery quotes',
      part: 'Paid deliveries',
      test: 'If orders in Garín fall through when shoppers see the delivery charge, test an ad with the delivery day and total price for that route. Compare runs with the same stock.',
    },
  },
  vicenteLopez: {
    es: {
      question: '¿El talle del reel fue el que se llevaron?',
      instructions: 'Elegí un buzo y cruzá cada retiro en Munro con el talle apartado desde el anuncio. Separá los cambios de talle de los cambios de color.',
      total: 'Retiros del buzo',
      part: 'Con el talle reservado',
      test: 'Si al probarse el buzo se repite el cambio a un talle más, filmá cómo cae el mismo diseño en ambos talles. Sumá los centímetros de hombro a ruedo al anuncio y revisá la próxima tanda.',
    },
    en: {
      question: 'Did shoppers take home the size they chose?',
      instructions: 'Pick one sweatshirt and match each collection in Munro to the size held through the ad. Record size changes separately from colour changes.',
      total: 'Sweatshirts collected',
      part: 'In the original size',
      test: 'If shoppers keep sizing up, film the same sweatshirt in two lengths. Put the shoulder-to-hem measurement on the ad and check the next batch of collections.',
    },
  },
  tigre: {
    es: {
      question: '¿Los grupos que no entran vuelven a reservar?',
      instructions: 'En las salidas del Delta, registrá una vez a cada grupo que pidió más lugares de los disponibles. Seguí su consulta hasta saber si embarcó en otro horario.',
      total: 'Grupos sin cupo inicial',
      part: 'Viajaron en otra salida',
      test: 'Si perdés grupos por el horario de regreso, poné la hora de vuelta junto a cada salida alternativa en el anuncio. Compará días de navegación similares y separá las suspensiones.',
    },
    en: {
      question: 'Do groups travel on a later sailing?',
      instructions: 'For Delta cruises, count each group that asked for more seats than were left. Follow that enquiry until you know whether the group boarded a different sailing.',
      total: 'Groups short of seats',
      part: 'Took another sailing',
      test: 'If return times rule out a later boat, put the arrival time beside each alternative departure in the ad. Compare similar sailing days and track cancelled trips separately.',
    },
  },
  bellaVista: {
    es: {
      question: '¿El plato del reel llegó a la mesa?',
      instructions: 'Los jueves al mediodía, marcá las mesas que vinieron por el reel. Con los tickets del salón, contá cuántas pidieron el plato anunciado al menos una vez.',
      total: 'Mesas del reel atendidas',
      part: 'Pidieron ese plato',
      test: 'Si preguntan por el plato pero eligen otro al ver la carta, probá mostrar el precio y la guarnición desde la primera toma. Compará jueves en los que el plato estuvo disponible todo el turno.',
    },
    en: {
      question: 'Did the dish in the reel reach the table?',
      instructions: 'At Thursday lunch, flag tables that came in after seeing the reel. Use their receipts to count how many ordered the featured dish at least once.',
      total: 'Tables from the reel',
      part: 'Ordered the dish',
      test: 'If guests ask about the dish but choose another after reading the menu, try showing the price and side in the opening shot. Compare Thursdays when the dish was available all shift.',
    },
  },
  tortuguitas: {
    es: {
      question: '¿Qué alquileres se cierran con el flete incluido?',
      instructions: 'Separá las consultas de un día de las semanales. Para cada plazo contá los presupuestos de autoelevador que, después de cotizar ida y vuelta a planta, se convirtieron en alquileres.',
      total: 'Presupuestos con traslado',
      part: 'Alquileres concretados',
      test: 'Si los pedidos cortos se pierden por el costo del viaje, probá mostrar el plazo mínimo rentable en el anuncio de alquiler diario. Revisá también el margen por equipo antes de ampliar la pauta.',
    },
    en: {
      question: 'Which hires go ahead once transport is included?',
      instructions: 'Separate single-day enquiries from weekly rentals. For each period, count how many forklift quotes including delivery and collection at the plant turned into hires.',
      total: 'Quotes with transport',
      part: 'Confirmed hires',
      test: 'If transport costs put off short-term customers, test the shortest profitable hire period in the daily rental ad. Check the margin per forklift before increasing spend.',
    },
  },
  delViso: {
    es: {
      question: '¿La obra alcanzó a recibir el pedido?',
      instructions: 'Para el anuncio de cemento, agrupá las solicitudes por hora de llegada. Revisá en los remitos cuáles se entregaron en la fecha pedida, aunque el cliente haya escrito varias veces.',
      total: 'Pedidos con fecha solicitada',
      part: 'Entregados ese día',
      test: 'Si faltan entregas en el día porque el camión ya salió, programá el anuncio de entrega inmediata hasta el cierre de carga. Después ofrecé retiro en depósito o el próximo reparto.',
    },
    en: {
      question: 'Did the materials arrive on the day requested?',
      instructions: 'Group cement requests from the ad by the time they came in. Check delivery slips against the requested date. Count each request once even if it took several messages.',
      total: 'Dated requests',
      part: 'Delivered that day',
      test: 'If same-day orders miss the truck, run the same-day ad only until the loading cut-off. Then switch to depot collection or the next delivery run.',
    },
  },
  sanFernando: {
    es: {
      question: '¿Cuántas lanchas podían ingresar?',
      instructions: 'Tomá las consultas con fecha, eslora y manga. Pedile al encargado que distinga las lanchas que entran en un espacio libre de las que quedan en espera por tamaño o por fecha.',
      total: 'Solicitudes completas',
      part: 'Con lugar compatible',
      test: 'Si hay vacantes pero se repiten consultas por lanchas más anchas, publicá las medidas que admite cada espacio disponible. Dejá la confirmación final en manos de la guardería.',
    },
    en: {
      question: 'How many boats could fit?',
      instructions: 'Take enquiries with a date, length and beam. Ask the manager to distinguish boats that fit an available space from those waiting for a different size or date.',
      total: 'Complete requests',
      part: 'Suitable space available',
      test: 'If there are vacancies but enquiries keep coming from owners of wider boats, show the dimensions each available space can take. Leave final confirmation to the storage team.',
    },
  },
  martinez: {
    es: {
      question: '¿Qué mueble eligieron después de probarlo?',
      instructions: 'En el showroom de Martínez, conservá la referencia del sillón consultado. Al cerrar cada visita, anotá si el cliente pidió presupuesto por ese modelo o eligió otro por la profundidad del asiento.',
      total: 'Visitas por un sillón',
      part: 'Cotizaron el mismo modelo',
      test: 'Si quienes llegan por el anuncio terminan eligiendo un sillón menos profundo, mostrá ambos de perfil con la medida útil del asiento. Compará las siguientes visitas al mismo showroom.',
    },
    en: {
      question: 'Which sofa did visitors choose after trying it?',
      instructions: 'Keep the model number from each enquiry at the Martínez showroom. After the visit, note whether the customer asked for a quote for that model or preferred a different seat depth.',
      total: 'Sofa visits',
      part: 'Same model quoted',
      test: 'If visitors from the ad keep choosing a shallower sofa, film both from the side with the usable seat depth marked. Compare the next visits to the same showroom.',
    },
  },
  joseCPaz: {
    es: {
      question: '¿La primera caja trajo un segundo pedido?',
      instructions: 'Tomá las pizzerías que compraron muzzarella por primera vez a partir del anuncio. Esperá a que hayan pasado dos repartos por cada barrio y contá qué comercios volvieron a comprar en ese plazo.',
      total: 'Pizzerías de la tanda',
      part: 'Repitieron la compra',
      test: 'Si la primera caja todavía alcanza cuando pasa el segundo reparto, probá anunciar una presentación más chica a esos locales. Compará la recompra y el margen por parada.',
    },
    en: {
      question: 'Did the first case lead to a second order?',
      instructions: 'Look at pizzerias that bought mozzarella for the first time through the ad. Wait until two more deliveries have passed through each area and count the shops that reordered within that window.',
      total: 'First-time buyers',
      part: 'Ordered again',
      test: 'If shops still have plenty of the first case left by the second delivery run, test a smaller pack in the ad. Compare repeat orders and margin per stop.',
    },
  },
  donTorcuato: {
    es: {
      question: '¿El turno de hoy se convirtió en trabajo?',
      instructions: 'Separá las consultas de service para el día de las que admiten espera. Para las primeras, revisá qué pedidos terminaron con una orden de trabajo abierta antes del cierre del taller.',
      total: 'Pedidos para hoy',
      part: 'Órdenes abiertas hoy',
      test: 'Si los mensajes llegan cuando ya no quedan turnos, cambiá el anuncio de atención en el día por el próximo horario libre. Registrá aparte los casos que quedaron pendientes por repuestos.',
    },
    en: {
      question: 'Did same-day requests turn into work?',
      instructions: 'Separate drivers who need a service today from those who can wait. For same-day requests, check whether the workshop opened a job card before closing that day.',
      total: 'Same-day requests',
      part: 'Job cards opened that day',
      test: 'If people message after the last slot is taken, switch the ad to the next available appointment. Track parts delays separately.',
    },
  },
  generalPacheco: {
    es: {
      question: '¿Llegás al primer retiro de la tienda?',
      instructions: 'Tomá las tiendas de la campaña que acordaron un retiro de prueba. Cruzá la hora de cierre de etiquetas con la del primer retiro y contá las que despacharon dentro de la franja acordada.',
      total: 'Pruebas con horario',
      part: 'Retiros en la franja',
      test: 'Si las etiquetas salen después del paso del vehículo, indicá en el anuncio hasta qué hora recibís paquetes listos. Probá la franja siguiente solo en los recorridos que tengan cupo.',
    },
    en: {
      question: 'Can you make the shop’s first collection?',
      instructions: 'Count stores from the campaign that agreed to a trial collection. Compare the time the last label was printed with the first pickup and count stores that shipped within the agreed window.',
      total: 'Timed trials',
      part: 'On-time collections',
      test: 'If labels print after the van has passed, put the parcel readiness cut-off in the ad. Test the next time slot only on routes with space.',
    },
  },
  maschwitz: {
    es: {
      question: '¿La merienda del video seguía en la vitrina?',
      instructions: 'En el café, contá los grupos que preguntaron por la torta del reel. Anotá en caja si pudieron pedirla y a qué hora se terminó la última porción. Separá días de semana y fines de semana.',
      total: 'Grupos que preguntaron',
      part: 'Con porción disponible',
      test: 'Si la torta se agota antes de la hora en que más gente llega desde la calle Mendoza, adelantá la pauta de esa pieza. Para el resto de la tarde, mostrá lo que queda en la vitrina.',
    },
    en: {
      question: 'Was the cake in the reel still on display?',
      instructions: 'Count groups who asked for the cake in the reel. At the till, note whether a slice was available and when the last one sold. Keep weekdays and weekends separate.',
      total: 'Groups asking for cake',
      part: 'A slice was available',
      test: 'If the cake sells out before most visitors arrive from Calle Mendoza, run the ad earlier. For the rest of the afternoon, show what is still on display.',
    },
  },
  benavidez: {
    es: {
      question: '¿Una fecha alternativa salva la visita?',
      instructions: 'Si el sábado pedido ya está ocupado, anotá si ofreciste otra fecha y si la familia visitó el salón para evaluarla. Contá una vez cada festejo, aunque consulten también con el catering.',
      total: 'Eventos con otra fecha ofrecida',
      part: 'Con visita realizada',
      test: 'Si las familias aceptan un viernes pero nunca consultan por él, probá mostrar el salón armado un viernes y sus horarios. Compará cuántas de esas visitas terminan con seña.',
    },
    en: {
      question: 'Can another date lead to a venue tour?',
      instructions: 'When a requested Saturday is taken, record whether you offered an alternative and whether the family toured the venue to consider it. Count each event once even if they also contacted the caterer.',
      total: 'Events offered another date',
      part: 'Tours completed',
      test: 'If families accept Fridays but never ask for one, show a Friday setup and its hours in the ad. Compare how many of those tours lead to a deposit.',
    },
  },
  florida: {
    es: {
      question: '¿La consulta llegó al profesional indicado?',
      instructions: 'Usá solo recuentos del estudio de Florida. Para cada tema del anuncio, contá cuántas primeras reuniones se hicieron con el área asignada sin volver a derivar la consulta. Omití nombres y detalles del caso.',
      total: 'Primeras reuniones realizadas',
      part: 'Sin nueva derivación',
      test: 'Si las consultas de alquiler comercial llegan al área contable por la palabra «local», probá un anuncio que distinga revisar un contrato de empezar a facturar. Revisá las derivaciones de la siguiente tanda.',
    },
    en: {
      question: 'Did the enquiry reach the right professional?',
      instructions: 'Use only aggregate counts from the Florida office. For each ad topic, count first meetings held with the assigned team without a second referral. Leave out names and case details.',
      total: 'First meetings held',
      part: 'No further referral',
      test: 'If the word ‘shop’ sends lease questions to the accounting team, test ad copy that separates lease reviews from invoicing. Check the next round of referrals.',
    },
  },
  olivos: {
    es: {
      question: '¿Qué pedidos estuvieron listos a tiempo?',
      instructions: 'Asigná un número a cada pedido de picnic, aunque lo coordinen varias personas. Compará la hora prometida con la hora en que cocina dejó listas todas las cajas. El atraso del grupo se anota aparte.',
      total: 'Pedidos con hora acordada',
      part: 'Listos a tiempo',
      test: 'Si los combos grandes demoran los retiros del mediodía, probá anunciar un cierre de pedidos más temprano para grupos. En la próxima tanda compará pedidos del mismo tamaño.',
    },
    en: {
      question: 'Which picnic orders were ready on time?',
      instructions: 'Give each picnic order one number even if several people message. Compare the promised time with the time the kitchen had every box ready. Record late arrivals separately.',
      total: 'Orders with an agreed time',
      part: 'Ready on time',
      test: 'If large combos hold up midday collections, advertise an earlier order cut-off for groups. Compare orders of the same size in the next batch.',
    },
  },
  acassuso: {
    es: {
      question: '¿Quién pide volver a ver la propiedad?',
      instructions: 'Para una misma unidad de Acassuso, agrupá las visitas por anuncio. Registrá cuántos interesados pidieron una segunda recorrida dentro de siete días. Esperá ese plazo antes de comparar.',
      total: 'Primeras visitas',
      part: 'Pidieron volver en 7 días',
      test: 'Si después de la visita se repite la duda sobre el espacio para trabajar, agregá al recorrido una toma con el escritorio y la puerta abierta. Revisá qué preguntan antes de volver.',
    },
    en: {
      question: 'Who asks for a second viewing?',
      instructions: 'For one Acassuso property, group first visits by ad. Count how many viewers asked to come back within seven days. Wait until the full week has passed before comparing groups.',
      total: 'First viewings',
      part: 'Asked to return in 7 days',
      test: 'If people keep asking about room to work after the viewing, add a shot of the desk with the door open. Check what they ask before coming back.',
    },
  },
}
