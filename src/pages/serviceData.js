// All headings, controls and examples use the same locale as the route.
// A case link points to the work we can show, even if the campaign itself is an example.
export function serviceData(en, mx = false) {
  const t = (es, english) => (en ? english : es)
  const city = mx ? t('Ciudad de México', 'Mexico City') : 'Pilar'
  const shortCity = mx && !en ? 'CDMX' : city
  const outside = mx ? 'Guadalajara' : 'Rosario'
  return {
    social: {
      delivery: t('De la pregunta al posteo', 'From question to post'),
      outcome: t(
        'Si la gente pregunta qué pedir para dos, dedicamos un carrusel a distintas combinaciones y revisamos cuántas personas lo guardan.',
        'If people ask what to order for two, we build a carousel of pairings and check how many people save it.',
      ),
      icons: ['schedule', 'video', 'report'],
      inputs: [
        t('Una carpeta con fotos y videos originales.', 'A folder with original photos and footage.'),
        t('Fechas importantes y productos a destacar.', 'Important dates and products to feature.'),
        t('Una persona que apruebe el calendario.', 'Someone to approve the calendar.'),
      ],
      summary: t('Calendario, diseño, textos y publicación.', 'Planning, design, copy and publishing.'),
      color: '#d1f1e1',
      plan: 'contenido',
      related: 'cho',
      context: t('Calendario de ejemplo', 'Sample calendar'),
      idea: t('Una semana en Cholita', 'A week at Cholita'),
      intro: t(
        'Una cafetería quiere mostrar qué se puede pedir a la tarde. Así repartiríamos tres ideas a lo largo de la semana.',
        'A café wants people to know what to order in the afternoon. Here’s how we’d build a week around three ideas.',
      ),
      options: [
        [
          t('Lunes', 'Monday'),
          t('Historia', 'Story'),
          t('¿Café frío o caliente?', 'Iced or hot?'),
          t(
            'Una encuesta invita a elegir. Las respuestas nos ayudan a decidir qué bebida mostrar después.',
            'A poll gives people a choice and helps us decide which drink to feature next.',
          ),
        ],
        [
          t('Miércoles', 'Wednesday'),
          t('Carrusel', 'Carousel'),
          t('Tres dulces para compartir', 'Three treats to share'),
          t(
            'Mostramos las opciones de pastelería en detalle para que alguien pueda guardarlas y pasárselas a un amigo.',
            'Close-ups of the pastries make it easy to save ideas and send them to a friend.',
          ),
        ],
        [
          t('Viernes', 'Friday'),
          t('Posteo', 'Post'),
          t('¿Con quién venís?', 'Who’s joining you?'),
          t(
            'Cerramos con una mesa para dos. En el texto sumamos la ubicación y los horarios del fin de semana.',
            'We finish with a table for two. The caption includes directions and weekend opening hours.',
          ),
        ],
      ],
      steps: [
        [
          t('Calendario editorial', 'Editorial calendar'),
          t(
            'Cruzamos tus fechas comerciales con las preguntas que llegan por mensaje. Recibís temas, formatos y fechas para aprobar en conjunto.',
            'We match key dates with the questions in your inbox. You get a calendar of topics, formats and dates to approve in one go.',
          ),
        ],
        [
          t('Piezas listas para publicar', 'Ready-to-publish content'),
          t(
            'Escribimos, diseñamos y editamos con tu material. Después de una ronda de cambios programamos las piezas en los canales acordados.',
            'We write, design and edit using your footage. After one round of changes, we schedule posts on the agreed channels.',
          ),
        ],
        [
          t('Informe y próxima grilla', 'Review and next month’s calendar'),
          t(
            'Revisamos qué publicaciones se guardaron, cuáles llevaron visitas al perfil y qué conviene repetir. La atención de mensajes se cotiza aparte.',
            'We look at saves and profile visits, then pick the ideas worth repeating. Inbox management is priced separately.',
          ),
        ],
      ],
      why: t(
        'Si ya tenés fotos y videos, este plan cubre la edición y la gestión mensual de Instagram y Facebook.',
        'If you have photos and footage, this plan covers editing and monthly Instagram and Facebook management.',
      ),
      caseNote: t(
        'Cómo usamos el color de la vajilla para conectar los posteos.',
        'How the tableware palette ties the posts together.',
      ),
    },
    film: {
      delivery: t('Del guion al último corte', 'From script to final cut'),
      outcome: t(
        'Para un restaurante, acordamos con cocina cuándo sale cada plato y preparamos el encuadre antes de servirlo. Así podemos filmarlo recién hecho.',
        'For a restaurant, we coordinate with the kitchen and frame the shot before each dish is served. We capture it straight from the kitchen.',
      ),
      icons: ['schedule', 'video', 'play'],
      inputs: [
        t('El producto o proceso que querés mostrar.', 'A product or process to show.'),
        t('Lugar, luz disponible y horario de grabación.', 'Location, available light and shooting times.'),
        t('Permiso de las personas que aparecen en cámara.', 'Consent from the people on camera.'),
      ],
      summary: t(
        'Guiones, dirección de rodaje y edición de reels.',
        'Scripts, shoot direction and reel editing.',
      ),
      color: '#ffe3c6',
      plan: 'captacion',
      related: 'gao',
      context: t('Reels originales', 'Original reels'),
      idea: t('Cada plano cuenta algo', 'Every shot tells a story'),
      intro: t(
        'Antes de elegir la cámara, pensamos qué querés que la gente descubra. Mirá cómo cambia el rodaje entre un pedido de sushi y una carta de verano.',
        'Before choosing a camera, we decide what people should notice. Compare an unboxing shot with a summer menu launch.',
      ),
      options: [
        [
          'Gaori Sushi',
          'Gaori Sushi',
          t('Abrir la caja', 'Opening the box'),
          t(
            'El encuadre acompaña la apertura del pedido para mostrar de cerca el tamaño de las piezas y cómo están acomodadas.',
            'The shot follows the lid as it opens to reveal the size and arrangement of each piece.',
          ),
        ],
        [
          'Cholita Café',
          'Cholita Café',
          t('Presentar la carta', 'Introducing the menu'),
          t(
            'El equipo de Cholita presenta las novedades de verano desde el local. Se ve el producto en el mismo lugar donde lo vas a probar.',
            'The team introduces its summer selection from inside the café, so guests can picture where they’ll try it.',
          ),
        ],
      ],
      steps: [
        [
          t('Guion y lista de tomas', 'Script and shot list'),
          t(
            'Definimos qué mostrar primero, quién aparece y qué tiene que estar listo el día de la grabación. Te compartimos la secuencia antes de filmar.',
            'We plan the opening shot, who appears and what to prepare on shoot day. You see the sequence before we film.',
          ),
        ],
        [
          t('Dirección de la jornada', 'Shoot direction'),
          t(
            'En Argentina filmamos en la zona acordada. En México dirigimos a distancia y tu equipo graba siguiendo la guía. Si necesitás un equipo local, lo cotizamos aparte.',
            'We film on location in the agreed area of Argentina. In Mexico, we direct your team remotely with a shot guide. We can quote separately for a local crew.',
          ),
        ],
        [
          t('Edición por formato', 'Edits for each format'),
          t(
            'Seleccionamos las tomas, ajustamos color y sonido, y sumamos subtítulos cuando hay diálogo. Entregamos los cortes acordados para redes o anuncios.',
            'We select footage, balance colour and sound, and caption dialogue. You receive the agreed cuts for social posts or ads.',
          ),
        ],
      ],
      why: t(
        'Incluye una o dos jornadas mensuales de producción, cuatro reels al mes y campañas en Meta.',
        'Includes one or two production sessions and four reels a month, plus Meta campaigns.',
      ),
      caseNote: t(
        'Del empaque al primer plano de cada pieza.',
        'From the packaging to close-ups of each roll.',
      ),
    },
    meta: {
      delivery: t('Del anuncio al pedido', 'From ad to order'),
      outcome: t(
        'Una consulta por WhatsApp puede terminar en un pedido o en una duda sobre el envío. Separamos ambos casos cuando evaluamos la campaña.',
        'A WhatsApp chat could lead to an order or end with a question about delivery. We separate those cases in your campaign review.',
      ),
      icons: ['target', 'video', 'report'],
      inputs: [
        t('Una oferta, sus condiciones y zonas de entrega.', 'An offer, its terms and delivery areas.'),
        t('El presupuesto disponible para invertir en medios.', 'Your available media budget.'),
        t('Un registro de consultas y pedidos confirmados.', 'A record of enquiries and confirmed orders.'),
      ],
      summary: t(
        'Anuncios en Instagram y Facebook para generar consultas.',
        'Instagram and Facebook ads that invite enquiries.',
      ),
      color: '#ffe0d4',
      plan: 'captacion',
      related: 'gao',
      context: t('Prueba A/B de ejemplo', 'Sample A/B test'),
      idea: t('Dos formas de abrir el apetito', 'Two ways to spark an appetite'),
      intro: t(
        'La imagen, el público y la oferta se mantienen. Probá dos titulares para el mismo anuncio y compará qué conversación abre cada uno.',
        'Same image, audience and offer. Try two headlines for the same ad and compare the conversations they start.',
      ),
      options: [
        [
          t('Versión A', 'Version A'),
          t('El momento', 'The occasion'),
          t('¿Sushi esta noche?', 'Sushi tonight?'),
          t(
            'La pregunta propone un plan para hoy. Mediríamos cuántas personas pasan del chat a un pedido.',
            'The question offers a plan for tonight. We’d track how many conversations turn into orders.',
          ),
        ],
        [
          t('Versión B', 'Version B'),
          t('La porción', 'The portion'),
          t('¿Cuántas piezas para dos?', 'How many pieces for two?'),
          t(
            'Respondemos una duda antes de que alguien escriba. Compararíamos el costo por pedido de ambas versiones.',
            'We address a common question before anyone messages. We’d compare cost per order across both versions.',
          ),
        ],
      ],
      steps: [
        [
          t('Configuración y medición', 'Setup and measurement'),
          t(
            'Acordamos qué cuenta como consulta útil. Revisamos la cuenta, el píxel y los eventos que registran clics a WhatsApp o formularios enviados.',
            'We define a qualified enquiry together. We review the ad account, pixel and events for WhatsApp clicks or completed forms.',
          ),
        ],
        [
          t('Anuncios y pruebas', 'Creative and testing'),
          t(
            'Proponemos audiencias y variantes de texto, foto o video. Aislamos una variable por prueba para entender por qué cambia el resultado.',
            'We plan audiences and variations in copy, imagery or video. We isolate one variable per test to understand what changed.',
          ),
        ],
        [
          t('Seguimiento comercial', 'Sales review'),
          t(
            'Con tu equipo revisamos conversaciones, presupuestos y ventas. Ajustamos la distribución del presupuesto cada semana. La inversión en anuncios va aparte.',
            'We review conversations, quotes and sales with your team and adjust budget allocation weekly. Ad spend is separate.',
          ),
        ],
      ],
      why: t(
        'Incluye hasta dos campañas en Meta, dos pruebas A/B al mes y una web gratis de hasta tres páginas al empezar.',
        'Includes up to two Meta campaigns, two A/B tests per month and a free website of up to three pages at signup.',
      ),
      caseNote: t(
        'Conocé las piezas que inspiraron esta demostración.',
        'See the creative behind this demonstration.',
      ),
    },
    google: {
      city,
      shortCity,
      outside,
      delivery: t('Dónde vale la pena aparecer', 'When to show your ad'),
      outcome: t(
        'Si tu servicio tiene un radio de atención, revisamos las ubicaciones y términos de búsqueda junto con las zonas reales de los pedidos.',
        'If you serve a specific area, we compare location settings and search terms against the locations of actual orders.',
      ),
      icons: ['world', 'target', 'report'],
      inputs: [
        t('Servicios prioritarios y zonas que cubrís.', 'Priority services and areas you serve.'),
        t('La web y los canales por los que te contactan.', 'Your website and contact channels.'),
        t('Presupuesto de pauta y capacidad de atención.', 'Ad budget and capacity for new enquiries.'),
      ],
      summary: t(
        'Campañas para quienes ya buscan lo que ofrecés.',
        'Search ads for people looking for what you sell.',
      ),
      color: '#d9ebff',
      plan: 'escala',
      related: 'vel',
      context: t('Simulación de búsqueda', 'Search simulation'),
      idea: t('¿Pagarías por ese clic?', 'Would you pay for that click?'),
      intro: t(
        'Un taller de ' + city + ' quiere recibir pedidos de tapizado. Elegí una búsqueda y mirá cómo decidiríamos si mostrar el anuncio.',
        'An upholstery workshop in ' + city + ' wants more quotes. Pick a search to see how we would decide whether to show an ad.',
      ),
      options: [
        [
          t('Cotización', 'Quote'),
          t('Mostrar anuncio', 'Show ad'),
          t('tapizar sillón en ', 'upholster a sofa in ') + shortCity,
          t(
            'Hay intención de contratar y la ubicación coincide. El anuncio llevaría a una página que pide una foto y las medidas del sillón.',
            'The person needs a service in the right area. The ad would link to a page asking for a photo and the sofa’s measurements.',
          ),
        ],
        [
          t('Curso', 'Course'),
          t('Excluir búsqueda', 'Exclude search'),
          t('curso de tapicería en ', 'upholstery course in ') + shortCity,
          t(
            'El taller no da clases. Agregaríamos “curso” como palabra negativa para evitar pagar por esa búsqueda.',
            'The workshop doesn’t offer classes. We’d add “course” as a negative keyword to avoid paying for that search.',
          ),
        ],
        [
          t('Otra ciudad', 'Another city'),
          t('Revisar la ubicación', 'Check location'),
          t('tapizar sillón en ', 'upholster a sofa in ') + outside,
          t(
            'Hay intención de compra pero el pedido está fuera del área del taller. Revisaríamos la segmentación geográfica y excluiríamos consultas por esa ciudad.',
            'The customer wants to buy, but the job is outside the workshop’s area. We would check location targeting and exclude searches for that city.',
          ),
        ],
      ],
      steps: [
        [
          t('Mapa de búsquedas', 'Search map'),
          t(
            'Agrupamos las búsquedas por lo que quiere hacer cada persona. Definimos servicios, zonas de cobertura y términos que conviene excluir.',
            'We group searches by intent. Together we choose services, locations and terms to exclude.',
          ),
        ],
        [
          t('Campañas y destinos', 'Campaigns and landing pages'),
          t(
            'Escribimos anuncios para cada grupo, revisamos la página de destino y probamos la medición de cada formulario o llamada que acordemos seguir.',
            'We write ads for each group, check the landing pages and test measurement for the forms or calls we agree to track.',
          ),
        ],
        [
          t('Ajustes de inversión', 'Budget decisions'),
          t(
            'Revisamos los términos que activaron los anuncios y qué consultas llegaron a presupuesto. La inversión en Google se paga por separado.',
            'We review the terms that triggered the ads and which enquiries led to quotes. Google ad spend is paid separately.',
          ),
        ],
      ],
      why: t(
        'Permite combinar Google y Meta con hasta cuatro campañas activas en total e informes por canal.',
        'Combine Google and Meta with up to four active campaigns in total and reporting by channel.',
      ),
      caseNote: t(
        'El sitio de un taller muestra cómo orientar una solicitud de presupuesto.',
        'A workshop website shows how to guide a quote request.',
      ),
    },
    web: {
      delivery: t('Una web lista para recibir consultas', 'A website ready for enquiries'),
      outcome: t(
        'Antes de publicar hacemos el recorrido de un cliente. Buscamos un servicio desde el celular, enviamos una consulta de prueba y comprobamos quién la recibe.',
        'Before launch we follow a customer’s path. We find a service on mobile, send a test enquiry and check who receives it.',
      ),
      icons: ['schedule', 'world', 'target'],
      inputs: [
        t('Logo, fotos y ejemplos de trabajos propios.', 'Logo, photos and samples of your work.'),
        t(
          'Descripción de los servicios y preguntas frecuentes.',
          'Service descriptions and common questions.',
        ),
        t('Dominio elegido y destino de las consultas.', 'Chosen domain and where enquiries should go.'),
      ],
      summary: t(
        'Sitios que guían desde la primera visita hasta la consulta.',
        'Sites that guide visitors from discovery to enquiry.',
      ),
      color: '#dfe3ff',
      plan: 'captacion',
      related: 'vel',
      context: t('Sitios de clientes', 'Client websites'),
      idea: t('El camino hasta la consulta', 'The path to an enquiry'),
      intro: t(
        'Para cotizar un sillón necesitás medidas. Para reservar un viaje, fechas. Diseñamos cada página alrededor de la decisión que viene después.',
        'An upholstery quote needs measurements. Booking a trip takes dates. We design each page around the next decision.',
      ),
      options: [
        [
          t('Interiores', 'Interiors'),
          'Velvet Interiores',
          t('Pedir una cotización', 'Request a quote'),
          t(
            'Los proyectos muestran el oficio del taller. El botón de WhatsApp abre la conversación para compartir una foto y las medidas.',
            'The portfolio shows the workshop’s craft. A WhatsApp link starts a conversation about photos and measurements.',
          ),
        ],
        [
          t('Turismo', 'Travel'),
          'RutaXAsia',
          t('Comparar salidas', 'Compare departures'),
          t(
            'El sitio reúne destinos, fechas y duración de cada viaje para que el visitante elija una salida antes de consultar.',
            'The site brings destinations, dates and trip length together so visitors can pick a departure before they enquire.',
          ),
        ],
      ],
      steps: [
        [
          t('Estructura y textos', 'Structure and copy'),
          t(
            'Definimos qué necesita encontrar cada visitante y ordenamos el contenido. Recibís un mapa de páginas y una propuesta de textos.',
            'We identify what visitors need to find and organise the content. You get a page map and draft copy.',
          ),
        ],
        [
          t('Diseño y desarrollo', 'Design and development'),
          t(
            'Diseñamos para celular y computadora. Integramos los formularios, enlaces a WhatsApp y eventos acordados para medir las consultas.',
            'We design for mobile and desktop, then connect forms, WhatsApp links and the tracking events we agree on.',
          ),
        ],
        [
          t('Pruebas y publicación', 'Testing and launch'),
          t(
            'Verificamos navegación, envíos, títulos y enlaces antes de publicar en tu dominio. Dominio, hosting y licencias van aparte.',
            'We test navigation, submissions, titles and links before publishing to your domain. Domain, hosting and licences are extra.',
          ),
        ],
      ],
      why: t(
        'Al iniciar, incluye una web gratis por marca de hasta tres páginas. Escala amplía el alcance a cinco páginas y dos formularios.',
        'Includes one free site per brand with up to three pages at signup. Escala extends that to five pages and two forms.',
      ),
      caseNote: t(
        'Recorré la página y las decisiones detrás del diseño.',
        'Explore the site and the thinking behind its design.',
      ),
    },
    seo: {
      delivery: t('Información fácil de encontrar', 'Information people can find'),
      outcome: t(
        'SEO trabaja sobre cómo aparece tu web en buscadores. Con GEO organizamos los datos para que los asistentes de IA puedan entender qué ofrecés y citar tu página.',
        'SEO helps search engines find and display your site. GEO organises the information so AI assistants can understand your offer and cite the page.',
      ),
      icons: ['world', 'chat', 'report'],
      inputs: [
        t('Páginas que querés mejorar.', 'Pages you want to improve.'),
        t('Preguntas reales que hacen tus clientes.', 'Real questions from your customers.'),
        t('Fichas o documentos que respalden las respuestas.', 'Documents that support your answers.'),
      ],
      summary: t(
        'Contenido para buscadores y asistentes de IA.',
        'Content for search engines and AI assistants.',
      ),
      color: '#e6ddfa',
      plan: 'escala',
      related: 'rut',
      context: t('Ejemplo de contenido web', 'Sample website copy'),
      idea: t('Preguntas que merecen una página', 'Questions worth answering'),
      intro: t(
        'Tomamos un itinerario de RutaXAsia y ordenamos sus datos para que quien planea viajar encuentre una respuesta concreta.',
        'We’ve used a RutaXAsia itinerary to show how to organise information around a traveller’s questions.',
      ),
      options: [
        [
          t('Duración', 'Duration'),
          t('Itinerario', 'Itinerary'),
          t('¿Cuánto dura el viaje?', 'How long is the trip?'),
          t(
            'Indicamos la duración junto al destino y al nombre del programa. Así queda claro a cuál de los viajes corresponde el dato.',
            'We place the trip length next to the destination and programme name so readers can see which trip it applies to.',
          ),
        ],
        [
          t('Fechas', 'Dates'),
          t('Calendario', 'Calendar'),
          t('¿Qué salidas hay?', 'Which dates are available?'),
          t(
            'Escribimos las fechas completas, incluido el año, y enlazamos el itinerario. El calendario se actualiza con la información de la agencia.',
            'We spell out the dates, include the year and link the itinerary. Updates come from the travel agency.',
          ),
        ],
      ],
      steps: [
        [
          t('Diagnóstico SEO', 'SEO audit'),
          t(
            'Revisamos qué páginas se pueden rastrear, cómo se enlazan y qué búsquedas ya generan visitas. Priorizamos las correcciones por servicio.',
            'We review which pages can be crawled, how they connect and which searches already bring visitors. We prioritise fixes by service.',
          ),
        ],
        [
          t('Contenido para buscadores e IA', 'Content for search and AI'),
          t(
            'Redactamos respuestas con información que tu equipo puede verificar. Para GEO, organizamos nombres, ubicaciones y fuentes para que un asistente pueda interpretar el contexto.',
            'We write answers using information your team can verify. For GEO, we organise names, locations and sources to help assistants interpret context.',
          ),
        ],
        [
          t('Medición y revisión', 'Measurement and review'),
          t(
            'Comparamos búsquedas, visitas y consultas por página. Las posiciones en Google y las menciones en respuestas de IA dependen de cada plataforma.',
            'We compare search queries, visits and enquiries by page. Search rankings and citations in AI answers depend on each platform.',
          ),
        ],
      ],
      why: t(
        'La web de hasta cinco páginas incluye SEO y GEO iniciales y una hora de capacitación. Si querés seguimiento periódico de citas, acordamos por separado las preguntas y la frecuencia.',
        'Your website includes up to five pages, initial SEO and GEO and an hour of training. For ongoing citation monitoring, we agree on questions and frequency separately.',
      ),
      caseNote: t(
        'Conocé el sitio que reúne destinos e itinerarios de viaje.',
        'Explore the site that brings travel itineraries together.',
      ),
    },
  }
}
