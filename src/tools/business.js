import {calculator} from './calculators.js'

// Preserve exact unit boundaries when decimal inputs cause floating-point noise.
function wholeUnits(value, round) {
  const nearest = Math.round(value)
  const tolerance = Math.min(1e-8, 8 * Number.EPSILON * Math.abs(value))
  return Math.abs(value - nearest) <= tolerance ? nearest : round(value)
}

const ceilUnits = (value) => wholeUnits(value, Math.ceil)
const floorUnits = (value) => wholeUnits(value, Math.floor)

export const business = {
  markup: calculator({
    slug: ['margen-ganancia-recargo', 'margin-vs-markup'],
    title: ['Calculadora de margen de ganancia y recargo', 'Gross margin and markup calculator'],
    short: ['Margen y recargo', 'Margin and markup'],
    description: [
      'Calculá el margen sobre venta y el recargo sobre costo. Compará tu precio de hoy con el que deja el porcentaje que querés por unidad.',
      'Compare your markup on cost with gross margin on sales. See how far your current price is from the price that meets your margin target.',
    ],
    how: [
      'Restá el costo al precio. Dividir esa diferencia por el precio da el margen y dividirla por el costo da el recargo. Para el precio objetivo, dividí el costo por uno menos el margen buscado en decimal.',
      'Subtract cost from price. Divide this spread by price for margin or by cost for markup. For a target price, divide cost by the share of revenue left after the target margin.',
    ],
    example: [
      'Una remera de costo 6.000 se vende a 9.000. El recargo es del 50 %, pero el margen es del 33,33 %. Para alcanzar el 40 % de margen, el precio sería 10.000.',
      'A shirt that costs 6,000 sells for 9,000. That is a 50% markup and a 33.33% margin. A 40% target margin gives a price of 10,000.',
    ],
    tip: [
      'Probá el precio al que efectivamente vendés después de los cupones. Si incluís el embalaje en el costo, hacelo de la misma manera para todos los productos.',
      'Enter the price customers actually pay after coupons. If you count packaging as a cost, apply the same rule across all products.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['cost', 'Costo unitario', 'Unit cost', 6000, 'money'],
      ['price', 'Precio de venta actual', 'Current selling price', 9000, 'money'],
      ['target', 'Margen buscado sobre venta', 'Target margin on sales', 40, 'percent'],
    ],
    calculate({ cost, price, target }, en) {
      if (!(cost && price && target < 100))
        return en
          ? 'Use positive cost and price and a margin below 100%.'
          : 'Ingresá costo y precio positivos y un margen menor al 100 %.'
      const goal = (cost * 100) / (100 - target)
      return [
        [en ? 'Price at target margin' : 'Precio para ese margen', goal, 'money'],
        [en ? 'Current margin' : 'Margen actual', ((price - cost) * 100) / price, 'percent'],
        [en ? 'Current markup' : 'Recargo actual', ((price - cost) * 100) / cost, 'percent'],
        [en ? 'Change from current price' : 'Diferencia con tu precio', goal - price, 'money'],
      ]
    },
  }),

  breakEven: calculator({
    slug: ['punto-equilibrio-unidades', 'break-even-units'],
    title: [
      'Punto de equilibrio en unidades y ventas diarias',
      'Break-even units and daily sales calculator',
    ],
    short: ['Punto de equilibrio', 'Break-even point'],
    description: [
      'Calculá las unidades que cubren los costos fijos de tu local. Pasá de una meta mensual a ventas por día abierto con tu precio y costo real.',
      'Find how many units cover your fixed costs. Turn that monthly break-even figure into units per trading day using your own selling price.',
    ],
    how: [
      'Cada venta aporta el precio menos el costo variable. Dividí los gastos fijos por ese aporte y redondeá hacia arriba. El ritmo diario reparte ese mínimo entre los días abiertos.',
      'Each sale contributes price minus variable cost. Divide fixed expenses by that amount and round up to whole units. Divide this minimum by your trading days to get the daily pace.',
    ],
    example: [
      'Si cada caja deja 3.000 y el local cuesta 900.000 al mes, necesitás 300 cajas. En 24 días son 12,5 por día. Podés alternar días de 12 y de 13.',
      'At 3,000 per box after variable costs and 900,000 in fixed costs, you need 300 boxes. Over 24 days that averages 12.5 per day, so you could alternate 12 and 13.',
    ],
    tip: [
      'Para un local con varios productos, armá una canasta representativa. Usá el precio y los costos de esa misma canasta. Revisá la mezcla si cambia el menú.',
      'For a shop with many products, use a representative basket and its matching costs. Revisit the mix when the menu changes.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['fixed', 'Gastos fijos del mes', 'Monthly fixed costs', 900000, 'money'],
      ['price', 'Precio por unidad', 'Price per unit', 5000, 'money'],
      ['cost', 'Costo variable por unidad', 'Variable cost per unit', 2000, 'money'],
      ['days', 'Días abiertos al mes', 'Trading days per month', 24, 'int'],
    ],
    calculate({ fixed, price, cost, days }, en) {
      if (price <= cost)
        return en
          ? 'Each unit must contribute a positive amount toward fixed costs.'
          : 'Cada venta debe dejar un aporte positivo para cubrir los gastos fijos.'
      if (!days) return en ? 'Enter at least one trading day.' : 'Indicá al menos un día abierto.'
      const units = ceilUnits(fixed / (price - cost))
      return [
        [en ? 'Minimum monthly units' : 'Unidades mínimas del mes', units, 'int'],
        [en ? 'Contribution per unit' : 'Aporte por unidad', price - cost, 'money'],
        [en ? 'Revenue from these units' : 'Ventas con esas unidades', units * price, 'money'],
        [en ? 'Average units per day' : 'Unidades diarias en promedio', units / days, 'number'],
      ]
    },
  }),

  reverseDiscount: calculator({
    slug: ['precio-original-dos-descuentos', 'original-price-two-discounts'],
    title: [
      'Precio original con uno o dos descuentos sucesivos',
      'Original price before one or two discounts',
    ],
    short: ['Precio antes de descuentos', 'Original price'],
    description: [
      'Recuperá el precio de lista a partir del total que pagó el cliente. Separá el descuento de temporada del cupón y calculá el ahorro efectivo.',
      'Work back from the amount paid to find the original list price. Separate a seasonal sale from a second coupon and see the effective saving.',
    ],
    how: [
      'Para deshacer el cupón, dividí el importe cobrado por el porcentaje que se pagó en ese paso, expresado como decimal. Repetí la operación para deshacer la primera rebaja.',
      'Reverse the coupon by dividing the amount paid by the fraction of the price retained at that step. Repeat for the first discount to reconstruct the list price.',
    ],
    example: [
      'Un cobro de 7.200 con una rebaja del 20 % y luego un cupón del 10 % viene de una etiqueta de 10.000. Antes del cupón eran 8.000. El ahorro total fue del 28 %.',
      'A final charge of 7,200 after 20% off and a further 10% coupon comes from a 10,000 price tag. Before the coupon the price was 8,000. The combined saving was 28%.',
    ],
    tip: [
      'Si hubo una sola rebaja, dejá el cupón en cero. Para conciliar un pedido, sacá primero el envío si quedó fuera de la promoción.',
      'Enter zero for the coupon if only one discount applied. When reconciling an order, remove any delivery charge excluded from the promotion first.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['paid', 'Precio final cobrado', 'Final price paid', 7200, 'money'],
      ['first', 'Primera rebaja', 'First discount', 20, 'percent'],
      ['coupon', 'Cupón adicional', 'Additional coupon', 10, 'percent'],
    ],
    calculate({ paid, first, coupon }, en) {
      if (!(paid && first < 100 && coupon < 100))
        return en
          ? 'Use a positive final price and discounts below 100% to recover the original price.'
          : 'Para recuperar la etiqueta, el cobro debe ser positivo y cada descuento menor al 100 %.'
      const interim = (paid * 100) / (100 - coupon)
      const initial = (interim * 100) / (100 - first)
      return [
        [en ? 'Original price' : 'Precio de lista', initial, 'money'],
        [en ? 'Price before coupon' : 'Precio antes del cupón', interim, 'money'],
        [en ? 'Total savings' : 'Ahorro total', initial - paid, 'money'],
        [en ? 'Effective discount' : 'Descuento efectivo', ((initial - paid) * 100) / initial, 'percent'],
      ]
    },
  }),

  promoPacks: calculator({
    slug: ['comparar-promociones-2x1-3x2', 'compare-bogo-buy-two-get-one'],
    title: [
      'Calculadora de promociones 2x1 y 3x2 con costos',
      'Compare buy-one and buy-two get-one-free offers',
    ],
    short: ['Promos 2x1 y 3x2', 'Free item promotions'],
    description: [
      'Compará el 2x1 con el 3x2 sobre la misma cantidad de productos. Calculá el cobro y el margen en pesos de cada oferta con unidades sueltas.',
      'Compare two free item promotions for the same basket. See what shoppers pay and how much each deal leaves after costs, including loose items.',
    ],
    how: [
      'Cada par completo regala una unidad en el 2x1. Cada trío regala una en el 3x2. Cobrá las unidades sueltas a precio entero y restá el costo de todas las que entregás.',
      'Each full pair earns one free item in the first offer. Each full trio earns one in the second. Charge full price for leftovers and subtract the cost of every item handed over.',
    ],
    example: [
      'Para siete jabones a 1.000 con costo de 600, en el 2x1 cobrás cuatro y perdés 200. En el 3x2 cobrás cinco y quedan 800 para cubrir otros gastos.',
      'For seven bars priced at 1,000 and costing 600 each, charging for four leaves a loss of 200. Charging for five leaves 800 to cover other expenses.',
    ],
    tip: [
      'Usalo para productos del mismo precio y costo, con promociones sin tope. Si el cliente arma un combo de distintos precios, revisá cuál se bonifica.',
      'Use this for items with the same price and cost, with no limit on free items. For mixed baskets, check which item qualifies for the discount.',
    ],
    service: 'social',
    guide: 'budget',
    fields: [
      ['qty', 'Unidades que se lleva el cliente', 'Items in the basket', 7, 'int'],
      ['price', 'Precio habitual por unidad', 'Usual unit price', 1000, 'money'],
      ['cost', 'Costo por unidad', 'Unit cost', 600, 'money'],
    ],
    calculate({ qty, price, cost }, en) {
      if (!(qty && price))
        return en ? 'Enter a positive item count and price.' : 'Ingresá unidades y precio mayores a cero.'
      const pair = (qty - Math.floor(qty / 2)) * price
      const trio = (qty - Math.floor(qty / 3)) * price
      return [
        [en ? 'Buy one, get one · contribution' : 'Aporte con 2x1', pair - qty * cost, 'money'],
        [en ? 'Buy two, get one · contribution' : 'Aporte con 3x2', trio - qty * cost, 'money'],
        [en ? 'Buy one, get one · revenue' : 'Cobro con 2x1', pair, 'money'],
        [en ? 'Buy two, get one · revenue' : 'Cobro con 3x2', trio, 'money'],
      ]
    },
  }),

  wholesalePrice: calculator({
    slug: ['precio-mayorista-margen-revendedor', 'wholesale-retailer-margin'],
    title: [
      'Precio mayorista con margen para el revendedor',
      'Wholesale price and retailer margin calculator',
    ],
    short: ['Precio mayorista', 'Wholesale price'],
    description: [
      'Calculá un precio mayorista que contemple tu margen y el del comercio. Estimá el precio al público y el aporte de cada caja que vendés.',
      'Set a wholesale price from your target margin and the retailer’s margin. Estimate the final shelf price and your contribution per case.',
    ],
    how: [
      'Dividí tu costo por uno menos tu margen en decimal. Repetí el cálculo con el precio mayorista como costo del revendedor y el margen que busca el local.',
      'Divide your cost by one minus your target margin rate to get wholesale price. Repeat with wholesale price as the retailer’s cost and the store’s target margin.',
    ],
    example: [
      'Con costo de 600 y margen del 25 %, el mayorista queda en 800. Para que la tienda conserve el 20 %, la góndola marca 1.000. Una caja de doce te deja 2.400.',
      'At a cost of 600 and a 25% margin, wholesale is 800. A shop aiming for 20% would charge 1,000. A case of twelve contributes 2,400 to your business.',
    ],
    tip: [
      'Sumá a tu costo la parte del flete que absorbés por caja, dividida por las unidades de la caja. Si el comercio paga el flete, sumalo al costo del comercio al revisar su margen.',
      'Allocate freight that you cover across the units in a case. If the store pays freight, count it as a retailer cost when reviewing its actual margin.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['cost', 'Tu costo por unidad', 'Your unit cost', 600, 'money'],
      ['own', 'Tu margen sobre venta', 'Your sales margin', 25, 'percent'],
      ['retail', 'Margen del revendedor', 'Retailer margin', 20, 'percent'],
      ['count', 'Unidades por caja', 'Units per case', 12, 'int'],
    ],
    calculate({ cost, own, retail, count }, en) {
      if (!(count && cost && own < 100 && retail < 100))
        return en
          ? 'Use a positive cost and case size with both margins below 100%.'
          : 'Usá un costo y una cantidad positivos con ambos márgenes debajo del 100 %.'
      const unit = (cost * 100) / (100 - own)
      return [
        [en ? 'Wholesale unit price' : 'Mayorista por unidad', unit, 'money'],
        [en ? 'Retail price' : 'Precio al público', (unit * 100) / (100 - retail), 'money'],
        [en ? 'Wholesale case price' : 'Precio mayorista por caja', unit * count, 'money'],
        [en ? 'Your contribution per case' : 'Tu aporte por caja', (unit - cost) * count, 'money'],
      ]
    },
  }),

  paymentFee: calculator({
    slug: ['comision-pasarela-cobro-neto', 'payment-fee-net-amount'],
    title: ['Calculadora de comisión de pasarela y cobro neto', 'Payment processing fees and net receipts'],
    short: ['Comisión por cobro', 'Payment fees'],
    description: [
      'Calculá cuánto cobrar para recibir un importe neto después del cargo fijo por operación y la comisión porcentual del medio de pago.',
      'Work out the payment amount that leaves your target receipt after a fixed transaction charge and a percentage processing fee.',
    ],
    how: [
      'Sumá el cargo fijo al importe que querés recibir y dividí por la fracción del cobro que conserva el comercio tras la comisión porcentual.',
      'Add the fixed charge to your target receipt and divide by the share of the payment you keep after the percentage fee.',
    ],
    example: [
      'Para recibir 9.300 con cargo fijo de 200 y comisión del 5 %, el cobro es 10.000. La pasarela retiene 700 en total.',
      'To receive 9,300 after a fixed charge of 200 and a 5% fee, the payment is 10,000. Total processing charges are 700.',
    ],
    tip: [
      'Verificá en tu liquidación si existe un cargo mínimo. Esta cuenta supone un único cobro y una comisión sobre el importe completo.',
      'Check your settlement for a minimum charge. This assumes a single transaction with the percentage applied to its full value.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['net', 'Importe que querés recibir', 'Target receipt', 9300, 'money'],
      ['flat', 'Cargo fijo por transacción', 'Fixed transaction charge', 200, 'money'],
      ['rate', 'Comisión sobre el cobro', 'Processing rate', 5, 'percent'],
    ],
    calculate({ net, flat, rate }, en) {
      if (!(net && rate < 100))
        return en
          ? 'Enter a positive target and a fee below 100%.'
          : 'Ingresá un neto positivo y una comisión menor al 100 %.'
      const gross = ((net + flat) * 100) / (100 - rate)
      return [
        [en ? 'Gross payment' : 'Cobro antes de cargos', gross, 'money'],
        [en ? 'Variable fee' : 'Comisión variable', (gross * rate) / 100, 'money'],
        [en ? 'Fixed charge' : 'Cargo fijo', flat, 'money'],
        [en ? 'Total fees' : 'Cargos totales', gross - net, 'money'],
      ]
    },
  }),

  installments: calculator({
    slug: ['costo-cuotas-sin-interes-comercio', 'merchant-installment-cost'],
    title: [
      'Costo de las cuotas sin interés para el comercio',
      'Cost of interest-free installments for sellers',
    ],
    short: ['Costo de cuotas', 'Installment costs'],
    description: [
      'Compará lo que recibe tu comercio en un pago y en cuotas al mismo precio. Separá la comisión de cobro del costo de financiar la venta.',
      'Compare store receipts for a single payment and installments at the same price. Separate processing fees from the cost of the installment plan.',
    ],
    how: [
      'Aplicá la comisión común y el cargo adicional de cuotas al mismo precio. Restá solo la primera para un pago y ambos cargos para el plan.',
      'Apply the common processing fee and the extra installment charge to the same price. Deduct just the first for a single payment and both fees for the plan.',
    ],
    example: [
      'En una venta de 60.000 en tres cuotas de 20.000, con comisión del 4 % y cargo extra del 10 %, recibís 51.600. En un pago llegarían 57.600.',
      'On a 60,000 sale in three installments of 20,000, a 4% processing fee and a 10% extra charge leave 51,600. A single payment leaves 57,600.',
    ],
    tip: [
      'Usá el adicional que figura para el plan elegido. Cambiar la cantidad de cuotas modifica el importe de cada una. Actualizá también el cargo si cambia el convenio.',
      'Enter the extra charge quoted for the selected plan. Changing the payment count changes the installment amount. Update the fee too if your agreement changes.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['price', 'Precio único de venta', 'Single listed price', 60000, 'money'],
      ['count', 'Cantidad de cuotas', 'Installments', 3, 'int'],
      ['base', 'Comisión común', 'Common processing fee', 4, 'percent'],
      ['extra', 'Cargo extra del plan', 'Extra installment charge', 10, 'percent'],
    ],
    calculate({ price, count, base, extra }, en) {
      if (!(price && count >= 2 && base + extra <= 100))
        return en
          ? 'Use a positive price, at least two payments and combined fees of at most 100%.'
          : 'Ingresá un precio positivo, al menos dos cuotas y cargos que sumen hasta el 100 %.'
      const single = (price * (100 - base)) / 100
      const added = (price * extra) / 100
      return [
        [en ? 'Installment plan receipts' : 'Neto en cuotas', (price * (100 - base - extra)) / 100, 'money'],
        [en ? 'Single payment receipts' : 'Neto en un pago', single, 'money'],
        [en ? 'Extra cost of plan' : 'Costo adicional del plan', added, 'money'],
        [en ? 'Each installment' : 'Importe de cada cuota', price / count, 'money'],
      ]
    },
  }),

  marketplace: calculator({
    slug: ['margen-marketplace-comision-envio', 'marketplace-margin'],
    title: [
      'Margen de venta en marketplace con comisión y envío',
      'Marketplace margin after selling fees and shipping',
    ],
    short: ['Margen en marketplace', 'Marketplace margin'],
    description: [
      'Revisá cuánto deja una publicación después de la comisión, el cargo por unidad y el envío a tu cargo. Calculá el precio que cubre esos costos.',
      'Check how much a marketplace listing contributes after commission, per-item charges and seller-paid shipping. Find the price that covers them.',
    ],
    how: [
      'Descontá del precio la comisión, el costo del producto, el cargo fijo y el envío. Dividí la suma de los costos en pesos por la fracción que queda tras la comisión para hallar el piso.',
      'Subtract commission, product cost, fixed fee and shipping from the price. Divide the sum of the flat costs by the share remaining after commission to find the price floor.',
    ],
    example: [
      'Si vendés a 20.000, la comisión del 15 % se lleva 3.000. Entre producto, cargo y flete sumás 14.000. Quedan 3.000 para cubrir estructura.',
      'At a price of 20,000, a 15% commission takes 3,000. Product, fixed fee and freight total 14,000. That leaves 3,000 for overhead.',
    ],
    tip: [
      'Simulá una unidad por pedido. Si cambia el cargo al pasar de una franja de precio a otra, repetí el cálculo con el cargo de la nueva franja.',
      'Model one item per order. If the fee changes when crossing a price tier, rerun the calculation with the fee for the new tier.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['price', 'Precio publicado', 'Listing price', 20000, 'money'],
      ['cost', 'Costo del producto', 'Product cost', 11000, 'money'],
      ['fee', 'Comisión de venta', 'Selling commission', 15, 'percent'],
      ['fixed', 'Cargo por unidad', 'Per-item charge', 500, 'money'],
      ['shipping', 'Envío a cargo del vendedor', 'Seller-paid shipping', 2500, 'money'],
    ],
    calculate({ price, cost, fee, fixed, shipping }, en) {
      if (!(price && fee < 100))
        return en
          ? 'Use a positive price and a commission below 100%.'
          : 'Usá un precio positivo y una comisión inferior al 100 %.'
      const flat = cost + fixed + shipping
      const commission = (price * fee) / 100
      const left = price - flat - commission
      return [
        [en ? 'Contribution per sale' : 'Aporte por venta', left, 'money'],
        [en ? 'Sales margin' : 'Margen sobre venta', (left * 100) / price, 'percent'],
        [en ? 'Commission amount' : 'Comisión en dinero', commission, 'money'],
        [en ? 'Price to cover costs' : 'Precio para cubrir costos', (flat * 100) / (100 - fee), 'money'],
      ]
    },
  }),

  freeShipping: calculator({
    slug: ['monto-minimo-envio-gratis', 'free-shipping-threshold'],
    title: ['Monto mínimo para ofrecer envío gratis', 'Free shipping threshold calculator'],
    short: ['Envío gratis', 'Free shipping'],
    description: [
      'Estimá cuánto debería crecer el carrito para absorber el envío gratis sin reducir el aporte en pesos del pedido promedio de tu tienda.',
      'Estimate how much a basket needs to grow to cover free shipping while preserving the contribution from your current average order.',
    ],
    how: [
      'Dividí el envío por el margen de los artículos adicionales en decimal. Sumá ese incremento al ticket promedio y compará el umbral con un carrito de prueba.',
      'Divide shipping cost by the margin rate on extra products. Add that increase to average order value and compare the threshold with a sample basket.',
    ],
    example: [
      'Con un ticket de 30.000 y un envío de 4.000, al 40 % de margen necesitás sumar 10.000. A un carrito de 36.000 le faltan 4.000 para llegar.',
      'Starting at 30,000 with shipping of 4,000, a 40% margin requires 10,000 extra. A basket worth 36,000 needs another 4,000 to qualify.',
    ],
    tip: [
      'Tomá como base pedidos donde el comprador pagaba todo el envío. Probá otra zona si el flete sube por distancia o por peso.',
      'Start with orders where customers covered all shipping. Try another zone if shipping rises with distance or weight.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['ticket', 'Ticket promedio sin envío', 'Average order excluding shipping', 30000, 'money'],
      ['shipping', 'Costo del envío', 'Shipping cost', 4000, 'money'],
      ['margin', 'Margen de productos adicionales', 'Margin on extra items', 40, 'percent'],
      ['basket', 'Carrito de prueba', 'Sample basket', 36000, 'money'],
    ],
    calculate({ ticket, shipping, margin, basket }, en) {
      if (!(ticket && margin))
        return en
          ? 'Order value and margin must be positive.'
          : 'El ticket y el margen deben ser mayores a cero.'
      const increase = (shipping * 100) / margin
      const limit = ticket + increase
      return [
        [en ? 'Free shipping threshold' : 'Umbral de envío gratis', limit, 'money'],
        [en ? 'Additional sales required' : 'Venta adicional necesaria', increase, 'money'],
        [en ? 'Basket shortfall' : 'Lo que le falta al carrito', Math.max(0, limit - basket), 'money'],
        [en ? 'Increase over average order' : 'Suba sobre el ticket', (increase * 100) / ticket, 'percent'],
      ]
    },
  }),

  averageOrder: calculator({
    slug: ['ticket-promedio-venta-cruzada', 'average-order-cross-sell'],
    title: ['Ticket promedio y simulador de venta cruzada', 'Average order value and cross-sell calculator'],
    short: ['Ticket promedio', 'Average order value'],
    description: [
      'Calculá tu ticket promedio y simulá qué pasa si parte de tus pedidos agrega un producto complementario. Medí la diferencia mensual en ventas.',
      'Calculate average order value and see how monthly sales could change if a share of orders included an additional complementary product.',
    ],
    how: [
      'Dividí las ventas mensuales por los pedidos. Sumá una unidad adicional en la proporción indicada y volvé a dividir por la misma cantidad de pedidos.',
      'Divide monthly sales by orders. Add one extra item to the selected share of orders and divide by the same order count again.',
    ],
    example: [
      'En 100 compras por 2.000.000, el promedio es 20.000. Si 25 agregan una funda de 4.000, facturarías 100.000 más y el ticket pasaría a 21.000.',
      'Across 100 orders worth 2,000,000, the average is 20,000. If 25 add a 4,000 case, sales rise by 100,000 and average order value reaches 21,000.',
    ],
    tip: [
      'Usá solo ventas de productos. La simulación supone que el complemento se agrega sin reemplazar otro artículo y muestra facturación antes de costos.',
      'Use product sales only. This assumes the extra item does not replace another product and reports revenue before costs.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['sales', 'Ventas de productos del mes', 'Monthly product revenue', 2000000, 'money'],
      ['orders', 'Pedidos completados', 'Completed orders', 100, 'int'],
      ['addon', 'Precio del complemento', 'Add-on price', 4000, 'money'],
      ['share', 'Pedidos que sumarían una unidad', 'Orders adding one unit', 25, 'percent'],
    ],
    calculate({ sales, orders, addon, share }, en) {
      if (!orders)
        return en ? 'Enter at least one completed order.' : 'Ingresá al menos un pedido completado.'
      const extra = (orders * share * addon) / 100
      return [
        [en ? 'Current average order' : 'Ticket actual', sales / orders, 'money'],
        [en ? 'Estimated average order' : 'Ticket estimado', (sales + extra) / orders, 'money'],
        [en ? 'Additional sales' : 'Ventas adicionales', extra, 'money'],
        [en ? 'Estimated monthly sales' : 'Ventas mensuales estimadas', sales + extra, 'money'],
      ]
    },
  }),

  returnCosts: calculator({
    slug: ['costo-devoluciones-ecommerce', 'ecommerce-return-cost'],
    title: ['Calculadora de costo de devoluciones en ecommerce', 'Ecommerce product returns cost calculator'],
    short: ['Costo de devoluciones', 'Cost of returns'],
    description: [
      'Medí la tasa de devolución de tu tienda y el costo por pedido enviado. Incluí el flete de vuelta, la revisión y la pérdida de valor del producto.',
      'Measure your store’s return rate and the cost per shipped order, including return shipping, inspection and loss of resale value.',
    ],
    how: [
      'Sumá el flete de vuelta, la revisión y la pérdida de valor por devolución. Multiplicá por los pedidos devueltos y repartí el costo entre todos los envíos.',
      'Add return freight, inspection and lost value per return. Multiply by returned orders and spread the total across all shipments.',
    ],
    example: [
      'De 200 envíos vuelven 10, un 5 %. Si cada regreso cuesta 4.000, son 40.000 en el período y 200 por pedido enviado.',
      'Of 200 shipments, 10 come back, a 5% rate. At 4,000 per return this costs 40,000 over the period and 200 per shipment.',
    ],
    tip: [
      'Contá una devolución por pedido. Incluí solo el deterioro real del producto. Si se puede revender al mismo precio, cargá cero en pérdida de valor.',
      'Count each returned order once. Include only actual lost product value. Use zero if you can resell it at the original price.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['shipped', 'Pedidos enviados', 'Shipped orders', 200, 'int'],
      ['returned', 'Pedidos devueltos', 'Returned orders', 10, 'int'],
      ['freight', 'Flete por devolución', 'Return shipping per order', 2500, 'money'],
      ['handling', 'Revisión por devolución', 'Handling per return', 500, 'money'],
      ['loss', 'Pérdida de valor promedio', 'Average lost value per return', 1000, 'money'],
    ],
    calculate({ shipped, returned, freight, handling, loss }, en) {
      if (!(shipped && returned <= shipped))
        return en
          ? 'Enter at least one shipment and at most one return per order.'
          : 'Indicá al menos un envío y hasta una devolución por pedido.'
      const unit = freight + handling + loss
      return [
        [en ? 'Cost per shipped order' : 'Costo por pedido enviado', (unit * returned) / shipped, 'money'],
        [en ? 'Return rate' : 'Tasa de devolución', (returned * 100) / shipped, 'percent'],
        [en ? 'Expected cost per return' : 'Costo previsto por devolución', unit, 'money'],
        [en ? 'Total cost of returns' : 'Costo total de devoluciones', unit * returned, 'money'],
      ]
    },
  }),

  inventoryTurns: calculator({
    slug: ['rotacion-inventario-dias', 'inventory-turnover-days'],
    title: ['Calculadora de rotación y días de inventario', 'Inventory turnover and days on hand calculator'],
    short: ['Rotación de inventario', 'Inventory turnover'],
    description: [
      'Calculá la rotación de inventario de tu negocio. Compará los días promedio entre renovaciones con la cobertura que te queda al cierre.',
      'Calculate how often your stock turns over and compare the typical days per turn with the remaining coverage of your closing inventory.',
    ],
    how: [
      'Promediá las existencias iniciales y finales a costo. Dividí el costo de ventas por ese promedio para hallar las vueltas. Dividí el saldo final por el costo diario vendido para estimar la cobertura.',
      'Average opening and closing stock at cost. Divide cost of goods sold by that average to find turnover. Divide closing stock by daily cost of goods sold to estimate remaining coverage.',
    ],
    example: [
      'Un negocio arranca con 80.000 y cierra con 120.000. Si vende mercadería que costó 300.000 en 30 días, rota tres veces. Al cierre quedan 12 días al ritmo observado.',
      'Stock rises from 80,000 to 120,000. Selling goods that cost 300,000 in 30 days gives three turns. At the observed pace, closing stock covers 12 more days.',
    ],
    tip: [
      'Valuá los tres importes al costo. Si recibiste una compra grande el último día, revisá también un período más largo para entender la diferencia.',
      'Value all three amounts at cost. A large shipment on the last day can distort the average, so check a longer period too.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['start', 'Inventario inicial a costo', 'Opening stock at cost', 80000, 'money'],
      ['end', 'Inventario final a costo', 'Closing stock at cost', 120000, 'money'],
      ['sold', 'Costo de la mercadería vendida', 'Cost of goods sold', 300000, 'money'],
      ['days', 'Días del período', 'Days in period', 30, 'int'],
    ],
    calculate({ start, end, sold, days }, en) {
      const mean = (start + end) / 2
      if (!(mean && sold && days))
        return en
          ? 'Enter positive average inventory, cost of goods sold and days to measure days per turn.'
          : 'Para medir días de rotación necesitás inventario promedio, costo de ventas y días positivos.'
      return [
        [en ? 'Inventory turns' : 'Vueltas del inventario', sold / mean, 'ratio'],
        [en ? 'Days per turn' : 'Días por vuelta', (days * mean) / sold, 'number'],
        [en ? 'Closing days of cover' : 'Días cubiertos al cierre', (days * end) / sold, 'number'],
        [en ? 'Average inventory' : 'Inventario promedio', mean, 'money'],
      ]
    },
  }),

  reorderPoint: calculator({
    slug: ['stock-seguridad-punto-pedido', 'safety-stock-reorder-point'],
    title: ['Stock de seguridad y punto de pedido por producto', 'Safety stock and reorder point calculator'],
    short: ['Punto de pedido', 'Reorder point'],
    description: [
        'Calculá el punto de reorden y el stock de seguridad de un producto. Compará la demanda diaria y el plazo habitual con un pico de ventas y una demora.',
      'Find a reorder point and safety stock for supplier delays. Compare normal demand and delivery times with a combined peak scenario.',
    ],
    how: [
      'Multiplicá la demanda diaria media por la demora habitual. Repetí con ambos máximos. La diferencia estima la reserva. La demanda durante la demora máxima da el punto de pedido. Redondeá ambos hacia arriba.',
      'Multiply average daily demand by regular lead time. Repeat with both maximum values. The difference estimates safety stock. Peak demand over the longest wait gives the reorder point. Round both up.',
    ],
    example: [
      'Consumís 10 unidades al día y reponés en cuatro días. Con un pico de 15 y seis días de demora, la reserva es 50. Si tenés 105, estás 15 unidades por encima del umbral de 90.',
      'You use 10 units a day and restock in four days. A peak of 15 and a six-day lead time give a 50-unit buffer. With 105 on hand you are 15 units above the 90-unit threshold.',
    ],
    tip: [
      'Usá la misma unidad de tiempo para ventas y entrega. Es un escenario conservador que supone que los dos máximos coinciden durante toda la espera.',
      'Use the same type of day for sales and delivery. This conservative scenario assumes peak demand holds throughout the longest wait.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['daily', 'Demanda diaria promedio', 'Average daily demand', 10, 'number'],
      ['peak', 'Máximo diario', 'Peak daily demand', 15, 'number'],
      ['delay', 'Demora habitual en días', 'Normal lead time in days', 4, 'number'],
      ['longest', 'Demora máxima en días', 'Maximum lead time in days', 6, 'number'],
      [
        'position',
        'Stock disponible más pedidos en camino',
        'Available stock plus inbound units',
        105,
        'int',
      ],
    ],
    calculate({ daily, peak, delay, longest, position }, en) {
      if (!(daily && delay && peak >= daily && longest >= delay))
        return en
          ? 'Use positive typical values and peaks at least as high as typical values.'
          : 'Usá promedios positivos y máximos iguales o mayores que los valores habituales.'
      const normal = daily * delay
      const limit = ceilUnits(peak * longest)
      return [
        [en ? 'Reorder point in units' : 'Punto de pedido en unidades', limit, 'int'],
        [en ? 'Safety stock in units' : 'Reserva en unidades', ceilUnits(peak * longest - normal), 'int'],
        [en ? 'Typical lead-time demand' : 'Consumo habitual en la espera', normal, 'number'],
        [en ? 'Units above threshold' : 'Unidades sobre el umbral', position - limit, 'int'],
      ]
    },
  }),

  dishPrice: calculator({
    slug: ['food-cost-precio-plato', 'food-cost-menu-price'],
    title: ['Food cost por plato y precio de carta', 'Food cost and menu price calculator'],
    short: ['Food cost por plato', 'Food cost per dish'],
    description: [
      'Calculá cuánto cuesta cada porción de una receta. Compará el food cost actual con tu objetivo y estimá un precio de referencia para la carta.',
      'Calculate ingredient cost per serving, compare your current food cost percentage with your target and estimate a menu price for the dish.',
    ],
    how: [
      'Si tenés el ticket de compra, elegí «Calcular por ingrediente». Multiplicá el precio de cada envase por la cantidad que usás y dividí por su contenido. Sumá esos costos y dividí por los platos servidos. El costo por plato dividido por el precio de carta da la proporción que gastás en ingredientes.',
      'With your receipt handy, choose “Calculate by ingredient”. Multiply each pack price by the amount used and divide by the pack size. Add those costs and divide by the servings. Divide that cost per dish by its menu price to get your food cost ratio.',
    ],
    example: [
      'Para 12 pizzas, una cuenta simplificada incluye 7.200 de harina, 24.000 de mozzarella y 4.800 de salsa. Si el frasco de 500 g cuesta 2.000, usar 1.200 g de salsa cuesta 4.800. El total de 36.000 da 3.000 por pizza. A 8.000, el food cost es 37,5 %. Para un objetivo del 30 %, dividí 3.000 por 0,30 y obtenés 10.000.',
      'A simplified 12-pizza batch uses 7,200 in flour, 24,000 in mozzarella and 4,800 in sauce. At 2,000 per 500 g jar, 1,200 g of sauce costs 4,800. The total of 36,000 means 3,000 per pizza. A menu price of 8,000 gives a 37.5% food cost. Divide 3,000 by 0.30 for a target price of 10,000 at 30%.',
    ],
    tip: [
      'Contá las porciones que realmente salieron de la tanda. El resto del precio todavía debe cubrir personal, alquiler y otros gastos.',
      'Count actual portions from the batch. The balance of the menu price still needs to cover labor, rent and other expenses.',
    ],
    service: 'social',
    guide: 'tables',
    fields: [
      ['batch', 'Ingredientes de la receta completa', 'Total recipe ingredients', 36000, 'money'],
      ['yieldCount', 'Platos que rinde', 'Servings per batch', 12, 'int'],
      ['price', 'Precio de carta por plato', 'Menu price per dish', 8000, 'money'],
      ['target', 'Food cost objetivo', 'Target food cost', 30, 'percent'],
    ],
    calculate({ batch, yieldCount, price, target }, en) {
      if (!(batch && yieldCount && price && target))
        return en
          ? 'Enter positive cost, servings, price and target.'
          : 'Indicá costo, rendimiento, precio y objetivo mayores a cero.'
      const unit = batch / yieldCount
      const goal = (unit * 100) / target
      return [
        [en ? 'Target menu price' : 'Precio de referencia', goal, 'money'],
        [en ? 'Ingredients per dish' : 'Ingredientes por plato', unit, 'money'],
        [en ? 'Current food cost' : 'Food cost actual', (unit * 100) / price, 'percent'],
        [en ? 'Price change per dish' : 'Diferencia por plato', goal - price, 'money'],
      ]
    },
  }),

  cakePrice: calculator({
    slug: ['precio-torta-por-porcion', 'cake-slice-pricing'],
    title: ['Precio de una torta entera y por porción', 'Cake and slice pricing calculator'],
    short: ['Precio de una torta', 'Cake pricing'],
    description: [
        'Calculadora de precios de repostería para una torta o pastel. Sumá ingredientes, decoración, trabajo y caja para cotizar por unidad o por porción.',
      'Quote a custom cake including ingredients, decoration, labor and packaging. Find a whole cake price and price per slice for your chosen margin.',
    ],
    how: [
      'Sumá ingredientes, materiales y horas por valor hora. Dividí el costo por uno menos el margen en decimal y repartí el precio entre las porciones acordadas.',
      'Add ingredients, materials and hours times hourly cost. Divide cost by one minus the margin rate and split the price across the agreed servings.',
    ],
    example: [
      'Ingredientes por 15.000, materiales por 3.000 y tres horas a 6.000 dan un costo de 36.000. Con margen del 25 %, la torta sale 48.000 o 3.000 por cada una de las 16 porciones.',
      'Ingredients of 15,000, extras of 3,000 and three hours at 6,000 cost 36,000. At a 25% margin the cake is 48,000, or 3,000 for each of 16 slices.',
    ],
    tip: [
      'Incluí diseño y limpieza en las horas. Si vas a vender porciones en mostrador, simulá cuántas vas a vender antes de que termine el día.',
      'Include design and cleanup time. For counter sales, try entering how many slices you expect to sell before closing.',
    ],
    service: 'social',
    guide: 'tables',
    fields: [
      ['ingredients', 'Ingredientes de la torta', 'Cake ingredients', 15000, 'money'],
      ['extras', 'Caja, decoración y otros gastos', 'Box, decorations and extras', 3000, 'money'],
      ['hours', 'Horas de trabajo', 'Work hours', 3, 'number'],
      ['rate', 'Costo por hora', 'Hourly cost', 6000, 'money'],
      ['slices', 'Porciones', 'Slices', 16, 'int'],
      ['margin', 'Margen sobre precio final', 'Margin on final price', 25, 'percent'],
    ],
    calculate({ ingredients, extras, hours, rate, slices, margin }, en) {
      if (!(slices && margin < 100))
        return en
          ? 'Use at least one slice and a margin below 100%.'
          : 'Usá al menos una porción y un margen menor al 100 %.'
      const labor = hours * rate
      const cost = ingredients + extras + labor
      const price = (cost * 100) / (100 - margin)
      return [
        [en ? 'Whole cake price' : 'Precio de la torta', price, 'money'],
        [en ? 'Price per slice' : 'Precio por porción', price / slices, 'money'],
        [en ? 'Order cost' : 'Costo del pedido', cost, 'money'],
        [en ? 'Labor included in cost' : 'Trabajo incluido en el costo', labor, 'money'],
      ]
    },
  }),

  kitchenYield: calculator({
    slug: ['merma-rendimiento-cocina', 'kitchen-yield-waste'],
    title: ['Calculadora de merma y rendimiento en cocina', 'Kitchen yield and waste calculator'],
    short: ['Merma en cocina', 'Kitchen yield'],
    description: [
      'Pesá un ingrediente antes y después de cocinarlo. Calculá la merma, el costo por kilo útil y las porciones completas que podés servir.',
      'Weigh an ingredient before and after cooking. Calculate shrinkage, cost per usable kilo and the full portions you can serve from the batch.',
    ],
    how: [
      'Dividí el peso perdido por el peso inicial. Repartí el precio de toda la compra entre los kilos aprovechables y dividí los gramos útiles por el tamaño de la porción.',
      'Divide lost weight by starting weight. Spread the entire purchase cost over usable kilos and divide usable grams by the weight per serving.',
    ],
    example: [
      'De 5 kg comprados por 40.000 quedan 4 kg limpios. La merma es del 20 % y el kilo útil cuesta 10.000. Salen 16 porciones de 250 g a 2.500.',
      'A 5 kg purchase costing 40,000 leaves 4 kg usable. Waste is 20% and usable cost is 10,000 per kg. That makes 16 portions of 250 g at 2,500.',
    ],
    tip: [
      'Pesá sin bandeja ni envase. Esta cuenta sirve cuando se pierde peso al limpiar o cocinar. Para arroz que absorbe agua, medí el rendimiento de la receta completa.',
      'Exclude trays and packaging. This works for trimming or cooking losses. For rice that absorbs water, measure the yield of the full recipe instead.',
    ],
    service: 'social',
    guide: 'tables',
    fields: [
      ['gross', 'Peso inicial en kg', 'Starting weight in kg', 5, 'number'],
      ['usable', 'Peso aprovechable en kg', 'Usable weight in kg', 4, 'number'],
      ['cost', 'Importe de toda la compra', 'Total purchase cost', 40000, 'money'],
      ['portion', 'Gramos útiles por porción', 'Usable grams per portion', 250, 'number'],
    ],
    calculate({ gross, usable, cost, portion }, en) {
      if (!(portion && usable && usable <= gross))
        return en
          ? 'Enter positive weights. Usable weight cannot exceed starting weight.'
          : 'Ingresá pesos positivos. El peso útil no puede superar el inicial.'
      const unit = cost / usable
      return [
        [en ? 'Weight lost' : 'Merma', ((gross - usable) * 100) / gross, 'percent'],
        [en ? 'Cost per usable kg' : 'Costo por kilo útil', unit, 'money'],
        [en ? 'Whole servings' : 'Porciones completas', floorUnits((usable * 1000) / portion), 'int'],
        [en ? 'Cost per serving' : 'Costo por porción', (unit * portion) / 1000, 'money'],
      ]
    },
  }),

  deliveryMargin: calculator({
    slug: ['margen-delivery-app-pedido-directo', 'delivery-app-vs-direct'],
    title: ['Margen de delivery por app y por pedido directo', 'Delivery app versus direct order margin'],
    short: ['Delivery o venta directa', 'Delivery channels'],
    description: [
        'Compará un pedido directo con una venta por Rappi, PedidosYa u otra app. Cargá tu comisión real, el costo de reparto, los ingredientes y el envase.',
      'Compare a restaurant order through a delivery app with a direct order. Include commission, direct delivery costs, ingredients and packaging.',
    ],
    how: [
      'Restá comida y envase en ambos canales. Al pedido de la app restale la comisión y el cargo fijo. Al directo, los gastos de cobro y reparto que absorbés. Compará los aportes por pedido.',
      'Subtract food and packaging for both channels. Deduct commission and the flat fee on the app and the delivery and payment costs you cover on direct orders. Compare contributions.',
    ],
    example: [
      'El mismo combo de 12.000 cuesta 5.000 entre comida y envase. Con una comisión del 25 % deja 4.000 en la app. Con reparto y cobro de 2.000 deja 5.000 directo.',
      'A 12,000 meal costs 5,000 to prepare and pack. After a 25% commission the app leaves 4,000. Direct delivery and payment costs of 2,000 leave 5,000.',
    ],
    tip: [
      'Usá el mismo menú y precio para ambos. Si el cliente paga parte del envío, cargá solo lo que absorbe el restaurante. Revisá por separado cuántos pedidos llegan por cada vía.',
      'Use the same menu and price. If customers pay part of delivery, count only what the restaurant covers. Check order volume for each channel separately.',
    ],
    service: 'web',
    guide: 'delivery',
    fields: [
      ['price', 'Precio del pedido', 'Order price', 12000, 'money'],
      ['food', 'Costo de comida', 'Food cost', 4500, 'money'],
      ['pack', 'Envase y extras por pedido', 'Packaging and extras', 500, 'money'],
      ['commission', 'Comisión de la app', 'App commission', 25, 'percent'],
      ['flat', 'Cargo fijo de la app por pedido', 'App fee per order', 0, 'money'],
      ['direct', 'Reparto y cobro directo', 'Direct delivery and payment fees', 2000, 'money'],
    ],
    calculate({ price, food, pack, commission, flat, direct }, en) {
      if (!price) return en ? 'Enter a positive order price.' : 'Ingresá un precio de pedido positivo.'
      const base = price - food - pack
      const fee = (price * commission) / 100 + flat
      return [
        [en ? 'Direct minus app contribution' : 'Aporte directo menos aporte por app', fee - direct, 'money'],
        [en ? 'App contribution' : 'Aporte por app', base - fee, 'money'],
        [en ? 'Direct contribution' : 'Aporte directo', base - direct, 'money'],
        [en ? 'Direct cost to match app' : 'Costo directo que iguala la app', fee, 'money'],
      ]
    },
  }),

  cateringQuote: calculator({
    slug: ['presupuesto-catering-por-persona', 'catering-quote-per-guest'],
    title: ['Presupuesto de catering por persona y por evento', 'Catering quote per guest and event'],
    short: ['Cotizar catering', 'Catering quote'],
    description: [
      'Armá un presupuesto de catering con menú, personal y traslado. Calculá el precio por invitado y el mínimo de asistentes para cubrir el evento.',
      'Quote catering with food, staff and travel costs. Calculate a per-guest price and the smallest attendance that would cover event costs.',
    ],
    how: [
      'Sumá comida por invitado y gastos fijos del evento. Aplicá el margen sobre venta y dividí entre los asistentes. Para el mínimo, dividí los fijos por lo que deja cada cubierto al descontar la comida.',
      'Add food for all guests and fixed event costs. Apply a sales margin and divide by guest count. For minimum attendance, divide fixed costs by the price per guest less food cost per guest.',
    ],
    example: [
      'Con 50 personas, menú de 6.000 y fijos de 100.000, el costo es 400.000. Al 20 % de margen cotizás 10.000 por persona. A ese precio cubrís gastos con 25 asistentes.',
      'For 50 guests at 6,000 in food each and 100,000 in fixed expenses, cost is 400,000. At 20% margin the price is 10,000 per guest. That covers costs with 25 guests.',
    ],
    tip: [
      'El mínimo supone que podés ajustar la compra de comida al número final y que el costo de personal queda fijo. Actualizalo cuando cambie la dotación.',
      'Minimum attendance assumes food purchases adjust to the final count while staff costs stay fixed. Update the quote whenever staffing changes.',
    ],
    service: 'social',
    guide: 'tables',
    fields: [
      ['guests', 'Invitados previstos', 'Expected guests', 50, 'int'],
      ['menu', 'Costo de menú por persona', 'Food cost per guest', 6000, 'money'],
      ['team', 'Personal del evento', 'Event staff', 75000, 'money'],
      ['travel', 'Traslados, montaje y alquileres', 'Travel, setup and rentals', 25000, 'money'],
      ['margin', 'Margen sobre venta', 'Sales margin', 20, 'percent'],
    ],
    calculate({ guests, menu, team, travel, margin }, en) {
      if (!(guests && margin < 100))
        return en ? 'Enter guests and a margin below 100%.' : 'Ingresá invitados y un margen menor al 100 %.'
      const fixed = team + travel
      const cost = fixed + menu * guests
      const total = (cost * 100) / (100 - margin)
      const unit = total / guests
      return [
        [en ? 'Price per guest' : 'Precio por invitado', unit, 'money'],
        [en ? 'Total quote' : 'Cotización total', total, 'money'],
        [en ? 'Event cost' : 'Costo del evento', cost, 'money'],
        [
          en ? 'Guests to cover costs' : 'Asistentes para cubrir costos',
          fixed ? ceilUnits(fixed / (unit - menu)) : 0,
          'int',
        ],
      ]
    },
  }),

  loyaltyCard: calculator({
    slug: ['tarjeta-fidelidad-cafe-gratis', 'coffee-stamp-card'],
    title: ['Calculadora de tarjeta de fidelidad para cafeterías', 'Coffee shop stamp card cost calculator'],
    short: ['Tarjeta de fidelidad', 'Loyalty card'],
    description: [
      'Probá cuántos sellos pedir antes del café gratis. Calculá el costo de los canjes y cuánto queda por compra paga después de entregar premios.',
      'Test how many stamps to require for a free coffee. Estimate redemption costs and the contribution left per paid visit after rewards.',
    ],
    how: [
      'Multiplicá las tarjetas completas por la proporción que se canjea y por el costo de preparar el premio. Repartí ese gasto entre todas las compras que completaron esas tarjetas.',
      'Multiply completed cards by the redemption rate and the cost to make each reward. Spread this cost over the paid purchases behind those completed cards.',
    ],
    example: [
      'Cien tarjetas de nueve sellos representan 900 compras. Si se canjean 80 premios de costo 900, gastás 72.000. Son 80 por venta paga y quedan 2.020 por café.',
      'A hundred nine-stamp cards represent 900 purchases. Redeeming 80 rewards costing 900 each costs 72,000. That is 80 per paid sale, leaving 2,020 per coffee.',
    ],
    tip: [
      'Registrá por separado los sellos y los premios. El cálculo toma un sello por compra y excluye tarjetas incompletas. Para medir si vuelven más seguido, compará visitas antes y después.',
      'Track stamps and rewards separately. This assumes one stamp per purchase and excludes incomplete cards. Compare visit frequency before and after launch to assess repeat visits.',
    ],
    service: 'social',
    guide: 'tables',
    fields: [
      ['price', 'Precio de la compra paga', 'Price per paid purchase', 3000, 'money'],
      ['cost', 'Costo de cada compra paga', 'Cost per paid purchase', 900, 'money'],
      ['stamps', 'Sellos para completar la tarjeta', 'Stamps to complete a card', 9, 'int'],
      ['cards', 'Tarjetas completas', 'Completed cards', 100, 'int'],
      ['redeem', 'Tarjetas que se canjean', 'Redemption rate', 80, 'percent'],
      ['reward', 'Costo de preparar el premio', 'Cost to make each reward', 900, 'money'],
    ],
    calculate({ price, cost, stamps, cards, redeem, reward }, en) {
      if (!(cards && stamps && price))
        return en
          ? 'Use positive card and stamp counts and a positive selling price.'
          : 'Indicá tarjetas completas, sellos y precio mayores a cero.'
      const expected = (cards * redeem) / 100
      const expense = expected * reward
      const perSale = expense / (stamps * cards)
      return [
        [en ? 'Contribution per paid sale' : 'Aporte por venta paga', price - cost - perSale, 'money'],
        [en ? 'Expected redemptions' : 'Premios esperados', expected, 'number'],
        [en ? 'Total reward cost' : 'Costo de los premios', expense, 'money'],
        [en ? 'Reward cost per paid sale' : 'Costo del premio por venta', perSale, 'money'],
      ]
    },
  }),

  freelanceRate: calculator({
    slug: ['valor-hora-freelance-facturable', 'freelance-hourly-rate'],
    title: [
      'Calculadora de valor hora freelance y por proyecto',
      'Freelance hourly rate and project calculator',
    ],
    short: ['Valor hora freelance', 'Freelance rate'],
    description: [
      'Calculá una tarifa por hora que contemple gastos, reuniones y administración. Estimá el valor de un proyecto con tus horas facturables.',
      'Set an hourly freelance rate that accounts for overhead, meetings and administration. Estimate a project quote using your actual billable hours.',
    ],
    how: [
      'Restá del mes las horas que no podés cobrar. Dividí tu objetivo de remuneración más los gastos por las horas facturables. Multiplicá la tarifa por las horas del encargo.',
      'Deduct time you cannot bill from monthly hours. Divide target pay plus expenses by billable hours and multiply the rate by the hours in the assignment.',
    ],
    example: [
      'Con 160 horas al mes y 40 de tareas internas, tenés 120 para facturar. Si querés cubrir 1.200.000 entre trabajo y gastos, son 10.000 por hora o 180.000 por 18 horas.',
      'With 160 monthly hours and 40 internal hours, you can bill 120. Covering 1,200,000 in pay and expenses takes 10,000 per hour or 180,000 for 18 hours.',
    ],
    tip: [
      'Revisá las horas de los últimos proyectos. Si una reunión ya está incluida en el encargo, contala una sola vez al presupuestar.',
      'Check timesheets from recent jobs. Count client meetings just once if they are already included in the assignment estimate.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['pay', 'Remuneración mensual buscada', 'Monthly pay target', 1000000, 'money'],
      ['expenses', 'Gastos mensuales', 'Monthly expenses', 200000, 'money'],
      ['hours', 'Horas disponibles al mes', 'Monthly hours available', 160, 'number'],
      ['internal', 'Horas no facturables', 'Non-billable hours', 40, 'number'],
      ['job', 'Horas facturables del proyecto', 'Project billable hours', 18, 'number'],
    ],
    calculate({ pay, expenses, hours, internal, job }, en) {
      if (!(hours > internal && job))
        return en
          ? 'Leave some billable hours available and enter a project duration.'
          : 'Dejá horas facturables disponibles e indicá la duración del proyecto.'
      const available = hours - internal
      const rate = (pay + expenses) / available
      return [
        [en ? 'Hourly rate' : 'Tarifa por hora', rate, 'money'],
        [en ? 'Monthly billable hours' : 'Horas facturables al mes', available, 'number'],
        [en ? 'Billable share' : 'Tiempo facturable', (available * 100) / hours, 'percent'],
        [en ? 'Project quote' : 'Valor del proyecto', job * rate, 'money'],
      ]
    },
  }),

  projectCapacity: calculator({
    slug: ['capacidad-equipo-proyectos', 'team-project-capacity'],
    title: ['Capacidad del equipo para proyectos nuevos', 'Team capacity for new projects'],
    short: ['Capacidad del equipo', 'Team capacity'],
    description: [
      'Calculá cuántos proyectos más puede tomar tu equipo en el mes. Descontá reuniones, trabajo ya comprometido y una reserva para imprevistos.',
      'Find how many extra jobs your team can take this month. Allow for meetings, existing commitments and a buffer for unexpected requests.',
    ],
    how: [
      'Multiplicá las horas mensuales por la cantidad de personas. Apartá la reserva y restá las horas comprometidas. Dividí el saldo positivo por las horas de cada proyecto y tomá solo proyectos completos.',
      'Multiply monthly hours by team size. Set aside a buffer and deduct booked hours. Divide any positive balance by hours per project and count whole jobs only.',
    ],
    example: [
      'Tres personas con 120 horas cada una suman 360. Reservás 36 y ya comprometiste 220. Quedan 104 horas, suficientes para dos proyectos de 45 y 14 horas libres.',
      'Three people with 120 hours each give 360. Set aside 36 and subtract 220 already booked. The remaining 104 hours fit two 45-hour jobs with 14 hours left.',
    ],
    tip: [
      'Probalo por especialidad si el trabajo depende de una sola persona. La disponibilidad total puede ocultar que edición ya tiene el mes completo.',
      'Run it by role when work depends on one specialist. Spare hours across the team can hide a fully booked editor.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['staff', 'Personas del equipo', 'Team members', 3, 'int'],
      ['hours', 'Horas mensuales por persona', 'Monthly hours per person', 120, 'number'],
      ['booked', 'Horas de trabajo y reuniones asignadas', 'Total booked work and meetings', 220, 'number'],
      ['buffer', 'Reserva de tiempo', 'Time buffer', 10, 'percent'],
      ['job', 'Horas de equipo por proyecto nuevo', 'Team hours per new project', 45, 'number'],
    ],
    calculate({ staff, hours, booked, buffer, job }, en) {
      if (!(staff && hours && job))
        return en
          ? 'Use positive team size, hours and project duration.'
          : 'Ingresá personas, horas y duración por proyecto mayores a cero.'
      const balance = (staff * hours * (100 - buffer)) / 100 - booked
      const free = Math.max(0, balance)
      const count = floorUnits(free / job)
      return [
        [en ? 'Whole new projects' : 'Proyectos nuevos completos', count, 'int'],
        [en ? 'Unassigned hours' : 'Horas disponibles para asignar', free, 'number'],
        [
          en ? 'Hours after assigning projects' : 'Horas luego de asignarlos',
          Math.max(0, free - count * job),
          'number',
        ],
        [en ? 'Hours over capacity' : 'Horas de sobrecarga', Math.max(0, -balance), 'number'],
      ]
    },
  }),

  salesTarget: calculator({
    slug: ['meta-ventas-diaria-vendedor', 'daily-sales-target'],
    title: ['Meta de ventas diaria por vendedor', 'Daily sales target per salesperson'],
    short: ['Meta por vendedor', 'Sales targets'],
    description: [
      'Repartí lo que falta para la meta entre los vendedores y los días hábiles que quedan. Convertí el importe pendiente en operaciones necesarias.',
      'Split the remaining sales target across your team and trading days left. Translate the revenue gap into orders at your average transaction size.',
    ],
    how: [
      'Restá las ventas confirmadas del objetivo. Repartí el faltante por igual entre los vendedores y los días restantes. Para estimar operaciones totales, dividí el saldo por el ticket y redondeá hacia arriba.',
      'Subtract confirmed sales from the target. Split the gap evenly across sellers and remaining days. Divide the shortfall by the average ticket and round up to estimate total orders.',
    ],
    example: [
      'Faltan 600.000 para llegar a 2.000.000. Con tres vendedores y cinco días, cada uno necesita 40.000 diarios. A un ticket de 20.000, son 30 operaciones para todo el equipo.',
      'The gap to a 2,000,000 target is 600,000. With three sellers and five days, each needs 40,000 daily. At 20,000 per ticket the team needs 30 orders in total.',
    ],
    tip: [
      'Si los turnos tienen distinta duración, hacé una cuenta por grupo. La cantidad de operaciones usa el ticket promedio y puede cambiar con la mezcla de productos.',
      'For shifts of different lengths, run separate calculations by group. The order count assumes an average ticket and can change with the product mix.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['goal', 'Objetivo del equipo', 'Team sales target', 2000000, 'money'],
      ['sold', 'Ventas confirmadas', 'Confirmed sales', 1400000, 'money'],
      ['sellers', 'Vendedores activos', 'Active sellers', 3, 'int'],
      ['days', 'Días de venta que quedan', 'Trading days left', 5, 'int'],
      ['ticket', 'Ticket promedio', 'Average order value', 20000, 'money'],
    ],
    calculate({ goal, sold, sellers, days, ticket }, en) {
      if (!(goal && sellers && days && ticket))
        return en
          ? 'Use a positive target, seller count, days left and order value.'
          : 'Ingresá objetivo, vendedores, días y ticket mayores a cero.'
      const gap = Math.max(0, goal - sold)
      return [
        [en ? 'Daily target per seller' : 'Meta diaria por vendedor', gap / sellers / days, 'money'],
        [en ? 'Target achieved' : 'Cumplimiento actual', (sold * 100) / goal, 'percent'],
        [en ? 'Team shortfall' : 'Faltante del equipo', gap, 'money'],
        [en ? 'Remaining team orders' : 'Operaciones pendientes del equipo', ceilUnits(gap / ticket), 'int'],
      ]
    },
  }),

  quoteFunnel: calculator({
    slug: ['tasa-cierre-cotizaciones', 'quote-win-rate'],
    title: ['Tasa de cierre de cotizaciones y presupuestos', 'Quote win rate and open proposals'],
    short: ['Cierre de cotizaciones', 'Quote win rate'],
    description: [
      'Separá los presupuestos ganados, perdidos y abiertos. Calculá el cierre sobre cotizaciones resueltas y estimá qué representan las pendientes.',
      'Separate won, lost and open proposals. Measure win rate on decided quotes and estimate the remaining opportunities using that rate.',
    ],
    how: [
      'Dividí las cotizaciones aceptadas por las que ya tienen respuesta final. Aplicá esa tasa a las abiertas para simular cuántas podrían aceptarse. Multiplicá por el valor medio pendiente.',
      'Divide won quotes by all final decisions. Apply that rate to open quotes to estimate potential wins and multiply by their average quoted value.',
    ],
    example: [
      'De 50 presupuestos, 12 se aceptaron y 28 se rechazaron. El cierre sobre 40 decisiones es del 30 %. Si se repite en los diez pendientes, serían tres ventas por 450.000 en total.',
      'Of 50 quotes, 12 were accepted and 28 declined. The win rate across 40 decisions is 30%. Applied to ten pending quotes, that suggests three wins worth 450,000 in total.',
    ],
    tip: [
      'Contá solo la última versión de cada propuesta. Separá proyectos grandes y chicos cuando sus ciclos sean distintos. Confirmá las ventas antes de sumarlas a tu facturación.',
      'Count only the latest version of each quote. Separate large and small deals when their cycles differ. Treat the estimate as a scenario until buyers confirm.',
    ],
    service: 'web',
    guide: 'budget',
    fields: [
      ['sent', 'Cotizaciones enviadas', 'Quotes sent', 50, 'int'],
      ['won', 'Aceptadas', 'Accepted', 12, 'int'],
      ['lost', 'Rechazadas o vencidas', 'Declined or expired', 28, 'int'],
      ['ticket', 'Importe medio de las abiertas', 'Average value of open quotes', 150000, 'money'],
    ],
    calculate({ sent, won, lost, ticket }, en) {
      const decided = won + lost
      if (!(decided && decided <= sent))
        return en
          ? 'Enter at least one decision. Decided quotes cannot exceed quotes sent.'
          : 'Necesitás al menos una decisión. Las cotizaciones resueltas no pueden superar las enviadas.'
      const open = sent - decided
      const expected = (open * won) / decided
      return [
        [en ? 'Win rate on decisions' : 'Tasa sobre decisiones', (won * 100) / decided, 'percent'],
        [en ? 'Open proposals' : 'Propuestas abiertas', open, 'int'],
        [en ? 'Estimated additional wins' : 'Aceptaciones adicionales estimadas', expected, 'number'],
        [en ? 'Potential additional sales' : 'Ventas potenciales adicionales', expected * ticket, 'money'],
      ]
    },
  }),

  hotelRates: calculator({
    slug: ['tarifa-media-hotel-adr-revpar', 'hotel-adr-revpar'],
    title: ['Calculadora hotelera de ADR, RevPAR y ocupación', 'Hotel ADR, RevPAR and occupancy calculator'],
    short: ['ADR y RevPAR', 'ADR and RevPAR'],
    description: [
      'Calculá la tarifa media por noche vendida y el ingreso por habitación disponible. Ajustá la capacidad del hotel por las noches bloqueadas.',
      'Calculate the average rate per sold room night and revenue per available room. Adjust hotel capacity for nights blocked for maintenance.',
    ],
    how: [
      'Multiplicá las habitaciones por las noches del período y restá las noches de habitación fuera de servicio. Para el ADR dividí los ingresos de alojamiento por las noches vendidas. Para el RevPAR, dividilos por las disponibles.',
      'Multiply rooms by nights and deduct room nights out of service. Divide room revenue by sold room nights for ADR or by available room nights for RevPAR.',
    ],
    example: [
      'Diez habitaciones durante 30 noches dan 300 noches posibles. Con 20 bloqueadas y 210 vendidas, la ocupación es del 75 %. Con ingresos de 10.500.000, el ADR es 50.000 y el RevPAR 37.500.',
      'Ten rooms over 30 nights give 300 room nights. With 20 blocked and 210 sold, occupancy is 75%. Room revenue of 10,500,000 gives ADR of 50,000 and RevPAR of 37,500.',
    ],
    tip: [
      'Una habitación cerrada tres noches suma tres bloqueos. Separá desayuno, excursiones y otros servicios de los ingresos por alojamiento para comparar períodos.',
      'One room closed for three nights counts as three blocked room nights. Separate breakfast, tours and extras from room revenue when comparing periods.',
    ],
    service: 'web',
    guide: 'maps',
    fields: [
      ['rooms', 'Habitaciones del hotel', 'Hotel rooms', 10, 'int'],
      ['days', 'Noches del período', 'Nights in period', 30, 'int'],
      ['blocked', 'Noches de habitación fuera de servicio', 'Room nights out of service', 20, 'int'],
      ['sold', 'Noches de habitación vendidas', 'Sold room nights', 210, 'int'],
      ['revenue', 'Ingresos solo por alojamiento', 'Room revenue only', 10500000, 'money'],
    ],
    calculate({ rooms, days, blocked, sold, revenue }, en) {
      const available = rooms * days - blocked
      if (!(sold && sold <= available))
        return en
          ? 'To calculate ADR, enter at least one sold room night within available capacity.'
          : 'Para calcular el ADR, ingresá al menos una noche vendida sin superar la capacidad disponible.'
      return [
        [en ? 'RevPAR per available room' : 'RevPAR por noche disponible', revenue / available, 'money'],
        [en ? 'ADR per sold room' : 'ADR por noche vendida', revenue / sold, 'money'],
        [en ? 'Occupancy' : 'Ocupación', (sold * 100) / available, 'percent'],
        [en ? 'Available room nights' : 'Noches de habitación disponibles', available, 'int'],
      ]
    },
  }),
}
