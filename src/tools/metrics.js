import { calculator } from './calculators.js'
const count = (key, es, en, value) => [key, es, en, value, 'int']
const cash = (key, es, en, value) => [key, es, en, value, 'money']
const rate = (key, es, en, value) => [key, es, en, value, 'percent']
const investment = cash('spend', 'Inversión en medios', 'Media spend', 60000)
const exposure = count('views', 'Impresiones', 'Impressions', 50000)
const out = (en, es, english, v, type = 'percent') => [en ? english : es, v, type]

export const metrics = {
  clicks: calculator({
    slug: ['calculadora-ctr-cpc-cpm', 'ctr-cpc-cpm-calculator'],
    short: ['CTR, CPC y CPM', 'CTR, CPC & CPM'],
    title: ['Calculadora de CTR, CPC y CPM para anuncios', 'CTR, CPC and CPM calculator for paid ads'],
    description: [
      'Calculá en una sola pantalla cuántas impresiones llegan al clic y cuánto pagás por clic y por mil impresiones de tu campaña.',
      'See how many impressions turn into clicks and what you pay for a click or a thousand impressions. Calculate three ad metrics in one place.',
    ],
    service: 'google',
    guide: 'budget',
    how: [
      'Copiá el gasto, las impresiones y los clics del mismo anuncio. El CTR divide clics por impresiones. El CPC divide gasto por clics y el CPM usa el gasto por cada mil impresiones.',
      'Use spend, impressions and clicks from a single ad. CTR divides clicks by impressions, CPC divides spend by clicks and CPM measures the cost of a thousand impressions.',
    ],
    example: [
      'Con 50.000 impresiones y 750 clics, el CTR es 1,5 %. Si gastaste 60.000, cada clic costó 80 y cada mil impresiones costaron 1.200.',
      'With 50,000 impressions and 750 clicks, CTR is 1.5%. A spend of 60,000 gives a cost of 80 per click and 1,200 per thousand impressions.',
    ],
    tip: [
      'Para medir visitas usá clics en el enlace. Al comparar dos anuncios aplicá la misma definición de clic y revisá las consultas que generó cada uno.',
      'To assess traffic, use link clicks. Keep the click definition consistent across ads and check the enquiries each one produced.',
    ],
    fields: [investment, exposure, count('clicks', 'Clics en el enlace', 'Link clicks', 750)],
    calculate({ spend, views, clicks }, en) {
      if (!views || !clicks)
        return en
          ? 'Add impressions and clicks to calculate all three rates.'
          : 'Cargá impresiones y clics para calcular las tres métricas.'
      return [
        out(en, 'Tasa de clics · CTR', 'Click-through rate · CTR', (100 * clicks) / views),
        out(en, 'Costo por clic · CPC', 'Cost per click · CPC', spend / clicks, 'money'),
        out(en, 'Costo por mil · CPM', 'Cost per thousand · CPM', (1000 * spend) / views, 'money'),
      ]
    },
  }),
  roasFloor: calculator({
    slug: ['roas-equilibrio-producto', 'break-even-roas-product'],
    short: ['ROAS de equilibrio', 'Break-even ROAS'],
    title: ['Calculadora de ROAS de equilibrio por producto', 'Break-even ROAS calculator by product'],
    description: [
      'Calculá qué retorno necesitás para cubrir el costo del producto, el envío, las comisiones y tu objetivo de ganancia por pedido.',
      'Find the ad revenue multiple you need to cover product cost, seller-paid shipping and fees while keeping your target contribution per order.',
    ],
    service: 'meta',
    guide: 'budget',
    how: [
      'Restá del precio el costo del producto, el envío que absorbés y la comisión sobre la venta. Lo que queda marca el tope publicitario antes de gastos fijos. Dividí el precio por ese tope para obtener el ROAS de equilibrio.',
      'Deduct product cost, shipping you cover and the percentage fee from price. The difference is your ad allowance before fixed overhead. Divide price by this allowance to get break-even ROAS.',
    ],
    example: [
      'Vendés a 50.000, el producto cuesta 25.000, el envío 5.000 y la comisión del 10 % otros 5.000. Podés pagar hasta 15.000 por pedido, o 10.000 si querés reservar 5.000.',
      'At a price of 50,000 with 25,000 product cost, 5,000 shipping and a 10% fee, you can spend 15,000 per order on ads. Keep 5,000 aside and the cap falls to 10,000.',
    ],
    tip: [
      'Sumá empaque y devoluciones esperadas al costo unitario. Si usás ingresos sin impuestos en el anuncio, mantené esa base al cargar el precio.',
      'Include packaging and expected returns in unit costs. Keep your price on the same tax basis as the revenue reported by the ad platform.',
    ],
    fields: [
      cash('price', 'Precio de venta', 'Sale price', 50000),
      cash('cost', 'Costo del producto', 'Product cost', 25000),
      cash('ship', 'Envío a tu cargo', 'Shipping you pay', 5000),
      rate('fee', 'Comisión sobre el precio', 'Fee on price', 10),
      cash('keep', 'Aporte deseado por pedido', 'Target contribution per order', 5000),
    ],
    calculate({ price, cost, ship, fee, keep }, en) {
      const margin = price - cost - ship - (price * fee) / 100
      if (margin <= keep)
        return en
          ? 'With these costs and target there is no budget left for ads.'
          : 'Con estos costos y ese aporte no queda presupuesto para pauta.'
      return [
        out(en, 'ROAS de equilibrio', 'Break-even ROAS', price / margin, 'ratio'),
        out(en, 'ROAS objetivo', 'Target ROAS', price / (margin - keep), 'ratio'),
        out(en, 'Tope por venta con objetivo', 'Target acquisition cap', margin - keep, 'money'),
        out(en, 'Margen antes de pauta', 'Pre-ad margin', (100 * margin) / price),
      ]
    },
  }),
  leadQuality: calculator({
    slug: ['costo-por-lead-calificado', 'qualified-lead-cost'],
    short: ['Costo por lead calificado', 'Qualified lead cost'],
    title: [
      'Calculadora de costo por lead y consulta calificada',
      'Cost per lead and qualified enquiry calculator',
    ],
    description: [
      'Separá consultas repetidas de oportunidades reales. Medí el costo por lead, por contacto calificado y por reunión asistida.',
      'Remove duplicate enquiries and compare the cost per lead, qualified lead and attended meeting for a single campaign or lead source.',
    ],
    service: 'google',
    guide: 'budget',
    how: [
      'Descontá del total los registros duplicados, incluidos los formularios que repiten un chat. Dividimos el gasto por cada grupo y medimos qué parte de los contactos únicos cumplió con tus requisitos.',
      'Remove duplicates, including forms sent by someone already counted in chat. Spend is divided by each group. The qualification rate is based on unique contacts.',
    ],
    example: [
      'De 100 mensajes, 20 son repetidos. Si califican 40 contactos y asisten 10, gastar 60.000 equivale a 750 por lead único y 6.000 por reunión.',
      'Out of 100 messages, 20 are duplicates. If 40 qualify and 10 attend a meeting, spending 60,000 means 750 per unique lead and 6,000 per meeting.',
    ],
    tip: [
      'Definí antes qué cuenta como calificado, por ejemplo zona atendida y fecha posible. Contá una sola primera reunión por contacto.',
      'Agree on qualification criteria such as service area and feasible dates beforehand. Count only the first meeting per contact.',
    ],
    fields: [
      investment,
      count('all', 'Registros', 'Enquiries', 100),
      count('repeat', 'Duplicados', 'Duplicates', 20),
      count('qualified', 'Contactos calificados', 'Qualified leads', 40),
      count('met', 'Contactos que asistieron', 'Leads who attended', 10),
    ],
    calculate({ spend, all, repeat, qualified, met }, en) {
      const unique = all - repeat
      if (!unique || qualified > unique || met > qualified)
        return en
          ? 'Check duplicates and the order of the funnel stages.'
          : 'Revisá los duplicados y el orden de las etapas.'
      return [
        out(en, 'Costo por lead único', 'Cost per unique lead', spend / unique, 'money'),
        out(en, 'Calificación', 'Qualification rate', (100 * qualified) / unique),
        ...(qualified
          ? [out(en, 'Por lead calificado', 'Per qualified lead', spend / qualified, 'money')]
          : []),
        ...(met ? [out(en, 'Por reunión', 'Per meeting', spend / met, 'money')] : []),
      ]
    },
  }),
  creatorDeal: calculator({
    slug: ['calculadora-influencers-colaboracion', 'influencer-campaign-cost'],
    short: ['Colaboración con influencers', 'Influencer collaboration'],
    title: [
      'Calculadora para evaluar el precio de un influencer',
      'Influencer price and collaboration calculator',
    ],
    description: [
      'Sumá honorarios, canje a costo y producción. Estimá el CPM de la colaboración y las ventas necesarias para recuperar el gasto.',
      'Add creator fees, product cost and production expenses. Estimate CPM and the orders needed to cover an influencer collaboration.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'Cargá el costo del canje para el negocio y las vistas habituales de piezas similares. Dividimos el costo por las vistas en miles y redondeamos las ventas necesarias hacia arriba.',
      'Use the cost of gifted items and typical views on similar posts. Divide total cost by thousands of views, then round the number of orders required up.',
    ],
    example: [
      'Con 80.000 de honorarios, 20.000 de productos y 25.000 vistas estimadas, cada mil vistas cuestan 4.000. Si cada venta aporta 8.000 necesitás 13 pedidos.',
      'Fees of 80,000 and gifts costing 20,000 for 25,000 views give a cost per thousand of 4,000. At 8,000 contribution you need 13 orders.',
    ],
    tip: [
      'Pedí la mediana de vistas de contenidos del mismo formato. Sumá los derechos de uso en anuncios si se cobran aparte.',
      'Ask for median views on recent posts in the same format. Add paid usage rights if the quoted fee excludes them.',
    ],
    fields: [
      cash('fee', 'Honorarios', 'Fee', 80000),
      cash('extras', 'Canje, envío y producción', 'Gift, shipping and production', 20000),
      count('views', 'Vistas esperadas', 'Expected views', 25000),
      cash('unit', 'Aporte por venta antes de campaña', 'Contribution per sale before campaign', 8000),
    ],
    calculate({ fee, extras, views, unit }, en) {
      if (!views || !unit)
        return en
          ? 'Enter views and a positive contribution per order.'
          : 'Cargá vistas y un aporte por venta positivo.'
      const total = fee + extras
      return [
        out(en, 'Costo completo', 'Total cost', total, 'money'),
        out(en, 'Costo por mil vistas', 'Cost per thousand views', (total * 1000) / views, 'money'),
        out(en, 'Pedidos para cubrir el costo', 'Break-even orders', Math.ceil(total / unit), 'int'),
      ]
    },
  }),
  emailStats: calculator({
    slug: ['tasa-apertura-ctr-ctor-email', 'email-open-click-ctor'],
    short: ['Apertura y clics de email', 'Email opens and clicks'],
    title: [
      'Calculadora de tasa de apertura, CTR y CTOR de email',
      'Email open rate, CTR and CTOR calculator',
    ],
    description: [
      'Descontá rebotes y compará aperturas y clics únicos en tu newsletter. Detectá si conviene revisar el asunto o los enlaces del correo.',
      'Subtract bounces and review unique opens and clicks. Compare click-through and click-to-open rates before editing the next newsletter.',
    ],
    service: 'web',
    guide: 'budget',
    how: [
      'Los entregados son envíos menos rebotes. Apertura y CTR usan entregados como base. El CTOR divide usuarios que hicieron clic por usuarios con una apertura registrada.',
      'Delivered emails are sends minus bounces. Opens and click-through rates use deliveries as the denominator. CTOR divides unique clickers by unique openers.',
    ],
    example: [
      'Con 2.000 envíos y 100 rebotes, llegan 1.900. Si abren 475 personas y hacen clic 95, el CTR es 5 % y el CTOR 20 %.',
      'Out of 2,000 sends with 100 bounces, 1,900 arrive. With 475 opens and 95 clickers, CTR is 5% and CTOR is 20%.',
    ],
    tip: [
      'Las protecciones de privacidad pueden registrar aperturas automáticas o impedir su lectura. Si hay clics sin aperturas registradas el CTOR puede superar el 100 %.',
      'Privacy features can trigger or hide opens. Clicks without tracked opens can produce a CTOR over 100%. Use visits and orders for context.',
    ],
    fields: [
      count('sent', 'Envíos', 'Sent', 2000),
      count('bounces', 'Rebotes', 'Bounces', 100),
      count('opens', 'Aperturas únicas', 'Unique opens', 475),
      count('clicks', 'Personas que hicieron clic', 'Unique clickers', 95),
    ],
    calculate({ sent, bounces, opens, clicks }, en) {
      const n = sent - bounces
      if (n <= 0 || opens > n || clicks > n)
        return en
          ? 'Check deliveries and unique recipient counts.'
          : 'Revisá las entregas y los registros únicos.'
      return [
        out(en, 'Entregados', 'Delivered', n, 'int'),
        out(en, 'Apertura', 'Open rate', (100 * opens) / n),
        out(en, 'CTR', 'CTR', (100 * clicks) / n),
        ...(opens ? [out(en, 'CTOR', 'CTOR', (100 * clicks) / opens)] : []),
      ]
    },
  }),
  frequency: calculator({
    slug: ['frecuencia-alcance-publicidad', 'reach-frequency-budget'],
    short: ['Alcance y frecuencia', 'Reach and frequency'],
    title: ['Calculadora de frecuencia y alcance publicitario', 'Ad reach, frequency and budget calculator'],
    description: [
      'Estimá cuántas impresiones necesitás para alcanzar una frecuencia objetivo y qué presupuesto adicional demandaría al CPM actual.',
      'Calculate current ad frequency, remaining impressions and incremental spend for a target frequency at a constant CPM and reach.',
    ],
    service: 'meta',
    guide: 'budget',
    how: [
      'La frecuencia media es impresiones sobre personas alcanzadas. Multiplicamos la meta por el alcance actual y cotizamos las impresiones faltantes al CPM observado.',
      'Average frequency is impressions divided by reach. Multiply the goal by current reach and price any remaining impressions at the observed CPM.',
    ],
    example: [
      'Si 20.000 personas vieron 50.000 impresiones, la frecuencia es 2,5. Para llegar a 3 con la misma audiencia faltan 10.000 impresiones.',
      'If 20,000 people account for 50,000 impressions, frequency is 2.5. A target of 3 with the same audience requires another 10,000 impressions.',
    ],
    tip: [
      'El alcance puede crecer y la frecuencia es un promedio. Compará el costo por resultado antes de aumentar inversión o cambiar el anuncio.',
      'Reach can grow and frequency is an average. Compare cost per result before increasing spend or refreshing the ad.',
    ],
    fields: [
      investment,
      exposure,
      count('reach', 'Personas alcanzadas', 'People reached', 20000),
      ['target', 'Frecuencia objetivo', 'Target frequency', 3, 'number'],
    ],
    calculate({ spend, views, reach, target }, en) {
      if (!reach || reach > views || target < 1)
        return en
          ? 'Use a positive reach up to total impressions and a target of at least one.'
          : 'El alcance debe ser positivo y no superar las impresiones. La meta mínima es 1.'
      const extra = Math.max(0, Math.ceil(target * reach) - views)
      return [
        out(en, 'Frecuencia', 'Frequency', views / reach, 'ratio'),
        out(en, 'Impresiones faltantes', 'Remaining impressions', extra, 'int'),
        out(en, 'Inversión adicional estimada', 'Estimated extra spend', (spend * extra) / views, 'money'),
      ]
    },
  }),
  growth: calculator({
    slug: ['crecimiento-seguidores-instagram', 'instagram-follower-growth'],
    short: ['Crecimiento de seguidores', 'Follower growth'],
    title: [
      'Calculadora de crecimiento de seguidores de Instagram',
      'Instagram follower growth rate calculator',
    ],
    description: [
      'Compará altas y bajas de seguidores, calculá el crecimiento neto y proyectá cuándo llegarías a tu meta si mantenés el ritmo.',
      'Compare new followers and unfollows, see net growth and estimate days to your follower goal at the same daily pace.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'Descontá las bajas de los seguidores nuevos y dividí el saldo por la base inicial. La proyección usa el promedio neto diario, sin crecimiento compuesto.',
      'Subtract unfollows from new followers and divide by your starting audience. The forecast uses average daily net additions without compounding.',
    ],
    example: [
      'Con 2.000 seguidores, 180 altas y 60 bajas en 30 días, creciste 6 %. A cuatro seguidores netos por día llegarías a 2.400 en otros 70 días.',
      'Starting at 2,000 with 180 follows and 60 unfollows over 30 days gives 6% growth. At four net additions a day, reaching 2,400 takes another 70 days.',
    ],
    tip: [
      'Si arrancás de cero mirá el cambio absoluto. Solo proyectamos plazos para metas alcanzadas o con saldo neto positivo.',
      'When starting from zero use absolute growth. We only estimate timing for goals already met or a positive net pace.',
    ],
    fields: [
      count('start', 'Seguidores iniciales', 'Starting followers', 2000),
      count('plus', 'Nuevos', 'New follows', 180),
      count('lost', 'Bajas', 'Unfollows', 60),
      count('days', 'Días observados', 'Days measured', 30),
      count('target', 'Meta total', 'Target audience', 2400),
    ],
    calculate({ start, plus, lost, days, target }, en) {
      const change = plus - lost,
        end = start + change
      if (!days || end < 0)
        return en ? 'Check the days and unfollows.' : 'Revisá la cantidad de días y las bajas.'
      return [
        out(en, 'Total actual', 'Current followers', end, 'int'),
        out(en, 'Cambio neto', 'Net change', change, 'int'),
        ...(start ? [out(en, 'Crecimiento', 'Growth', (100 * change) / start)] : []),
        ...(target <= end || change > 0
          ? [
              out(
                en,
                'Días hasta la meta',
                'Days to goal',
                target <= end ? 0 : Math.ceil(((target - end) * days) / change),
                'int',
              ),
            ]
          : []),
      ]
    },
  }),
  hookRate: calculator({
    slug: ['hook-rate-retencion-video', 'hook-rate-video-retention'],
    short: ['Hook rate y retención', 'Hook rate and retention'],
    title: [
      'Calculadora de hook rate y retención para anuncios de video',
      'Video ad hook rate and retention calculator',
    ],
    description: [
      'Medí cuántas impresiones pasan de los 3 segundos al segundo 15 y al final del video. Identificá en qué tramo probar otra edición.',
      'Compare three-second views with impressions, 15-second plays and completions. Spot where to test a new edit in a video ad.',
    ],
    service: 'film',
    guide: 'shoot',
    how: [
      'Usá un video de más de 15 segundos. Dividimos las vistas de 3 segundos por impresiones para el hook rate. Para medir la retención dividimos las de 15 por las de 3. La finalización se mide sobre impresiones.',
      'Use a video longer than 15 seconds. Divide three-second plays by impressions for the hook rate. Retention divides 15-second plays by three-second plays. Completion uses impressions as the base.',
    ],
    example: [
      'De 50.000 impresiones, 15.000 llegan al segundo 3 y 6.000 al 15. El inicio retiene al 30 % y el 40 % de ese grupo cruza el segundo 15.',
      'Of 50,000 impressions, 15,000 reach second three and 6,000 reach second 15. The hook rate is 30% and 40% of that group reaches the later checkpoint.',
    ],
    tip: [
      'Compará videos de longitud parecida. Usá reproducciones acumuladas que alcanzan cada segundo, sin mezclar vistas repetidas con alcance único.',
      'Compare clips of similar length. Use cumulative views reaching each timestamp and avoid mixing repeat plays with unique reach.',
    ],
    fields: [
      exposure,
      count('early', 'Vistas de 3 segundos', 'Three-second plays', 15000),
      count('mid', 'Vistas de 15 segundos', '15-second plays', 6000),
      count('end', 'Vistas completas', 'Completed plays', 3000),
    ],
    calculate({ views, early, mid, end }, en) {
      if (!views || early > views || mid > early || end > mid)
        return en
          ? 'Check the order of the counts and add impressions.'
          : 'Revisá el orden de las vistas y cargá las impresiones.'
      return [
        out(en, 'Hook rate', 'Hook rate', (100 * early) / views),
        ...(early ? [out(en, 'Retención de 3 a 15 s', '3 to 15s retention', (100 * mid) / early)] : []),
        out(en, 'Finalización', 'Completion', (100 * end) / views),
        out(en, 'Caída entre 3 y 15 s', 'Drop between 3 and 15s', early - mid, 'int'),
      ]
    },
  }),
  seoClicks: calculator({
    slug: ['calculadora-seo-clics-search-console', 'seo-click-opportunity'],
    short: ['Potencial de clics SEO', 'SEO click potential'],
    title: [
      'Calculadora SEO de clics y consultas con Search Console',
      'SEO click and lead calculator for Search Console',
    ],
    description: [
      'Estimá cuántos clics y consultas sumaría una página si mejora su CTR orgánico. Usá impresiones reales y simulá tu propio objetivo.',
      'Estimate the extra clicks and enquiries a page could gain at a different organic CTR. Use Search Console impressions and your own target.',
    ],
    service: 'seo',
    guide: 'maps',
    how: [
      'Elegí una página, un país y un período. Multiplicamos sus impresiones por el CTR objetivo, restamos los clics actuales y aplicamos tu tasa de consulta por clic.',
      'Select a page, country and time period. We multiply impressions by your target CTR, subtract current clicks and apply your enquiry rate per click.',
    ],
    example: [
      'Con 8.000 impresiones y 160 clics tenés un CTR del 2 %. Si llega al 3,5 %, sumarías 120 clics. Al 5 % de conversión serían seis consultas adicionales.',
      'With 8,000 impressions and 160 clicks you have a 2% CTR. At 3.5% you could gain 120 clicks. At a 5% conversion rate that means six extra enquiries.',
    ],
    tip: [
      'Tomá como referencia páginas propias de intención y posición similares. El escenario mantiene las impresiones constantes y puede dar una diferencia negativa.',
      'Benchmark your own pages with similar intent and rankings. The scenario holds impressions constant and can also show a decline.',
    ],
    fields: [
      count('views', 'Impresiones en Google', 'Google impressions', 8000),
      count('current', 'Clics orgánicos', 'Organic clicks', 160),
      rate('goal', 'CTR objetivo', 'Target CTR', 3.5),
      rate('leads', 'Consultas por clic', 'Enquiry rate per click', 5),
    ],
    calculate({ views, current, goal, leads }, en) {
      if (!views || current > views)
        return en ? 'Check impressions and clicks.' : 'Revisá impresiones y clics.'
      const est = Math.round((views * goal) / 100),
        delta = est - current
      return [
        out(en, 'CTR actual', 'Current CTR', (100 * current) / views),
        out(en, 'Clics proyectados', 'Projected clicks', est, 'int'),
        out(en, 'Cambio de clics', 'Click difference', delta, 'int'),
        out(
          en,
          'Cambio estimado de consultas',
          'Estimated enquiry difference',
          (delta * leads) / 100,
          'number',
        ),
      ]
    },
  }),
  churn: calculator({
    slug: ['calculadora-churn-retencion-clientes', 'customer-churn-retention'],
    short: ['Bajas y retención', 'Churn and retention'],
    title: ['Calculadora de churn y retención de clientes', 'Customer churn and retention calculator'],
    description: [
      'Separá bajas de clientes iniciales y altas nuevas para medir retención, cambio neto de cartera y ventas necesarias para volver al nivel inicial.',
      'Separate churn in your initial customer base from new accounts to measure retention, net growth and the gap to recover your starting count.',
    ],
    service: 'social',
    guide: 'tables',
    how: [
      'Tomá los clientes activos al inicio y contá cuántos de esos mismos clientes se fueron. Dividimos las bajas por la base inicial. Al saldo retenido le sumamos las altas que siguen activas.',
      'Count customers active at the start and how many of that group left. Churn is losses divided by the starting base. We then add new accounts still active at the end.',
    ],
    example: [
      'Un gimnasio arranca con 200 socios, pierde 16 y suma 10 activos. Retiene el 92 % de los socios originales y termina con 194.',
      'A gym starts with 200 members, loses 16 and adds 10 active members. It retains 92% of the original cohort and finishes at 194.',
    ],
    tip: [
      'Definí un solo criterio de baja. Para una suscripción mensual registrá el fin efectivo del servicio y evitá contar dos veces a quien reactivó.',
      'Define a single cancellation rule. For a monthly subscription use the effective end date and count reactivated accounts only once.',
    ],
    fields: [
      count('start', 'Clientes al inicio', 'Starting customers', 200),
      count('lost', 'Bajas del grupo inicial', 'Lost from initial group', 16),
      count('added', 'Altas activas al cierre', 'New active customers', 10),
    ],
    calculate({ start, lost, added }, en) {
      if (!start || lost > start)
        return en
          ? 'Start with a positive base and check losses.'
          : 'Cargá una base positiva y revisá las bajas.'
      return [
        out(en, 'Churn', 'Churn', (100 * lost) / start),
        out(en, 'Retención', 'Retention', (100 * (start - lost)) / start),
        out(en, 'Clientes al cierre', 'Ending customers', start - lost + added, 'int'),
        out(
          en,
          'Faltan para recuperar la base',
          'Shortfall vs. starting base',
          Math.max(0, lost - added),
          'int',
        ),
      ]
    },
  }),
}
