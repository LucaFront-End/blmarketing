import React, { useEffect, useState } from 'react'
import { adDistricts } from './adDistricts.js'
import { href } from './routes.js'

export function adExample(area, intent, channel, en) {
  const origin = en ? `Hi, I saw your ${channel} ad. ` : `Hola, vi el anuncio en ${channel}. `
  const options = {
    table: [
      `¿Tienen mesa para cuatro este sábado a las 20 en ${area}?`,
      `Can I book a table for four in ${area} this Saturday at 8 pm?`,
      'Al cierre del turno, contá los grupos que asistieron.',
      'After the shift, count the parties that actually arrived.',
    ],
    pickup: [
      `¿Puedo retirar el combinado de 24 piezas hoy a las 20 en ${area}? ¿Me pasan la dirección?`,
      `Can I pick up the 24-piece box in ${area} at 8 pm today? What’s the address?`,
      'Cruzá el número de pedido con los retiros de esa sucursal.',
      'Match the order number to a completed pickup at that branch.',
    ],
    delivery: [
      `¿Hacen envíos a ${area}? Quiero pedir el combinado de 24 piezas. ¿Cuánto tarda y cuánto sale el envío?`,
      `Do you deliver to ${area}? I’d like the 24-piece box. What’s the delivery fee and how long will it take?`,
      'Separá los pedidos entregados de las consultas fuera del radio de reparto.',
      'Separate completed deliveries from enquiries outside the delivery area.',
    ],
  }
  const choice = options[intent]
  return { text: origin + choice[+en], outcome: choice[2 + Number(en)] }
}

function CopyMessage({ text, en }) {
  const [feedback, setFeedback] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setFeedback(en ? 'Copied' : 'Copiado')
    } catch {
      setFeedback(en ? 'Select and copy the message above.' : 'Seleccioná y copiá el texto de arriba.')
    }
  }
  return (
    <div className="bl-wa-copy">
      <button type="button" onClick={copy}>{en ? 'Copy message' : 'Copiar mensaje'}</button>
      <span role="status">{feedback}</span>
    </div>
  )
}

export function AdMessage({ en }) {
  const [area, setArea] = useState('Pilar')
  useEffect(() => {
    const chooseLocalExample = () => {
      if (window.location.hash === '#anuncio-whatsapp-san-miguel') setArea('San Miguel')
    }
    chooseLocalExample()
    window.addEventListener('hashchange', chooseLocalExample)
    return () => window.removeEventListener('hashchange', chooseLocalExample)
  }, [])
  const [intent, setIntent] = useState('table')
  const [channel, setChannel] = useState('Instagram')
  const { anchor, total, chat, booking } = adDistricts.find(d => d.name === area)
  const { text, outcome } = adExample(area, intent, channel, en)
  const t = (es, english) => en ? english : es
  return (
    <div className="bl-wa-example" id="anuncio-whatsapp" role="group" aria-labelledby="anuncio-whatsapp-san-miguel">
      <h3 id="anuncio-whatsapp-san-miguel">{t('Del anuncio a WhatsApp en Zona Norte', 'From ad to WhatsApp in northern Buenos Aires')}</h3>
      <p>{t('Armá el mensaje que verá el cliente al abrir el chat. Adaptá el ejemplo a tu local antes de publicarlo.', 'Draft the message customers see when they open the chat. Adapt this example to your restaurant before launch.')}</p>
      <div className="bl-wa-fields">
        <label>{t('Partido', 'District')}
          <select value={area} onChange={event => setArea(event.target.value)}>
            {adDistricts.map(d => <option key={d.name}>{d.name}</option>)}
          </select>
        </label>
        <label>{t('Anuncio en', 'Ad on')}
          <select value={channel} onChange={event => setChannel(event.target.value)}>
            <option>Instagram</option><option>Facebook</option>
          </select>
        </label>
        <label>{t('Objetivo', 'Goal')}
          <select value={intent} onChange={event => setIntent(event.target.value)}>
            <option value="table">{t('Reservar mesa', 'Book a table')}</option>
            <option value="pickup">{t('Retirar', 'Pick up')}</option>
            <option value="delivery">{t('Pedir envío', 'Delivery')}</option>
          </select>
        </label>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="bl-wa-text" dir="auto">{text}</p>
        <p>{outcome}</p>
      </div>
      <CopyMessage key={text} text={text} en={en} />
      <aside>
        <a href={href('observatory', en) + anchor}>{t(`Observatorio BL · ${area} · 22/12/2026`, `BL Observatory · ${area} · 22 Dec 2026`)}</a>
        <p>{t(
          `En ${chat} de las ${total} páginas de restaurantes que revisamos en el partido encontramos WhatsApp. ${booking ? 'En ' + booking + ' de esas ' + chat : 'En ninguna de esas ' + chat} el botón o el mensaje inicial mencionaba la reserva de mesa.`,
          `We found WhatsApp on ${chat} of the ${total} restaurant pages we reviewed in this district. The button or opening message mentioned table bookings on ${booking} of those ${chat} pages.`
        )}</p>
      </aside>
    </div>
  )
}
