// Rates are in percentage points. Keep full precision until the UI formats each result.
export function calculator(spec) {
  return {
    ...spec,
    calculate(v, en = false) {
      for (const [key, esLabel, enLabel, , kind] of spec.fields) {
        const value = v?.[key]
        if (
          !Number.isFinite(value) ||
          value < 0 ||
          (kind === 'percent' && value > 100) ||
          (kind === 'int' && !Number.isSafeInteger(value))
        ) {
          return en ? 'Check the value for “' + enLabel + '”.' : 'Revisá el valor de «' + esLabel + '».'
        }
      }
      const result = spec.calculate(v, en)
      if (typeof result === 'string') return result
      if (result.some(([, n, kind]) => !Number.isFinite(n) || (kind === 'int' && !Number.isSafeInteger(n)))) {
        return en ? 'Use smaller amounts or counts.' : 'Usá importes o cantidades más chicos.'
      }
      return result
    },
  }
}

export const calculators = {
  adBudget: calculator({
    slug: ['presupuesto-publicitario', 'advertising-budget'],
    title: [
      'Calculadora de presupuesto publicitario por objetivo de ventas',
      'Ad budget calculator for a sales target',
    ],
    short: ['Presupuesto de pauta', 'Ad budget'],
    description: [
      'Estimá cuántas consultas necesitás para tu meta de ventas y cuánto invertir por día en pauta según tu tasa de cierre y costo por consulta.',
      'Estimate the leads, daily ad spend and total budget required to meet a sales target using your own close rate and cost per lead.',
    ],
    service: 'google',
    guide: 'budget',
    fields: [
      ['sales', 'Ventas que buscás', 'Target sales', 12, 'int'],
      ['close', 'Consultas que terminan en venta', 'Lead-to-sale rate', 20, 'percent'],
      ['cpl', 'Costo por consulta calificada', 'Cost per qualified lead', 4500, 'money'],
      ['days', 'Días de campaña', 'Campaign days', 30, 'int'],
      ['extras', 'Producción y gestión en total', 'Total production and management fees', 30000, 'money'],
    ],
    calculate({ sales, close, cpl, days, extras }, en) {
      if (!sales || !close || !cpl || !days)
        return en
          ? 'Enter a positive target, close rate, lead cost and duration.'
          : 'Ingresá una meta, una tasa de cierre, un costo por consulta y una duración mayores a cero.'
      const raw = (sales * 100) / close
      // Avoid adding a whole lead when a decimal rate rounds just above an integer.
      const leads = Math.ceil(raw - Math.min(Number.EPSILON * raw, 1e-8))
      const media = leads * cpl
      return [
        [en ? 'Ad spend' : 'Inversión en medios', media, 'money'],
        [en ? 'Qualified leads needed' : 'Consultas calificadas necesarias', leads, 'int'],
        [en ? 'Average daily ad spend' : 'Pauta diaria promedio', media / days, 'money'],
        [en ? 'Total with fees' : 'Total con producción y gestión', media + extras, 'money'],
      ]
    },
    how: [
      'Dividí las ventas que buscás por tu tasa de cierre y redondeá hacia arriba a consultas enteras. Multiplicalas por el costo de cada consulta para calcular la pauta. Los gastos de gestión y producción se suman una sola vez al total.',
      'Divide target sales by your close rate and round up to a whole number of leads. Multiply by cost per qualified lead to estimate media spend. Add production and management costs once to the campaign total.',
    ],
    example: [
      'Si cerrás una de cada cinco consultas, para 12 ventas necesitás unas 60. A 4.500 por consulta, son 9.000 diarios de pauta durante 30 días. Con 30.000 de producción y gestión, el total llega a 300.000.',
      'Closing one in five leads means you need about 60 leads for 12 sales. At 4,500 per lead, plan for 9,000 in daily spend over 30 days. Add 30,000 in fees to reach 300,000 in total.',
    ],
    tip: [
      'Usá la misma definición de consulta calificada para el costo y el cierre. Probá bajar el cierre del 20 % al 15 % y fijate si podés atender las 80 consultas que exigiría ese escenario.',
      'Use the same definition of a qualified lead for both cost and close rate. Lower the close rate from 20% to 15% and check whether your team could handle the 80 leads that scenario requires.',
    ],
  }),
  metaProfit: calculator({
    slug: ['rentabilidad-meta-ads', 'meta-ads-profitability'],
    title: [
      'Calculadora de rentabilidad y ROAS de equilibrio en Meta Ads',
      'Meta Ads profit and break-even ROAS calculator',
    ],
    short: ['Rentabilidad de Meta Ads', 'Meta Ads profit'],
    description: [
      'Calculá cuánto dejan las ventas de Meta Ads después de costos variables, pauta y gestión. Conocé el ROAS que necesitás para cubrirlos.',
      'Find out what remains from Meta Ads revenue after variable costs, ad spend and fees, and calculate the ROAS needed to break even.',
    ],
    service: 'meta',
    guide: 'chatSales',
    fields: [
      ['revenue', 'Ventas netas atribuidas a Meta', 'Net sales attributed to Meta', 1200000, 'money'],
      ['margin', 'Margen antes de publicidad', 'Margin before advertising', 40, 'percent'],
      ['spend', 'Inversión en Meta Ads', 'Meta ad spend', 200000, 'money'],
      ['fees', 'Gestión y creatividades', 'Management and creative fees', 40000, 'money'],
    ],
    calculate({ revenue, margin, spend, fees }, en) {
      if (!margin || !spend)
        return en
          ? 'Enter a positive margin and ad spend to calculate break-even ROAS.'
          : 'Para calcular el ROAS de equilibrio, ingresá un margen y una inversión mayores a cero.'
      const cost = spend + fees
      const threshold = (cost * 100) / margin
      return [
        [
          en ? 'Contribution before overhead' : 'Resultado antes de gastos fijos',
          (revenue * margin) / 100 - cost,
          'money',
        ],
        [en ? 'Actual ROAS' : 'ROAS actual', revenue / spend, 'ratio'],
        [en ? 'Break-even ROAS' : 'ROAS de equilibrio', threshold / spend, 'ratio'],
        [en ? 'Break-even sales' : 'Ventas para cubrir la campaña', threshold, 'money'],
      ]
    },
    how: [
      'Aplicá a las ventas el margen que te queda después de mercadería, comisiones y envíos. Restá la pauta y los honorarios. Para hallar el equilibrio, dividí ambos gastos juntos por el margen. El ROAS compara ventas con inversión en medios.',
      'Apply the margin left after inventory, commissions and shipping to net sales, then subtract ad spend and fees. Divide spend plus fees by that margin rate to get break-even sales. ROAS divides sales by media spend.',
    ],
    example: [
      'Con 1.200.000 en ventas y un margen del 40 %, quedan 480.000 antes de publicidad. Al descontar 240.000 de campaña quedan 240.000. Para cubrir la campaña alcanzan 600.000 en ventas, un ROAS de 3×.',
      'On 1,200,000 in sales at a 40% margin, you have 480,000 before advertising. Deduct 240,000 in campaign costs to leave 240,000. Break-even sales are 600,000, equivalent to a 3× ROAS.',
    ],
    tip: [
      'Cruzá los pedidos con tu tienda, descontá devoluciones y revisá si Google también se atribuyó esas ventas. Este resultado todavía tiene que cubrir gastos fijos del negocio.',
      'Match orders against your store, deduct returns and check whether Google also claimed those sales. The remaining contribution still needs to cover business overhead.',
    ],
  }),
  engagement: calculator({
    slug: ['engagement-instagram', 'instagram-engagement'],
    title: [
      'Calculadora de engagement de Instagram por alcance',
      'Instagram engagement rate calculator by reach',
    ],
    short: ['Engagement en Instagram', 'Instagram engagement'],
    description: [
      'Medí el engagement de un reel o carrusel según su alcance. Separá los guardados y compartidos para comparar qué hace tu audiencia.',
      'Measure Instagram engagement by reach for a reel or carousel. Compare saves, shares and total interactions using your own post data.',
    ],
    service: 'social',
    guide: 'shoot',
    fields: [
      ['reach', 'Cuentas alcanzadas', 'Accounts reached', 8000, 'int'],
      ['likes', 'Me gusta', 'Likes', 240, 'int'],
      ['comments', 'Comentarios', 'Comments', 32, 'int'],
      ['saves', 'Guardados', 'Saves', 88, 'int'],
      ['shares', 'Compartidos', 'Shares', 40, 'int'],
    ],
    calculate({ reach, likes, comments, saves, shares }, en) {
      if (!reach)
        return en ? 'Reach must be at least one account.' : 'El alcance debe ser de al menos una cuenta.'
      const total = likes + comments + saves + shares
      return [
        [en ? 'Engagement by reach' : 'Engagement por alcance', (total * 100) / reach, 'percent'],
        [en ? 'Total interactions' : 'Interacciones totales', total, 'int'],
        [en ? 'Save rate by reach' : 'Guardados sobre alcance', (saves * 100) / reach, 'percent'],
        [en ? 'Share rate by reach' : 'Compartidos sobre alcance', (shares * 100) / reach, 'percent'],
      ]
    },
    how: [
      'Sumá los me gusta, comentarios, guardados y compartidos de una publicación. Dividí por las cuentas alcanzadas y multiplicá por cien. Una misma cuenta puede interactuar varias veces, así que el resultado puede superar el 100 %.',
      'Add likes, comments, saves and shares for a single post. Divide by accounts reached and multiply by 100. One account can interact several times, so the result can exceed 100%.',
    ],
    example: [
      'Con 400 interacciones y 8.000 cuentas alcanzadas, el engagement es del 5 %. Hubo 88 guardados y 40 compartidos. Si buscabas que la gente volviera a la receta, compará ese 1,1 % de guardados con tu receta anterior.',
      'With 400 interactions and 8,000 accounts reached, engagement is 5%. There were 88 saves and 40 shares. If you wanted people to revisit a recipe, compare that 1.1% save rate with your previous recipe.',
    ],
    tip: [
      'Compará piezas con la misma antigüedad y separá las que tuvieron pauta. Para evaluar si un reel genera consultas, contá también cuántos mensajes mencionaron esa publicación.',
      'Compare posts at the same age and group promoted posts separately. To see whether a reel drives inquiries, also count messages that mention that specific post.',
    ],
  }),
  ecommerce: calculator({
    slug: ['conversion-ecommerce', 'ecommerce-conversion'],
    title: [
      'Calculadora de conversión y abandono de carrito en ecommerce',
      'Ecommerce conversion and cart abandonment calculator',
    ],
    short: ['Embudo de ecommerce', 'Ecommerce funnel'],
    description: [
      'Ubicá en qué paso perdés compras en tu tienda online. Calculá la conversión total, el abandono del carrito y las salidas durante el pago.',
      'See where shoppers drop out of your online store. Calculate overall conversion, cart abandonment and losses before and during checkout.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['visits', 'Sesiones de la tienda', 'Store sessions', 5000, 'int'],
      ['carts', 'Con productos en el carrito', 'With items in cart', 400, 'int'],
      ['checkouts', 'Que iniciaron el pago', 'That started checkout', 240, 'int'],
      ['orders', 'Con compra confirmada', 'With a completed purchase', 100, 'int'],
    ],
    calculate({ visits, carts, checkouts, orders }, en) {
      if (!visits || !carts)
        return en
          ? 'Enter at least one session with a cart.'
          : 'Ingresá al menos una sesión con productos en el carrito.'
      if (carts > visits || checkouts > carts || orders > checkouts)
        return en
          ? 'Each step can only include sessions from the previous step.'
          : 'Cada paso puede incluir como máximo las sesiones del paso anterior.'
      return [
        [en ? 'Store conversion' : 'Conversión de la tienda', (orders * 100) / visits, 'percent'],
        [en ? 'Cart abandonment' : 'Abandono de carrito', ((carts - orders) * 100) / carts, 'percent'],
        [en ? 'Carts that never reached checkout' : 'Carritos sin iniciar el pago', carts - checkouts, 'int'],
        [en ? 'Unfinished checkouts' : 'Pagos iniciados sin compra', checkouts - orders, 'int'],
      ]
    },
    how: [
      'Usá sesiones únicas que hayan seguido los pasos en orden. La conversión divide las sesiones con compra por las visitas. El abandono divide los carritos sin compra por todos los carritos. Las dos últimas cifras separan en qué paso se fueron.',
      'Count distinct sessions that followed the steps in order. Conversion divides purchasing sessions by all sessions. Abandonment divides carts without a purchase by all carts. The last two counts show where those shoppers left.',
    ],
    example: [
      'De 5.000 visitas, 100 compraron. De los 400 carritos, 160 quedaron antes del pago y 140 durante el proceso. Revisá si el costo de envío se entiende antes de pasar a pagar.',
      'Of 5,000 sessions, 100 led to a purchase. Of 400 carts, 160 stopped before checkout and 140 during checkout. Check whether shipping costs are clear before shoppers proceed to payment.',
    ],
    tip: [
      'Una persona puede agregar tres productos en una sesión. Contala una sola vez en ese paso. Si tu tienda permite comprar directo, analizá ese recorrido por separado para no mezclar embudos.',
      'Someone can add three products in one session. Count that session only once at this step. If your store offers a buy-now shortcut, analyze that path separately.',
    ],
  }),
  lifetime: calculator({
    slug: ['valor-cliente-cac', 'customer-lifetime-value-cac'],
    title: [
      'Calculadora de valor de cliente recurrente y costo de adquisición',
      'Customer lifetime value and acquisition cost calculator',
    ],
    short: ['Valor de cliente y CAC', 'Lifetime value and CAC'],
    description: [
      'Estimá el margen que deja un cliente con sus compras repetidas y comparalo con lo que cuesta conseguirlo. Calculá el LTV, el CAC y su relación.',
      'Estimate the margin a customer contributes across repeat purchases and compare it to acquisition spend. Calculate LTV, CAC and their ratio.',
    ],
    service: 'google',
    guide: 'budget',
    fields: [
      ['ticket', 'Ticket promedio por compra', 'Average order value', 25000, 'money'],
      ['margin', 'Margen antes de captación', 'Margin before acquisition', 40, 'percent'],
      ['orders', 'Compras promedio por cliente', 'Average orders per customer', 3, 'number'],
      ['cost', 'Costo total de captación', 'Total acquisition costs', 300000, 'money'],
      ['customers', 'Clientes nuevos conseguidos', 'New customers acquired', 30, 'int'],
    ],
    calculate({ ticket, margin, orders, cost, customers }, en) {
      if (!customers || !cost)
        return en
          ? 'Enter at least one new customer and a positive acquisition cost to compare LTV and CAC.'
          : 'Para comparar LTV y CAC, ingresá al menos un cliente nuevo y un costo de captación mayor a cero.'
      if (orders < 1)
        return en ? 'Include the first order in the average.' : 'Incluí la primera compra en el promedio.'
      const ltv = ((ticket * margin) / 100) * orders
      const cac = cost / customers
      return [
        [en ? 'Contribution after acquisition' : 'Margen por cliente tras captación', ltv - cac, 'money'],
        [en ? 'Lifetime contribution (LTV)' : 'Valor por cliente (LTV)', ltv, 'money'],
        [en ? 'Acquisition cost (CAC)' : 'Costo de adquisición (CAC)', cac, 'money'],
        [en ? 'LTV to CAC' : 'Relación LTV / CAC', ltv / cac, 'ratio'],
      ]
    },
    how: [
      'Multiplicá el ticket promedio por el margen y por la cantidad de compras que esperás de cada cliente, incluida la primera. Ese valor en margen es el LTV estimado. Dividí el gasto de captación por los clientes nuevos para obtener el CAC.',
      'Multiply average order value by your margin rate and the expected number of orders per customer, including the first. That gives estimated contribution LTV. Divide acquisition costs by the number of new customers to get CAC.',
    ],
    example: [
      'Cada compra de 25.000 deja 10.000 al 40 % de margen. La primera cubre el CAC de 10.000. Si el cliente hace tres compras en total, quedan 20.000 antes de los costos fijos.',
      'Each 25,000 order contributes 10,000 at a 40% margin. The first covers the 10,000 CAC. If the customer places three orders in total, 20,000 remains before fixed costs.',
    ],
    tip: [
      'Agrupá a quienes compraron por primera vez en el mismo mes y revisá cuántas veces volvieron en un año. Si usás ese dato, leé el resultado como valor a doce meses. Descontá también cualquier costo de fidelización.',
      'Group customers who first purchased in the same month and track repeat orders for a year. If you use that count, read the result as twelve-month value. Account for retention costs as well.',
    ],
  }),
  occupancy: calculator({
    slug: ['ocupacion-turnos', 'appointment-occupancy'],
    title: [
      'Calculadora de ocupación de agenda y ausentismo en turnos',
      'Appointment occupancy and no-show rate calculator',
    ],
    short: ['Ocupación de turnos', 'Appointment occupancy'],
    description: [
      'Separá los turnos sin reservar de las ausencias. Medí la ocupación real de tu agenda y estimá qué margen sumarías al recuperar esos turnos.',
      'Separate empty slots from missed appointments. Measure actual schedule occupancy and estimate the margin you could add by preventing no-shows.',
    ],
    service: 'google',
    guide: 'maps',
    fields: [
      ['slots', 'Turnos disponibles', 'Available slots', 120, 'int'],
      ['booked', 'Turnos reservados al cierre', 'Final bookings', 100, 'int'],
      ['attended', 'Turnos atendidos', 'Appointments attended', 85, 'int'],
      ['margin', 'Margen por turno atendido', 'Contribution per appointment', 8000, 'money'],
    ],
    calculate({ slots, booked, attended, margin }, en) {
      if (!slots || !booked)
        return en
          ? 'Enter at least one available slot and one booking to measure no-shows.'
          : 'Para medir ausencias, ingresá al menos un turno disponible y uno reservado.'
      if (booked > slots || attended > booked)
        return en
          ? 'Bookings cannot exceed capacity, and attendance cannot exceed bookings.'
          : 'Las reservas no pueden superar los turnos disponibles ni las asistencias superar las reservas.'
      const missed = booked - attended
      return [
        [en ? 'Occupied slots' : 'Ocupación real', (attended * 100) / slots, 'percent'],
        [en ? 'No-show rate' : 'Ausentismo sobre reservas', (missed * 100) / booked, 'percent'],
        [en ? 'Unbooked slots' : 'Turnos sin reservar', slots - booked, 'int'],
        [en ? 'If all no-shows attended' : 'Margen extra si todos asistieran', missed * margin, 'money'],
      ]
    },
    how: [
      'Dividí los turnos atendidos por la capacidad total para medir ocupación. Para el ausentismo, dividí las ausencias por las reservas vigentes. El margen adicional supone que todas las personas con reserva hubieran asistido.',
      'Divide attended appointments by total capacity to measure occupancy. Divide missed appointments by final bookings for the no-show rate. Extra contribution assumes every booked customer had attended.',
    ],
    example: [
      'Con 120 turnos y 100 reservas quedaron 20 horarios libres. Faltaron 15 personas. Si recuperás solo cinco de esas ausencias, a 8.000 por turno sumarías 40.000 de margen.',
      'With 120 slots and 100 bookings, 20 slots went unbooked. Another 15 people missed their appointments. Recovering just five of those at 8,000 per appointment could add 40,000 in contribution.',
    ],
    tip: [
      'Excluí las cancelaciones a tiempo y contá una sola vez cada horario que se volvió a reservar. Si retenés una seña por ausencia, restala del margen extra que ingresás por turno.',
      'Exclude timely cancellations and count rebooked slots only once. If you keep a deposit for a missed appointment, subtract it from the extra contribution you enter per visit.',
    ],
  }),
  contentCost: calculator({
    slug: ['costo-produccion-contenido', 'content-production-cost'],
    title: [
      'Calculadora de costo de producción de reels y contenido',
      'Reels and content production cost calculator',
    ],
    short: ['Costo por pieza', 'Cost per piece'],
    description: [
      'Sumá las horas de guion, rodaje y edición con los gastos de producción. Calculá el costo de la jornada completa y de cada reel terminado.',
      'Add up scripting, shooting and editing hours with out-of-pocket production expenses. Estimate the full project cost and cost per finished reel.',
    ],
    service: 'film',
    guide: 'shoot',
    fields: [
      ['prep', 'Horas de guion y preparación', 'Scripting and prep hours', 3, 'number'],
      ['shoot', 'Horas de rodaje del equipo', 'Total crew hours on set', 6, 'number'],
      ['edit', 'Horas de edición y ajustes', 'Editing and revision hours', 9, 'number'],
      ['rate', 'Costo promedio por hora y persona', 'Average cost per person-hour', 12000, 'money'],
      [
        'extras',
        'Traslados, alquileres y otros gastos',
        'Travel, rentals and other expenses',
        24000,
        'money',
      ],
      ['pieces', 'Piezas terminadas', 'Finished pieces', 8, 'int'],
    ],
    calculate({ prep, shoot, edit, rate, extras, pieces }, en) {
      if (!pieces) return en ? 'Enter at least one finished piece.' : 'Ingresá al menos una pieza terminada.'
      const hours = prep + shoot + edit
      const labor = hours * rate
      const total = labor + extras
      return [
        [en ? 'Average cost per piece' : 'Costo promedio por pieza', total / pieces, 'money'],
        [en ? 'Total person-hours' : 'Horas de todo el equipo', hours, 'number'],
        [en ? 'Labor cost' : 'Costo de trabajo', labor, 'money'],
        [en ? 'Production cost' : 'Costo de producción total', total, 'money'],
      ]
    },
    how: [
      'Sumá las horas que cada persona dedica al proyecto. Si dos personas filman durante tres horas, cargá seis horas de rodaje. Multiplicá las horas por el costo promedio de cada hora, sumá gastos y dividí por las piezas que quedaron listas.',
      'Add up time worked by everyone on the project. If two people film for three hours, enter six crew hours. Multiply all hours by the average hourly cost, add expenses and divide by the number of finished pieces.',
    ],
    example: [
      'Con 18 horas a 12.000 y gastos de 24.000, producir ocho reels cuesta 240.000 en total y 30.000 por pieza. Si una ronda de cambios suma dos horas, el promedio sube a 33.000.',
      'At 12,000 per hour for 18 hours plus 24,000 in expenses, eight reels cost 240,000 in total and 30,000 each. If revisions take two extra hours, the average rises to 33,000.',
    ],
    tip: [
      'Si el equipo cobra tarifas distintas, dividí el costo total de trabajo por las horas de todos para obtener el promedio. Calculá por separado los reels y las placas cuando tengan tiempos de producción muy distintos.',
      'For a crew with different rates, divide total labor cost by total person-hours to get a weighted average. Estimate reels and static posts separately when production times differ significantly.',
    ],
  }),
  compareAds: calculator({
    slug: ['comparar-campanas', 'compare-ad-campaigns'],
    title: [
      'Compará el costo por consulta y por venta de dos campañas',
      'Compare ad campaigns by cost per lead and sale',
    ],
    short: ['Comparar campañas', 'Compare campaigns'],
    description: [
      'Compará dos campañas con sus gastos, consultas y ventas. Descubrí si la que trae consultas más baratas también consigue ventas a menor costo.',
      'Compare two ad campaigns using spend, leads and closed sales. Check whether cheaper leads actually translate into a lower cost per sale.',
    ],
    service: 'meta',
    guide: 'chatSales',
    fields: [
      ['spendA', 'A · Inversión', 'A · Spend', 180000, 'money'],
      ['leadsA', 'A · Consultas', 'A · Leads', 90, 'int'],
      ['wonA', 'A · Consultas con venta', 'A · Leads that converted', 6, 'int'],
      ['spendB', 'B · Inversión', 'B · Spend', 200000, 'money'],
      ['leadsB', 'B · Consultas', 'B · Leads', 50, 'int'],
      ['wonB', 'B · Consultas con venta', 'B · Leads that converted', 10, 'int'],
    ],
    calculate({ spendA, leadsA, wonA, spendB, leadsB, wonB }, en) {
      if (wonA > leadsA || wonB > leadsB)
        return en
          ? 'Count each converted lead once. Sales cannot exceed leads.'
          : 'Contá una sola venta por persona. Las ventas no pueden superar las consultas.'
      if (!wonA || !wonB)
        return en
          ? 'Both campaigns need at least one closed sale to compare cost per sale.'
          : 'Para comparar el costo por venta necesitás al menos una venta cerrada en cada campaña.'
      return [
        [en ? 'A · Cost per sale' : 'A · Costo por venta', spendA / wonA, 'money'],
        [en ? 'B · Cost per sale' : 'B · Costo por venta', spendB / wonB, 'money'],
        [en ? 'A · Cost per lead' : 'A · Costo por consulta', spendA / leadsA, 'money'],
        [en ? 'B · Cost per lead' : 'B · Costo por consulta', spendB / leadsB, 'money'],
      ]
    },
    how: [
      'Para calcular el costo por consulta, dividí la inversión por la cantidad de personas que consultaron. Para el costo por venta, dividí esa misma inversión por la cantidad de personas que compraron. Contá a cada persona una sola vez.',
      'For each campaign, divide spend by total leads and separately by leads that converted. Count a buyer who placed several orders just once. This lets you compare what it cost to acquire each buyer.',
    ],
    example: [
      'Una consulta cuesta 2.000 en A y 4.000 en B. Sin embargo, cada venta cuesta 30.000 en A y 20.000 en B. Antes de mover presupuesto, revisá si los pedidos de ambas dejan un margen parecido.',
      'A lead costs 2,000 in A and 4,000 in B. Yet each sale costs 30,000 in A and 20,000 in B. Before moving budget, check whether orders in the two campaigns have similar margins.',
    ],
    tip: [
      'Dales a las personas de ambas campañas el mismo plazo para comprar. Si elegís siete días de seguimiento, dejá afuera las consultas que recibiste hace menos de una semana.',
      'Give leads from both campaigns the same time to buy. If you choose a seven-day follow-up period, leave out leads received less than one week ago.',
    ],
  }),
}
