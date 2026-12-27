import { studySummary } from './studySummary.js'
import { href } from './routes.js'

// District samples describe the partido, including when the guide is for one locality.
const sources = {
  acassuso: ['estateStudy', 'San Isidro'],
  sanIsidro: ['healthStudy', 'San Isidro'],
  nordelta: ['buildStudy', 'Tigre'],
  delViso: ['buildStudy', 'Pilar'],
  google: ['buildStudy'],
  web: ['estateStudy'],
  seo: ['healthStudy'],
}

export function studyNote(id, en) {
  const source = sources[id]
  if (!source) return null
  const [study, district] = source
  const data = studySummary.studies[study]
  const { n, counts } = district ? data.byDistrict[district] : data.sample
  const [examples, action, , last] = counts
  const anchor = district ? '#' + district.toLowerCase().replaceAll(' ', '-') : ''
  const text = (es, english) => en ? english : es
  const note = (title, detail) => ({ title, detail, n, url: href(study, en) + anchor })
  switch (id) {
    case 'acassuso': return note(
      text('¿Buscás casa o querés vender la tuya?', 'House hunting or selling your home?'),
      text(`En el partido de San Isidro, ${action} de ${n} webs inmobiliarias tenían filtros y ${last} ofrecían tasación. Mirá cómo separan los dos recorridos.`,
        `In San Isidro district, ${action} of ${n} real estate sites had search filters and ${last} offered valuations. See how each path starts.`))
    case 'sanIsidro': return note(
      text('¿Puedo ir después del trabajo?', 'Can I book after work?'),
      text(`De ${n} páginas de salud y estética del partido de San Isidro, ${action} permitían pedir turno y ${last} mostraban el horario de la sede. Revisá qué se podía saber antes de escribir.`,
        `Of ${n} clinic and beauty centre pages in San Isidro district, ${action} offered appointment requests and ${last} listed opening hours. See what visitors could check before calling.`))
    case 'nordelta': return note(
      text('¿Hicieron algo parecido en mi zona?', 'Have you done a similar project nearby?'),
      text(`De ${n} firmas de arquitectura y construcción del partido de Tigre, ${examples} mostraban proyectos y ${action} ubicaban alguna obra. Explorá los ejemplos antes de armar tu portfolio.`,
        `Of ${n} architecture and construction firms in Tigre district, ${examples} showed projects and ${action} named a project location. Explore examples for your own portfolio.`))
    case 'delViso': return note(
      text('¿Hasta dónde llega el camión?', 'How far does the truck go?'),
      text(`En el partido de Pilar, ${action} de ${n} webs de construcción y arquitectura ubicaban una obra. Si vendés materiales, indicá también si entregás ahí y qué datos necesitás para cotizar el flete.`,
        `In Pilar district, ${action} of ${n} construction and architecture sites named a project location. If you supply materials, explain whether you deliver there and how to get a freight quote.`))
    case 'google': return note(
      text('Después del anuncio, ¿cómo pido presupuesto?', 'After the ad, how do I get a quote?'),
      text(`Revisamos ${n} webs de construcción y arquitectura en Zona Norte. ${examples} mostraban proyectos y ${last} invitaban a pedir presupuesto. Probá llegar desde tu anuncio hasta ese pedido.`,
        `We checked ${n} construction and architecture sites in Zona Norte. ${examples} showed projects and ${last} explicitly invited quote requests. Try following that path from your ad.`))
    case 'web': return note(
      text('El dueño que quiere tasar, ¿dónde entra?', 'Where does a seller request a valuation?'),
      text(`En ${n} webs inmobiliarias de Zona Norte encontramos ${examples} catálogos y ${last} opciones para pedir una tasación. Mirá qué puede hacer quien llega a tu web para vender.`,
        `Across ${n} real estate sites in Zona Norte, ${examples} showed listings and ${last} offered a valuation request. See how a site can guide a seller.`))
    case 'seo': return note(
      text('¿Dónde se puede comprobar el horario?', 'Where can visitors verify opening hours?'),
      text(`En Zona Norte, ${action} de ${n} páginas de salud y estética ofrecían pedir turno y ${last} publicaban horarios. Compará lo que dice tu ficha de Google con lo que se lee en tu web.`,
        `In Zona Norte, ${action} of ${n} clinic and beauty centre pages offered appointment requests and ${last} listed hours. Compare your Google Business Profile with what visitors can read on your site.`))
  }
}
