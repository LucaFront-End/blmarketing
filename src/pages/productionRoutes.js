import { albums } from './clientAlbums.js'

// One URL per client. Gaori has its own sushi train at the existing address.
export const caseKey = (item) => (item.id === 'gaori' ? 'gao' : 'story-' + item.id)
export const productions = Object.fromEntries(
  [...albums.values()].filter((a) => a.id !== 'gaori').map((item) => [caseKey(item), item]),
)
export const productionIDs = Object.keys(productions)
function slugFor(name) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\//g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '')
}
export const productionRoutes = Object.fromEntries(
  productionIDs.map((id) => {
    const { name } = productions[id].brand
    const slug = slugFor(name)
    return [id, ['portafolio/' + slug, 'portfolio/' + slug, name, name]]
  }),
)
export function previewText(id, en) {
  const item = productions[id]
  const name = item.brand.name
  if (item.editorial)
    return en
      ? 'An interactive story and carousel from the editorial plan for ' + name + '.'
      : 'Una historia interactiva y un carrusel del plan de contenidos que armamos para ' + name + '.'
  const first = en ? 'Social media for ' + name + '. ' : 'Redes sociales para ' + name + '. '
  return first + item.access[+en] + ' ' + (en ? 'Explore the creative process.' : 'Mirá el proceso creativo.')
}
