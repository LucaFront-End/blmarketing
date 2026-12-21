// These are example campaigns. The linked projects document separate work for BL clients.
export const westGuides = {
  joseCPaz: {
    scene: 'meta',
    icon: 'report',
    next: 'sanMiguel',
    focus: ['Distribución mayorista', 'Wholesale distribution'],
    example: ['Probar un pedido', 'Try an order'],
    steps: {
      es: [
        [
          'El comercio',
          'Marketing digital en José C. Paz',
          'Una pizzería quiere cambiar de proveedor. Antes de pedirte la lista de precios necesita saber cuánto trae cada caja y si llegás a su barrio.',
        ],
        [
          'El bulto',
          '¿Cuántas cajas necesito?',
          'Mostramos una caja abierta junto al producto individual. La ficha aclara qué se vende por bulto y cuál es el mínimo de compra.',
        ],
        [
          'La reposición',
          'El segundo pedido',
          'Con tu equipo revisamos qué comercios hicieron una primera compra, cuándo volvieron a pedir y qué recorrido de reparto les corresponde.',
        ],
      ],
      en: [
        [
          'The shop',
          'Digital marketing in José C. Paz',
          'A pizzeria wants to switch suppliers. Before asking for a price list, the owner needs to know how much a case holds and whether you deliver nearby.',
        ],
        [
          'The case',
          'How many cases do I need?',
          'We show an open case next to a single item. The listing explains which products come in full cases and how much customers need to order.',
        ],
        [
          'Restocking',
          'The second order',
          'With your team we track which shops placed a first order, when they ordered again and which delivery route serves them.',
        ],
      ],
    },
    title: ['¿Llegás al mínimo de compra?', 'Does the order meet the minimum?'],
    intro: [
      'Ingresá las unidades que necesitás y cuántas trae cada bulto. Probá cómo cambia la compra cuando el distribuidor exige un mínimo de bultos.',
      'Enter the units you need and the number in each case. See how a minimum order changes the quantity you buy.',
    ],
    local: [
      'El Mercado Concentrador de José C. Paz reúne rubros como carnes, frutas y verduras. Pensemos en una distribuidora de la zona que abastece a comercios. Para retirar, el almacenero necesita el punto de carga y el horario. Si espera el reparto, le conviene saber qué día pasa el camión por su barrio y hasta cuándo puede sumar mercadería.',
      'The Mercado Concentrador in José C. Paz brings together trades including meat, fruit and vegetables. Consider a local distributor supplying shops. A grocer collecting an order needs the loading point and opening hours. For delivery, the key details are the day the truck serves the area and the cut-off for adding items.',
    ],
    ref: [
      'https://josecpaz.gob.ar/constructora-municipal/',
      'Mercado Concentrador · Municipio de José C. Paz',
      'Mercado Concentrador · José C. Paz municipality',
    ],
    services: [
      [
        'web',
        'Armamos un catálogo por familia de productos. Cada ficha indica el contenido por caja y lleva el código y la cantidad al pedido de WhatsApp.',
        'We organise the catalogue by product family. Each listing shows the case contents and carries the item code and quantity into WhatsApp.',
      ],
      [
        'meta',
        'Para llegar a pizzerías probamos un anuncio de muzzarella por caja. Mostramos el mínimo y los barrios del próximo reparto antes de invitar a pedir la lista.',
        'To reach pizzerias, we test an ad for mozzarella by the case. The minimum order and the next delivery area appear before the invitation to request a price list.',
      ],
      [
        'social',
        'Dejamos el calendario de reparto en historias destacadas y avisamos cuándo cierra cada recorrido. Si cambia un feriado, actualizamos la fecha visible.',
        'We keep delivery days in Instagram Highlights and post each route’s order deadline. We update the dates when a holiday changes the schedule.',
      ],
    ],
    project: {
      route: 'story-vespucio',
      name: 'Distribuidora Vespucio',
      image: 'galeria/vespucio-b.webp',
      note: [
        'En el catálogo de Vespucio podés ver cómo se presentan los quesos cremosos y las muzzarellas. Para el ejemplo de José C. Paz sumaríamos a esa selección la presentación por bulto y el próximo día de entrega.',
        'The Vespucio catalogue shows how the distributor presents soft cheeses and mozzarella. For the José C. Paz example, we would add case sizes and the next delivery day to that selection.',
      ],
    },
    ask: [
      'Contanos qué comercios querés abastecer, cuál es tu mínimo y por dónde repartís. Con esos datos elegimos un producto y un recorrido para la primera campaña.',
      'Tell us which shops you want to supply, your order minimum and your delivery area. We’ll choose one product and one route for the first campaign.',
    ],
  },
  garin: {
    scene: 'web',
    icon: 'toolbox',
    next: 'tortuguitas',
    focus: ['Escobar · Ventas industriales', 'Escobar · Industrial sales'],
    example: ['Revisar la ficha', 'Check a listing'],
    steps: {
      es: [
        [
          'La planta',
          'Marketing digital en Garín',
          'El encargado de mantenimiento tiene la foto de una pieza. Compras necesita el código, la medida y un proveedor que pueda cotizarla.',
        ],
        [
          'La ficha',
          '¿Se vende por unidad?',
          'La planta necesita ocho piezas y la caja trae diez. En la ficha aclaramos si se pueden pedir sueltas o si hay que comprar la caja cerrada.',
        ],
        [
          'La cotización',
          'Un pedido que podés revisar',
          'La consulta llega con la referencia, el volumen y la fecha de entrega solicitada. Tu equipo valida la especificación antes de pasar precio.',
        ],
      ],
      en: [
        [
          'The plant',
          'Digital marketing in Garín',
          'Maintenance has a photo of a part. Purchasing needs the code, dimensions and a supplier who can quote for it.',
        ],
        [
          'The listing',
          'Can I buy a single unit?',
          'The plant needs eight parts and a box holds ten. The listing explains whether the buyer can order individual parts or needs to buy a full box.',
        ],
        [
          'The quote',
          'A request you can review',
          'The enquiry includes the part reference, volume and requested delivery date. Your team checks the specification before quoting.',
        ],
      ],
    },
    title: ['¿Qué datos le faltan a tu ficha?', 'What’s missing from your product page?'],
    intro: [
      'Elegí el rubro del producto y si vendés por unidad o por lote. Revisá qué información conviene tener publicada antes de recibir un pedido de cotización.',
      'Choose a product category and whether you sell by unit or batch. Check which details to publish before a request for a quote comes in.',
    ],
    local: [
      'El Parque Industrial Garín forma parte de un distrito con empresas de maquinaria, metalurgia y plásticos. Para un proveedor que quiere venderles, armamos dos caminos al mismo producto. Mantenimiento puede buscar un repuesto por código. Compras puede entrar por la familia de piezas, comparar presentaciones y compartir la ficha con planta.',
      'Garín Industrial Park is part of a district with machinery, metalworking and plastics businesses. For a supplier looking to reach them, we build two paths to the same product. Maintenance can search by part code. Purchasing can browse a product family, compare pack sizes and share the listing with the plant.',
    ],
    ref: [
      'https://www.escobar.gob.ar/municipio/escobar-tierra-de-inversiones/',
      'Parque Industrial Garín y sectores productivos · Municipio de Escobar',
      'Garín Industrial Park and local industries · Escobar municipality',
    ],
    services: [
      [
        'seo',
        'Reunimos las formas en que tus clientes nombran una pieza. Incluimos la denominación técnica y el nombre de uso habitual en una sola ficha con una dirección fácil de compartir.',
        'We collect the terms your customers use for a part. Its technical name and everyday name appear on a single page with a link buyers can share.',
      ],
      [
        'web',
        'Junto a la foto dejamos las medidas, el material y la unidad de venta. Si hay variantes, el código elegido acompaña la solicitud de presupuesto.',
        'Next to the photo we show dimensions, material and sales unit. If there are variants, the selected code stays with the quote request.',
      ],
      [
        'google',
        'Separamos las búsquedas por referencia de las búsquedas de proveedor. Con ventas revisamos cuáles llegan a cotización y qué especificaciones se repiten.',
        'We separate searches for specific part numbers from searches for suppliers. With sales we review which searches reach the quoting stage and which specifications recur.',
      ],
    ],
    project: {
      route: 'story-ecogom',
      name: 'Ecogom',
      image: 'rodajes/ecogom-b.webp',
      note: [
        'En Ecogom filmamos a ras del piso cómo impactan las sogas en las baldosas de caucho. Para una ficha industrial en Garín usaríamos ese mismo encuadre para mostrar el material en uso junto a sus medidas.',
        'For Ecogom we filmed ropes striking rubber tiles from floor level. In a Garín industrial listing we would pair a close-up of the material in use with its dimensions.',
      ],
    },
    ask: [
      'Elegí una familia de productos y contanos qué dato suele faltar para cotizar. Con una ficha y una consulta de ejemplo sin datos del comprador podemos empezar.',
      'Pick a product family and tell us which detail buyers often leave out. A listing and a sample request with buyer details removed are enough to start.',
    ],
  },
  maschwitz: {
    scene: 'film',
    icon: 'video',
    next: 'escobar',
    focus: ['Escobar · Cafés y paseos', 'Escobar · Cafés and outings'],
    example: ['Armar el reel', 'Plan the reel'],
    steps: {
      es: [
        [
          'El paseo',
          'Marketing digital en Ingeniero Maschwitz',
          'Vas por la calle Mendoza y empieza a llover. En el reel de una cafetería, ¿se ve si hay mesas adentro?',
        ],
        [
          'La merienda',
          'Dos versiones de la tarde',
          'Con sol, seguimos la taza hasta el patio. Si llueve, arrancamos en la ventana y terminamos con la porción de torta recién servida.',
        ],
        [
          'La visita',
          '¿Por dónde se entra?',
          'Cerramos el video con una referencia desde la calle y el horario de merienda. Si el café está dentro de un paseo, mostramos cómo llegar al local.',
        ],
      ],
      en: [
        [
          'The walk',
          'Digital marketing in Ingeniero Maschwitz',
          'You’re walking down Calle Mendoza and it starts raining. Can you tell from a café’s reel whether it has indoor seating?',
        ],
        [
          'Coffee time',
          'Two versions of an afternoon',
          'On a sunny day we follow the cup out to the patio. For a rainy day we start by the window and end on a freshly served slice of cake.',
        ],
        [
          'The visit',
          'Where’s the entrance?',
          'We close with a street landmark and serving hours. If the café is inside a shopping arcade, we show the walk to its door.',
        ],
      ],
    },
    title: ['¿Qué filmarías para la merienda?', 'What would you film for afternoon coffee?'],
    intro: [
      'Elegí el día y el clima para una merienda en Maschwitz. Mirá cómo cambia el guion del reel, desde la primera toma hasta la llegada al café.',
      'Choose the day and weather for an afternoon in Maschwitz. See how the reel changes from the opening shot to the café visit.',
    ],
    local: [
      'La calle Mendoza reúne gastronomía y propuestas culturales durante todo el año. A quien sale de paseo por Ingeniero Maschwitz por primera vez le mostraríamos el cartel de la entrada y cada giro hasta la mesa. Para alguien del barrio que ya conoce el camino, abriríamos con la pastelería que acaba de salir del horno.',
      'Calle Mendoza brings food and cultural activities together throughout the year. For a first visit to Ingeniero Maschwitz we would show the entrance sign and every turn on the way to the table. For a neighbour who already knows the way, we would open with pastries fresh from the oven.',
    ],
    ref: [
      'https://escobar.gob.ar/noticias/un-clasico-de-escobar-la-calle-mendoza-suma-propuestas-para-este-veran/',
      'El paseo de la calle Mendoza · Municipio de Escobar',
      'A walk along Calle Mendoza · Escobar municipality',
    ],
    services: [
      [
        'film',
        'Grabamos el recorrido a pie a la hora de la merienda. Sumamos el sonido de la cafetera y un plano corto del corte de la torta para la versión de interior.',
        'We film the walk at the time people visit for coffee. For the indoor version, we capture the sound of the espresso machine and a close-up of a cake being sliced.',
      ],
      [
        'social',
        'Preparamos historias para días de semana y fines de semana. Antes de publicar, confirmamos con barra qué hay en la vitrina y hasta qué hora sale la última merienda.',
        'We prepare stories for weekdays and weekends. Before posting, we check what’s in the display case and when the team serves the last afternoon order.',
      ],
      [
        'meta',
        'Probamos dos comienzos de reel en horarios comparables. Registramos los clics en el mapa y, por separado, las visitas de quienes mencionan el video en caja.',
        'We test two openings at similar times. We track map clicks separately from visits where customers mention the video at the till.',
      ],
    ],
    project: {
      route: 'cho',
      name: 'Cholita Café',
      image: 'contenido.webp',
      note: [
        'En el reel de Cholita Café, el equipo presenta su carta de verano. Para la merienda en Maschwitz tomaríamos esa idea y seguiríamos la recomendación de quien atiende la barra hasta la mesa.',
        'In the Cholita Café reel, the team introduces its summer menu. For afternoon coffee in Maschwitz, we would follow a barista’s recommendation from the counter to the table.',
      ],
    },
    ask: [
      'Contanos qué sale de la cocina a la tarde y en qué momento te gustaría recibir más visitas. Desde Pilar coordinamos el rodaje con la barra y el salón.',
      'Tell us what comes out of the kitchen in the afternoon and when you’d like more visitors. We coordinate the shoot from Pilar with your baristas and floor team.',
    ],
  },
}
