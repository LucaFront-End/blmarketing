// One cover, visual treatment and 3D scene for each edition.
export const published = '2026-12-20'
export const editions = {
  budget: {
    scene: 'google',
    cover: 'rodajes/nazaret-a',
    tone: '#c7efdf',
    dark: '#10644b',
    service: 'google',
    tool: ['Calculá tu tope por consulta', 'Find your enquiry cost limit'],
  },
  shoot: {
    scene: 'film',
    cover: 'rodajes/alma-a',
    tone: '#ffdbbb',
    dark: '#944522',
    service: 'film',
    tool: ['Prepará tu rodaje', 'Plan your shoot'],
  },
  tables: {
    scene: 'gao',
    cover: 'rodajes/malbicho-b',
    tone: '#ffded7',
    dark: '#93402d',
    service: 'meta',
    tool: ['Medí la asistencia', 'Track attendance'],
  },
  maps: {
    scene: 'seo',
    cover: 'rodajes/calafate-a',
    tone: '#d6e5ff',
    dark: '#265484',
    service: 'seo',
    tool: ['Revisá tu ficha', 'Check your listing'],
  },
}
export const coverPath = (key, small = false) =>
  '/assets/' + editions[key].cover + (small ? '-sm' : '') + '.webp'

export function estimate(id, values) {
  if (values.length !== 4 || values.some((v) => v === '' || !Number.isFinite(+v) || +v < 0)) return null
  const [a, b, c, d] = values.map(Number)
  if (id === 'budget') {
    const media = a * c - d
    if (!(b > 0 && b <= 100 && c > 0 && Number.isInteger(c) && media >= 0 && Number.isFinite(media)))
      return null
    return [media, ((media / c) * b) / 100, media / 30.4]
  }
  if (![b, c, d].every(Number.isInteger) || c < 1 || b < c || d < c) return null
  return [(100 * c) / b, a / c, a / d]
}
