export function menuBookingGroups(rows) {
  const totals = [0, 0, 0, 0]
  for (const {flags: [menu, booking]} of rows) {
    totals[(menu ? 0 : 2) + (booking ? 0 : 1)]++
  }
  return totals
}

// Intersections must use the same record for both indicators.
const pairs = {
  observatory: [0, 1, 'Carta y vía de reserva', 'Menu and booking option'],
  healthStudy: [1, 3, 'Solicitud de turno y horario', 'Appointment request and hours'],
  estateStudy: [1, 3, 'Filtros y pedido de tasación', 'Search filters and valuation request'],
  buildStudy: [0, 3, 'Obras y pedido de presupuesto', 'Projects and quote request'],
}

export function hasBothSignals(id, row) {
  const [a, b] = pairs[id]
  return row.flags[a] && row.flags[b]
}

export function pairedFinding(id, rows, en) {
  const [, , esLabel, enLabel] = pairs[id]
  return {
    label: en ? enLabel : esLabel,
    hits: rows.filter(r => hasBothSignals(id, r)).length,
  }
}

export function findings(study, en) {
  const t=(a,b)=>en?b:a
  const [a,b,w,d]=study.totals
  const triple=study.rows.filter(r=>r.flags[0]&&r.flags[1]&&r.flags[2]).length
  switch(study.id){
    case 'observatory': return {
      question:t('¿Qué abre ese WhatsApp?', 'Where does that chat lead?'),
      finding:t('En '+w+' de los 100 locales encontramos WhatsApp. En '+d+' el propio enlace o el mensaje de inicio mencionaba la reserva de mesa. En los otros '+(w-d)+' con WhatsApp hacía falta más contexto para saber para qué servía el chat.',
        'We found WhatsApp at '+w+' of the 100 venues. At '+d+', the link label or prefilled text mentioned a table booking. The remaining '+(w-d)+' chat links needed more context to explain their purpose.'),
      takeaway:t('Un botón de delivery y uno de reservas pueden llevar al mismo teléfono. Si llegan con mensajes distintos, el salón puede reconocer el motivo desde la primera línea.', 'Delivery and reservation links can reach the same phone. Separate prefilled messages help the team tell them apart from the first line.'),
      highlight:t('En '+triple+' páginas coincidieron carta, acceso a reserva y WhatsApp. La reserva podía hacerse por otra plataforma.', 'Menus, booking options and WhatsApp appeared together on '+triple+' pages. Some bookings went through third-party platforms.'),
      examples:[
        ['María Luján Ristorante',t('Separá mesa y pedido','Separate orders from bookings'),t('Probá los dos botones sin enviar nada. El mensaje de reserva debería pedir fecha y cantidad de personas. El de pedidos puede empezar con la dirección de entrega.', 'Preview both buttons without sending a message. A booking can start with date and party size, while an order can start with the delivery address.')],
        ['Alma de Barrio',t('Conservá la sucursal','Keep the location'),t('Abrí la carta desde una sucursal y avanzá hasta la reserva. Revisá en qué momento tenés que volver a elegir el local.', 'Open a branch menu and continue to the booking stage. Check when you have to select the venue again.')],
        ['Isla Centenario',t('Incluí el viaje en la consulta','Consider the journey'),t('En una salida al Delta, preguntá si hay que coordinar el cruce y en qué muelle se toma la lancha.', 'For a trip to the Delta, check whether transport needs to be arranged and where to board.')],
      ],
      method:t('Elegimos restaurantes, parrillas, bares y cafés con servicio en el local y una entrada pública identificable. Revisamos la web, el perfil de enlaces, la carta digital o la página de reservas que figura en cada ficha. Cuando aparecen varias sucursales contamos solo opciones aplicables a la sede indicada. Los 30 locales de la primera muestra están incluidos en los 100.', 'We selected restaurants, grills, bars and cafés offering on-site service. We reviewed the website, link profile, digital menu or reservation page in each record. For chains, only options applicable to the selected location count. The original 30 venues are included in the 100.'),
      rules:[
        t('Lista de platos o acceso identificado a una carta. Excluimos destinos en los que detectamos un error o un ingreso obligatorio.', 'A list of dishes or a menu link. Destinations known to return an error or require sign-in were excluded.'),
        t('Botón, enlace, formulario o instrucción para reservar junto al enlace al canal indicado. Un número sin enlace o un pedido de delivery no alcanza.', 'A button, link, form or booking instruction next to the stated channel link. Plain numbers and delivery orders are excluded.'),
        t('Un acceso a WhatsApp, incluso para consultas o pedidos.', 'A WhatsApp link, including general enquiries and orders.'),
        t('El botón que abre el chat o el texto precargado menciona la reserva. Incluimos enlaces cortos. Excluimos formularios intermedios que exigen datos.', 'The booking must be explicit on the chat button or in the prefilled message. Short links count. Forms requiring personal details first are excluded.'),
      ],
      disclosure:t('Alma de Barrio, Malbicho y Varvarco forman parte del portafolio de BL. Aplicamos los mismos criterios a todas las fichas.', 'Alma de Barrio, Malbicho and Varvarco are in BL’s portfolio. The same rules apply to all records.'),
      next:t('¿Cuántas mesas se ocuparon?', 'How many tables were filled?'),
      action:t('Durante una semana, anotá consultas, reservas confirmadas y mesas que llegaron al salón. Compará el costo por mesa con la inversión del mismo período.', 'Over one week, track enquiries, confirmed bookings and seated parties. Use ad spend from the same period to estimate cost per table.'),
      to:'gastro', anchor:'#costo-mesa', cta:t('Calcular el costo por mesa','Calculate cost per table'),
    }
    case 'healthStudy': return {
      question:t('¿Puedo ir después de trabajar?', 'Can I go after work?'),
      finding:t('En '+b+' de las 30 páginas había una forma de solicitar un turno. Solo '+d+' publicaban días y horas de atención de la sede. Para quien organiza una visita, saber cuándo ir es una pregunta distinta de cuándo puede escribir.', 'Of 30 pages, '+b+' offered appointment requests. Only '+d+' showed branch opening days and hours. When planning a visit, messaging hours and opening hours answer different questions.'),
      takeaway:t('Si atendés en varios centros, mostrá la dirección y los horarios junto a cada agenda. Aclará también si el turno queda confirmado en el momento.', 'For multiple locations, show the address and opening hours next to each calendar and state when an appointment is confirmed.'),
      examples:[
        ['Centro Oftalmológico Centenario',t('Elegir la consulta','Choose the appointment'),t('Antes de abrir la agenda, ubicá la sede y el motivo en el mismo paso.', 'Keep the location and appointment type together before the calendar opens.')],
        ['Olivos Medical',t('Distinguir chat y recepción','Separate messaging and opening hours'),t('Mostrá por separado cuándo se puede escribir y cuándo ir al centro.', 'List when visitors can send a message and when they can visit in person.')],
        ['San Isidro Policlínica Privada',t('Volver a un turno','Return to a booking'),t('Dale a quien ya reservó una forma de revisar su turno sin empezar otra solicitud.', 'Let existing patients check their appointment without starting another request.')],
      ],
      method:t('Revisamos diez páginas por partido en San Isidro, Tigre y Vicente López. Incluimos clínicas de distintas especialidades, consultorios y centros de estética. Observamos la información para organizar una visita. No evaluamos prestaciones, profesionales ni resultados médicos.', 'We reviewed ten pages each in San Isidro, Tigre and Vicente López, covering clinics, practices and beauty centres. We looked at visit planning only. We did not assess care, qualifications or medical outcomes.'),
      rules:[
        t('Listado o enlace identificado a especialidades, tratamientos o servicios del centro.', 'A list of services or a labelled link to specialties or treatments.'),
        t('Agenda, formulario o enlace explícito para solicitar turno o entrevista inicial.', 'A calendar, form or specific link for an appointment or initial interview.'),
        t('Enlace que abre WhatsApp. Un número escrito sin acceso al chat queda fuera.', 'A WhatsApp link. A written number without a chat link is excluded.'),
        t('Días y horas generales de la sede. Excluimos guardias, horarios de un único servicio y disponibilidad del chat.', 'General days and hours for the location. Emergency, individual service and messaging hours are excluded.'),
      ],
      next:t('¿La agenda empieza en la sede correcta?', 'Does booking start at the right branch?'),
      action:t('Probá desde el celular si se ve la dirección, el horario y cómo confirmar un turno sin dejar información clínica en el chat.', 'On a phone, check whether you can see the address, hours and confirmation steps without entering clinical information in chat.'),
      to:'web',cta:t('Revisar el diseño del sitio','Review web design'),
    }
    case 'estateStudy': return {
      question:t('¿Buscás o querés vender?', 'Searching or selling?'),
      finding:t('Las '+a+' inmobiliarias dan acceso a propiedades. En '+b+' encontramos herramientas para acotar la búsqueda y en '+d+' una invitación a pedir una tasación. Para el propietario, la entrada al sitio puede empezar en una dirección, sin pasar por el catálogo.', 'All '+a+' agencies link to properties. We found search controls on '+b+' pages and a valuation request on '+d+'. For owners, the journey can start with an address instead of the listings.'),
      takeaway:t('Probá entrar dos veces. Primero buscá un departamento en alquiler en un barrio. Después tratá de tasar una casa en ese mismo barrio. Anotá qué datos te pide cada recorrido.', 'Try the site twice. First, look for a rental in a neighbourhood. Then request a valuation there. Note what each path asks for.'),
      examples:[
        ['Carella Norte Propiedades',t('Buscar en el mapa','Search the map'),t('Mostrá los filtros activos cuando el usuario cambia entre mapa y lista.', 'Keep active filters visible when people switch from map to list.')],
        ['Arrambide Propiedades',t('Preparar la tasación','Prepare the valuation'),t('Explicá qué datos hacen falta para la primera conversación con el propietario.', 'Explain which details are needed for the first conversation with a property owner.')],
        ['Andrade Inmobiliaria',t('Conservar el motivo','Preserve the enquiry type'),t('Usá un inicio de chat distinto para quien busca una tasación y para quien consulta por una publicación.', 'Use separate opening messages for valuations and listing enquiries.')],
      ],
      method:t('Elegimos diez portadas de inmobiliarias por partido en Pilar, San Isidro y Vicente López. En agencias con varias oficinas tomamos una sola sede de referencia. Observamos el acceso desde la página inicial, sin ingresar a cuentas privadas ni solicitar valores.', 'We selected ten agency home pages per district in Pilar, San Isidro and Vicente López. Multi-office agencies were counted once at a reference branch. We reviewed home pages without signing in or requesting a valuation.'),
      rules:[
        t('Propiedades a la vista o enlace al listado de venta o alquiler.', 'Visible listings or a link to sale or rental properties.'),
        t('Buscador o selector por operación, tipo o ubicación. Una pestaña de ventas sola no alcanza.', 'Search or selection by transaction, type or location. A sales tab alone is excluded.'),
        t('Enlace o botón de chat con destino de WhatsApp configurado.', 'A link or chat control with a configured WhatsApp destination.'),
        t('Invitación concreta a pedir una tasación, incluso por formulario o chat. Excluimos menciones genéricas del servicio.', 'A specific invitation to request a valuation, including forms and chat. Generic service mentions are excluded.'),
      ],
      next:t('¿Cuántos propietarios escriben?', 'How many owners contact you?'),
      action:t('Separá consultas por una propiedad publicada de pedidos de tasación. Contá cuántos de estos últimos terminan en una visita acordada.', 'Separate listing enquiries from valuation requests. Count how many valuation enquiries lead to an arranged visit.'),
      to:'measure',cta:t('Medir las consultas','Track enquiries'),
    }
    default: return {
      question:t('Del proyecto al presupuesto','From portfolio to quote'),
      disclosure:chatReview(study, en),
      finding:t('En '+a+' de las 30 portadas encontramos obras o un enlace para verlas. En '+b+' se podía ubicar una obra concreta. Solo '+d+' invitaban explícitamente a pedir una cotización desde esa misma página.', 'Of 30 home pages, '+a+' showed or linked to projects and '+b+' named a specific project location. Only '+d+' explicitly invited visitors to request a quote there.'),
      takeaway:t('Para alguien que ya tiene un terreno, la localidad, la superficie y el alcance de una obra ayudan a decidir si vale la pena consultar por algo similar.', 'For someone with a plot of land, location, floor area and scope help determine whether a project is a useful reference.'),
      examples:[
        ['Wilson Arquitectura',t('Ubicar la obra','Locate the work'),t('Sumá localidad y año al título para que una familia de la zona pueda identificar referencias cercanas.', 'Add location and year to each project so visitors can find nearby work.')],
        ['JIT Arquitectos',t('Contar qué se hizo','Describe the scope'),t('Mostrá qué parte del encargo tomó el estudio y cuántos metros abarcó.', 'Describe which parts of the project the studio delivered and the floor area.')],
        ['Nosotros Construimos · Lago16',t('Pedir una estimación','Invite a quote'),t('Al final de cada proyecto, explicá qué información necesita el equipo para preparar un primer cálculo.', 'At the end of each project, outline the details needed for a first estimate.')],
      ],
      method:t('Elegimos diez firmas por partido con una sede, una zona de contacto o una obra documentada en Pilar, San Isidro o Tigre. No registramos cómo encontramos cada sitio ni su posición en buscadores. Evaluamos una sola portada por firma. Las 13 fuentes territoriales adicionales solo respaldan el vínculo con el partido. Una obra visible puede estar en otro lugar.', 'We selected ten firms per district based on an office, contact area or documented project in Pilar, San Isidro or Tigre. We did not record how we discovered each site or its search position. We assessed one home page per firm. The 13 additional sources establish district ties only. Projects shown on the home page can be elsewhere.'),
      rules:[
        t('Proyecto, galería de obras o enlace explícito al portafolio. En NaturArq contamos las nueve imágenes que se ven debajo de «Proyectos». Un título solo no alcanza.', 'A project, gallery or explicit portfolio link. At NaturArq we counted the nine images below “Proyectos”. A heading alone would not qualify.'),
        t('Barrio, localidad o partido asociado a una obra concreta en portada. La dirección de la oficina no cuenta.', 'A neighbourhood, town or district attached to a specific project on the home page. Office addresses are excluded.'),
        t('Enlace o botón de chat con destino de WhatsApp configurado.', 'A link or chat control with a configured WhatsApp destination.'),
        t('Botón, enlace o formulario para cotizar o pedir presupuesto. Un contacto general queda fuera.', 'A button, link or form to get a quote or estimate. General contact links are excluded.'),
      ],
      next:t('¿Qué obra trajo la consulta?', 'Which project led to the enquiry?'),
      action:t('Prepará una ficha con zona, superficie, alcance y una pregunta sobre el proyecto del visitante. Registrá qué ficha originó cada pedido de presupuesto.', 'Include location, area, scope and one question about the visitor’s project. Record which example led to each quote request.'),
      to:'web',cta:t('Planificar un sitio de obras','Plan a project portfolio'),
    }
  }
}

function chatReview({ rows, totals }, en) {
  const links = rows.filter(r => r.chat === 'link').length
  const widgets = rows.filter(r => r.chat === 'widget').length
  return en
    ? 'On 23 December we checked WhatsApp access on the ' + totals[2] + ' home pages offering it. We found ' + links + ' links and ' + widgets + ' Joinchat buttons. We excluded plain phone numbers and empty links. To repeat the review, open each entry page and look for the elements named in the four evidence columns in the CSV. Keep the original observations and log any changes under a new date.'
    : 'El 23 de diciembre revisamos el acceso a WhatsApp en las ' + totals[2] + ' portadas que lo ofrecían. Encontramos ' + links + ' enlaces y ' + widgets + ' botones de Joinchat. Excluimos los números sin enlace y los enlaces vacíos. Para repetir la prueba, abrí cada portada y buscá los elementos que indican las cuatro columnas de referencias del CSV. Conservá los datos originales y anotá los cambios con una fecha nueva.'
}
