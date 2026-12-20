export const generators = {
  waLink: {
    slug: ['generador-link-whatsapp', 'whatsapp-link-generator'],
    title: ['Generador de links de WhatsApp con mensaje', 'WhatsApp link generator with a preset message'],
    short: ['Link de WhatsApp', 'WhatsApp link'],
    description: [
      'Creá tu enlace wa.me para Argentina, México y otros países. Sumá un mensaje de consulta y copiá el link para tu bio, web o anuncio.',
      'Build a wa.me link for Argentina, Mexico or another country. Add a message and copy the link for your Instagram bio, site or ad.',
    ],
    service: 'meta',
    guide: 'tables',
    how: [
      'Elegí el país e ingresá el celular con código de área. Para WhatsApp agregamos el 9 de Argentina o el 1 de México una sola vez. El mensaje queda listo para que la persona lo edite antes de enviarlo.',
      'Pick the country and enter the mobile number with its area code. We include Argentina’s 9 or Mexico’s 1 once for WhatsApp. People can edit the suggested message before sending it.',
    ],
    example: [
      'Si tenés un restaurante, probá “Hola, vi el menú de mediodía en Instagram. ¿Tienen mesa para dos?”. Usá otro texto en la web para distinguir las consultas.',
      'A restaurant could try “Hi, I saw your lunch menu on Instagram. Do you have a table for two?” Use different wording on the website to tell the inquiries apart.',
    ],
    tip: [
      'Probá el enlace en otro celular y verificá quién recibe la consulta antes de publicarlo. Acá solo comprobamos el formato. Cualquier persona con el enlace puede leer el número y el mensaje.',
      'Test the link on another phone and check the recipient before sharing it. This tool checks formatting only. Anyone with the link can read the phone number and the message.',
    ],
  },
  utmLink: {
    slug: ['generador-utm', 'utm-builder'],
    title: ['Generador de enlaces UTM para Google Analytics', 'UTM link builder for Google Analytics'],
    short: ['Generador UTM', 'UTM builder'],
    description: [
      'Creá enlaces UTM para medir qué campañas llevan tráfico a tu sitio. Elegí fuente, medio y campaña, y diferenciá cada anuncio en GA4.',
      'Create UTM links to see which campaigns bring visitors to your site. Choose a source, medium and campaign and compare creatives in GA4.',
    ],
    service: 'google',
    guide: 'budget',
    how: [
      'Pegá la página de destino y completá fuente, medio y campaña. Se reemplazan todas las etiquetas utm_ anteriores. Los otros parámetros y el salto a una sección se conservan.',
      'Paste the destination and fill in source, medium and campaign. All existing utm_ tags are replaced. Other parameters and the section anchor stay in place.',
    ],
    example: [
      'Para dos anuncios de la misma campaña usá instagram, paid_social y apertura. Cambiá solo el contenido de reel_01 a foto_01 para distinguir las visitas de cada pieza.',
      'Use instagram, paid_social and opening for two ads in the same campaign. Change only content from reel_01 to photo_01 to tell which creative brought each visit.',
    ],
    tip: [
      'Mantené las mismas mayúsculas y minúsculas entre campañas. Usá estas etiquetas en enlaces externos que apuntan a tu sitio con Analytics configurado. Evitá incluir nombres, correos o teléfonos.',
      'Keep capitalization consistent across campaigns. Use these tags for external links to a site where you have Analytics set up. Keep names, emails and phone numbers out of the URL.',
    ],
  },
  quote: {
    slug: ['generador-presupuesto-marketing', 'marketing-quote-generator'],
    title: ['Generador de presupuestos de marketing en PDF', 'Marketing quote generator for PDF and print'],
    short: ['Presupuesto en PDF', 'PDF quote'],
    description: [
      'Armá un presupuesto de marketing con cantidades, precios, fecha y condiciones. Revisá el total en ARS, MXN o USD y guardalo en PDF.',
      'Prepare an itemized marketing quote with quantities, rates, date and payment terms. Check your total in ARS, MXN or USD and save as PDF.',
    ],
    service: 'social',
    guide: 'budget',
    how: [
      'Cargá los servicios y el precio por unidad en una misma moneda. El total suma cantidad por precio de cada ítem. En el diálogo de impresión elegí guardar como PDF.',
      'Enter services and unit prices in a single currency. Each quantity is multiplied by its unit price and added to the total. Pick Save as PDF in the print dialog.',
    ],
    example: [
      'Una jornada a 150.000 y cuatro ediciones a 25.000 cada una suman 250.000. En condiciones podés aclarar si hay una ronda de cambios y qué incluye la entrega.',
      'One shoot at 1,500 and four edits at 250 each add up to 2,500. In your terms, explain what you will deliver and how many revisions are included.',
    ],
    tip: [
      'Aclarale al cliente la vigencia de la oferta y si la inversión publicitaria va aparte. El total no convierte monedas ni agrega impuestos automáticamente. Desactivá encabezados y pies del navegador para un PDF limpio.',
      'Explain how long the quote is valid and whether ad spend is separate. Totals exclude currency conversion and automatic tax calculations. Turn off browser headers and footers for a clean PDF.',
    ],
  },
  bio: {
    slug: ['generador-bio-instagram', 'instagram-bio-generator'],
    title: ['Generador de biografías de Instagram para negocios', 'Instagram bio generator for businesses'],
    short: ['Bio de Instagram', 'Instagram bio'],
    description: [
      'Escribí una bio para tu negocio en Instagram. Probá tres formas de contar qué hacés, dónde estás y cómo reservar, con contador de caracteres.',
      'Write an Instagram bio for your business. Try three ways to explain what you do, where to find you and how to book, with a character count.',
    ],
    service: 'social',
    guide: 'maps',
    how: [
      'Contá qué ofrecés en pocas palabras y elegí una sola acción para quien visita el perfil. Compará tres versiones y editá cada una hasta que suene como tu marca.',
      'Describe your offer in a few words and pick one action for profile visitors. Compare three versions and edit each one until it sounds like your brand.',
    ],
    example: [
      'Probá “Panadería de masa madre”, “Pilar”, “Horneamos a las 8 y a las 16” y “Reservá tu pan por WhatsApp”. Si tenés varias sucursales, dale prioridad a la zona de entrega.',
      'Try “Sourdough bakery”, “Pilar”, “Fresh batches at 8 am and 4 pm” and “Reserve a loaf on WhatsApp”. If you have multiple shops, consider highlighting the delivery area.',
    ],
    tip: [
      'Tomá 150 caracteres como referencia y revisá el resultado en Instagram. Contamos espacios y saltos de línea. Un emoji compuesto puede ocupar varios caracteres. Agregá el enlace de destino en tu perfil.',
      'Aim for 150 characters and check the result on Instagram. Spaces and line breaks count. A combined emoji can use multiple characters. Add the destination link to your profile.',
    ],
  },
  reelScript: {
    slug: ['generador-guiones-reels', 'reel-script-generator'],
    title: ['Generador de guiones para Reels por tomas', 'Shot-by-shot Instagram Reel script generator'],
    short: ['Guion para Reels', 'Reel script'],
    description: [
      'Armá un guion para un Reel de 15, 30 o 45 segundos con escenas, tiempos y texto para decir a cámara. Editalo y copiá el plan de rodaje.',
      'Plan a 15, 30 or 45 second Reel with shot timings, camera directions and lines to say. Edit the script and copy your filming plan.',
    ],
    service: 'film',
    guide: 'shoot',
    how: [
      'Partí de una pregunta que te repiten los clientes. Indicá qué vas a mostrar y cómo se ve el resultado. Elegí la duración y ajustá el texto de cada toma antes de copiar el guion.',
      'Start with a question customers often ask. Describe what you will show and what the result looks like. Set the duration and edit each shot before copying the script.',
    ],
    example: [
      'Para una cafetería, abrí con “¿Cómo sé si el café es recién molido?”. Mostrá la molienda del pedido, acercate a la extracción y cerrá con una invitación a probarlo en la barra.',
      'A café could open with “How do I know the coffee is freshly ground?” Show a single order being ground, cut to a close-up of the extraction and invite viewers to try a cup.',
    ],
    tip: [
      'Leé el guion en voz alta con un cronómetro. Si una toma se pasa de tiempo, acortá la frase y dejá que la imagen explique el resto. Revisá que cada afirmación se vea en el video.',
      'Read it aloud with a timer. If a shot runs long, trim the sentence and let the image explain the rest. Check that viewers can see evidence of each claim.',
    ],
  },
}

// https://faq.whatsapp.com/640432094208718/ uses an extra country-specific
// digit for WhatsApp mobile contacts, even where voice calls omit that digit.
export function whatsAppLink(country, raw, message = '') {
  if (!/^\+?[\d\s().-]+$/.test(raw.trim())) return ''
  const input = raw.trim().replace(/[^\d+]/g, '')
  const international = /^(\+|00)/.test(input)
  let digits = input.replace(/^(\+|00)/, '')
  if (country === 'AR' || country === 'MX') {
    const ar = country === 'AR'
    const code = ar ? '54' : '52'
    if (international && !digits.startsWith(code)) return ''
    if (digits.length >= 12 && digits.startsWith(code)) digits = digits.slice(2)
    if (ar) {
      digits = digits.replace(/^9/, '').replace(/^0/, '')
      if (digits.length === 12) digits = digits.replace(/^(11|[23]\d{2,3})15/, '$1')
      if (!/^(11|[23]\d)\d{8}$/.test(digits)) return ''
      digits = '549' + digits
    } else {
      if (!/^1?[2-9]\d{9}$/.test(digits)) return ''
      digits = '521' + digits.slice(-10)
    }
  } else if (country !== 'other' || !/^[1-9]\d{6,14}$/.test(digits)) return ''
  const clean = message.trim()
  const query = clean ? '?' + new URLSearchParams({ text: clean }).toString().replace(/\+/g, '%20') : ''
  return 'https://wa.me/' + digits + query
}

export function campaignLink({ url, source, medium, campaign, content, term, id, source_platform }) {
  if (!/^https?:\/\/[^/\s?#]/i.test(url.trim()) || ![source, medium, campaign].every((v) => v?.trim()))
    return ''
  try {
    const link = new URL(url.trim())
    if (link.username || link.password) return ''
    for (const key of [...link.searchParams.keys()]) {
      if (/^utm_/i.test(key)) link.searchParams.delete(key)
    }
    for (const [key, value] of Object.entries({
      source,
      medium,
      campaign,
      content,
      term,
      id,
      source_platform,
    })) {
      if (value?.trim()) link.searchParams.set('utm_' + key, value.trim())
    }
    return link.toString()
  } catch {
    return ''
  }
}

// Work in cents throughout. Accept both 1.234,56 and 1,234.56 without
// silently making an invalid amount part of the total.
function unitCents(raw) {
  const value = String(raw).trim()
  if (
    !/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(value) &&
    !/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(value)
  )
    return null
  const decimals = value.match(/[.,](\d{1,2})$/)
  const whole = (decimals ? value.slice(0, -decimals[0].length) : value).replace(/[.,]/g, '')
  const amount = Number(whole + (decimals?.[1] ?? '').padEnd(2, '0'))
  return amount <= 99999999999 ? amount : null
}

export function quoteTotals(rows) {
  const items = rows.map(({ name, qty, price }) => {
    const cents = unitCents(price)
    const count = Number(qty)
    const valid = cents !== null && /^\d+$/.test(String(qty)) && count > 0 && count <= 999
    return { name: name.trim(), count, cents, subtotal: valid ? cents * count : null }
  })
  const valid = items.length > 0 && items.every((item) => item.name && item.subtotal !== null)
  return { items, total: valid ? items.reduce((sum, item) => sum + item.subtotal, 0) : null }
}

export function bios({ offer, area, detail, action }) {
  const lines = (...parts) => parts.filter(Boolean).join('\n')
  const compact = (...parts) => parts.filter(Boolean).join(' · ')
  const [what, where, proof, cta] = [offer, area, detail, action].map((value) => value.trim())
  return [
    lines(what, proof, where && '📍 ' + where, cta && '→ ' + cta),
    lines(compact(where, what), compact(proof, cta)),
    lines(proof || what, compact(proof && what, where), cta && '↳ ' + cta),
  ]
}

export function bioLength(value) {
  return Array.from(value).length
}

export function shots({ duration, brand, question, process, result, action }, en) {
  const times = { 15: [0, 3, 7, 12, 15], 30: [0, 4, 14, 24, 30], 45: [0, 5, 21, 37, 45] }[duration]
  const hook = question.trim().replace(/^[¿?\s]+|[?.!\s]+$/gu, '')
  const name = brand.trim()
  return [
    [
      en ? 'Question' : 'Pregunta',
      en ? 'Open on the finished result. Cut to your face.' : 'Abrí con el resultado y cortá a cámara.',
      hook ? (en ? '' : '¿') + hook + '?' : '',
    ],
    [
      en ? 'Process' : 'Proceso',
      en
        ? 'Film the key step from over the shoulder. Show ' + name + ' on screen.'
        : 'Grabá el paso clave sobre el hombro. Mostrá ' + name + ' en pantalla.',
      process.trim(),
    ],
    [
      en ? 'Proof' : 'Prueba',
      en
        ? 'Move in close. Hold the shot so viewers can check the detail.'
        : 'Acercate al detalle y sostené el plano para que se vea la diferencia.',
      result.trim(),
    ],
    [
      en ? 'Next step' : 'Cierre',
      en
        ? 'Look at the camera. Repeat the invitation on screen.'
        : 'Mirá a cámara. Repetí la invitación en pantalla.',
      action.trim(),
    ],
  ].map(([name, camera, line], index) => ({ name, camera, line, start: times[index], end: times[index + 1] }))
}

export function copyScript(brand, scenes, en) {
  const heading = [brand.trim(), 'Reel', scenes.at(-1).end + ' s'].join(' · ')
  return [
    heading,
    ...scenes.map(({ start, end, name, camera, line }) =>
      [start + '–' + end + ' s · ' + name, camera, (en ? 'Voice · ' : 'Voz · ') + line].join('\n'),
    ),
  ].join('\n\n')
}
