const sources = (en) => [
  {
    label: en ? 'Google Search Central · AI search eligibility' : 'Google Search Central · Presencia en respuestas de IA',
    url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=' + (en ? 'en' : 'es'),
  },
  {
    label: en ? 'OpenAI · How OAI-SearchBot works' : 'OpenAI · Cómo funciona OAI-SearchBot',
    url: 'https://developers.openai.com/api/docs/bots',
  },
  {
    label: en ? 'Perplexity · Search crawlers' : 'Perplexity · Rastreadores de búsqueda',
    url: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers',
  },
  {
    label: en ? 'Google · Generative AI performance report' : 'Google · Informe de rendimiento en IA generativa',
    url: 'https://support.google.com/webmasters/answer/16984139?hl=' + (en ? 'en' : 'es'),
  },
  {
    label: 'Bing Webmaster Tools · AI Performance',
    url: 'https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c',
  },
  {
    label: en ? 'Answer Engines Optimization · BL directory entry' : 'Answer Engines Optimization · Ficha de BL en el directorio',
    url: 'https://answerenginesoptimization.ai/' + (en ? 'directory' : 'es/directorio') + '/bl-marketing/',
  },
]

export const geoCheck = {
  es: {
    slug: 'como-saber-si-chatgpt-cita-mi-negocio',
    title: '¿ChatGPT cita a tu negocio?',
    kicker: 'GEO · Búsqueda con IA',
    description: 'Probá tres preguntas sin nombrar tu marca. Registrá menciones, citas y errores en ChatGPT, Google o Perplexity con una planilla descargable.',
    lead: 'Para comprobar si una IA cita tu web, hacé una pregunta de compra sin mencionar tu marca, abrí las fuentes y verificá a qué dominio llega cada enlace. Si un asistente recomienda tu negocio y enlaza a una guía de terceros, tenés una mención. La cita se la llevó la guía.',
    sections: [
      {
        title: 'Empezá con una decisión real',
        paragraphs: [
          'Una familia en Benavídez busca un salón para 80 invitados. Tiene dos dudas que pueden cambiar la reserva. ¿Entran todos bajo techo si llueve? ¿Hay un recorrido accesible desde el auto hasta la mesa?',
          'Probá las preguntas en conversaciones nuevas, con la búsqueda web habilitada cuando esté disponible. Usá el mismo idioma, localidad y plataforma en cada ronda. Anotá la fecha y si hubo una respuesta con fuentes. Guardá las preguntas por nombre de marca para otra prueba.',
        ],
        items: [
          '¿Qué salones de Benavídez reciben a 80 invitados sentados?',
          '¿Dónde puedo hacer una fiesta para 80 personas en Benavídez si llueve?',
          '¿Qué salones de Benavídez detallan el acceso para personas que usan silla de ruedas?',
        ],
      },
      {
        title: 'Abrí la fuente antes de contarla',
        paragraphs: [
          'Contá cada respuesta una sola vez por indicador, aunque la IA repita el nombre o incluya tres enlaces al mismo sitio. Una cita directa requiere que hayas abierto el enlace y confirmado que lleva a tu dominio. Revisá aparte si el texto de la página respalda lo que dijo el asistente.',
          'Un ejemplo de Pilar. El 25 de diciembre de 2026 revisamos la ficha de BL Marketing que postulamos al directorio Answer Engines Optimization. Enlazaba a cinco destinos de nuestra web, entre ellos esta guía. Si un asistente nombra a BL y cita solo la ficha, anotamos una mención y cero citas directas. Para contar una cita a esta guía, el enlace de la respuesta tiene que llegar a la guía.',
          'Podés probarlo en el registro de abajo. Abrí «Localidad, fuente y exactitud», indicá tu sitio y pegá la dirección final que aparece después de abrir la fuente. Si la IA incluye varias fuentes, revisá cada una y guardá en la fila la que respalda tu conclusión.',
        ],
        table: [
          ['Respuesta observada', 'Mención', 'Cita al sitio'],
          ['Nombra al salón y enlaza su página', 'Sí', 'Sí'],
          ['Nombra al salón y enlaza una guía local', 'Sí', 'No'],
          ['Enlaza la ficha propia sin nombrar al salón', 'No', 'Sí'],
          ['Solo ofrece consejos generales', 'No', 'No'],
        ],
      },
      {
        title: 'Qué corregir en la página',
        example: {
          area: 'sanFernando',
          text: '¿Hay lugar el sábado para una lancha de 6,5 m de largo y 2,3 m de ancho? Si la página solo publica las medidas admitidas y el asistente asegura que hay cupo, marcá la disponibilidad como dato sin respaldo. En la web, explicá quién confirma la fecha y qué medidas necesita.',
          action: 'Armar la consulta para una guardería náutica en San Fernando',
        },
        paragraphs: [
          'Supongamos que la web anuncia capacidad para 100 personas. La respuesta de la IA dice que entran 80 si llueve, pero el salón tiene lugar para 60 bajo techo. La fuente es correcta y el dato, equivocado. En este ejemplo ficticio conviene publicar la capacidad de cada espacio junto al tipo de armado.',
          'Un texto útil sería “Con mesas y pista, el jardín admite 100 invitados y el salón cubierto, 60. Para una fiesta de 80 personas hay que confirmar una carpa adicional”. Sumá un plano y la fecha de revisión. Para el acceso, describí el recorrido que verificaste y cualquier escalón. No deduzcas accesibilidad a partir de una foto.',
          'Revisá la página desde el celular y la versión de texto disponible para los buscadores. Si el dato figura solo en una historia de Instagram o en una imagen, publicalo también en el sitio. Si un directorio conserva información vieja, pedile que corrija el dato con el enlace de respaldo.',
        ],
      },
      {
        title: 'Cómo leer una muestra chica',
        paragraphs: [
          'Ejemplo hipotético. En tres respuestas, dos nombran tu salón y una enlaza tu web. Son 2 de 3 menciones y 1 de 3 citas directas. Pueden coincidir en una misma respuesta. Una consulta que dio error técnico se repite o se deja pendiente.',
          'Repetí la ronda después de que el buscador vuelva a leer la página. Conservá cada resultado, incluso cuando tu marca no aparece. Compará la misma pregunta y plataforma, porque una respuesta puede variar con el contexto. Tres pruebas sirven para detectar un error, pero no estiman cuántos compradores te ven.',
        ],
      },
      {
        title: 'Del enlace a una consulta',
        paragraphs: [
          'En Google, comprobá con Inspección de URLs si la página está indexada. Revisá los permisos de las funciones de IA y la posibilidad de mostrar un fragmento. Para ChatGPT y Perplexity, comprobá que el sitio permita a OAI-SearchBot y PerplexityBot leer la página. Permitir el acceso no garantiza que te citen.',
          'Si aparece el informe de IA generativa en Search Console, consultá las impresiones y los clics de la Búsqueda de Google. La aplicación de Gemini queda fuera de ese informe. En Bing Webmaster Tools, AI Performance muestra qué páginas se citan en las experiencias compatibles.',
          'En Analytics, separá las visitas con referencia identificable de los clics a WhatsApp. Una persona puede abrir el chat y cerrar la ventana. Antes de contar una reserva, verificá la conversación y el pago con tu equipo.',
        ],
      },
    ],
    takeaway: 'Si el asistente se equivoca, guardá la frase y la URL que usó. Eso te dice qué dato revisar en la web y qué pregunta repetir después.',
    sources: sources(false),
  },
  en: {
    slug: 'check-if-chatgpt-cites-your-business',
    title: 'Does ChatGPT cite your business?',
    kicker: 'GEO · AI search',
    description: 'Try three unbranded questions and track mentions, links and errors across ChatGPT, Google or Perplexity with a downloadable worksheet.',
    lead: 'Ask a buying question without naming your business. Open the sources and check where each link takes you. If an assistant recommends your venue and links to a local directory, your brand got a mention and the directory earned the citation.',
    sections: [
      {
        title: 'Start with a real decision',
        paragraphs: [
          'A family in Benavídez needs a venue for 80 guests. Two questions could change the booking. Can everyone move indoors if it rains? Can a wheelchair user get from the car to the table?',
          'Use fresh conversations with web search enabled where available. Keep the language, location and platform consistent between rounds. Record the date and whether the answer included sources. Save searches by brand name for a separate test.',
        ],
        items: [
          'Which venues in Benavídez can seat 80 people?',
          'Where can I host a party for 80 in Benavídez if it rains?',
          'Which venues in Benavídez describe access for wheelchair users?',
        ],
      },
      {
        title: 'Open the source before counting it',
        paragraphs: [
          'Count an answer once per measure even if it repeats a name or provides several links to the same website. Confirm the link resolves to your domain before counting a direct citation. Check separately whether the page supports the claim.',
          'An example from Pilar, Argentina. On 25 December 2026 we checked the BL Marketing listing we submitted to the Answer Engines Optimization directory. It linked to five destinations on our site, including this guide. If an assistant names BL and cites only the directory listing, we record one mention and zero direct citations. To count a citation to this guide, the link in the answer must lead here.',
          'Try it in the log below. Open “Location, source and accuracy”, enter your website and paste the final address you see after opening the source. If the answer links to several sources, check each one and save the one that supports your conclusion in the row.',
        ],
        table: [
          ['What the answer does', 'Mention', 'Site citation'],
          ['Names the venue and links to its page', 'Yes', 'Yes'],
          ['Names the venue and links to a directory', 'Yes', 'No'],
          ['Links to its page without naming the venue', 'No', 'Yes'],
          ['Only offers general advice', 'No', 'No'],
        ],
      },
      {
        title: 'Decide which detail to fix',
        example: {
          area: 'sanFernando',
          text: 'Try asking “Is there space this Saturday for a boat 6.5 m long and 2.3 m wide?” If a page only lists size limits and the assistant claims a berth is available, mark availability as unsupported. Explain on the page who confirms the date and which measurements they need.',
          action: 'Build a boat storage enquiry for San Fernando',
        },
        paragraphs: [
          'Imagine the venue advertises room for 100. An AI answer says 80 people can fit if it rains, yet the indoor space only seats 60. The link is right and the claim is wrong. In this example the missing detail is capacity by space and layout.',
          'Try wording like “With tables and a dance floor, our garden seats 100 and our indoor hall seats 60. Parties of 80 need a separate marquee reservation.” Include a floor plan and the date you checked the information. Describe the accessible route you actually inspected, including any steps. A photo alone cannot establish accessibility.',
          'Check the page on a phone and inspect the text available to crawlers. If capacity appears only in a social story or image, add the information to the website. If a directory lists an old number, send the correction with a supporting link.',
        ],
      },
      {
        title: 'Read a small sample carefully',
        paragraphs: [
          'In a hypothetical round of three answers, two name the venue and one links to the website. That gives two mentions out of three and one direct citation out of three. Both can happen in the same answer. Retry requests that failed technically or leave them pending.',
          'Repeat the test after the page has been crawled again. Keep every result, including answers that leave you out. Compare like questions on the same platform. Context can change an answer. Three checks can expose a mistake but cannot tell you how many prospective customers see your business.',
        ],
      },
      {
        title: 'From a citation to an enquiry',
        paragraphs: [
          'Use URL Inspection in Google Search Console to check indexing and review eligibility for snippets and AI features. Make sure OAI-SearchBot and PerplexityBot can read the page for ChatGPT and Perplexity search. Access alone cannot guarantee a citation.',
          'When available, the generative AI performance report in Search Console covers impressions and clicks from Google Search. It excludes the Gemini app. The AI Performance report in Bing Webmaster Tools shows pages cited in supported experiences.',
          'Use analytics to separate identifiable referral visits from WhatsApp clicks. Someone can open a chat and close it immediately. Check your conversation and payment records before counting a booking.',
        ],
      },
    ],
    takeaway: 'When an assistant makes a mistake, keep the exact statement and the URL it cited. That gives you a detail to verify and a question to repeat after the change.',
    sources: sources(true),
  },
  related: ['seo', 'benavidez', 'zonaNorte', 'web', 'measure'],
}
