import { restaurants, zones } from './observatoryData.js'
import extra from './restaurantExtension.json' with { type: 'json' }
import healthStudy from './clinics.json' with { type: 'json' }
import estateStudy from './realty.json' with { type: 'json' }
import construction from './build.json' with { type: 'json' }

const metadata = {
  "research": {
    "h": [
      "Zona Norte",
      "en datos",
      "Zona Norte",
      "in data"
    ],
    "caption": [
      "Cuatro estudios sobre cómo pedir mesa, turno, tasación o presupuesto en 190 páginas de Zona Norte.",
      "Four studies of how people can book tables, request appointments, get valuations or ask for quotes on 190 local pages."
    ]
  },
  "observatory": {
    "h": [
      "¿Hay mesa",
      "para dos",
      "A table",
      "for two"
    ],
    "caption": [
      "De la carta a la reserva en 100 restaurantes de Zona Norte.",
      "From menu to booking at 100 restaurants in northern Buenos Aires."
    ],
    "csv": "restaurantes-100",
    "labels": [
      [
        "Carta",
        "Menu"
      ],
      [
        "Reservas",
        "Bookings"
      ],
      [
        "WhatsApp",
        "WhatsApp"
      ],
      [
        "Reserva por WhatsApp",
        "Booking via WhatsApp"
      ]
    ],
    "short": [
      [
        "Carta",
        "Menu"
      ],
      [
        "Reserva",
        "Book"
      ],
      [
        "WA",
        "WA"
      ],
      [
        "Reserva por WA",
        "Book via WA"
      ]
    ],
    "steps": [
      0,
      1,
      3
    ],
    "first": [
      "100 restaurantes",
      "100 restaurants"
    ],
    "color": "#c7f5e3"
  },
  "healthStudy": {
    "h": [
      "¿Cuándo",
      "atienden",
      "When are",
      "you open"
    ],
    "caption": [
      "Turnos y horarios en 30 clínicas, consultorios y centros de estética.",
      "Appointments and hours at 30 clinics, practices and beauty centres."
    ],
    "csv": "clinicas-estetica",
    "labels": [
      [
        "Especialidades o tratamientos",
        "Services or specialties"
      ],
      [
        "Solicitud de turno",
        "Appointment request"
      ],
      [
        "WhatsApp",
        "WhatsApp"
      ],
      [
        "Horario de la sede",
        "Branch hours"
      ]
    ],
    "short": [
      [
        "Oferta",
        "Care"
      ],
      [
        "Turno",
        "Book"
      ],
      [
        "WA",
        "WA"
      ],
      [
        "Horario",
        "Hours"
      ]
    ],
    "steps": [
      1,
      2,
      3
    ],
    "first": [
      "30 centros",
      "30 centres"
    ],
    "color": "#dce5ff"
  },
  "estateStudy": {
    "h": [
      "¿Qué vale",
      "mi casa",
      "What’s my",
      "home worth"
    ],
    "caption": [
      "Dos caminos en 30 inmobiliarias. Buscar una propiedad y pedir una tasación.",
      "Two paths at 30 agencies. Finding a property and requesting a valuation."
    ],
    "csv": "inmobiliarias",
    "labels": [
      [
        "Catálogo de propiedades",
        "Property listings"
      ],
      [
        "Buscador o filtros",
        "Search or filters"
      ],
      [
        "WhatsApp",
        "WhatsApp"
      ],
      [
        "Pedir tasación",
        "Request a valuation"
      ]
    ],
    "short": [
      [
        "Oferta",
        "Homes"
      ],
      [
        "Filtros",
        "Filters"
      ],
      [
        "WA",
        "WA"
      ],
      [
        "Tasación",
        "Value"
      ]
    ],
    "steps": [
      1,
      2,
      3
    ],
    "first": [
      "30 inmobiliarias",
      "30 agencies"
    ],
    "color": "#ffe6cb"
  },
  "buildStudy": {
    "h": [
      "¿Me pasan",
      "un precio",
      "Can I get",
      "a quote"
    ],
    "caption": [
      "De la primera obra al presupuesto en 30 constructoras y estudios de arquitectura.",
      "From portfolio to quote at 30 construction firms and architecture studios."
    ],
    "csv": "construccion-arquitectura",
    "labels": [
      [
        "Obras o proyectos",
        "Projects"
      ],
      [
        "Ubicación de una obra",
        "Project location"
      ],
      [
        "WhatsApp",
        "WhatsApp"
      ],
      [
        "Pedir presupuesto",
        "Request a quote"
      ]
    ],
    "short": [
      [
        "Obras",
        "Work"
      ],
      [
        "Lugar",
        "Place"
      ],
      [
        "WA",
        "WA"
      ],
      [
        "Cotizar",
        "Quote"
      ]
    ],
    "steps": [
      0,
      1,
      3
    ],
    "first": [
      "30 firmas",
      "30 firms"
    ],
    "color": "#e8defa"
  }
}
export const overview = metadata.research
const food = restaurants.concat(extra).map(r=>({
  name:r.name, url:r.url, locality:r.locality, district:zones[r.district] || r.district,
  flags:[r.menu,r.book,r.wa,r.via], note:r.note,
}))
// Keep the reason for each WhatsApp mark in the web card and its CSV note.
const buildStudy = construction.map(r => {
  if (!r.chat) return r
  const channel = r.chat === 'widget'
    ? ['El botón de WhatsApp se carga con Joinchat.', 'The WhatsApp button loads through Joinchat.']
    : ['Hay un enlace a WhatsApp en la portada.', 'The home page links to WhatsApp.']
  return { ...r, note: r.note.map((text, i) => text + ' ' + channel[i]) }
})
export function matchesSignal(row, filter) {
  if (!filter) return true
  if (filter === 'link' || filter === 'widget') return row.chat === filter
  return row.flags[Number(filter)]
}
const pages = { observatory:food, healthStudy, estateStudy, buildStudy }
export const count = list => [0,1,2,3].map(i=>list.filter(r=>r.flags[i]).length)
export const studyData = Object.fromEntries(Object.entries(pages).map(([id, rows])=>{
  const districts = [...new Set(rows.map(r=>r.district))]
  const totals = count(rows)
  const all = rows.filter(r=>r.flags.every(Boolean)).length
  return [id, { id, ...metadata[id], rows, totals, all, districts }]
}))
export function studyCSV(id,en) {
  return '/recursos/' + studyData[id].csv + '-zona-norte-2026-' + (en?'en':'es') + '.csv'
}
export const studyZIP = (id,en) => studyCSV(id,en).replace(/\.csv$/, '.zip')
export const studyDate = '2026-12-22'
export function studyRows(id,en) {
  const s=studyData[id]
  const first=en? ['Date','District','Location','Name','Entry page'] : ['Fecha','Partido','Localidad','Nombre','Página de entrada']
  // Keep the first ten columns stable for readers comparing earlier downloads.
  const withReferences = id === 'buildStudy'
  const refs = withReferences ? [
    ...s.labels.map(l => (en ? 'Evidence · ' : 'Referencia · ') + l[+en]),
    en ? 'Additional district source (not scored)' : 'Fuente territorial adicional (sin puntuar)',
  ] : []
  return [
    [...first,...s.labels.map(l=>l[+en]), en ? 'Finding' : 'Observación', ...refs],
    ...s.rows.map(r=>[studyDate, r.district, r.locality, r.name, r.url,
      ...r.flags.map(v=>v ? (en?'Observed':'Observado') : (en?'Not verified':'Sin verificar')), r.note[+en],
      ...(withReferences ? [
        ...r.evidence.map(item => item?.[+en] ?? (en ? 'Not verified on this page' : 'Sin verificar en esta portada')),
        r.districtSource || (en ? 'No additional source recorded' : 'Sin fuente adicional registrada'),
      ] : []),
    ]),
  ]
}
