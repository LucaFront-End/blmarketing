import { industrialGuides } from './industrialGuides.js'
import { retailGuides } from './retailGuides.js'
import { visitGuides } from './visitGuides.js'
import { deltaGuides } from './deltaGuides.js'
import { westGuides } from './westGuides.js'
import { coastalGuides } from './coastalGuides.js'

// Local demos are hypothetical. Each portfolio reference describes a separate project.
export const north = {
  ...deltaGuides,
  ...westGuides,
  ...coastalGuides,
  ...industrialGuides,
  ...retailGuides,
  ...visitGuides,
  vicenteLopez: {
    scene: 'social',
    icon: 'toolbox',
    next: 'martinez',
    focus: ['Munro · Indumentaria', 'Munro · Apparel'],
    example: ['Revisar el stock', 'Check stock'],
    steps: {
      es: [
        ['La vidriera', 'Marketing digital en Vicente López', 'Viste el buzo en un reel. Antes de salir para Munro, querés saber si queda en tu talle y hasta qué hora te lo guardan.'],
        ['La prueba', 'El mismo buzo en dos talles', 'Filmamos cómo cambia el largo de la manga y dónde cae el hombro. Desde el anuncio se abre la ficha de esa prenda en ese color.'],
        ['El retiro', '¿Paso a buscarlo hoy?', 'Al reservar, la persona recibe la dirección y el límite del apartado. El local descuenta esa unidad antes de ofrecerla de nuevo.'],
      ],
      en: [
        ['The window', 'Digital marketing in Vicente López', 'You saw a sweatshirt in a reel. Before heading to Munro, you want to know if your size is available and how long the shop can hold it.'],
        ['The fit', 'One sweatshirt, two sizes', 'We film the sleeve length and shoulder seam on each size. The ad opens the exact product and colour in the shop.'],
        ['Collection', 'Can I pick it up today?', 'Customers get the address and a collection deadline. Staff set the item aside so the last one isn’t sold twice.'],
      ],
    },
    title: ['¿Cuántas prendas podés ofrecer hoy?', 'How many items can you offer today?'],
    intro: [
      'Elegí un solo talle y color. Partí del stock inicial y separá los apartados sin pagar, las ventas entregadas y los pedidos pagos que esperan retiro. Cada prenda entra una sola vez.',
      'Pick one size and colour. Start with opening stock, then split unpaid holds, completed sales and paid orders awaiting collection. Count each item once.',
    ],
    local: [
      'Para un local sobre Vélez Sarsfield, en el centro comercial de Munro, haríamos dos piezas. Una muestra el calce y permite elegir talle desde la tienda. En la otra, alguien del equipo sale a la vereda para mostrar la entrada y explicar dónde retirar. Si el depósito está en otra dirección, aclaramos cuál recibe al público.',
      'For a shop on Vélez Sarsfield in Munro’s shopping district, we would film two clips. One shows the fit and links to size selection. In the second, a team member steps outside to show the entrance and explain collection. If the warehouse is elsewhere, we make clear which address welcomes customers.',
    ],
    ref: ['https://www.vicentelopez.gov.ar/gestion/avanza-el-plan-de-mejoras-en-espacio-publico-en-munro', 'El centro de Munro · Municipio de Vicente López', 'Central Munro · Vicente López council'],
    services: [
      ['social', 'En el reel anotamos el talle que lleva cada persona. En historias dejamos una guía para medir un buzo que ya te queda bien.', 'We label each size in the reel. A story shows how to measure a sweatshirt that already fits.'],
      ['web', 'La ficha distingue disponibilidad en tienda y stock del depósito. Probamos qué pasa en el celular cuando se agota el último talle.', 'The product page separates store and warehouse inventory. We test the mobile experience when the last unit sells.'],
      ['meta', 'Separamos los anuncios con retiro en Munro de los envíos a domicilio. Comparamos el costo por compra retirada y cuántos apartados se vencieron.', 'We run separate campaigns for Munro pickup and home delivery. We track cost per collected order and expired holds.'],
    ],
    project: {
      route: 'story-cool', name: 'Cool Tejidos', image: 'rodajes/cool-a.webp',
      note: [
        'Una referencia de indumentaria de nuestro portafolio. En el reel de Cool Tejidos, la modelo gira y el tejido cambia de crudo a tostado. Las fotos permiten comparar las terminaciones.',
        'A fashion example from our portfolio. In our reel for Cool Tejidos a turn takes the knit from cream to tan. The photos let you compare finishing details.',
      ],
    },
    ask: [
      'Pasanos el enlace de una prenda que quieras vender y contanos cómo reservás los talles. Coordinamos el rodaje en tu local desde nuestra base en Pilar.',
      'Share one item you want to promote and tell us how you hold sizes. We plan the shoot at your store from our base in Pilar.',
    ],
  },
  zonaNorte: {
    scene: 'services',
    icon: 'world',
    next: 'pilar',
    focus: ['Buenos Aires · Base en Pilar', 'Buenos Aires · Based in Pilar'],
    example: ['Armar mi plan', 'Plan my campaign'],
    steps: {
      es: [
        ['La zona', 'Agencia de marketing en Zona Norte', 'Desde Pilar visitamos tu negocio, filmamos el contenido y armamos campañas para llegar a quienes podés atender.'],
        ['El recorrido', '¿Hasta dónde entregás?', 'Un local puede recibir gente de toda la zona y repartir solo en algunos barrios. Separamos la campaña de visitas de la de envíos.'],
        ['La venta', '¿De dónde vino el pedido?', 'Registramos localidad, anuncio y resultado con tu equipo. Esa información nos ayuda a decidir en qué zona repetir la campaña.'],
      ],
      en: [
        ['The area', 'Marketing agency in Zona Norte', 'Based in Pilar, we visit your business, film on location and run campaigns for people you can serve across northern Buenos Aires.'],
        ['The route', 'How far do you deliver?', 'A shop might draw visitors from across town but only deliver nearby. We run separate campaigns for visits and deliveries.'],
        ['The sale', 'Where did the order start?', 'With your team we track the area, ad and outcome of each enquiry. That helps us decide where to run the next campaign.'],
      ],
    },
    title: ['¿Qué querés que pase después del anuncio?', 'What should happen after the ad?'],
    intro: [
      'Elegí dónde trabajás y qué buscás conseguir. Armá una primera prueba y abrí la guía de tu zona para ver cómo la adaptaríamos a un negocio local.',
      'Choose your area and goal. Build a first test and explore a local example in the guide for your area.',
    ],
    local: [
      'Antes de salir de Pilar acordamos el traslado, quién participa y qué podemos mostrar. Para un restaurante reservamos tiempo de cocina antes del servicio. En un showroom coordinamos la luz y las muestras. Si tenés varias sucursales, definimos qué tomas sirven para todas y cuáles necesitan una visita propia.',
      'Before leaving Pilar we agree on travel, participants and permissions. For a restaurant we plan kitchen time before service. In a showroom we check daylight and samples. For multiple branches we decide what can be reused and which scenes need a separate visit.',
    ],
    services: [
      ['film', 'En el rodaje grabamos el acceso, el producto en uso y las preguntas que más escucha tu equipo. Dejamos previstas versiones para historias, reels y anuncios.', 'We shoot the entrance, the product in use and answers to common questions. We plan versions for stories, reels and ads.'],
      ['meta', 'Para un local que recién abre probamos un video del recorrido desde la calle. Separamos reservas, pedidos a domicilio y visitas para saber qué generó la campaña.', 'For a newly opened venue we test a video showing how to get there from the street. We track bookings, deliveries and visits separately.'],
      ['google', 'Si ya te buscan por servicio y localidad, elegimos qué búsquedas cubrir. Revisamos las zonas de los pedidos y el costo de ir hasta cada cliente.', 'For services people already search for by area, we choose relevant queries. We check where orders come from and the cost of each visit.'],
      ['web', 'Si atendés en varias sedes, mostramos en cada una horarios, prestaciones y un contacto propio. Probamos desde el celular que el pedido llegue al equipo correcto.', 'Each branch gets its own hours, services and contact details. We test on mobile to make sure each enquiry reaches the right team.'],
    ],
    project: {
      route: 'story-alma',
      name: 'Alma de Barrio',
      image: 'rodajes/alma-a.webp',
      note: [
        'En el trabajo para Alma de Barrio, la barra y el patio ayudan a contar dos momentos distintos de una visita. Mirá cómo se ve el local en las fotos y el reel del rodaje.',
        'The counter and the patio tell two different stories about visiting Alma de Barrio. Explore the photographs and reel from our shoot.',
      ],
    },
    ask: [
      'Decinos en qué localidad estás, qué ofrecés y hasta dónde podés atender. Si necesitás filmar, sumá los horarios en los que podríamos pasar por tu negocio.',
      'Tell us where you are, what you offer and the area you cover. If you need a shoot, include times we could visit your business.',
    ],
  },
  nordelta: {
    scene: 'vel',
    icon: 'target',
    next: 'tigre',
    focus: ['Interiores y diseño', 'Interiors and design'],
    example: ['Armar una consulta', 'Build an enquiry'],
    steps: {
      es: [
        [
          'El proyecto',
          'Marketing digital en Nordelta',
          'Para un estudio de interiores, el living terminado es el final del trabajo. Para la persona que lo ve en Instagram, es el principio de una pregunta.',
        ],
        [
          'El detalle',
          '¿Cómo quedaría en mi casa?',
          'Filmamos la misma tela a la luz de la mañana y de la tarde. En la web, la persona puede comparar texturas y elegir qué muestras quiere ver.',
        ],
        [
          'La visita',
          'Un mensaje con medidas',
          'Con el ambiente, el ancho aproximado y una preferencia de tela, tu equipo ya puede preparar la primera conversación.',
        ],
      ],
      en: [
        [
          'The project',
          'Digital marketing in Nordelta',
          'For a design studio, a finished living room marks the end of the job. For someone scrolling Instagram, it raises a first question.',
        ],
        [
          'The detail',
          'How would it look at home?',
          'We film a fabric in morning and afternoon light. Your site lets people compare textures and choose samples to see in person.',
        ],
        [
          'The visit',
          'A message with measurements',
          'A room, an approximate width and a fabric preference give your team a starting point for the first conversation.',
        ],
      ],
    },
    title: ['¿Qué llevarías a la visita?', 'What would you take to the visit?'],
    intro: [
      'Probá este pedido para una casa en Nordelta. Elegí una pieza y una prioridad. Mirá cómo cambia el mensaje que recibiría el estudio por WhatsApp.',
      'Try a sample enquiry for a home in Nordelta. Choose a piece and a priority to see the WhatsApp message the studio would receive.',
    ],
    local: [
      'Para pasar por un showroom cerca del Centro Comercial Nordelta necesitás horarios y cómo llegar. Para recibir el muestrario en casa, saber si cubren tu barrio. En la web separamos esos dos caminos y dejamos la dirección exacta y los permisos de ingreso para la charla privada.',
      'A showroom visitor near Nordelta Centro Comercial needs hours and directions. Someone who wants a home visit needs to know if you cover their neighbourhood. We give each a separate path. Exact addresses and access details stay private.',
    ],
    ref: [
      'https://www.nordeltacc.com.ar/location',
      'Accesos al centro comercial',
      'Directions to the shopping centre',
    ],
    services: [
      [
        'film',
        'Repetimos el mismo encuadre antes y después de la obra. Acordamos qué espacios se pueden mostrar con sus dueños.',
        'We match the camera angle before and after a project, agreeing with the owners which rooms can be filmed.',
      ],
      [
        'meta',
        'Probamos un video de la transformación y otro del material de cerca. Cada anuncio abre la ficha del trabajo que muestra.',
        'We test a transformation video and a close-up of the material. Both ads open the relevant project page.',
      ],
      [
        'web',
        'La galería permite elegir ambiente y pedir una visita. Revisamos cuántas solicitudes llegan a una medición presencial y a un presupuesto.',
        'Visitors choose a room and request a visit. We track how many enquiries lead to an on-site measurement and a quote.',
      ],
    ],
    project: {
      route: 'vel',
      name: 'Velvet Interiores',
      image: 'portadas/vel.webp',
      note: [
        'En el sitio de Velvet, en México, mostramos cómo se eligen telas y se coordina el muestrario a domicilio. Es la referencia para pensar este recorrido en Nordelta.',
        'For Velvet in Mexico we showed how to choose fabrics and request a home visit. That journey informed our Nordelta example.',
      ],
    },
    ask: [
      'Contanos qué proyecto te gustaría mostrar y si podemos filmarlo. Desde Pilar coordinamos el horario, el traslado y los permisos de ingreso.',
      'Tell us which project you want to show and whether we can film it. We coordinate timing, travel from Pilar and access permissions with you.',
    ],
  },
  escobar: {
    scene: 'film',
    icon: 'video',
    next: 'pilar',
    focus: ['Viveros y paisajismo', 'Nurseries and landscaping'],
    example: ['Probar el guion', 'Try the script'],
    steps: {
      es: [
        [
          'El vivero',
          'Marketing digital en Escobar',
          '¿Cuánto espacio ocupa esa planta cuando llega a casa? Una mano al lado de la maceta puede responder mejor que una foto de catálogo.',
        ],
        [
          'El rodaje',
          'La escala en tres tomas',
          'Filmamos el tamaño, el detalle y la planta en un ambiente. De una jornada salen piezas para redes y fichas para la tienda.',
        ],
        [
          'El retiro',
          '¿La puedo retirar hoy?',
          'Enlazamos el reel con el tamaño que se mostró. La consulta llega con la localidad y la modalidad de entrega para confirmar disponibilidad.',
        ],
      ],
      en: [
        [
          'The nursery',
          'Digital marketing in Escobar',
          'How much room will that plant take up at home? A hand beside the pot can say more than a catalogue photo.',
        ],
        [
          'The shoot',
          'Scale in three shots',
          'We film the size, the detail and the plant in a real space. One shoot supplies footage for social media and your shop.',
        ],
        [
          'Collection',
          'Can I collect it today?',
          'We link the reel to the size on screen. The message includes a delivery preference and town so the nursery can check availability.',
        ],
      ],
    },
    title: ['Tu próximo reel, toma por toma', 'Your next reel, shot by shot'],
    intro: [
      'Un vivero quiere presentar una maceta de 30 cm. Elegí cuánto dura el video y mirá qué filmaríamos en cada tramo.',
      'A nursery wants to show a 30 cm pot. Choose the video length and see what we would film in each segment.',
    ],
    local: [
      'Un vivero en Belén de Escobar puede ofrecer retiro en el local y organizar entregas a Ingeniero Maschwitz o Garín. Antes de anunciar una colección para la temporada de la Fiesta de la Flor, acordamos qué medidas hay en stock, hasta qué día se toman pedidos y qué recorridos se pueden cubrir.',
      'A nursery in Belén de Escobar might offer collection and deliver to Ingeniero Maschwitz or Garín. Before promoting a collection around the Fiesta de la Flor, we check sizes in stock, order deadlines and which delivery routes are possible.',
    ],
    ref: [
      'https://escobar.gob.ar/municipio/comercios-locales/',
      'Comercios de Escobar',
      'Escobar business directory',
    ],
    services: [
      [
        'social',
        'Publicamos una pieza por pregunta frecuente. Para comparar tamaños usamos siempre la misma referencia visual y mostramos los centímetros en pantalla.',
        'We answer one common question per post, using a consistent visual reference and showing dimensions on screen.',
      ],
      [
        'web',
        'Cada producto tiene una medida, una imagen a escala y dos opciones de consulta. Si se agota una variante, proponemos una alternativa disponible.',
        'Each product has dimensions, a reference photo and a choice of delivery or collection. If a size sells out, we suggest an available alternative.',
      ],
      [
        'meta',
        'Separamos los anuncios de retiro de los de reparto. Comparamos pedidos confirmados por localidad y costo de entrega antes de ampliar la zona.',
        'We separate collection and delivery ads. We compare confirmed orders by town and delivery costs before expanding coverage.',
      ],
    ],
    project: {
      route: 'story-tarento',
      name: 'Heladería Tarento',
      image: 'rodajes/tarento-a.webp',
      note: [
        'En el reel de Tarento, el movimiento de la cuchara muestra la textura del helado. En un vivero usaríamos ese recurso para mostrar el tamaño real de una hoja.',
        'In our Tarento reel, the movement of a scoop shows the texture of the ice cream. At a nursery we would use a similar shot to show the scale of a leaf.',
      ],
    },
    ask: [
      'Elegí tres productos que quieras mover esta temporada. Coordinamos una jornada desde Pilar y acordamos qué grabar primero según tu stock y tus entregas.',
      'Pick three products you want to sell this season. We travel from Pilar and plan the shoot around stock and delivery dates.',
    ],
  },
  tigre: {
    scene: 'rut',
    icon: 'world',
    next: 'nordelta',
    focus: ['Turismo y experiencias', 'Tourism and experiences'],
    example: ['Probar los cupos', 'Test availability'],
    steps: {
      es: [
        [
          'El Delta',
          'Marketing digital en Tigre',
          'Un video en el Delta despierta las ganas de ir. Para reservar, una familia necesita saber si llega a tiempo al muelle y si hay lugar para todos.',
        ],
        [
          'La salida',
          'El viaje empieza en tierra',
          'Mostramos el camino al embarque, el momento de salida y el horario de regreso. Cada paseo tiene una página con su propio punto de encuentro.',
        ],
        [
          'La reserva',
          'El último asiento',
          'Cuando queda poco lugar, la cantidad de pasajeros cambia la respuesta. Armamos una alternativa para que el grupo pueda viajar junto.',
        ],
      ],
      en: [
        [
          'The Delta',
          'Digital marketing in Tigre',
          'A video of the Delta makes a family want to go. To book, they need to know whether they can reach the dock on time and sit together.',
        ],
        [
          'Departure',
          'The trip starts on land',
          'We show the way to the dock, the departure and the return time. Each excursion has a page with its own meeting point.',
        ],
        [
          'Booking',
          'The last seat',
          'When a boat is nearly full, the size of the group changes the answer. We offer an alternative that keeps everyone together.',
        ],
      ],
    },
    title: ['¿Queda lugar para todos?', 'Room for the whole group?'],
    intro: [
      'Imaginá una salida con ocho plazas. Cinco ya están tomadas. Cambiá la cantidad de pasajeros y fijate cuándo conviene ofrecer el próximo horario.',
      'Imagine an eight-seat departure with five seats already booked. Change the group size to see when to offer the next departure.',
    ],
    local: [
      'En Tigre, una salida desde la Estación Fluvial y otra desde el Paseo Victorica pueden verse parecidas en un reel. Para llegar al muelle, la diferencia importa. Identificamos el punto de encuentro de cada prestador, la antelación necesaria y qué pasa si el operador reprograma la navegación.',
      'A departure from Tigre’s Estación Fluvial and one from Paseo Victorica can look similar in a reel. Getting to the dock is a different matter. We specify each operator’s meeting point, how early to arrive and what happens if the trip is rescheduled.',
    ],
    ref: ['https://vivitigre.gob.ar/', 'Información turística de Tigre', 'Tigre visitor information'],
    services: [
      [
        'film',
        'Seguimos el recorrido desde el punto de encuentro. Sumamos subtítulos para que los detalles se entiendan al mirar sin sonido.',
        'We follow the route from the meeting point and subtitle the practical details for viewers watching without sound.',
      ],
      [
        'google',
        'Una búsqueda de paseos por el Delta abre la excursión correspondiente. Si se agotan los cupos, ajustamos la pauta con los datos que nos pasás.',
        'A search for Delta tours opens the relevant excursion. Once seats sell out, we adjust ads based on the availability you share.',
      ],
      [
        'web',
        'El pedido incluye fecha, horario y pasajeros. Con tu registro de salidas distinguimos las consultas, las reservas confirmadas y las personas que embarcaron.',
        'The request includes date, departure and group size. We use your departure records to separate enquiries, confirmed bookings and passengers who boarded.',
      ],
    ],
    project: {
      route: 'rut',
      name: 'RutaXAsia',
      image: 'portadas/rut.webp',
      note: [
        'En este proyecto de viajes para México organizamos los itinerarios por temporada. En Tigre aplicaríamos ese criterio a la fecha de salida y la disponibilidad del paseo.',
        'In this travel project for Mexico we organised itineraries by season. In Tigre we would apply that same idea to departure dates and availability.',
      ],
    },
    ask: [
      'Contanos cómo llevás las reservas y desde qué muelle salís. Coordinamos las tomas desde Pilar con tu equipo y confirmamos antes qué se puede filmar.',
      'Tell us how you manage bookings and which dock you use. We coordinate the shoot from Pilar and confirm what we can film with your team.',
    ],
  },
  sanIsidro: {
    scene: 'web',
    icon: 'schedule',
    next: 'sanMiguel',
    focus: ['Estudios y profesionales', 'Professional services'],
    example: ['Probar la agenda', 'Try the diary'],
    steps: {
      es: [
        [
          'El estudio',
          'Marketing digital en San Isidro',
          'Cuando una persona busca un estudio profesional, quiere saber quién la va a atender, cómo es la primera reunión y si puede hacerla online.',
        ],
        [
          'La búsqueda',
          'Una sede para cada cita',
          'Si atendés en San Isidro y Martínez, cada sede necesita indicaciones y horarios propios. Una búsqueda local debería llegar a la opción correcta.',
        ],
        [
          'La agenda',
          'El primer mensaje',
          'El visitante elige cómo y cuándo prefiere reunirse. Cuando envía la consulta por WhatsApp, tu equipo ya sabe qué horarios ofrecerle.',
        ],
      ],
      en: [
        [
          'The practice',
          'Digital marketing in San Isidro',
          'Someone looking for a professional practice wants to know who they will meet, what the first appointment involves and whether it can take place online.',
        ],
        [
          'The search',
          'A place for each meeting',
          'If you work in both San Isidro and Martínez, each location needs its own directions and hours. A local search should lead to the right one.',
        ],
        [
          'The diary',
          'The first message',
          'Visitors choose when and how to meet. When they send the WhatsApp message, your team has the details it needs to offer suitable times.',
        ],
      ],
    },
    title: ['Una reunión en dos decisiones', 'Two choices before a meeting'],
    intro: [
      'Probá el primer paso de una agenda para un estudio con dos sedes. El visitante elige la modalidad y la franja horaria. El equipo verifica la disponibilidad antes de confirmar.',
      'Try the opening step of a diary for a practice with two offices. Visitors choose a meeting format and time of day. The team checks availability before confirming.',
    ],
    local: [
      'Para una cita en el casco histórico de San Isidro, la referencia de llegada es distinta de la de una oficina en Martínez. Si tu estudio cubre también Acassuso sin tener sede allí, explicamos cómo se coordina una reunión. En el sitio indicamos únicamente los lugares donde realmente atendés.',
      'An appointment in San Isidro’s historic centre needs different directions from a meeting in Martínez. If you also serve Acassuso without an office there, we explain how to arrange a meeting and list only the locations where you actually receive clients.',
    ],
    ref: [
      'https://www.sanisidro.gob.ar/san-isidro/turismo/identidad/san-isidro',
      'Conocé San Isidro',
      'Explore San Isidro',
    ],
    services: [
      [
        'seo',
        'Revisamos que el nombre, la modalidad, los horarios y las formas de contacto coincidan en Google y en tu sitio.',
        'We check that your name, meeting options, opening hours and contact information match across Google and your site.',
      ],
      [
        'social',
        'Preparamos videos breves con cada profesional para explicar qué incluye la primera entrevista y qué conviene tener a mano.',
        'We make short videos with each professional explaining what the first appointment covers and what to have ready.',
      ],
      [
        'google',
        'Agrupamos las búsquedas por servicio y zona. Con un registro sin datos personales revisamos cuántas consultas terminan en reuniones realizadas.',
        'We group searches by service and area. Using anonymised records we check how many enquiries turn into meetings that actually happen.',
      ],
    ],
    project: {
      route: 'site-gestion-legal-integral',
      name: 'Gestión Legal Integral',
      image: 'portadas/gestion-legal-integral.webp',
      note: [
        'En esta web el motivo de consulta acompaña al visitante desde la elección de un servicio hasta WhatsApp. Acá usamos el mismo principio para elegir una sede.',
        'This site carries the subject of an enquiry from the service page into WhatsApp. Here we use the same principle to select a meeting location.',
      ],
    },
    ask: [
      'Contanos cómo recibís las primeras consultas y quién responde. Podemos coordinar una visita a tu estudio desde Pilar o trabajar en la agenda a distancia.',
      'Tell us how new clients reach you and who replies. We can arrange a visit from Pilar or work on your scheduling flow remotely.',
    ],
  },
}
