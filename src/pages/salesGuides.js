// The examples are hypothetical. The linked providers explain their products,
// not the illustrative rates or commercial results calculated here.
const deliverySources = (en) => [
  { label: en ? 'Rappi Argentina · Restaurant commissions' : 'Rappi Argentina · Comisiones para restaurantes',
    url: 'https://merchants.rappi.com/es-ar/restaurants' },
  { label: en ? 'Mercado Pago Argentina · Payment link costs' : 'Mercado Pago Argentina · Costos del link de pago',
    url: 'https://www.mercadopago.com.ar/herramientas-para-vender/link-de-pago' },
]
const chatSources = (en) => [
  { label: en ? 'WhatsApp Business · Ads that click to WhatsApp' : 'WhatsApp Business · Anuncios de clic a WhatsApp',
    url: 'https://business.whatsapp.com/products/ads-that-click-to-whatsapp' + (en ? '' : '?lang=es_LA') },
  { label: en ? 'Meta · Click-to-message ads' : 'Meta · Anuncios que abren una conversación',
    url: 'https://www.facebook.com/business/ads/click-to-message-ads' },
  { label: en ? 'Google Analytics · Campaign parameters' : 'Google Analytics · Parámetros de campaña',
    url: 'https://support.google.com/analytics/answer/10917952?hl=' + (en ? 'en' : 'es') },
]

export const delivery = {
  es: {
    slug: 'delivery-app-o-whatsapp',
    kicker: 'Delivery · Gastronomía',
    title: '¿Delivery por app o por WhatsApp?',
    description: 'Calculá cuánto deja cada pedido de delivery. Compará comisión, cobro y envío por zona, con una simulación y una planilla gratis para tu restaurante.',
    lead: 'Una pizzería de Pilar recibe dos pedidos iguales. Uno sale a seis cuadras y el otro cruza la Panamericana. ¿Le conviene ofrecer envío propio en los dos casos?',
    sections: [
      {
        title: 'El mismo pedido, dos cuentas',
        paragraphs: [
          'Probemos con un combo de $12.000. Entre ingredientes y envase cuesta $5.000. Quedan $7.000 para cubrir lo que cuesta venderlo, los gastos fijos y la ganancia. Todas las cifras son ejemplos en pesos argentinos. No representan tarifas de plataformas ni resultados de un cliente.',
          'En la app suponemos un descuento total del 25 % por vender. Para el pedido directo, el local paga $500 por cobrar y $1.500 por llevarlo. Usamos el mismo precio al público y suponemos que no hay promociones ni pauta.',
        ],
        table: [
          ['Por pedido', 'App', 'WhatsApp'],
          ['Precio del combo', '$12.000', '$12.000'],
          ['Ingredientes y envase', '−$5.000', '−$5.000'],
          ['Costo del canal', '−$3.000', '−$500'],
          ['Envío a cargo del local', '$0', '−$1.500'],
          ['Aporte antes de gastos fijos', '$4.000', '$5.000'],
        ],
      },
      {
        title: 'El límite de envío en este ejemplo',
        paragraphs: [
          'Con el pedido directo ahorrás $3.000 de comisión, pero destinás $500 al cobro. Podés absorber hasta $2.500 de envío para empatar con la app. Si el segundo viaje te cuesta $3.200, el aporte directo cae a $3.300. Ahí la app deja $700 más.',
          'Usá la parte del viaje que realmente pagás. Si el cadete cobra $3.200 y el cliente aporta $1.000, el costo para el local es $2.200. Cuando hay publicidad, restá también lo invertido por pedido entregado. Con $400 de pauta el límite del envío baja a $2.100.',
        ],
      },
      {
        title: 'Qué buscar en tu liquidación',
        paragraphs: [
          'Tomá una semana cerrada y conciliá pedidos entregados con dinero acreditado. Rappi explica el esquema de comisión para restaurantes y Mercado Pago detalla qué influye en el costo del link de pago. Usá los importes de tu cuenta y evitá descontar dos veces un cargo ya incluido en el neto.',
        ],
        items: [
          'Anotá comisiones, cargos por operación y descuentos que financió el comercio.',
          'Incluí envases, reparto, comisiones de cobro y trabajo adicional que varía con cada entrega.',
          'Separá pagos pendientes, retenciones y cancelaciones. Revisá su tratamiento con quien lleva tu contabilidad.',
        ],
      },
      {
        title: 'Una prueba para tu próximo turno',
        paragraphs: [
          'En San Miguel y Muñiz, un local con dos sucursales podría empezar por separar el reparto de cada cocina. Anotá zona, franja horaria y aporte de las entregas de dos turnos comparables. Si los tiempos cambian con la lluvia o un partido, dejalo registrado.',
          'Mirá también el volumen. Diez entregas de $4.000 de aporte suman $40.000. Ocho directas de $5.000 dejan lo mismo. Antes de cambiar de canal, evaluá cuántos pedidos nuevos aporta cada uno y si tu equipo puede atenderlos sin demoras.',
        ],
      },
    ],
    takeaway: 'Para definir tu radio de reparto, empezá por el costo máximo que podés absorber por viaje. Después compará la cantidad de pedidos entregados y el aporte de todo el turno.',
    sources: deliverySources(false),
  },
  en: {
    slug: 'delivery-app-or-whatsapp',
    kicker: 'Delivery · Restaurants',
    title: 'Delivery app or WhatsApp?',
    description: 'Compare fees, payment costs and delivery expenses by area. Try a worked restaurant example and download the free order worksheet.',
    lead: 'A pizza shop in Pilar gets two identical orders. One is six blocks away. The other is across the Panamericana highway. Should it deliver both orders itself?',
    sections: [
      {
        title: 'One order, two channels',
        paragraphs: [
          'Take a meal priced at 12,000 Argentine pesos. Food and packaging cost 5,000, leaving 7,000 to cover selling expenses, fixed costs and profit. All figures are illustrative. They are neither platform rates nor client results.',
          'Assume total selling fees of 25% on the app. The direct order costs 500 to collect and 1,500 to deliver. The customer price is the same, with no promotions or ads.',
        ],
        table: [
          ['Per order, ARS', 'App', 'WhatsApp'],
          ['Price', '12,000', '12,000'],
          ['Food and packaging', '−5,000', '−5,000'],
          ['Channel fees', '−3,000', '−500'],
          ['Delivery paid by the shop', '0', '−1,500'],
          ['Contribution before fixed costs', '4,000', '5,000'],
        ],
      },
      {
        title: 'Your delivery ceiling',
        paragraphs: [
          'A direct order saves 3,000 in app fees but costs 500 to collect. Delivery can cost up to 2,500 before the channels tie. At 3,200 the direct order leaves 3,300. The app then contributes 700 more.',
          'Only include the amount you cover. If the courier charges 3,200 and the customer pays 1,000, the shop pays 2,200. Deduct advertising per delivered order too. At 400 in ad spend the delivery ceiling falls to 2,100.',
        ],
      },
      {
        title: 'Check your actual payout',
        paragraphs: [
          'Reconcile delivered orders against settled payments for a completed week. Rappi explains its commission model and Mercado Pago describes factors affecting payment link fees. Use your own account figures and avoid deducting a fee twice.',
        ],
        items: [
          'Record commissions, fixed charges and discounts funded by the shop.',
          'Include packaging, courier, payment fees and additional labour per delivery.',
          'Separate pending payouts, withholdings and cancellations. Check how to account for them with your accountant.',
        ],
      },
      {
        title: 'A test for your next shift',
        paragraphs: [
          'A restaurant with branches in San Miguel and Muñiz could start by separating each kitchen’s delivery area. Track area, time and contribution on two comparable shifts. Note rain or a big match that changed delivery times.',
          'Volume matters too. Ten orders contributing 4,000 each add up to 40,000. Eight direct orders at 5,000 each contribute the same. Consider how many new orders each channel brings and whether your team can keep up.',
        ],
      },
    ],
    takeaway: 'Start with the maximum courier cost you can cover per trip. Then compare the number of fulfilled orders and total contribution per shift.',
    sources: deliverySources(true),
  },
  related: ['gastro', 'pilar', 'sanMiguel', 'tables', 'web'],
}

export const chatSales = {
  es: {
    slug: 'meta-ads-whatsapp-medir-ventas',
    kicker: 'Meta Ads · Ventas',
    title: '¿Qué anuncio de WhatsApp vendió más?',
    description: 'Guía para medir ventas de Facebook Ads e Instagram Ads en WhatsApp. Compará costo por venta, margen y cancelaciones con una planilla gratis para tu equipo.',
    lead: 'Una tienda de ropa recibe 60 chats por un anuncio y 30 por otro. El segundo le deja más plata. ¿Qué dato le faltaba mirar antes de repartir el presupuesto?',
    sections: [
      {
        title: 'Seguí la consulta hasta la compra',
        paragraphs: [
          'Un anuncio de Facebook o Instagram puede abrir una conversación en WhatsApp. Para saber si terminó en una compra, el equipo de ventas tiene que vincular esa conversación con el pedido que efectivamente cobró.',
          'Acordá qué vas a contar antes de lanzar. Para una tienda podría ser una compra cobrada, entregada y sin devolución al cierre de la revisión. Para un consultorio, una primera visita realizada. Medí los anuncios con la misma regla y el mismo plazo.',
        ],
      },
      {
        title: 'La cuenta que cambia la decisión',
        paragraphs: [
          'Ejemplo inventado en pesos argentinos. Ambos anuncios invirtieron $60.000 y cada venta deja $10.000 después de producto, cobro y envío. El anuncio A muestra una prenda en movimiento. El B muestra cómo queda el mismo modelo en dos talles.',
        ],
        table: [
          ['En la misma semana', 'Anuncio A', 'Anuncio B'],
          ['Chats únicos', '60', '30'],
          ['Costo por chat', '$1.000', '$2.000'],
          ['Compras netas', '6', '9'],
          ['Costo por compra', '$10.000', '$6.667'],
          ['Aporte después de pauta', '$0', '$30.000'],
        ],
      },
      {
        title: 'Un registro que pueda usar el local',
        example: {
          area: 'joseCPaz',
          text: 'Un ejemplo mayorista. Una pizzería pide 45 unidades por WhatsApp. Vendés cajas de 12 y exigís un mínimo de 5 cajas. Antes de contar el chat como una oportunidad, preguntá si le sirve recibir 60. Si no le sirve, anotá «mínimo de compra» para revisar qué prometía el anuncio.',
          action: 'Probar el pedido a la distribuidora de José C. Paz',
        },
        paragraphs: [
          'Anotá un código de conversación, la fecha, el anuncio identificado, el estado y el pedido. Evitá guardar nombres, teléfonos o conversaciones completas en una planilla compartida. Si hubo varios contactos por el mismo pedido, contalo una vez.',
          'Si el anuncio pasa por tu web, usá parámetros de campaña para distinguir las visitas en Analytics. Esa visita sola no confirma que alguien escribió. Si el anuncio abre WhatsApp directamente, revisá la referencia disponible en el chat. Cuando no puedas identificarla, dejá el origen como desconocido.',
        ],
        items: [
          'Consulta útil para una tienda de ropa en San Miguel. Hay talle disponible, la persona puede retirar o recibir y pregunta cómo seguir.',
          'Pregunta de seguimiento. “¿Preferís probarlo en el local o querés que te pase las opciones de envío?”',
          'Cierre del registro. Pedido entregado, cancelado, devuelto o pendiente. Separá pendientes al comparar.',
        ],
      },
      {
        title: 'Cuándo volver a probar',
        paragraphs: [
          'Dividí la inversión por las compras netas. Si no hubo ventas, registrá cero compras y dejá el costo por compra sin calcular. Para el aporte, sumá los márgenes reales de los pedidos y restá la inversión publicitaria. Todavía faltan los gastos fijos y los honorarios.',
          'Si se devuelven tres compras de B y se recupera todo el costo variable, B empata con A. Si además pagaste el envío de vuelta, queda por debajo. Con pocos pedidos, repetí la comparación con stock, tiempos de respuesta y días de venta similares. Registrá también los chats sin origen antes de sacar conclusiones.',
        ],
      },
    ],
    takeaway: 'El anuncio que trae chats baratos puede salir caro por venta. Antes de aumentar el presupuesto, contrastá lo que muestran Facebook e Instagram con los pedidos que llegaron a destino.',
    sources: chatSources(false),
  },
  en: {
    slug: 'meta-ads-whatsapp-track-sales',
    kicker: 'Meta Ads · Sales',
    title: 'Which WhatsApp ad sold more?',
    description: 'Track Facebook and Instagram ad sales on WhatsApp. Compare cost per sale, contribution and cancellations using a free worksheet for your team.',
    lead: 'A clothing shop gets 60 conversations from one ad and 30 from another. The second ad leaves more money. What should the shop check before changing the budget?',
    sections: [
      {
        title: 'Follow the enquiry to the sale',
        paragraphs: [
          'A Facebook or Instagram ad can open a conversation in WhatsApp. Your sales team can connect that conversation with the order it actually collected payment for.',
          'Agree on a definition before launch. A store might count a paid and delivered order with no return by the review date. A practice could count an attended first appointment. Use the same definition and review window for both ads.',
        ],
      },
      {
        title: 'The calculation that changes the decision',
        paragraphs: [
          'A hypothetical example in Argentine pesos. Each ad costs 60,000. Every sale contributes 10,000 after product, payment and shipping costs. Ad A shows a garment in motion. Ad B shows how the same item fits in two sizes.',
        ],
        table: [
          ['Same week, ARS', 'Ad A', 'Ad B'],
          ['Unique chats', '60', '30'],
          ['Cost per chat', '1,000', '2,000'],
          ['Net orders', '6', '9'],
          ['Cost per purchase', '10,000', '6,667'],
          ['Contribution after ads', '0', '30,000'],
        ],
      },
      {
        title: 'A log that works in the shop',
        example: {
          area: 'joseCPaz',
          text: 'Take a wholesale enquiry. A pizzeria asks for 45 units over WhatsApp. You sell cases of 12 with a five-case minimum. Before counting the chat as a qualified lead, ask whether they can take 60 units. If they can’t, log “minimum order” and check what the ad promised.',
          action: 'Try placing a sample order with the José C. Paz distributor',
        },
        paragraphs: [
          'Record a chat ID, date, ad reference, status and order ID. Keep names, phone numbers and chat transcripts out of a shared sheet. Count each order once even if it took several messages.',
          'If the ad leads to your site, campaign parameters can distinguish visits in Analytics. A visit alone does not confirm a message. For ads going straight to WhatsApp, check any ad reference shown in the conversation. Leave the source unknown when you cannot establish it.',
        ],
        items: [
          'A qualified shop enquiry in San Miguel. The size is available, delivery or pickup is possible and the customer asks how to proceed.',
          'A follow-up question. “Would you like to try it on in the shop or should I send the delivery options?”',
          'Record the order as delivered, cancelled, returned or pending. Set pending orders aside when comparing results.',
        ],
      },
      {
        title: 'When to rerun the test',
        paragraphs: [
          'Divide spend by net orders. If there are no sales, record zero orders and leave cost per purchase undefined. For contribution, add actual order margins and subtract ad spend. Fixed overhead and agency fees still need to be covered.',
          'If three purchases from B are returned and all variable costs are recovered, B ties with A. Paying return shipping puts B behind. With few orders, repeat on similar trading days with comparable stock and reply times. Count chats with unknown sources too.',
        ],
      },
    ],
    takeaway: 'Cheap conversations can lead to expensive sales. Before raising the budget, reconcile platform figures with delivered orders.',
    sources: chatSources(true),
  },
  related: ['meta', 'measure', 'sanMiguel', 'zonaNorte', 'captacion'],
}
