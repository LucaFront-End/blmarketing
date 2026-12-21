import React, { useState } from 'react'
import { Calculator } from './LocalNumbers.jsx'
import { calendarBackwards, casesNeeded, dispatch } from './areaMath.js'
import { Icon } from '../components/Icon.jsx'

function Packs({ en, picnic }) {
  const t = (es, english) => en ? english : es
  const fields = picnic ? [
    { label: t('Personas', 'Guests'), initial: 7, min: 1 },
    { label: t('Porciones por combo', 'Servings per combo'), initial: 3, min: 1 },
    { label: t('Porciones por persona', 'Servings per guest'), initial: 1, min: 1 },
  ] : [
    { label: t('Unidades que necesitás', 'Units needed'), initial: 45, min: 1 },
    { label: t('Unidades por bulto', 'Units per case'), initial: 12, min: 1 },
    { label: t('Mínimo de bultos', 'Minimum cases'), initial: 5, min: 1 },
  ]
  return <Calculator en={en} fields={fields} title={picnic ? t('Pedido para llevar', 'Picnic order') : t('Compra por bulto', 'Wholesale order')}
    calculate={(quantity, size, factor) => {
      const result = casesNeeded(picnic ? quantity * factor : quantity, size, picnic ? 1 : factor)
      if (!result) return { error: 0, detail: t('Revisá la cantidad.', 'Check your quantity.') }
      const { count, total, extra } = result
      const caption = picnic ? t('combos para retirar', 'combos to collect') : t('bultos para pedir', 'cases to order')
      return {
        total: count,
        caption: count === 1 ? picnic ? t('combo para retirar', 'combo to collect') : t('bulto para pedir', 'case to order') : caption,
        fill: (total - extra) / total,
        detail: picnic
          ? t(`El pedido incluye ${total} porciones. Quedan ${extra} de más. Confirmá la hora y el punto de retiro en Olivos antes de pagar.`,
            `Your order includes ${total} servings with ${extra} to spare. Confirm the collection time and place in Olivos before paying.`)
          : t(`Recibís ${total} unidades, ${extra} más de las que pediste. ` + (count > Math.ceil(quantity / size) ? 'El mínimo del distribuidor define la compra.' : 'El pedido ya cubre el mínimo del distribuidor.'),
            `You receive ${total} units, ${extra} more than requested. ` + (count > Math.ceil(quantity / size) ? 'The wholesale minimum sets your order size.' : 'Your order meets the wholesale minimum.')),
      }
    }} />
}

function Capacity({ en }) {
  const t = (es, english) => en ? english : es
  return <Calculator en={en} title={t('Capacidad de despacho', 'Dispatch capacity')} fields={[
    { label: t('Pedidos totales', 'Total orders'), initial: 210, min: 1 },
    { label: t('Días de despacho', 'Dispatch days'), initial: 5, min: 1 },
    { label: t('Franjas por día', 'Slots per day'), initial: 2, min: 1 },
    { label: t('Cupo por franja', 'Orders per slot'), initial: 18, min: 1 },
  ]} calculate={(...values) => {
    const result = dispatch(...values)
    if (!result) return { error: 1, detail: t('Revisá la capacidad.', 'Check your capacity.') }
    const { capacity, needed, available } = result
    return {
      total: Math.abs(available),
      caption: available < 0 ? t('sin cupo', 'over capacity') : t('lugares libres', 'slots left'),
      detail: t(`Podés despachar ${capacity} pedidos. Con una distribución pareja necesitás capacidad para ${needed} por franja. Revisá los picos antes de ofrecer entrega en el día.`,
        `You can dispatch ${capacity} orders. Evenly distributed, these orders need room for ${needed} per slot. Check peak times before promising same-day delivery.`),
      fill: Math.min(1, values[0] / capacity),
    }
  }} />
}

function GiftCalendar({ en }) {
  const [date, setDate] = useState('')
  const [prep, prepare] = useState('5')
  const [run, promote] = useState('10')
  const dates = calendarBackwards(date, +prep, +run)
  const t = (es, english) => en ? english : es
  const names = en ? ['Start taking orders', 'Order cutoff', 'Last collection day'] : ['Abrir los pedidos', 'Cerrar encargos', 'Último día de retiro']
  const format = (d) => new Intl.DateTimeFormat(en ? 'en-GB' : 'es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d))
  return <div className="nt-tool">
    <div className="nt-size">
      <label>{t('Días para preparar el regalo', 'Days to prepare the gift')}<input type="number" min="1" max="365" value={prep} onChange={e => prepare(e.target.value)} /></label>
      <label>{t('Días de campaña', 'Campaign days')}<input type="number" min="1" max="365" value={run} onChange={e => promote(e.target.value)} /></label>
      <label>{t('Último día de retiro', 'Last collection day')}<input type="date" min="2000-01-01" value={date} onChange={e => setDate(e.target.value)} /></label>
    </div>
    <div aria-live="polite" aria-atomic="true">
      {dates ? <ol className="nt-shots">{dates.map((day,i) => <li key={day}><b>{names[i]}</b><time dateTime={day}>{format(day)}</time></li>)}</ol>
        : <p>{date ? t('Usá una fecha desde el año 2000 y entre 1 y 365 días enteros por etapa.', 'Use a date from 2000 onwards and 1–365 whole days per stage.') : t('Elegí la fecha límite de retiro para calcular cuándo empezar.', 'Choose a collection deadline to see when to start.')}</p>}
    </div>
    <small>{t('Se cuentan días corridos. Adelantá los plazos que coincidan con días en que tu local cierra.', 'Dates include weekends. Move deadlines forward if the shop will be closed.')}</small>
  </div>
}

function Choices({ name, labels, value, onChange }) {
  return <div className="nt-options" role="group" aria-label={name}>
    <b>{name}</b>
    {labels.map((text, index) => <button key={text} type="button" aria-pressed={index === value} onClick={() => onChange(index)}>{text}</button>)}
  </div>
}

function BriefBuilder({ en, id }) {
  const [a, first] = useState(0)
  const [b, second] = useState(0)
  const [c, third] = useState(0)
  const [field, update] = useState('')
  const t = (es, english) => en ? english : es
  let options, message, input, steps, recipient
  if (id === 'donTorcuato') {
    const types = t(['Service', 'Neumáticos', 'Alineación'], ['Service', 'Tyres', 'Alignment'])
    options = [[t('Trabajo', 'Job'), types], [t('Plazo', 'When'), t(['Hoy', 'Esta semana', 'Sin apuro'], ['Today', 'This week', 'Flexible'])]]
    input = <label>{t('Marca y modelo', 'Make and model')}<input type="text" maxLength={60} autoComplete="off" placeholder="Ford Ka 2019" value={field} onChange={e => update(e.target.value)} /></label>
    const detail = t(['Tengo el kilometraje a mano.', 'Puedo pasarles la medida de la cubierta.', '¿Incluye el control previo?'], ['I have the mileage handy.', 'I can send the tyre size.', 'Is a preliminary check included?'])[a]
    message = t(`Hola, quería cotizar ${types[a].toLowerCase()} para ${field.trim() || 'mi auto'} en Don Torcuato. ¿Qué turnos tienen ${['hoy','esta semana','más adelante'][b]}? ${detail}`,
      `Hi, could you quote for ${types[a].toLowerCase()} for ${field.trim() || 'my car'} in Don Torcuato? Do you have an opening ${['today','this week','in the coming weeks'][b]}? ${detail}`)
  } else if (id === 'benavidez') {
    const types = t(['Cumpleaños', 'Casamiento', 'Evento de empresa'], ['Birthday', 'Wedding', 'Company event'])
    options = [[t('Evento', 'Occasion'), types]]
    input = <>
      <label>{t('Invitados', 'Guests')}<input type="number" min="1" max="10000" value={b || ''} placeholder="80" onChange={e => second(e.target.value)} /></label>
      <label>{t('Fecha tentativa', 'Proposed date')}<input type="date" value={field} onChange={e => update(e.target.value)} /></label>
    </>
    const day = field && !en ? field.split('-').reverse().join('/') : field
    const extra = t(['¿Se puede llevar torta?', '¿Hay alternativa cubierta para la ceremonia?', '¿Incluye sonido y proyector?'], ['May we bring a cake?', 'Is there an indoor option for the ceremony?', 'Are sound and projection included?'])[a]
    message = b && (!Number.isInteger(+b) || +b < 1 || +b > 10000) ? t('Revisá la cantidad de invitados.', 'Check the guest count.') :
      t(`Estoy organizando un ${types[a].toLowerCase()} en Benavídez${b ? ' para ' + b + ' personas' : ''}${day ? ' el ' + day : ', con fecha a definir'}. ¿Me pasan disponibilidad y presupuesto? ${extra}`,
      `I’m planning a ${types[a].toLowerCase()} in Benavídez${b ? ' for ' + b + ' people' : ''}${day ? ' on ' + day : ' with flexible dates'}. Could you share availability and a quote? ${extra}`)
  } else if (id === 'florida') {
    const topics = t(['Facturación', 'Contrato de alquiler', 'Apertura de un local'], ['Invoicing', 'Lease agreements', 'Opening a shop'])
    recipient = t(['Equipo contable', 'Equipo legal', 'Coordinación inicial con ambos equipos'], ['Accounting team', 'Legal team', 'Joint introductory meeting'])[a]
    options = [[t('Tema', 'Topic'), topics], [t('Encuentro', 'Meeting'), t(['En el estudio', 'Videollamada'], ['In person', 'Video call'])]]
    message = t(`Me gustaría pedir una primera reunión sobre ${topics[a].toLowerCase()} ${b ? 'por videollamada' : 'en el estudio de Florida, Vicente López'}. ¿Con quién la coordino y cómo trabajan los honorarios?`,
      `I’d like to arrange a first meeting about ${topics[a].toLowerCase()} ${b ? 'by video call' : 'at your Florida office in Vicente López'}. Who can schedule it and how do fees work?`)
  } else if (id === 'acassuso') {
    const types = t(['Departamento', 'Casa', 'PH'], ['Apartment', 'House', 'Shared-lot home'])
    options = [[t('Propiedad', 'Property'), types], [t('Ambientes', 'Rooms'), ['2','3','4+']], [t('Prioridad', 'Priority'), t(['Cerca de la estación', 'Luz natural', 'Espacio exterior'], ['Near the station', 'Daylight', 'Outdoor space'])]]
    const query = t(['¿Cuánto lleva ir caminando a la estación?', '¿Podemos ir a la hora en que entra el sol?', '¿Se puede recorrer el patio o el balcón?'], ['How far is the walk to the station?', 'Can we visit when the sun comes in?', 'Can we see the patio or balcony?'])[c]
    message = t(`Busco ${['un departamento','una casa','un PH'][a]} de ${['2','3','4 o más'][b]} ambientes en Acassuso. Me gustaría coordinar una visita. ${query}`, `I’d like to visit a property in Acassuso. I’m looking for ${['an apartment','a house','a shared-lot home'][a]} with ${['2','3','4 or more'][b]} rooms. ${query}`)
  } else if (id === 'garin') {
    options = [[t('Producto', 'Product'), t(['Repuestos', 'Envases', 'Insumos'], ['Spare parts', 'Packaging', 'Supplies'])], [t('Presentación', 'Sales unit'), t(['Unidad', 'Lote'], ['Individual', 'Batch'])]]
    steps = [
      t(['Foto de la pieza, código y modelos compatibles.', 'Capacidad, material y tipo de cierre con foto del envase abierto.', 'Medida, rendimiento y forma de almacenamiento indicada por el fabricante.'], ['Photograph, part number and compatible models.', 'Capacity, material and closure with a photo of the open container.', 'Dimensions, yield and manufacturer’s storage instructions.'])[a],
      b ? t('Unidades por lote, mínimo de compra y plazo para reponer.', 'Units per batch, minimum order and replenishment lead time.') : t('Precio unitario, stock disponible y fecha de reposición.', 'Unit price, available stock and restock date.'),
      t('Indicá si se retira en Garín o se despacha a planta. Pedí destino y fecha requerida para cotizar.', 'Indicate pickup in Garín or delivery to the plant. Ask for a destination and deadline before quoting.'),
    ]
  } else {
    options = [[t('Cuándo', 'When'), t(['Entre semana', 'Fin de semana'], ['Weekday', 'Weekend'])], [t('Clima', 'Weather'), t(['Sol', 'Lluvia'], ['Sunny', 'Rainy'])], [t('Merienda', 'Afternoon break'), t(['Café al paso', 'Para compartir'], ['Takeaway coffee', 'Sharing a table'])]]
    steps = [
      a ? t('0–3 s · Abrí con la caminata por la calle Mendoza y terminá el plano en la entrada.', '0–3 s · Follow the walk along Mendoza Street up to the café entrance.') : t('0–3 s · Mostrá el cartel con el horario de hoy. Entrá al café desde la vereda.', '0–3 s · Show today’s opening hours. Walk into the café from the pavement.'),
      b ? t('3–8 s · Enfocá las gotas en el vidrio y pasá el foco a la mesa bajo techo.', '3–8 s · Shift focus from raindrops on the glass to the indoor table.') : t('3–8 s · Seguí la sombra de la taza hasta el primer plano de la espuma.', '3–8 s · Follow the cup’s shadow into a close-up of the foam.'),
      c ? t('8–15 s · Dos tenedores cortan la misma porción. Cerrá con el menú y la ubicación.', '8–15 s · Two forks cut into the same slice. Close with the menu and location.') : t('8–15 s · Entregá el vaso en la barra. Cerrá con la dirección para retirar.', '8–15 s · Hand the cup over at the counter. End with the pickup address.'),
    ]
  }
  return <div className="nt-tool">
    {options.map(([name, labels],i) => <Choices key={i} name={name} labels={labels} value={[a,b,c][i]} onChange={[first,second,third][i]} />)}
    {input && <div className="nt-size">{input}</div>}
    {steps ? <ol className="nt-shots" aria-live="polite" aria-atomic="true">{steps.map((s,i) => <li key={i}><b>0{i+1}</b>{s}</li>)}</ol>
      : <div className="nt-reply" role="status" aria-atomic="true"><Icon name="chat" /><div>{recipient && <strong>{recipient}</strong>}<p>{message}</p></div></div>}
  </div>
}

export const activities = {
  joseCPaz: Packs,
  olivos: ({ en }) => <Packs en={en} picnic />,
  generalPacheco: Capacity,
  villaBallester: GiftCalendar,
  donTorcuato: BriefBuilder, benavidez: BriefBuilder, florida: BriefBuilder,
  acassuso: BriefBuilder, garin: BriefBuilder, maschwitz: BriefBuilder,
}
