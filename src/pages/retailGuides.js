// The simulations illustrate possible campaigns, separately from the portfolio work.
export const retailGuides = {
  bellaVista: {
    scene: 'film',
    icon: 'schedule',
    next: 'sanMiguel',
    focus: ['San Miguel · Restaurantes', 'San Miguel · Restaurants'],
    example: ['Simular un turno', 'Try a sitting'],
    steps: {
      es: [
        [
          'El salón',
          'Marketing digital en Bella Vista',
          'El sábado a la noche ya tenés lista de espera. ¿Qué plato mostrarías para que alguien elija tu restaurante el jueves al mediodía?',
        ],
        [
          'El rodaje',
          'Del fuego a la mesa',
          'Antes de abrir, seguimos un plato desde la cocina hasta el salón. Cerramos el reel con el horario en que se sirve y cómo reservar.',
        ],
        [
          'La reserva',
          '¿Cuántos vinieron?',
          'Al terminar cada turno, cruzamos las reservas que llegaron por el anuncio con los cubiertos que registró tu equipo.',
        ],
      ],
      en: [
        [
          'The dining room',
          'Digital marketing in Bella Vista',
          'Saturday night already has a waiting list. Which dish would make someone choose your restaurant for lunch on Thursday?',
        ],
        [
          'The shoot',
          'From stove to table',
          'Before opening time, we follow a dish from the kitchen to the table. The reel ends with serving times and how to book.',
        ],
        [
          'The booking',
          'Who came in?',
          'After each sitting, we compare bookings from the ad with the number of guests your team actually served.',
        ],
      ],
    },
    title: ['¿Cuántos cubiertos quedan libres?', 'How many seats are left?'],
    intro: [
      'Probá un turno de restaurante. Variá las reservas y las ausencias para ver cuántas personas se sentarían a la mesa.',
      'Try a restaurant sitting. Adjust bookings and no-shows to see how many guests would take their seats.',
    ],
    local: [
      'Para un restaurante cerca del centro comercial de Moine, entre Piñero y Ricchieri, filmaríamos la entrada desde la vereda. En Bella Vista, partido de San Miguel, ya trabajamos con Tredici. Su video combina la fachada y una selección de platos. Así, quien reservó por primera vez puede reconocer el lugar al llegar.',
      'For a restaurant near the shops on Moine, between Piñero and Ricchieri, we would film the entrance from the pavement. We worked with Tredici in Bella Vista, in the San Miguel district. Its video features the front of the restaurant alongside a selection of dishes, giving first-time guests a landmark to look for.',
    ],
    ref: [
      'https://www.msm.gov.ar/wp-content/uploads/2025/05/PUBLICA-3825-TECNICAS-BV-VEREDAS.pdf#page=1',
      'Centro comercial Moine · Municipio de San Miguel (PDF)',
      'Moine shopping area · San Miguel municipality (PDF)',
    ],
    services: [
      [
        'film',
        'Coordinamos con cocina el momento de emplatar. Grabamos el último toque, el tamaño de la porción y la mesa servida sin interrumpir el servicio.',
        'We time the shoot around plating, capturing the finishing touch, portion size and table setting without disrupting service.',
      ],
      [
        'social',
        'Dejamos la carta y los horarios en historias destacadas. El enlace a WhatsApp pide día, turno y cantidad de personas para que el salón confirme la mesa.',
        'We keep the menu and opening hours in Instagram Highlights. A WhatsApp link asks for the date, sitting and party size so staff can confirm the table.',
      ],
      [
        'meta',
        'Pautamos el turno con lugar disponible. Si se completa, pausamos el anuncio y revisamos con vos cuánto costó atraer a cada comensal que vino.',
        'We advertise the sitting with seats to fill. Once it fills up, we pause the ad and review the cost per guest who attended.',
      ],
    ],
    project: {
      route: 'story-malbicho',
      name: 'Malbicho',
      image: 'rodajes/malbicho-a.webp',
      note: [
        'En Malbicho, en Bella Vista, filmamos al equipo probando el ceviche de mero en el salón. En la misma pieza se ven el camote y el plátano frito de cerca y la reacción al primer bocado.',
        'At Malbicho in Bella Vista, we filmed the team tasting grouper ceviche in the dining room. The reel pairs a close-up of sweet potato and fried plantain with the reaction to the first bite.',
      ],
    },
    ask: [
      'Contanos qué turno te gustaría completar, cuántos cubiertos tenés y qué plato lo representa. Desde Pilar coordinamos el rodaje con tu cocina.',
      'Tell us which sitting you want to fill, how many seats you have and which dish represents it. We coordinate the shoot from Pilar with your kitchen team.',
    ],
  },
  martinez: {
    scene: 'web',
    icon: 'meeting',
    next: 'sanIsidro',
    focus: ['San Isidro · Muebles y diseño', 'San Isidro · Furniture and design'],
    example: ['Preparar la visita', 'Plan a visit'],
    steps: {
      es: [
        [
          'La vidriera',
          'Marketing digital en Martínez',
          'Una mesa para seis entra en la foto. ¿Queda lugar para correr las sillas en tu comedor? Ahí empieza la consulta de una mueblería.',
        ],
        [
          'El catálogo',
          'Una mesa en movimiento',
          'Filmamos la mesa con las sillas guardadas y con una persona sentada. En la ficha mostramos cuánto espacio ocupa en cada posición.',
        ],
        [
          'El showroom',
          '¿La puedo ver hoy?',
          'El vendedor recibe el modelo y las medidas del ambiente. Antes de que salgas, puede confirmar qué pieza está en exhibición y ofrecerte un horario.',
        ],
      ],
      en: [
        [
          'The window',
          'Digital marketing in Martínez',
          'A table for six fits in the photo. Is there room to pull the chairs out in your dining room? That question starts a conversation with the shop.',
        ],
        [
          'The catalogue',
          'A table in use',
          'We film the table with the chairs tucked in and with someone seated. The product page shows how much space each arrangement takes.',
        ],
        [
          'The showroom',
          'Can I see it today?',
          'The sales team receives the model and room dimensions. Before you set out, they can confirm what is on display and suggest a time.',
        ],
      ],
    },
    title: ['¿Qué querés probar en el showroom?', 'What would you like to try in store?'],
    intro: [
      'Elegí una mesa o un sillón, indicá el ambiente y cargá las medidas que tenés a mano. Así se arma la ficha que recibe el vendedor antes de la visita.',
      'Choose a table or sofa, select a room and enter the measurements you have. Preview the brief the sales team would receive before your visit.',
    ],
    local: [
      'En Martínez Lomas, el tramo de Dardo Rocha entre Fleming y Fondo de la Legua reúne locales de diseño de muebles y ropa. Si alguien recorre la avenida buscando un sillón, la ficha de tu showroom puede anticiparle qué modelo va a poder probar, en qué medida y hasta qué hora lo atendés.',
      'In Martínez Lomas, the stretch of Dardo Rocha between Fleming and Fondo de la Legua has furniture and fashion businesses. Someone looking for a sofa along the avenue can check your showroom page for the model on display, its size and your opening hours.',
    ],
    ref: [
      'https://www.sanisidro.gob.ar/san-isidro/turismo/identidad/martinez',
      'Martínez Lomas · Municipio de San Isidro',
      'Martínez Lomas · San Isidro municipality',
    ],
    services: [
      [
        'web',
        'Separamos los modelos en exhibición de los que se hacen por encargo. La consulta conserva el nombre del mueble y las medidas elegidas.',
        'We distinguish showroom pieces from made-to-order models. The enquiry keeps the product name and selected dimensions.',
      ],
      [
        'film',
        'Para un sillón mostramos el apoyo de la espalda y la profundidad del asiento de perfil. Para una mesa extensible, grabamos cómo se abre y cuánto crece.',
        'We film a sofa from the side to show back support and seat depth. For an extending table, we show how it opens and how much longer it gets.',
      ],
      [
        'google',
        'Llevamos cada búsqueda a la categoría que corresponde. Con el equipo de ventas revisamos qué consultas terminaron en visitas y cuáles llegaron a presupuesto.',
        'We match searches to the right category page. With the sales team, we track which enquiries led to visits and which reached the quotation stage.',
      ],
    ],
    project: {
      route: 'site-josepja',
      name: 'Josepja',
      image: 'portadas/josepja.webp',
      note: [
        'En el catálogo de mobiliario gastronómico de Josepja se puede elegir el tipo de salón y combinar colores y materiales de una silla. Para un showroom en Martínez usaríamos esa selección para preparar las muestras antes de la visita.',
        'In the Josepja hospitality furniture catalogue, buyers can pick a venue type and combine chair colours and materials. A showroom in Martínez could use those choices to prepare samples before each visit.',
      ],
    },
    ask: [
      'Pasá el catálogo y contanos qué muebles se pueden probar en tu local. Coordinamos una visita desde Pilar para filmarlos en uso y preparar las fichas.',
      'Share your catalogue and tell us which pieces people can try in store. We arrange a visit from Pilar to film them in use and prepare the product pages.',
    ],
  },
}
