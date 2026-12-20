export const textTools = {
  socialCount: {
    slug: ['contador-caracteres-redes-sociales', 'social-character-counter'],
    title: ['Contador de caracteres para redes sociales', 'Social media character counter'],
    short: ['Caracteres por red', 'Social character count'],
    description: [
      'Compará tu publicación de Instagram, LinkedIn y Threads. Revisá palabras, primera línea y caracteres disponibles antes de adaptar el texto.',
      'Compare your copy for Instagram, LinkedIn and Threads. Review words, opening line and remaining characters before you adapt the post.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'Pegá el texto completo con emojis y hashtags. El contador incluye espacios y saltos de línea y muestra cuánto margen te queda en cada formato.',
      'Paste the full post with emoji and hashtags. Counts include spaces and line breaks and show the available room in each format.',
    ],
    example: [
      'Si la primera línea solo saluda, probá abrir con la pregunta que motivó la publicación. Compará la versión corta con la extensa.',
      'If your first line is just a greeting, open with the question behind your post. Compare the short version with the longer one.',
    ],
    tip: [
      'Usá los límites como guía. Las plataformas pueden cambiar sus reglas o contar de otra manera un emoji compuesto. Revisá el editor antes de publicar.',
      'Use the limits as a guide. Platforms can change their rules or count a combined emoji differently. Check the publishing editor.',
    ],
  },
  voiceRead: {
    slug: ['contador-palabras-locucion', 'voiceover-word-counter'],
    title: ['Contador de palabras para locución y guiones', 'Voiceover word counter and script formatter'],
    short: ['Guion de locución', 'Voiceover cues'],
    description: [
      'Prepará tu guion para leer a cámara. Separá frases en tomas, quitá las notas de producción entre corchetes y contá las palabras por bloque.',
      'Prepare your script for a recording. Break lines into takes, remove production notes in brackets and count the spoken words in each block.',
    ],
    service: 'film',
    guide: 'shoot',
    how: [
      'Pegá el guion y marcá las indicaciones con corchetes. Elegí cortar por oración o por renglón para separar las intervenciones.',
      'Paste your script and put production notes in square brackets. Split by sentence or by line to separate each take.',
    ],
    example: [
      'En “[Paneo] Mirá el horno. Ya sale la primera tanda.” quedan dos tomas con tres y cinco palabras al separar por oración.',
      'In “[Pan] Check the oven. The first batch is ready.” splitting by sentence gives two takes of three and five words.',
    ],
    tip: [
      'Escribí las cifras como las vas a decir. Medí la duración real al ensayar con pausas, respiraciones y demostraciones de producto.',
      'Write numbers as you plan to say them. Time a rehearsal with pauses, breaths and product demonstrations.',
    ],
  },
  slugBatch: {
    slug: ['generador-slugs-lote', 'bulk-slug-generator'],
    title: ['Generador de slugs para URL en lote', 'Bulk URL slug generator'],
    short: ['Slugs en lote', 'Bulk slugs'],
    description: [
      'Convertí títulos de páginas y productos en slugs para URL. Quitá tildes, detectá nombres repetidos y descargá la lista con rutas únicas.',
      'Turn page and product titles into URL slugs. Remove accents, detect repeated names and download the list of unique paths for your site.',
    ],
    service: 'seo',
    guide: 'maps',
    how: [
      'Escribí un título por línea. Reducimos espacios y signos a guiones, normalizamos las letras latinas y agregamos sufijos cuando coinciden dos resultados.',
      'Enter one title per line. We reduce spaces and punctuation to hyphens, normalize Latin letters and add suffixes to resolve collisions.',
    ],
    example: [
      '“Café frío” y “Cafe frio” producen cafe-frio y cafe-frio-2. Si son productos distintos, sumá el sabor o tamaño al título.',
      '“Cold brew” and “Cold-brew” become cold-brew and cold-brew-2. If they are different products, add a flavor or size to each title.',
    ],
    tip: [
      'La comparación se hace dentro del lote. Revisá también las rutas que ya existen en tu sitio y planificá redirecciones si cambiás una URL publicada.',
      'We compare slugs within this batch. Check existing site paths too and plan redirects if you change a published URL.',
    ],
  },
  serpPreview: {
    slug: ['simulador-serp-google', 'google-serp-preview'],
    title: ['Simulador de título y descripción en Google', 'Google title and meta description preview'],
    short: ['Vista previa en Google', 'Search preview'],
    description: [
      'Probá el título SEO y la meta descripción de una página. Alterná entre celular y escritorio para ver cuánto texto entra en la vista previa.',
      'Preview the SEO title and meta description of a page. Switch between desktop and mobile widths to see how the search snippet might read.',
    ],
    service: 'seo',
    guide: 'maps',
    how: [
      'Ingresá la URL, el título y el resumen de la página. El simulador muestra cómo se acomodan las palabras al cambiar el ancho de pantalla.',
      'Add the page URL, title and summary. The simulator shows how the words wrap as you change the screen width.',
    ],
    example: [
      'Para “Pizzería en Pilar con entrega”, probá incluir la zona de reparto en el título y las opciones de retiro en la descripción.',
      'For “Pizza delivery in Pilar”, try putting the delivery area in the title and pickup options in the description.',
    ],
    tip: [
      'La vista es aproximada. Google puede armar títulos y fragmentos distintos según la consulta, el dispositivo y el contenido visible.',
      'This preview is approximate. Google can generate different titles and snippets depending on the query, device and page content.',
    ],
  },
  openGraph: {
    slug: ['generador-etiquetas-open-graph', 'open-graph-tag-generator'],
    title: ['Generador de etiquetas Open Graph', 'Open Graph meta tag generator'],
    short: ['Etiquetas Open Graph', 'Open Graph tags'],
    description: [
      'Armá las etiquetas Open Graph de tu web con título, descripción, URL, imagen e idioma. Copiá el HTML con la variante de Argentina o México.',
      'Create Open Graph tags with a title, description, URL, image and locale. Copy the HTML for an Argentine, Mexican or English-language page.',
    ],
    service: 'web',
    guide: 'maps',
    how: [
      'Completá los datos que querés compartir y elegí el idioma de la página. Pegá las etiquetas en el head del HTML, una vez por página.',
      'Fill out the sharing details and choose the page locale. Add the tags once inside the head of each HTML page.',
    ],
    example: [
      'Para una carta de temporada, usá la URL de la carta y una foto pública del plato principal. Describí la foto en el campo de imagen.',
      'For a seasonal menu, enter the menu URL and a public photo of the main dish. Describe that photo in the image field.',
    ],
    tip: [
      'Verificá por separado que la URL de la imagen abra sin iniciar sesión. Las redes pueden guardar una versión anterior de la tarjeta.',
      'Check separately that the image URL opens without signing in. Social networks can cache an earlier version of the card.',
    ],
  },
  imageAlt: {
    slug: ['generador-texto-alternativo-imagenes', 'image-alt-text-builder'],
    title: ['Asistente de texto alternativo para imágenes', 'Image alt text builder'],
    short: ['Texto alternativo', 'Image alt text'],
    description: [
      'Escribí un atributo alt según la función de la imagen. Elegí entre foto informativa, enlace o decoración y copiá el atributo para tu web.',
      'Write alt text based on the purpose of an image. Choose between an informative photo, a link or decoration and copy the HTML attribute.',
    ],
    service: 'seo',
    guide: 'shoot',
    how: [
      'Elegí qué aporta la imagen. Para una foto, describí el sujeto y el detalle relevante. Para un enlace sin otro texto, indicá qué hace.',
      'Choose what the image contributes. For a photo, describe the subject and useful detail. For an otherwise unlabeled link, state what it does.',
    ],
    example: [
      'Una foto de producto puede decir “Mesa de roble con dos extensiones abiertas”. En un ícono de descarga solo conviene indicar “Descargar catálogo”.',
      'A product photo could read “Oak table with both leaves extended”. For a standalone download icon, try “Download catalog”.',
    ],
    tip: [
      'Usá el alt vacío solo si la imagen es decorativa o repite información cercana. En gráficos complejos, agregá los datos en el cuerpo de la página.',
      'Use empty alt text only for decoration or redundant images. For complex charts, add the underlying data to the page itself.',
    ],
  },
  signature: {
    slug: ['generador-firma-correo-html', 'email-signature-generator'],
    title: ['Generador de firma de correo HTML', 'HTML email signature generator'],
    short: ['Firma de correo', 'Email signature'],
    description: [
      'Prepará una firma profesional con tu nombre, cargo, empresa, correo y sitio. Revisá la vista previa y descargá un HTML sin imágenes externas.',
      'Create a professional email signature with your name, role, company, email and website. Preview it and download HTML without remote images.',
    ],
    service: 'web',
    guide: 'tables',
    how: [
      'Ingresá tu contacto, elegí un color y revisá la vista. Podés descargar el archivo, abrirlo en el navegador y copiar la firma visible a tu correo.',
      'Enter your contact details, pick a color and preview the result. Download the file, open it in a browser and copy the visible signature into your mail settings.',
    ],
    example: [
      'Para un equipo comercial, usá el nombre de cada asesor y un único enlace a la agenda de su sucursal. Probá el resultado en una respuesta corta.',
      'For a sales team, use each rep’s name and one link to their branch calendar. Try the result in a short reply.',
    ],
    tip: [
      'Enviate una prueba desde tu cliente de correo y leela en el celular. Algunos editores pueden ajustar colores, fuentes y espaciado.',
      'Send yourself a test from your email client and read it on your phone. Some editors adjust colors, fonts and spacing.',
    ],
  },
  mailButton: {
    slug: ['generador-enlace-mailto', 'mailto-link-generator'],
    title: ['Generador de enlaces mailto con asunto', 'Mailto link generator with subject line'],
    short: ['Botón de correo', 'Email button'],
    description: [
      'Creá un enlace mailto con asunto y mensaje inicial. Copiá la URL o el botón HTML para facilitar pedidos de presupuesto desde tu web.',
      'Build a mailto link with a subject line and initial message. Copy the URL or HTML button to help people request a quote from your site.',
    ],
    service: 'web',
    guide: 'tables',
    how: [
      'Indicá una dirección de destino y qué debería decir el borrador. Los saltos de línea y signos del mensaje quedan codificados en el enlace.',
      'Add one recipient and the text for the draft. The link encodes line breaks and punctuation in the message.',
    ],
    example: [
      'Usá “Consulta mayorista” como asunto y dejá renglones para cantidad, ciudad y fecha. Así el comprador puede completar lo que falta.',
      'Use “Wholesale inquiry” as the subject and leave lines for quantity, city and date so buyers can fill in the details.',
    ],
    tip: [
      'El enlace abre la aplicación configurada por el visitante y deja el envío en sus manos. El correo y el texto del enlace son públicos.',
      'The visitor’s configured email app opens a draft for them to send. The email address and the preset text are public.',
    ],
  },
  mapsLink: {
    slug: ['generador-enlace-google-maps', 'google-maps-link-generator'],
    title: ['Generador de enlaces de Google Maps', 'Google Maps directions link generator'],
    short: ['Link de Google Maps', 'Google Maps link'],
    description: [
      'Generá un enlace para buscar tu local o llegar a una sucursal en Google Maps. Elegí cómo viajar y copiá el botón para tu sitio o mensajes.',
      'Create a link to find your store or get directions to a branch in Google Maps. Choose a travel mode and copy a button for your site.',
    ],
    service: 'seo',
    guide: 'maps',
    how: [
      'Escribí la dirección con ciudad y país. Elegí si querés mostrar el lugar o brindar indicaciones. Si tenés el ID de lugar de Google, sumalo.',
      'Enter the street, city and country. Choose whether to show the place or directions. Include the Google place ID if you have one.',
    ],
    example: [
      'Para un evento en una galería, usá la entrada de la calle como destino y describí el número de local en el mensaje de confirmación.',
      'For an event in a shopping arcade, use the street entrance as the destination and add the unit number to your confirmation.',
    ],
    tip: [
      'Abrí el enlace en tu teléfono y verificá el punto de llegada. Si atendés a domicilio, evitá exponer una dirección privada.',
      'Open the link on your phone and check the arrival point. If you visit customers, avoid sharing your private address.',
    ],
  },
  shareWa: {
    slug: ['boton-compartir-whatsapp', 'whatsapp-share-button'],
    title: ['Botón para compartir por WhatsApp sin número', 'WhatsApp share button without a phone number'],
    short: ['Compartir por WhatsApp', 'Share on WhatsApp'],
    description: [
      'Armá un botón para compartir un producto, menú o evento por WhatsApp. Cada visitante elige el chat y puede editar el mensaje antes de enviarlo.',
      'Build a button to share a product, menu or event via WhatsApp. Each visitor picks the chat and can edit the message before sending.',
    ],
    service: 'social',
    guide: 'tables',
    how: [
      'Combiná una invitación breve con la URL de destino. La herramienta arma el enlace y el HTML para que el visitante elija el destinatario.',
      'Pair a short invitation with a destination URL. The tool builds a link and HTML so visitors can choose the recipient.',
    ],
    example: [
      'En la página de un brunch, probá “¿Vamos el sábado? Te paso el menú”. Agregá la URL de la carta y ubicá el botón cerca de los horarios.',
      'On a brunch page, try “Saturday brunch? Here’s the menu.” Add the menu URL and place the button near the opening hours.',
    ],
    tip: [
      'Elegí una página pública que abra bien en el celular. Evitá compartir links de pago, pedidos personales o páginas que requieren una cuenta.',
      'Pick a public page that opens well on mobile. Avoid payment links, personal orders or pages that require an account.',
    ],
  },
  adMatches: {
    slug: ['generador-concordancias-google-ads', 'google-ads-match-types'],
    title: ['Generador de concordancias para Google Ads', 'Google Ads keyword match type generator'],
    short: ['Concordancias de Ads', 'Keyword match types'],
    description: [
      'Prepará listas de palabras clave para Google Ads. Convertí términos a concordancia amplia, de frase o exacta y copiá el formato que necesitás.',
      'Prepare Google Ads keyword lists. Convert terms to broad, phrase or exact match and copy the format you need for each ad group.',
    ],
    service: 'google',
    guide: 'budget',
    how: [
      'Pegá una palabra clave por renglón. Quitamos las comillas o corchetes exteriores y aplicamos la concordancia elegida al lote completo.',
      'Paste one keyword per line. We remove existing outer quotes or brackets and apply the selected match type to the full batch.',
    ],
    example: [
      '“Café en grano” queda entre corchetes en exacta y sin signos en amplia. Separá primero los grupos con distinta intención comercial.',
      '“Coffee beans” takes square brackets in exact match and no markers in broad match. Separate groups with different buying intent first.',
    ],
    tip: [
      'La concordancia exacta también puede incluir búsquedas con el mismo significado. Revisá el informe de términos y ajustá las negativas por separado.',
      'Exact match can also include searches with the same meaning. Check your search terms and review negative keywords separately.',
    ],
  },
  keywordClean: {
    slug: ['eliminar-palabras-clave-duplicadas', 'keyword-deduplicator'],
    title: ['Eliminar palabras clave duplicadas de listas', 'Remove duplicate keywords across lists'],
    short: ['Depurar palabras clave', 'Clean keywords'],
    description: [
      'Compará dos listas de palabras clave. Quitá duplicados, conservá la primera versión de cada término y revisá qué coincidencias se excluyeron.',
      'Compare two keyword lists. Remove duplicates, keep the first version of each term and review the entries excluded by each rule.',
    ],
    service: 'google',
    guide: 'budget',
    how: [
      'Pegá la lista nueva y las palabras que ya usás. Elegí si querés ignorar tildes y marcadores de concordancia en la comparación.',
      'Paste a new list and the keywords already in use. Choose whether to ignore accents and match type markers when comparing terms.',
    ],
    example: [
      'Si ya tenés “café en Pilar”, probá ignorar tildes para encontrar “cafe en pilar”. Mantenelas si necesitás distinguir “papá” de “papa”.',
      'If you have “café in Pilar”, ignore accents to find “cafe in Pilar”. Keep accents if you need to tell “résumé” and “resume” apart.',
    ],
    tip: [
      'Se comparan expresiones completas. Revisá la lista de descartes antes de importar para cuidar las diferencias entre grupos y campañas.',
      'Matching uses whole expressions. Review removed terms before importing to preserve differences between ad groups and campaigns.',
    ],
  },
  productSchema: {
    slug: ['generador-schema-producto-json-ld', 'product-schema-generator'],
    title: ['Generador de Schema Product en JSON-LD', 'Product schema JSON-LD generator'],
    short: ['Schema de producto', 'Product schema'],
    description: [
      'Creá datos estructurados de producto para tu tienda. Incluí nombre, foto, precio en ARS, MXN o USD y disponibilidad en un bloque JSON-LD.',
      'Build product structured data for your store. Include name, photo, availability and an ARS, MXN or USD price in one JSON-LD block.',
    ],
    service: 'seo',
    guide: 'maps',
    how: [
      'Usá los datos visibles de una ficha de producto con una oferta. Revisá la moneda y el precio normalizado antes de pegar el bloque en esa página.',
      'Use the visible details from a product page with one offer. Check the currency and normalized price before adding the block to that page.',
    ],
    example: [
      'Para una pieza de cerámica de 1250 pesos mexicanos, elegí MXN y escribí 1250. Seleccioná la disponibilidad que ve el comprador.',
      'For a ceramic piece priced at 1250 Mexican pesos, select MXN and enter 1250. Choose the availability a shopper sees.',
    ],
    tip: [
      'Validá el resultado en la prueba de resultados enriquecidos de Google. Mantené el precio y el stock actualizados. Google decide cómo mostrar la ficha.',
      'Validate the output in Google’s Rich Results Test. Keep price and stock up to date. Google decides how to present the listing.',
    ],
  },
  copyBrief: {
    slug: ['generador-copy-aida-pas', 'aida-pas-copy-builder'],
    title: ['Asistente de copy con fórmulas AIDA y PAS', 'AIDA and PAS copywriting assistant'],
    short: ['Copy AIDA y PAS', 'AIDA and PAS copy'],
    description: [
      'Escribí anuncios con las fórmulas AIDA y PAS. Organizá problema, beneficio, prueba e invitación para comparar dos versiones del mismo mensaje.',
      'Write ads with AIDA and PAS. Organize the problem, benefit, proof and invitation to compare two versions of the same message.',
    ],
    service: 'meta',
    guide: 'shoot',
    how: [
      'Completá cada idea con una oración propia. AIDA abre con el beneficio y desarrolla el interés. PAS arranca por un problema y muestra su consecuencia.',
      'Write each idea as a sentence. AIDA opens with the benefit and builds interest. PAS starts with a problem and shows its consequence.',
    ],
    example: [
      'Para una rotisería, compará “Tu cena lista al salir del trabajo” con “¿Llegás tarde y todavía tenés que cocinar?”. Mantené el mismo cierre.',
      'For a takeaway, compare “Dinner ready when work ends” with “Getting home late and still need to cook?” Keep the same closing line.',
    ],
    tip: [
      'Leé las dos versiones en voz alta y sacá repeticiones. Respaldá cualquier afirmación concreta con datos que puedas mostrar.',
      'Read both versions aloud and cut repetition. Back up specific claims with evidence you can show.',
    ],
  },
  hashTags: {
    slug: ['formateador-hashtags', 'hashtag-formatter'],
    title: ['Formateador de hashtags para redes sociales', 'Social media hashtag formatter'],
    short: ['Formatear hashtags', 'Format hashtags'],
    description: [
      'Pasá frases y etiquetas a hashtags sin duplicados. Conservá tildes y siglas, separá las palabras con mayúsculas y elegí el formato de salida.',
      'Turn phrases and tags into a unique hashtag list. Keep accents and acronyms, capitalize each word and choose the output format.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'Separá las frases con comas o renglones. También podés pegar etiquetas con numeral. Elegí cómo capitalizar y si querés una lista vertical.',
      'Separate phrases with commas or line breaks. You can also paste existing hashtags. Choose capitalization and a horizontal or vertical list.',
    ],
    example: [
      '“SEO local, café de Pilar, #SEOLocal” se convierte en #SEOLocal y #CaféDePilar al usar las iniciales en mayúscula.',
      '“Local SEO, coffee in Pilar, #LocalSEO” becomes #LocalSEO and #CoffeeInPilar with word capitals turned on.',
    ],
    tip: [
      'Probá leer cada etiqueta en voz alta y descartá términos ambiguos. El formato facilita la lectura y el alcance depende también del contenido.',
      'Read each tag aloud and remove ambiguous terms. Formatting helps readability and reach also depends on the content.',
    ],
  },
  igBreaks: {
    slug: ['saltos-linea-instagram', 'instagram-line-breaks'],
    title: ['Generador de saltos de línea para Instagram', 'Instagram line break formatter'],
    short: ['Saltos en Instagram', 'Instagram spacing'],
    description: [
      'Ordená los párrafos de tu texto para Instagram. Limpiá espacios invisibles, elegí la separación y revisá la apertura antes de copiarlo.',
      'Tidy up paragraphs in an Instagram caption. Remove invisible spacers, choose a line break style and review the opening before copying.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'Pegá el pie de foto y elegí cómo separar cada renglón con texto. Se retiran líneas vacías anteriores, espacios finales y separadores de relleno.',
      'Paste the caption and choose how to separate nonempty lines. Existing empty lines, trailing spaces and filler characters are removed.',
    ],
    example: [
      'Escribí una pregunta, una explicación breve y un cierre en tres renglones. Probá la versión con aire para distinguir los tres momentos.',
      'Put a question, a short explanation and an ending on separate lines. Try the spaced version to distinguish the three parts.',
    ],
    tip: [
      'Revisá la vista final en la aplicación. El editor puede ajustar el espaciado o mostrar un fragmento distinto según la pantalla.',
      'Check the final layout in the app. The editor may adjust spacing or show a different excerpt depending on screen size.',
    ],
  },
  letterCase: {
    slug: ['convertir-mayusculas-minusculas', 'change-text-case'],
    title: ['Convertir mayúsculas y minúsculas en lote', 'Change text case in bulk'],
    short: ['Mayúsculas y minúsculas', 'Change text case'],
    description: [
      'Corregí títulos o descripciones en lote. Pasá de mayúsculas a minúsculas, usá formato de oración y protegé siglas o nombres de tu marca.',
      'Clean up titles and descriptions in bulk. Convert text to uppercase, lowercase or sentence case and protect acronyms and brand names.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'Pegá una lista de títulos y elegí el estilo. Indicá las palabras que deben quedar escritas de una manera específica, separadas por comas.',
      'Paste a list of titles and pick a style. Separate the words that need specific capitalization with commas.',
    ],
    example: [
      'Con “NUEVA GUÍA SEO PARA CDMX” protegé SEO y CDMX. En formato oración vas a leer “Nueva guía SEO para CDMX”.',
      'With “NEW SEO GUIDE FOR CDMX” protect SEO and CDMX. Sentence case produces “New SEO guide for CDMX”.',
    ],
    tip: [
      'Las direcciones web con protocolo y los correos conservan su escritura. Revisá los nombres propios antes de reemplazar los originales.',
      'Web addresses with a protocol and email addresses keep their spelling. Review proper names before replacing the originals.',
    ],
  },
  cleanLinks: {
    slug: ['limpiar-enlaces-utm', 'remove-utm-tags'],
    title: ['Limpiador de enlaces con parámetros UTM', 'Remove UTM tags from links'],
    short: ['Limpiar enlaces', 'Clean links'],
    description: [
      'Eliminá etiquetas UTM de varias URL y elegí si querés quitar identificadores de clic. Conservá filtros, variantes y anclas de cada enlace.',
      'Remove UTM tags from multiple URLs and choose whether to strip click IDs. Keep filters, product variants and anchors in place.',
    ],
    service: 'web',
    guide: 'budget',
    how: [
      'Pegá una URL completa por línea. Se quitan las claves que empiezan con utm_ y, si lo elegís, identificadores como gclid y fbclid.',
      'Paste one complete URL per line. Keys starting with utm_ are removed and you can also strip click IDs such as gclid and fbclid.',
    ],
    example: [
      'En una ficha con talle M y utm_source igual a email, el enlace limpio conserva la selección de talle para compartir con soporte.',
      'On a page with size M and an email utm_source, the cleaned link keeps the size selection so you can share it with support.',
    ],
    tip: [
      'Conservá el enlace original para las campañas que requieren atribución. Evitá modificar enlaces firmados de acceso o de pago.',
      'Keep original links for campaigns that need attribution. Avoid changing signed access or payment URLs.',
    ],
  },
}

const lengths = (text) => Array.from(text).length
const lines = (text) =>
  text
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
const words = (text) => text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length || 0
const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '')
const cap = (word) => word.replace(/\p{L}/u, (c) => c.toUpperCase())
const html = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const url = (raw) => {
  if (!/^https?:\/\/[^\s/?#]/i.test(raw) || /[\s\\]/.test(raw)) return false
  try {
    const parsed = new URL(raw)
    return !parsed.username && !parsed.password && parsed.hostname.includes('.')
  } catch {
    return false
  }
}
const button = (href, label) =>
  '<a href="' +
  html(href) +
  '" style="display:inline-block;background:#163d37;color:#fff;padding:12px 20px;border-radius:24px;text-decoration:none">' +
  html(label) +
  '</a>'
const emailOk = (name) =>
  /^[a-z0-9_+.-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(name) &&
  !name.includes('..') &&
  !/^\.|\.@|@-|-\.|\.-|-$/.test(name)
const encode = (text) => new URLSearchParams({ q: text }).toString().slice(2).replace(/\+/g, '%20')
const stripMatch = (value) => value.replace(/^\[(.+)\]$|^["“](.+)["”]$/u, '$1$2').trim()
const normalizeWords = (value) => value.trim().replace(/\s+/g, ' ').normalize('NFC').toLowerCase()

function applyCase(raw, mode, protectedWords) {
  const key = (part) => part.toLowerCase()
  const exceptions = new Map(
    protectedWords
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean)
      .map((w) => [key(w), w]),
  )
  let next = true
  return raw.replace(/https?:\/\/\S+|[\w.+-]{1,64}@[\w.-]+|[\p{L}\p{N}_]+|[.!?\n]+/giu, (part) => {
    if (/^[.!?\n]+/.test(part)) {
      next = true
      return part
    }
    const capitalize = next
    next = false
    if (part.includes('@') || part.includes('://')) return part
    const lower = key(part)
    if (exceptions.has(lower)) return exceptions.get(lower)
    if (mode === 'upper') return part.toUpperCase()
    if (mode === 'title' || (mode === 'sentence' && capitalize)) return cap(lower)
    return lower
  })
}

function keywords(data, en) {
  const { text, skip = '', mode, accent, markers } = data
  const key = (raw) => {
    let result = normalizeWords(raw)
    if (markers === 'ignore') result = stripMatch(result)
    if (accent === 'ignore') result = fold(result)
    return result
  }
  const omit = new Set(lines(skip).map(key)),
    seen = new Set()
  const out = [],
    removed = [],
    rejected = []
  for (const entry of lines(text)) {
    const value = mode ? stripMatch(entry) : entry
    if (mode && (!value || /[\[\]"“”]/.test(value))) {
      rejected.push(entry)
      continue
    }
    const term = key(value)
    if (omit.has(term) || seen.has(term)) {
      removed.push(entry)
      continue
    }
    seen.add(term)
    out.push(mode === 'exact' ? '[' + value + ']' : mode === 'phrase' ? '"' + value + '"' : value)
  }
  return {
    text: out.join('\n'),
    stats: [
      [en ? 'Selected' : 'Seleccionadas', out.length],
      [en ? 'Removed' : 'Descartadas', removed.length],
    ],
    extra: removed.join('\n'),
    extraLabel: en ? 'Removed terms' : 'Términos descartados',
    warning: rejected.length
      ? (en ? 'Check these delimiters · ' : 'Revisá los delimitadores · ') + rejected.join(', ')
      : '',
  }
}

function clean(raw, mode) {
  const [first, ...fragments] = raw.split('#')
  const index = first.indexOf('?')
  if (index < 0) return raw
  const rest = first
    .slice(index + 1)
    .split('&')
    .filter((pair) => {
      const name = new URLSearchParams(pair).keys().next().value || ''
      return (
        !/^utm_/i.test(name) &&
        !(mode === 'all' && /^(fbclid|gclid|msclkid|ttclid|gbraid|wbraid)$/i.test(name))
      )
    })
  return [first.slice(0, index) + (rest.length ? '?' + rest.join('&') : ''), ...fragments].join('#')
}

function price(raw) {
  if (!/^\d{1,10}(?:[,.]\d{1,2})?$/.test(raw)) return ''
  const [whole, dec = ''] = raw.split(/[.,]/)
  return whole.replace(/^0+(?=\d)/, '') + '.' + dec.padEnd(2, '0')
}

export function runTextTool(id, input, en = false) {
  const t = (es, english) => (en ? english : es)
  const d = Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, key === 'text' ? value : value.trim()]),
  )
  const { text = '', mode, title, description, image, address, site, mail, brand, action } = d
  const invalidUrl = {
    warning: t(
      'Revisá las URL. Usá direcciones públicas completas con https:// y sin espacios.',
      'Check your URLs. Use full public addresses with https:// and no spaces.',
    ),
  }
  if (['serpPreview', 'openGraph', 'shareWa', 'productSchema'].includes(id) && !url(site)) return invalidUrl
  if (['openGraph', 'productSchema'].includes(id) && !url(image)) return invalidUrl
  if (['mailButton', 'signature'].includes(id) && !emailOk(mail))
    return { warning: t('Escribí una sola dirección de correo válida.', 'Use one valid email address.') }
  if (id === 'socialCount') {
    const n = lengths(text)
    const data = [
      [t('Caracteres', 'Characters'), n],
      [t('Palabras', 'Words'), words(text)],
      ['Instagram', 2200 - n],
      ['LinkedIn', 3000 - n],
      ['Threads', 500 - n],
    ]
    return {
      stats: data,
      note: t(
        'En cada red indicamos los caracteres libres. Un valor negativo indica cuánto recortar.',
        'Network figures show characters remaining. A negative value means you need to trim.',
      ),
      text: lines(text)[0],
      label: t('Primera línea', 'First line'),
      extra: data.map((row) => row.join(' · ')).join('\n'),
      extraLabel: t('Resumen de conteos', 'Count summary'),
    }
  }
  if (id === 'voiceRead') {
    const spoken = text.replace(/\[[^[\]\n]*\]/g, ' ').replace(/[ \t]+/g, ' ')
    const takes = lines(spoken)
      .flatMap((line) => (mode === 'line' ? [line] : line.replace(/([.!?])\s+/gu, '$1\n').split('\n')))
      .filter((x) => x.trim())
    if (!takes.length)
      return { warning: t('Agregá texto fuera de las indicaciones.', 'Add spoken text outside the notes.') }
    return {
      stats: [
        [t('Palabras', 'Words'), words(spoken)],
        [t('Tomas', 'Takes'), takes.length],
      ],
      text: takes
        .map(
          (part, i) =>
            String(i + 1).padStart(2, '0') + ' · ' + words(part) + t(' palabras', ' words') + '\n' + part,
        )
        .join('\n\n'),
      extra: takes.join('\n'),
      extraLabel: t('Solo voz', 'Spoken lines only'),
    }
  }
  if (id === 'slugBatch') {
    const used = new Set(),
      next = new Map(),
      result = [],
      invalid = []
    let collisions = 0
    for (const row of lines(text)) {
      const base = fold(row)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      if (!base) {
        invalid.push(row)
        continue
      }
      let slug = base
      if (used.has(base)) {
        collisions++
        let n = next.get(base) || 2
        do {
          slug = base + '-' + n++
        } while (used.has(slug))
        next.set(base, n)
      }
      result.push((mode === 'path' ? '/' : '') + slug)
      used.add(slug)
    }
    return {
      stats: [
        [t('Rutas', 'Paths'), result.length],
        [t('Renombradas', 'Renamed'), collisions],
      ],
      text: result.join('\n'),
      warning: invalid.length
        ? t('Sin letras latinas o números · ', 'No Latin letters or numbers · ') + invalid.join(', ')
        : '',
    }
  }
  if (id === 'serpPreview') {
    return {
      stats: [
        [t('Caracteres del título', 'Title characters'), lengths(title)],
        [t('Caracteres de la descripción', 'Description characters'), lengths(description)],
      ],
      label: 'HTML',
      text:
        '<title>' + html(title) + '</title>\n<meta name="description" content="' + html(description) + '">',
    }
  }
  if (id === 'openGraph') {
    const og = {
      type: d.type,
      locale: d.locale,
      url: site,
      title,
      description,
      image,
      'image:alt': d.alt,
      site_name: brand,
    }
    return {
      label: 'HTML',
      text: Object.entries(og)
        .filter(([, v]) => v)
        .map(([key, value]) => '<meta property="og:' + key + '" content="' + html(value) + '">')
        .join('\n'),
    }
  }
  if (id === 'imageAlt') {
    const alt =
      mode === 'decor' ? '' : mode === 'link' ? action : [d.subject, d.detail].filter(Boolean).join(' ')
    return {
      label: t('Atributo HTML', 'HTML attribute'),
      text: 'alt="' + html(alt) + '"',
      extra: alt,
      extraLabel: t('Descripción', 'Description'),
      note:
        mode === 'decor'
          ? t(
              'El atributo vacío señala que la imagen es decorativa.',
              'An empty attribute marks the image as decorative.',
            )
          : '',
    }
  }
  if (id === 'signature') {
    if (site && !url(site)) return invalidUrl
    const color = /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : '#163d37'
    const details = [d.role, brand].filter(Boolean).join(' · ')
    const link = (target, label) =>
      '<a style="color:' + color + '" href="' + html(target) + '">' + html(label) + '</a>'
    const content = [
      '<strong style="font-size:17px;color:' + color + '">' + html(d.name) + '</strong>',
      html(details),
      link('mailto:' + mail, mail),
      site && link(site, new URL(site).hostname),
    ].filter(Boolean)
    return {
      label: 'HTML',
      text:
        '<div style="font:14px/1.55 Arial,sans-serif;color:#203437;border-left:3px solid ' +
        color +
        ';padding-left:12px">' +
        content.join('<br>\n') +
        '</div>',
      extra: [d.name, details, mail, site].filter(Boolean).join('\n'),
      extraLabel: t('Texto plano', 'Plain text'),
      extension: 'html',
    }
  }
  if (['mailButton', 'mapsLink', 'shareWa'].includes(id)) {
    let link
    if (id === 'mailButton') {
      const qs = [
        d.subject && 'subject=' + encode(d.subject.replace(/[\r\n]+/g, ' ')),
        d.body && 'body=' + encode(d.body.replace(/\r?\n/g, '\r\n')),
      ].filter(Boolean)
      link = 'mailto:' + mail + (qs.length ? '?' + qs.join('&') : '')
    } else if (id === 'mapsLink') {
      const route = mode === 'route',
        key = route ? 'destination' : 'query'
      const params = new URLSearchParams({ api: '1', [key]: address })
      if (d.place) params.set(key + '_place_id', d.place)
      if (route && d.travel !== 'auto') params.set('travelmode', d.travel)
      link = 'https://www.google.com/maps/' + (route ? 'dir' : 'search') + '/?' + params
      if (link.length > 2048)
        return { warning: t('Acortá la dirección o el ID de lugar.', 'Shorten the address or place ID.') }
    } else link = 'https://wa.me/?text=' + encode([d.body, site].filter(Boolean).join('\n'))
    return {
      label: t('Enlace', 'Link'),
      text: link,
      extra: button(link, action),
      extraLabel: t('Botón HTML', 'HTML button'),
    }
  }
  if (id === 'adMatches' || id === 'keywordClean') return keywords(d, en)
  if (id === 'productSchema') {
    const amount = price(d.price)
    if (!amount)
      return {
        warning: t(
          'Escribí el importe sin separador de miles y con hasta dos decimales.',
          'Enter a price without group separators and with up to two decimals.',
        ),
      }
    const product = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: title,
      image: [image],
      description,
      sku: d.sku || undefined,
      brand: brand ? { '@type': 'Brand', name: brand } : undefined,
      offers: {
        '@type': 'Offer',
        url: site,
        price: amount,
        priceCurrency: d.currency,
        availability: 'https://schema.org/' + d.stock,
      },
    }
    const json = JSON.stringify(product, null, 2).replace(/</g, '\\u003c')
    return {
      label: 'HTML · JSON-LD',
      text: '<script type="application/ld+json">\n' + json + '\n</script>',
      extra: json,
      extraLabel: 'JSON',
      extraExtension: 'json',
      note: title + ' · ' + d.currency + ' ' + amount,
    }
  }
  if (id === 'copyBrief') {
    const { hook, solution, proof, problem, impact } = d
    return {
      label: 'AIDA',
      text: [hook, solution, proof, action].join('\n\n'),
      extra: [problem, impact, solution, action].join('\n\n'),
      extraLabel: 'PAS',
    }
  }
  if (id === 'hashTags') {
    const candidates = text
      .normalize('NFC')
      .split(/[#,;\n]+/)
      .map((x) =>
        x
          .match(/[\p{L}\p{N}_]+/gu)
          ?.map((word) => (mode === 'caps' ? cap(word) : word.toLowerCase()))
          .join(''),
      )
      .filter(Boolean)
    const unique = new Set()
    const tags = candidates.filter((v) => {
      const key = v.toLowerCase()
      if (unique.has(key) || /^\d+$/.test(v)) return false
      unique.add(key)
      return true
    })
    return {
      stats: [
        [t('Etiquetas', 'Tags'), tags.length],
        [t('Duplicadas o numéricas', 'Repeated or numeric'), candidates.length - tags.length],
      ],
      text: tags.map((tag) => '#' + tag).join(d.layout === 'row' ? ' ' : '\n'),
    }
  }
  if (id === 'igBreaks') {
    const cleanLines = lines(text.replace(/[\u200b\u2800\u3164\ufeff]/gu, '').replace(/\u00a0/g, ' '))
    const value = cleanLines.join({ single: '\n', space: '\n\n', dot: '\n·\n' }[mode])
    return {
      stats: [
        [t('Bloques', 'Blocks'), cleanLines.length],
        [t('Caracteres', 'Characters'), lengths(value)],
      ],
      text: value,
      extra: cleanLines[0],
      extraLabel: t('Apertura', 'Opening'),
    }
  }
  if (id === 'letterCase') return { text: applyCase(text, mode, d.keep) }
  if (id === 'cleanLinks') {
    const raw = lines(text),
      valid = raw.filter(url),
      out = valid.map((line) => clean(line, mode))
    const rejected = raw.filter((line) => !url(line))
    return {
      text: out.join('\n'),
      stats: [
        [t('URL válidas', 'Valid URLs'), valid.length],
        [t('Modificadas', 'Changed'), out.filter((x, i) => x !== valid[i]).length],
      ],
      warning: rejected.length ? t('Revisá estas URL · ', 'Check these URLs · ') + rejected.join(', ') : '',
    }
  }
  return {}
}
