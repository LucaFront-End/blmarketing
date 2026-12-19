import { campaigns, picture } from '../pages/campaignData.js'
import { webProjects, homeShot } from '../pages/webWork.js'
import { productions } from '../pages/productionRoutes.js'
import {
  routes,
  groupOf,
  href,
  label,
  intro,
  title,
  fieldIDs,
  serviceIDs,
  packageIDs,
} from '../pages/routes.js'

const origin = 'https://blmarketing.com.ar'
const absolute = (id, en) => origin + href(id, en)

// Shared between the static build and each in-document navigation.
// Read the agency from the original JSON-LD so contact details have one source.
export function pageHead(id, en, existing) {
  const lang = en ? 'en' : 'es-AR'
  const name = title(id, en)
  const description = intro(id, en)
  const url = absolute(id, en)
  const agency = existing?.['@graph']?.find((item) => item['@type'] === 'Organization') ?? existing
  const org = {
    ...(agency?.['@type'] === 'Organization'
      ? agency
      : {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'BL Marketing',
          url: origin + '/',
        }),
    '@id': origin + '/#agency',
  }
  const pageType =
    id === 'about'
      ? 'AboutPage'
      : id === 'contact'
        ? 'ContactPage'
        : ['work', 'plans', 'services'].includes(id)
          ? 'CollectionPage'
          : 'WebPage'
  const crumbs = [...new Set(['home', groupOf(id), id])]
  const graph = [
    org,
    {
      '@type': pageType,
      '@id': url + '#page',
      name,
      url,
      description,
      inLanguage: lang,
      publisher: { '@id': org['@id'] },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((key, j) => ({
        '@type': 'ListItem',
        position: j + 1,
        name: label(key, en),
        item: absolute(key, en),
      })),
    },
  ]
  const markets = {
    pilar: ['Pilar, Buenos Aires, Argentina'],
    sanMiguel: ['San Miguel, Buenos Aires, Argentina', 'Muñiz, Buenos Aires, Argentina'],
    mexico: ['México'],
    gastro: ['Argentina'],
  }
  if (fieldIDs.includes(id) || serviceIDs.includes(id) || packageIDs.includes(id))
    graph.push({
      '@type': 'Service',
      name: fieldIDs.includes(id) ? name.split(' | ')[0] : label(id, en),
      description,
      url,
      areaServed: markets[id] ?? ['AR', 'MX'],
      provider: { '@id': org['@id'] },
    })

  const website = webProjects[id]
  const campaign = campaigns[id]
  const cover = campaign ? picture(campaign, 'web') : website ? homeShot(website) : null
  if (cover)
    graph.push({
      '@type': 'CreativeWork',
      '@id': url + '#project',
      name: (campaign || website).name,
      description,
      creator: { '@id': org['@id'] },
      mainEntityOfPage: { '@id': url + '#page' },
      inLanguage: lang,
      image: origin + cover,
    })
  const work = productions[id]
  if (work) {
    const media = work.editorial ? {} : { image: origin + work.base + '-a.webp' }
    graph.push({
      '@type': 'CreativeWork',
      '@id': url + '#project',
      name: work.brand.name,
      description,
      creator: { '@id': org['@id'] },
      mainEntityOfPage: { '@id': url + '#page' },
      inLanguage: lang,
      ...media,
    })
  }
  const image = {
    pilar: '/assets/galeria/laura-a.webp',
    sanMiguel: '/assets/rodajes/alma-b.webp',
    gastro: '/assets/captacion.webp',
    mexico: '/assets/portadas/jasman.webp',
  }[id]
  return {
    lang,
    name,
    description,
    url,
    alternates: { es: absolute(id, false), en: absolute(id, true), 'x-default': absolute(id, false) },
    og: {
      type: 'website',
      title: name,
      description,
      url,
      site_name: 'BL Marketing',
      ...(image
        ? { image: origin + image, 'image:alt': name }
        : cover
          ? { image: origin + cover, 'image:alt': (campaign || website).name }
          : work && !work.editorial
            ? { image: origin + work.base + '-a.webp', 'image:alt': work.captions[0][+en] }
            : {
                image: origin + '/assets/social-' + (en ? 'en' : 'es') + '.jpg',
                'image:width': '1200',
                'image:height': '630',
              }),
      locale: en ? 'en_US' : 'es_AR',
    },
    schema: id === 'home' ? org : { '@context': 'https://schema.org', '@graph': graph },
  }
}

export function syncHead(id, en, doc = document) {
  doc.documentElement.lang = en ? 'en' : 'es-AR'
  if (!Object.hasOwn(routes, id)) return
  const find = (selector) => doc.head.querySelector(selector)
  const data = find('script[type="application/ld+json"]')
  let existing
  try {
    existing = JSON.parse(data?.textContent || 'null')
  } catch {
    // A hosting extension may have rewritten the original script.
  }
  const { name, description, url, alternates, og, schema } = pageHead(id, en, existing)
  doc.title = name
  // The templates contain all tags. Preserve their nodes, preload hints and scripts.
  find('meta[name="description"]')?.setAttribute('content', description)
  find('link[rel="canonical"]')?.setAttribute('href', url)
  for (const [lang, target] of Object.entries(alternates))
    find('link[rel="alternate"][hreflang="' + lang + '"]')?.setAttribute('href', target)
  for (const key of new Set([...Object.keys(og), 'image:alt', 'image:width', 'image:height'])) {
    const name = 'og:' + key
    let tag = find('meta[property="' + name + '"]')
    if (!(key in og)) {
      tag?.remove?.()
      continue
    }
    if (!tag) {
      tag = doc.createElement('meta')
      tag.setAttribute('property', name)
      doc.head.appendChild(tag)
    }
    tag.setAttribute('content', og[key])
  }
  if (data) data.textContent = JSON.stringify(schema)
}
