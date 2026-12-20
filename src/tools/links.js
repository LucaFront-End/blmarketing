export const links = {
  qrWa: {
    slug: ['codigo-qr-whatsapp', 'whatsapp-qr-code'],
    short: ['QR para WhatsApp', 'WhatsApp QR code'],
    title: ['Generador de código QR para WhatsApp con mensaje', 'WhatsApp QR code generator with a message'],
    description: [
      'Creá un QR de WhatsApp para Argentina, México u otro país. Sumá un mensaje para identificar el origen del chat y descargá el PNG para imprimir.',
      'Build a WhatsApp QR code for Argentina, Mexico or another country. Include a preset message for each location and download a printable PNG.',
    ],
    how: [
      'Elegí el país y cargá el celular con código de área. El QR guarda el enlace directo a WhatsApp. Al escanearlo se abre el chat con un mensaje que la persona puede editar y enviar.',
      'Choose a country and enter a mobile number with its area code. The QR stores a direct WhatsApp link. Scanning opens a draft that visitors can edit and send.',
    ],
    example: [
      'En la vidriera usá “Vi el cartel de Pilar, ¿qué horarios hay?”. Para el mostrador cambiá el mensaje a “Quiero volver a reservar”. Descargá un código para cada lugar.',
      'For the shop window try “I saw your sign. What times are available?” For the counter try “I’d like to book again”. Download a code for each spot.',
    ],
    tip: [
      'Probá el PNG impreso a la distancia real de lectura. El número y el texto son públicos para quien tenga el código. Si cambiás de línea, reemplazá los carteles.',
      'Test a printed PNG at its intended distance. Anyone with the code can read the number and message. Replace printed copies when you change numbers.',
    ],
    service: 'meta',
    guide: 'tables',
  },
  vcard: {
    slug: ['qr-tarjeta-presentacion-vcard', 'vcard-contact-qr'],
    short: ['Tarjeta de contacto QR', 'Contact card QR'],
    title: [
      'Código QR para tarjeta de presentación y archivo vCard',
      'Business card QR and vCard file generator',
    ],
    description: [
      'Generá una tarjeta de contacto con nombre, empresa, celular y email. Descargá el archivo VCF para compartir o el QR para sumar a tu tarjeta.',
      'Build a contact with a name, company, phone and email. Download a VCF file to share or add a scannable QR code to your business card.',
    ],
    how: [
      'Cargá los datos profesionales que quieras compartir. El código incluye la ficha vCard 3.0 completa. También podés guardar un archivo VCF e importarlo en la agenda.',
      'Enter the professional details you want to share. The code embeds a complete vCard 3.0 entry. You can also save a VCF file and import it into an address book.',
    ],
    example: [
      'En una feria, imprimí el QR del responsable comercial en el reverso de la credencial. Después del encuentro podés adjuntar la misma tarjeta al correo de seguimiento.',
      'At a trade show, print the sales contact on the back of a badge. Send the same contact file with your follow-up email after the event.',
    ],
    tip: [
      'Incluí el prefijo internacional. Probá la lectura y los acentos en los teléfonos que usás. Cada lector interpreta los campos según su aplicación de contactos.',
      'Include the international dialling code. Test names and accents on your devices. Scanners interpret fields according to their contacts app.',
    ],
    service: 'web',
    guide: 'maps',
  },
  menuSign: {
    slug: ['generador-qr-menu-digital', 'restaurant-menu-qr-sign'],
    short: ['Cartel QR para menú', 'QR menu sign'],
    title: [
      'Generador de QR para menú digital con cartel de mesa',
      'Restaurant menu QR generator with printable table sign',
    ],
    description: [
      'Convertí el enlace a tu carta digital en un cartel para cada mesa. Personalizá el nombre, el número de mesa y el color antes de imprimir.',
      'Turn your existing menu link into a printable sign for each table. Customise the venue name, table number and colour, then download the artwork.',
    ],
    how: [
      'Pegá la dirección pública de tu carta o PDF ya alojado. Generamos un cartel vertical con el QR, tu marca y una referencia de mesa opcional. El número queda impreso y no modifica la dirección.',
      'Paste a public URL to your hosted menu or PDF. The vertical sign combines the code, your brand and an optional table number. The printed number leaves the URL unchanged.',
    ],
    example: [
      'Poné “Patio” en la mesa de afuera y “Barra” junto a la caja. Ambos carteles pueden apuntar al mismo menú. Actualizá la carta manteniendo su dirección.',
      'Use “Patio” outdoors and “Bar” at the counter. Point both signs to the same menu. You can update the dishes while keeping the URL the same.',
    ],
    tip: [
      'Abrí la carta en una ventana privada sin iniciar sesión antes de imprimir. BL no aloja el PDF. Si el enlace vence o pide acceso, el QR lleva a esa misma pantalla.',
      'Check the menu in a private window while signed out before printing. BL does not host your PDF. If the URL expires or requires access, the QR opens that screen.',
    ],
    service: 'web',
    guide: 'tables',
  },
  miniBio: {
    slug: ['generador-link-en-bio-html', 'link-in-bio-html-builder'],
    short: ['Página de enlaces para bio', 'Link in bio page'],
    title: [
      'Generador de página de enlaces para Instagram en HTML',
      'Free HTML link in bio page builder for Instagram',
    ],
    description: [
      'Diseñá una página de enlaces para la bio con tus colores, un título y hasta cinco botones. Guardá un HTML listo para alojar en tu sitio.',
      'Design a link in bio page with your colours, a headline and up to five buttons. Download a standalone HTML file ready to host on your own site.',
    ],
    how: [
      'Elegí el nombre, una línea de presentación y el color. Completá cada botón con una etiqueta y su URL. La vista previa muestra el orden de lectura. Descargá el archivo para publicarlo en tu dominio.',
      'Choose your name, a one-line introduction and a colour. Enter a label and URL for each button. Preview their order, then download the page to host on your domain.',
    ],
    example: [
      'Una cafetería puede poner “Ver el menú” primero, “Reservar por WhatsApp” segundo y “Cómo llegar” tercero. Si promociona un evento, puede cambiar la primera opción.',
      'A café could lead with “View menu”, followed by “Book on WhatsApp” and “Directions”. Swap the first button when promoting a special event.',
    ],
    tip: [
      'El archivo se guarda en tu dispositivo. Subilo como index.html dentro de una carpeta de tu web y probá la URL pública en el celular antes de pegarla en Instagram.',
      'Your file stays on your device. Upload it as index.html in a folder on your site. Test the public URL on mobile before pasting it into Instagram.',
    ],
    service: 'web',
    guide: 'shoot',
  },
}

export function publicLink(value) {
  if (!/^https?:\/\/[^\s/]/i.test(value?.trim())) return ''
  try {
    const parsed = new URL(value)
    if (!parsed.hostname || parsed.username || parsed.password) return ''
    return parsed.href
  } catch {
    return ''
  }
}
const vc = (value) =>
  String(value || '')
    .trim()
    .replace(/[\r\n]+/g, ' ')
    .replace(/([\\,;])/g, '\\$1')
export function vCard({ name, last, business, phone, email }) {
  const tel = phone.trim().replace(/[.()\s-]/g, '')
  const mail = email.trim()
  if (
    !name.trim() ||
    (!tel && !mail) ||
    (tel && !/^\+?[1-9]\d{6,14}$/.test(tel)) ||
    (mail && !/^[^@\s;,]+@[^@\s;,]+\.[^@\s;,]+$/.test(mail))
  )
    return ''
  return (
    [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:' + vc(last) + ';' + vc(name) + ';;;',
      'FN:' + vc(name + ' ' + (last || '')),
      business.trim() && 'ORG:' + vc(business),
      tel && 'TEL;TYPE=CELL:' + tel,
      mail && 'EMAIL:' + vc(mail),
      'END:VCARD',
    ]
      .filter(Boolean)
      .join('\r\n') + '\r\n'
  )
}
const escapeHTML = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export function miniSite({ name, intro, color, items }, en) {
  if (
    !name.trim() ||
    !/^#[\da-f]{6}$/i.test(color) ||
    !items.length ||
    items.some((i) => !i.label.trim() || !publicLink(i.url))
  )
    return ''
  return (
    '<!doctype html><html lang="' +
    (en ? 'en' : 'es') +
    '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    escapeHTML(name) +
    '</title><style>body{margin:0;padding:12vh 6vw;background:#f8f9f7;font:18px/1.4 system-ui;color:#162e36}main{max-width:470px;margin:auto;text-align:center;border-top:9px solid ' +
    color +
    ';overflow-wrap:anywhere}h1{font-size:2.2em;letter-spacing:-.05em;margin-bottom:.2em}p{margin:0 0 2em}a{border:2px solid ' +
    color +
    ';display:block;margin:.9em 0;background:white;padding:1em;border-radius:3em;font-weight:650;color:inherit;text-decoration:none}a:hover{text-decoration:underline}</style><main><h1>' +
    escapeHTML(name) +
    '</h1><p>' +
    escapeHTML(intro) +
    '</p>' +
    items
      .map(
        (i) =>
          '<a rel="noreferrer" href="' + escapeHTML(publicLink(i.url)) + '">' + escapeHTML(i.label) + '</a>',
      )
      .join('') +
    '</main></html>'
  )
}
