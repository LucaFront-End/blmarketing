export const formats = {
  all: ['Todos', 'All'],
  shop: ['Tiendas', 'Stores'],
  catalog: ['Catálogos', 'Catalogues'],
  service: ['Servicios', 'Services'],
  portfolio: ['Portafolios y eventos', 'Portfolios & events'],
  platform: ['Plataformas', 'Platforms'],
}
const records = [
  {
    slug: 'grupo-cab',
    name: 'Grupo CAB Studio',
    format: 'portfolio',
    field: ['Carpintería a medida', 'Custom woodwork'],
    tint: '#f8dcc6',
    lead: [
      'Entre un plano y la foto del espacio terminado hay un montón de decisiones. La web permite verlas antes de pedir una cotización.',
      'A drawing and the finished room tell different stories. The site lets visitors compare them before requesting a quote.',
    ],
    steps: [
      [
        'Del plano a la obra',
        'From plan to room',
        'La primera versión superpone el plano y el interior del restaurante. Al mover el divisor se ve qué ocupa cada mueble.',
        'The first version overlays the restaurant plan and the finished interior. Drag the divider to see how the furniture fits.',
      ],
      [
        'Un pedido a medida',
        'A custom brief',
        'En la segunda versión, el visitante elige el ambiente, el estilo y los metros cuadrados para darle contexto al equipo de diseño.',
        'The second version asks for a room, a style and the floor area to give the design team a clear starting point.',
      ],
    ],
    url: 'https://studio-cab-2.vercel.app',
    alt: 'https://studio-cab.vercel.app',
  },
  {
    slug: 'sutra',
    name: 'Sutra México',
    format: 'shop',
    field: ['Velas y fragancias', 'Candles and fragrance'],
    tint: '#ffe0b2',
    lead: [
      '¿Una vela para concentrarse o para bajar un cambio? La tienda empieza por el momento en que se va a usar.',
      'A candle for focus or a quiet evening? The store opens with the moment the customer has in mind.',
    ],
    steps: [
      [
        'Un estado de ánimo',
        'A mood',
        'Descanso, enfoque, calma y energía cambian la imagen de fondo y llevan a un ritual distinto.',
        'Rest, focus, calm and energy each reveal a different backdrop and ritual.',
      ],
      [
        'El aroma',
        'The scent',
        'Al cambiar de fragancia, cambia el color del humo. Desde ahí se puede ir a la vela o a su complemento.',
        'Changing the fragrance changes the colour of the smoke, with links to the candle and its matching accessory.',
      ],
    ],
    url: 'https://sutra-two-sigma.vercel.app',
  },
  {
    slug: 'dilo-digital',
    name: 'Dilo Digital MX',
    format: 'platform',
    field: ['Agencia creativa', 'Creative agency'],
    tint: '#ffc4ae',
    lead: [
      'Dos experiencias para la misma agencia. Una muestra proyectos y la otra permite revisar contenido con cada cliente.',
      'Two experiences for one agency. One presents the work and the other lets clients review upcoming posts.',
    ],
    steps: [
      [
        'El portafolio',
        'The portfolio',
        'Junto al personaje 3D se puede cambiar el título. Una rueda de proyectos y un índice ofrecen dos formas de entrar a cada ficha.',
        'Visitors can change the headline beside the 3D character, then explore the work using a rotating gallery or an index.',
      ],
      [
        'El calendario',
        'The calendar',
        'En el portal de contenidos se filtra por mes, se comenta cada publicación y se ve qué parte del calendario ya está aprobada.',
        'Clients filter posts by month, leave comments on individual pieces and see how much of the calendar has been approved.',
      ],
    ],
    url: 'https://dilodigital.vercel.app',
  },
  {
    slug: 'jasman',
    name: 'Jasman',
    format: 'shop',
    field: ['Talleres y neumáticos', 'Auto service and tyres'],
    tint: '#cbdff8',
    lead: [
      'El sitio acompaña dos búsquedas distintas, encontrar un taller cerca y elegir la medida correcta de neumático.',
      'The website helps drivers with two different tasks, locating a workshop and selecting the right tyre size.',
    ],
    steps: [
      [
        'El taller más cercano',
        'Nearby workshops',
        'El mapa se centra en la dirección o el código postal. Cada sucursal muestra su propio contacto cuando está disponible.',
        'The locator centres on a street address or postcode and shows the branch contact where available.',
      ],
      [
        'La medida exacta',
        'The right size',
        'Ancho, perfil y diámetro funcionan como filtros para recorrer solo las opciones compatibles con la búsqueda.',
        'Width, profile and diameter filters narrow the catalogue to the requested dimensions.',
      ],
    ],
    url: 'https://jasman-delta.vercel.app',
  },
  {
    slug: 'ciclonatura',
    name: 'Ciclonatura',
    format: 'platform',
    field: ['Trámites vehiculares', 'Vehicle paperwork'],
    tint: '#d6efb1',
    lead: [
      'El recorrido conecta una pregunta sobre el vehículo con el trámite, el plazo estimado y la forma de entrega.',
      'The experience connects a vehicle enquiry with the relevant paperwork, estimated timing and delivery options.',
    ],
    steps: [
      [
        'El trámite',
        'The paperwork',
        'Los objetos 3D dan acceso al detalle de cada gestión, con su plazo estimado y un acceso a WhatsApp.',
        'Interactive 3D objects open the details, estimated time and WhatsApp contact for each service.',
      ],
      [
        'La estimación',
        'The estimate',
        'La calculadora toma el tipo de vehículo, el estado y la modalidad de entrega para armar una estimación.',
        'The calculator takes the vehicle type, state and delivery method into account when preparing an estimate.',
      ],
    ],
    url: 'https://ciclonatura.vercel.app',
  },
  {
    slug: 'buena-toma',
    name: 'Buena Toma',
    format: 'portfolio',
    field: ['Estudio de fotografía', 'Photography studio'],
    tint: '#ffe6cd',
    lead: [
      'La elección de una sesión empieza por una foto. El estilo elegido lleva a los detalles de producción de esa sesión.',
      'Choosing a shoot begins with a photograph. Its style leads directly to details about that type of session.',
    ],
    steps: [
      [
        'Elegir una sesión',
        'Choose a shoot',
        'Al recorrer el carrusel cambian la fotografía, el valor de la sesión y el acceso al servicio correspondiente.',
        'The carousel updates the photograph, session price and service link together.',
      ],
      [
        'Recorrer la colección',
        'Browse the collection',
        'El scroll acerca las imágenes en profundidad y deja la colección completa al final del recorrido.',
        'Images move closer as visitors scroll, leading to the full collection at the end.',
      ],
    ],
    url: 'https://buenatoma.vercel.app',
  },
  {
    slug: 'josepja',
    name: 'Josepja',
    format: 'shop',
    field: ['Mobiliario gastronómico', 'Hospitality furniture'],
    tint: '#f8d4b7',
    lead: [
      'El catálogo parte del salón que se quiere equipar y llega hasta el color y el material de cada silla.',
      'The catalogue starts with the room being furnished and goes all the way down to the finish of a single chair.',
    ],
    steps: [
      [
        'Por espacio',
        'By space',
        'En la portada se puede empezar por el tipo de lugar, desde un restaurante hasta un salón de eventos.',
        'The home page lets buyers start with a venue type, from a restaurant to an event hall.',
      ],
      [
        'Por terminación',
        'By finish',
        'La ficha actualiza la foto a medida que el visitante combina colores y materiales para su proyecto.',
        'The product page updates the photograph as the visitor combines colours and materials.',
      ],
    ],
    url: 'https://restomueble-store.vercel.app',
  },
  {
    slug: 'maja',
    name: 'Maja World Wide',
    format: 'catalog',
    field: ['Polímeros y resinas', 'Polymers and resins'],
    tint: '#d3e9ed',
    lead: [
      'La misma resina se puede buscar por sigla o reconocer por su aplicación. Diseñamos un recorrido para ambas formas de elegir.',
      'A buyer might know a resin by its acronym or by its application. The experience supports both approaches.',
    ],
    steps: [
      [
        'Tocar el material',
        'Explore the material',
        'El selector cambia la escena 3D y la ficha de cada familia, desde resina virgen hasta material reciclado.',
        'The selector updates a 3D scene and a short summary for each family, from virgin resin to recycled material.',
      ],
      [
        'Encontrar una referencia',
        'Find a reference',
        'El catálogo permite combinar la familia con una búsqueda por nombre, descripción o sigla.',
        'Buyers combine a family filter with a search by name, description or acronym.',
      ],
    ],
    url: 'https://maja-ochre-seven.vercel.app',
  },
  {
    slug: 'hagash',
    name: 'Hagash',
    format: 'platform',
    field: ['Administración de condominios', 'Property management'],
    tint: '#cfe9ff',
    lead: [
      'La web presenta la misma plataforma desde dos puntos de vista, el de quien vive en el edificio y el de quien lo administra.',
      'The site shows one platform from two perspectives, the people who live in the building and those who manage it.',
    ],
    steps: [
      [
        'Una app en contexto',
        'The app in context',
        'Una maqueta de teléfono queda a la vista y va cambiando de pantalla a medida que se presentan las funciones.',
        'A phone stays in view and switches screens as each feature is introduced.',
      ],
      [
        'Dos perfiles',
        'Two roles',
        'El selector diferencia la vista del residente, con el acceso por QR, de las tareas de administración.',
        'A role switch separates the resident’s QR access from the building manager’s tasks.',
      ],
    ],
    url: 'https://hausbox.vercel.app',
  },
  {
    slug: 'kamibi',
    name: 'Kamibi Store',
    format: 'shop',
    field: ['Urnas biodegradables', 'Biodegradable urns'],
    tint: '#cedfd7',
    lead: [
      'La tienda explica cómo se desarrolla una ceremonia en el agua o en la tierra antes de elegir una urna.',
      'Before visitors select an urn, the store explains how a water or earth ceremony unfolds.',
    ],
    steps: [
      [
        'Agua o tierra',
        'Water or earth',
        'Dos pestañas permiten comparar los pasos de cada ceremonia sin salir de la página.',
        'Two tabs let visitors compare the steps of each ceremony without leaving the page.',
      ],
      [
        'Cuatro momentos',
        'Four moments',
        'Una línea de tiempo va desde el traslado de la urna hasta su integración en el entorno natural.',
        'A four-part timeline covers the journey from carrying the urn to its return to nature.',
      ],
    ],
    url: 'https://kamibi.vercel.app',
  },
  {
    slug: 'promosat',
    name: 'Promosat de México',
    format: 'platform',
    field: ['Publicidad en radio', 'Radio advertising'],
    tint: '#b9dbff',
    lead: [
      'Para armar una campaña de radio, primero hay que saber dónde se escucha cada emisora.',
      'Planning a radio campaign starts with understanding where each station broadcasts.',
    ],
    steps: [
      [
        'El estudio',
        'The studio',
        'El título crece sobre el video de apertura y deja paso al contacto mientras la escena sigue fija.',
        'The headline grows over a pinned opening video and gives way to the contact link.',
      ],
      [
        'La cobertura',
        'Coverage',
        'En el mapa se filtra por región y se abre la información de cada estación.',
        'The map filters stations by region and opens the details of each broadcaster.',
      ],
    ],
    url: 'https://promosat.vercel.app',
  },
  {
    slug: 'station-metalworks',
    name: 'Station Metalworks',
    format: 'portfolio',
    field: ['Herrería y arquitectura', 'Architectural metalwork'],
    tint: '#d0e0e8',
    lead: [
      'La web conecta el plano de una pieza de metal con la escalera o baranda que se ve en una obra terminada.',
      'The site connects the drawing of a metal component to the finished staircase or railing.',
    ],
    steps: [
      [
        'Trazo láser',
        'Laser drawing',
        'Al elegir un tipo de pieza, un láser animado dibuja la estructura de la escalera o el pasamanos.',
        'Selecting a piece sets an animated laser to work drawing a staircase or handrail.',
      ],
      [
        'Obras realizadas',
        'Completed work',
        'La galería permite filtrar obras y consultar la ubicación, los materiales y los detalles de fabricación.',
        'A filterable gallery opens project records with locations, materials and fabrication details.',
      ],
    ],
    url: 'https://iron-district-ochre.vercel.app',
  },
  {
    slug: 'popp',
    name: 'POPP Plásticos',
    format: 'catalog',
    field: ['Resinas plásticas', 'Plastic resins'],
    tint: '#cee1ff',
    lead: [
      '¿Qué resina sirve para cada aplicación? La portada da una primera pista y el catálogo permite entrar al detalle.',
      'Which resin suits each use? The opening gives buyers a first look and the catalogue provides the details.',
    ],
    steps: [
      [
        'Las soluciones',
        'Solutions',
        'Al pasar por los paneles se despliega el video de cada solución. La imagen muestra el material en uso.',
        'Each solution panel opens a video on hover, showing the material in use.',
      ],
      [
        'La ficha lateral',
        'Side panel',
        'Las resinas vírgenes y recicladas tienen grupos propios. Cada ficha se abre al costado y mantiene la lista a la vista.',
        'Virgin and recycled resins are grouped separately. Each specification opens beside the list.',
      ],
    ],
    url: 'https://popp-iota.vercel.app',
  },
  {
    slug: 'solorzano-cerezo',
    name: 'Solórzano Cerezo y Asociados',
    format: 'service',
    field: ['Estudio jurídico', 'Law firm'],
    tint: '#ffe4cd',
    lead: [
      'Una consulta legal empieza por el lugar donde se necesita ayuda y por el tipo de gestión.',
      'The enquiry path starts with the location and the type of legal assistance required.',
    ],
    steps: [
      [
        'Por ciudad',
        'By city',
        'Cada ciudad tiene su propia presentación y un acceso a WhatsApp.',
        'Each city has its own introduction and a direct WhatsApp link.',
      ],
      [
        'Por consulta',
        'By enquiry',
        'El formulario cambia según se pida una diligencia, una desvinculación o un finiquito.',
        'Separate forms collect the details for a legal errand, a termination or a final settlement.',
      ],
    ],
    url: 'https://solorzano.vercel.app',
  },
  {
    slug: 'cristalex',
    name: 'Cristalex',
    format: 'portfolio',
    field: ['Vidrios y cerramientos', 'Glazing and enclosures'],
    tint: '#d6f3fb',
    lead: [
      'Las fachadas muestran el resultado. Cada ficha cuenta qué había que resolver en esa obra.',
      'The façades show the result. Each project page explains what needed to be solved.',
    ],
    steps: [
      [
        'La galería',
        'The gallery',
        'Los filtros separan residencias, cerramientos y otros tipos de obra para encontrar una referencia visual.',
        'Visitors filter homes, enclosures and other projects to find a relevant visual reference.',
      ],
      [
        'La obra',
        'The project',
        'Las obras destacadas incluyen materiales y ubicación junto a la explicación de la solución elegida.',
        'Selected projects pair the design solution with material and location details.',
      ],
    ],
  },
  {
    slug: 'arxem',
    name: 'Arxem',
    format: 'catalog',
    field: ['Protección radiológica', 'Radiation shielding'],
    tint: '#fbdf9e',
    lead: [
      'El catálogo permite comparar variantes de una pieza antes de pedir una cotización a medida.',
      'The catalogue lets buyers compare versions of a component before requesting a custom quote.',
    ],
    steps: [
      [
        'Elegir el espesor',
        'Select a thickness',
        'Al elegir entre tres espesores de vidrio se actualizan la vista, la ficha y el precio de referencia.',
        'Choosing among three glass thicknesses updates the visual, specifications and reference price.',
      ],
      [
        'Cotizar una pieza',
        'Request a quote',
        'Desde el carrusel se abre la ficha de producto o una consulta con medidas específicas.',
        'The carousel links to product details or an enquiry for custom dimensions.',
      ],
    ],
    url: 'https://arxem.vercel.app',
  },
  {
    slug: 'maqte',
    name: 'Maqte Colombia',
    format: 'shop',
    field: ['Maquinaria y herramientas', 'Machinery and tools'],
    tint: '#ffdaa3',
    lead: [
      'Se puede entrar por la categoría de máquina o por el trabajo que se necesita hacer.',
      'Shoppers can start with a machine category or the job they need to do.',
    ],
    steps: [
      [
        'Por categoría',
        'By category',
        'El tablero cambia el título, las subcategorías y el acceso a la tienda en una sola selección.',
        'One selection updates the title, subcategories and shop link on the dashboard.',
      ],
      [
        'Por tarea',
        'By task',
        'El asistente pregunta por el sector, la tarea y el presupuesto antes de sugerir herramientas.',
        'A product guide asks about industry, task and budget before suggesting tools.',
      ],
    ],
    url: 'https://maqte.vercel.app',
  },
  {
    slug: 'hilos-alce',
    name: 'Hilos Alce',
    format: 'catalog',
    field: ['Hilos industriales', 'Industrial thread'],
    tint: '#e8d4f4',
    lead: [
      'La textura del hilo se vuelve parte de la navegación, desde la portada hasta la ficha técnica.',
      'Thread texture becomes part of the navigation, from the first screen to the specification sheet.',
    ],
    steps: [
      [
        'La trama',
        'The weave',
        'Al mover el cursor, los hilos de la portada se abren y recuperan su forma.',
        'The threads on the home page part around the pointer, then settle back into shape.',
      ],
      [
        'El grosor',
        'Thread weight',
        'Cada línea de hilos abre su video y sus especificaciones sin obligar a recorrer otro catálogo.',
        'Each thread range opens its own film and specifications in the same catalogue.',
      ],
    ],
    url: 'https://hilos-alce.vercel.app',
  },
  {
    slug: 'project-box',
    name: 'Project Box',
    format: 'shop',
    field: ['Seguridad y redes', 'Security and networking'],
    tint: '#dce4fa',
    lead: [
      'La tienda muestra equipos individuales y explica cómo encajan dentro de un sistema.',
      'The shop shows individual devices and explains how each fits into a larger system.',
    ],
    steps: [
      [
        'Producto en 3D',
        '3D product',
        'El visitante puede girar el equipo y sumarlo al pedido desde la portada.',
        'Visitors can rotate a device and add it to an order from the opening screen.',
      ],
      [
        'Capas del sistema',
        'System layers',
        'El scroll separa las capas de redes, seguridad, energía y cómputo para explorar cada una.',
        'Scrolling separates networking, security, power and computing into individual layers.',
      ],
    ],
    url: 'https://project-box-lovat.vercel.app',
  },
  {
    slug: 'alerta',
    name: 'Alerta Seguridad Privada',
    format: 'service',
    field: ['Seguridad privada', 'Security services'],
    tint: '#d8e6ff',
    lead: [
      'El recorrido empieza en el puesto de trabajo y termina en el mapa de cobertura de Monterrey.',
      'The experience starts at the guard post and leads to a coverage map of Monterrey.',
    ],
    steps: [
      [
        'En el lugar',
        'On location',
        'Las palabras de apertura se separan con el scroll y la foto del equipo ocupa la pantalla.',
        'The opening words move apart as the team photograph expands across the screen.',
      ],
      [
        'Por zona',
        'By area',
        'Elegir una zona cambia el nombre, las coordenadas y la descripción de la cobertura.',
        'Selecting an area updates its name, coordinates and coverage details.',
      ],
    ],
    url: 'https://alertaseguridad.vercel.app',
  },
  {
    slug: 'blegam',
    name: 'Blegam Corp',
    format: 'service',
    field: ['Integración audiovisual', 'Audiovisual systems'],
    tint: '#dbe5fc',
    lead: [
      'Una sala de audiencias tiene muchas piezas que trabajan juntas. La web permite identificar la función de cada una.',
      'Courtrooms rely on a number of connected devices. The website explains the role of each component.',
    ],
    steps: [
      [
        'Dentro de la sala',
        'Inside the room',
        'Un diagrama isométrico explica qué hacen la cámara, la pantalla, el rack y la nube al pasar por cada elemento.',
        'An isometric diagram explains the camera, display, rack and cloud as visitors explore the room.',
      ],
      [
        'Instalaciones',
        'Installations',
        'El mapa de México agrupa los proyectos por región y centra la vista en la instalación elegida.',
        'A map of Mexico groups projects by region and focuses on the selected installation.',
      ],
    ],
    url: 'https://blegam.vercel.app',
  },
  {
    slug: 'sistemas-cuauhtli',
    name: 'Sistemas Cuauhtli',
    format: 'service',
    field: ['Videovigilancia', 'Video surveillance'],
    tint: '#d5e9eb',
    lead: [
      'La portada demuestra el movimiento de una cámara y el formulario pone en orden el alcance de la instalación.',
      'The first screen shows how a camera moves. The quote form helps define the scope of an installation.',
    ],
    steps: [
      [
        'La cámara',
        'The camera',
        'El modelo en 3D gira e inclina el lente siguiendo el movimiento del puntero.',
        'A 3D model turns and tilts its lens to follow the pointer.',
      ],
      [
        'Tres pasos',
        'Three steps',
        'La solicitud de cotización separa los sistemas de interés, el alcance de cada solución y los datos de contacto.',
        'Three steps collect the systems of interest, the scope of each solution and the contact details.',
      ],
    ],
  },
  {
    slug: 'cakyn',
    name: 'CAKYN Industrial',
    format: 'catalog',
    field: ['Polímeros y reciclaje', 'Polymers and recycling'],
    tint: '#cde9d3',
    lead: [
      'La página ofrece dos caminos para explorar materiales, comparar sus propiedades o buscar por industria.',
      'The site lets buyers compare material properties or start with an industry.',
    ],
    steps: [
      [
        'Comparar materiales',
        'Compare materials',
        'El selector alterna entre material virgen y reciclado sin cambiar el orden de las propiedades.',
        'The switch compares virgin and recycled material while keeping the same property order.',
      ],
      [
        'Por industria',
        'By industry',
        'Cada rubro actualiza la imagen y ofrece un acceso para consultar por esa aplicación.',
        'Each industry updates the visual and offers a way to enquire about that application.',
      ],
    ],
    url: 'https://cakyn.vercel.app',
  },
  {
    slug: 'gestion-legal-integral',
    name: 'Gestión Legal Integral',
    format: 'service',
    field: ['Servicios jurídicos', 'Legal services'],
    tint: '#f4dfbb',
    lead: [
      'La página conserva el motivo de la consulta desde que se elige un servicio hasta que se abre WhatsApp.',
      'The site carries the topic of the enquiry from the chosen service through to WhatsApp.',
    ],
    steps: [
      [
        'Áreas de práctica',
        'Practice areas',
        'Con el mouse se despliega el detalle de cada área. En el celular, el texto queda visible para leerlo sin tocar.',
        'Details appear on hover on desktop and stay visible on a phone, with no extra taps.',
      ],
      [
        'La consulta',
        'The enquiry',
        'Cada servicio prepara un mensaje distinto para que el estudio reciba el motivo de la consulta.',
        'Each service prepares a different message so the firm knows what the enquiry is about.',
      ],
    ],
  },
  {
    slug: 'securiva',
    name: 'Securiva',
    format: 'service',
    field: ['Servicios tecnológicos', 'Technology services'],
    tint: '#d3e0ff',
    lead: [
      'Una escultura que reacciona al cursor abre el sitio. El recorrido termina con una consulta sobre el servicio elegido.',
      'A sculpture that responds to the pointer opens the site. The journey ends with an enquiry about the selected service.',
    ],
    steps: [
      [
        'La identidad',
        'Visual identity',
        'Mientras se carga la animación, una imagen fija de la misma pieza mantiene la composición de la portada.',
        'A still of the same piece preserves the composition while the animation loads.',
      ],
      [
        'Contacto directo',
        'Direct contact',
        'El formulario se abre sobre la misma página con el servicio de origen ya seleccionado.',
        'The form opens over the current page with the relevant service preselected.',
      ],
    ],
    url: 'https://securiva.vercel.app',
  },
  {
    slug: 'bruce-medica',
    name: 'Bruce Médica',
    format: 'shop',
    field: ['Equipamiento de fisioterapia', 'Physiotherapy equipment'],
    tint: '#d7eaf6',
    lead: [
      'El catálogo incorpora un recorrido de preguntas y una tabla para comparar equipos antes de elegir.',
      'A guided questionnaire and comparison table help visitors explore equipment in the catalogue.',
    ],
    steps: [
      [
        'El selector',
        'Product finder',
        'Tres preguntas reúnen objetivo, zona corporal e intensidad antes de abrir una opción del catálogo.',
        'Three questions collect a goal, a body area and an intensity before opening a catalogue option.',
      ],
      [
        'La comparación',
        'The comparison',
        'La tabla alinea las prestaciones de cada equipo y permite sumar el producto al carrito desde esa vista.',
        'A table lines up features for each device and lets visitors add a product to the basket from the same view.',
      ],
    ],
  },
  {
    slug: 'chelt-therapy',
    name: 'CHELT Therapy',
    format: 'service',
    field: ['Tecnología médica', 'Medical technology'],
    tint: '#c5e1ec',
    lead: [
      'Una página de producto centrada en el equipo, sus componentes y una guía visual de aplicaciones.',
      'A product page built around the device, its components and a visual guide to applications.',
    ],
    steps: [
      [
        'El equipo',
        'The device',
        'La fotografía del dispositivo convive con una trama de puntos y cifras que aparecen al entrar en la sección.',
        'A photograph of the device sits alongside a dotted field and figures that appear as the section enters view.',
      ],
      [
        'Mapa visual',
        'Visual map',
        'La sección de aplicaciones organiza el contenido por zona sobre una ilustración anatómica.',
        'The applications section organises the content by body area on an anatomical illustration.',
      ],
    ],
  },
  {
    slug: 'invitacion-xv',
    name: 'Invitación de XV',
    format: 'portfolio',
    field: ['Invitación digital', 'Digital invitation'],
    tint: '#f4d7e2',
    lead: [
      'Un sobre sellado abre la historia de una celebración. Esta adaptación conserva el gesto de apertura y reserva los datos del evento.',
      'A sealed envelope opens the story of a celebration. This adaptation keeps the opening gesture and protects the private event details.',
    ],
    steps: [
      [
        'El sello de lacre',
        'The wax seal',
        'En la invitación original, mantener el sello presionado abre el sobre. Acá podés probar el gesto.',
        'On the original invitation, holding the seal opens the envelope. Try the gesture here.',
      ],
      [
        'La historia',
        'The timeline',
        'Una línea de tiempo permite elegir una etapa para recorrer la historia de la protagonista. En esta muestra los recuerdos son ilustrados.',
        'A timeline lets guests choose moments from the host’s story. In this preview, illustrations stand in for private memories.',
      ],
    ],
  },
]
const collection = records.map((item) => ({ ...item, id: 'site-' + item.slug }))
export const webProjects = Object.fromEntries(collection.map((item) => [item.id, item]))
export const webIDs = Object.keys(webProjects)
export const webRoutes = Object.fromEntries(
  collection.map(({ slug, id, name }) => [
    id,
    ['portafolio/web/' + slug, 'portfolio/web/' + slug, name, name],
  ]),
)
export const sites = [
  ...collection.slice(0, 6),
  {
    id: 'rut',
    name: 'RutaXAsia',
    format: 'service',
    field: ['Viajes a Asia', 'Travel to Asia'],
    tint: '#ffd2bc',
    cover: '/assets/ruta.jpg',
  },
  {
    id: 'vel',
    name: 'Velvet Interiores',
    format: 'catalog',
    field: ['Tapicería e interiorismo', 'Upholstery and interiors'],
    tint: '#eedabb',
    cover: '/assets/velvet.jpg',
  },
  ...collection.slice(6),
]
export const srcFor = (entry, n = 0, small = false) =>
  entry.cover || '/assets/web-work/' + entry.slug + '-' + (small ? 'sm' : n) + '.webp'
export const homeShot = (entry, small = false) =>
  '/assets/portadas/' + (entry.slug || entry.id) + (small ? '-sm' : '') + '.webp'
