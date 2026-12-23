import { studyData, studyCSV } from '../pages/studyData.js'
import { studyUsage } from '../pages/studyUsage.js'
import { toolMeta } from '../tools/metadata.js'
import { localEntries } from '../pages/localAreas.js'
import { campaigns, picture } from '../pages/campaignData.js'
import { webProjects, homeShot } from '../pages/webWork.js'
import { productions } from '../pages/productionRoutes.js'
import { blogPosts } from '../pages/blogPosts.js'
import { published, coverPath } from '../pages/editions.js'
import {
  publicOrigin as origin,
  routes,
  articleIDs,
  caseIDs,
  groupOf,
  href,
  label,
  intro,
  title,
  fieldIDs,
  serviceIDs,
  packageIDs,
} from '../pages/routes.js'

const absolute = (id, en) => origin + href(id, en)
const highlights = {
  cho: '/assets/m_cholitaigg.jpg',
  gao: '/assets/m_gaorigg.jpg',
  vel: '/assets/velvet.jpg',
  rut: '/assets/ruta.jpg',
}

// These are areas served from Pilar. The directory and the individual pages
// must describe exactly the same places, including the district when needed.
const regionalCoverage = {
  pilar: ['Pilar, Buenos Aires, Argentina'],
  sanMiguel: ['San Miguel, Buenos Aires, Argentina', 'Muñiz, Buenos Aires, Argentina'],
  escobar: ['Escobar, Buenos Aires, Argentina'],
  tigre: ['Tigre, Buenos Aires, Argentina'],
  nordelta: ['Nordelta, Tigre, Buenos Aires, Argentina'],
  sanIsidro: ['San Isidro, Buenos Aires, Argentina'],
  ...localEntries(({ name, district }) => [
    [name, district, 'Buenos Aires', 'Argentina'].filter(Boolean).join(', '),
  ]),
}
const markets = {
  ...regionalCoverage,
  zonaNorte: Object.values(regionalCoverage).flat(),
  mexico: ['México'],
  gastro: ['Zona Norte, Buenos Aires, Argentina', 'Argentina'],
  google: ['Pilar, Buenos Aires, Argentina', 'Zona Norte, Buenos Aires, Argentina', 'Argentina', 'México'],
}

// Each plan is also linked in the corresponding page's visible content.
const relatedPlan = {
  pilar: 'captacion', sanMiguel: 'captacion', gastro: 'captacion',
  meta: 'captacion', google: 'escala', seo: 'escala',
}
const specialities = {
  pilar: ['Producción de reels y gestión de Meta Ads', 'On-site reels and Meta Ads management'],
  sanMiguel: ['Redes sociales y campañas de WhatsApp', 'Social media and WhatsApp campaigns'],
  gastro: ['Marketing gastronómico', 'Restaurant marketing'],
  seo: ['SEO y GEO con medición de citas', 'SEO and GEO with citation tracking'],
}

// Shared between the static build and each in-document navigation.
// Read the agency from the original JSON-LD so contact details have one source.
export function pageHead(id, en, existing) {
  const lang = en ? 'en' : 'es-AR'
  const name = title(id, en)
  const description = intro(id, en)
  const url = absolute(id, en)
  const agency = existing?.['@graph']?.find((item) => item['@type'] === 'Organization') ?? existing
  const org = {
    '@type': 'Organization',
    name: 'BL Marketing',
    url: origin + '/',
    logo: origin + '/assets/bl.svg',
    description: intro('home', en),
    location: {
      '@type': 'City', name: 'Pilar',
      containedInPlace: {
        '@type': 'State', name: 'Buenos Aires',
        containedInPlace: { '@type': 'Country', name: 'Argentina' },
      },
    },
    sameAs: ['https://www.directoriopro.com/ar/servicio/bl-marketing'],
    areaServed: ['Argentina', 'México'],
    ...(agency?.contactPoint && { contactPoint: agency.contactPoint }),
    ...(agency?.contactPoint?.telephone && { telephone: agency.contactPoint.telephone }),
    '@id': origin + '/#agency',
  }
  const site = {
    '@type': 'WebSite',
    '@id': origin + '/#website',
    url: origin + '/',
    name: org.name,
    inLanguage: ['es-AR', 'en'],
    publisher: { '@id': org['@id'] },
  }
  const pageType =
    id === 'about'
      ? 'AboutPage'
      : id === 'contact'
        ? 'ContactPage'
        : ['work', 'plans', 'services', 'blog', 'tools'].includes(id)
          ? 'CollectionPage'
          : 'WebPage'
  const page = {
    '@type': pageType,
    '@id': url + '#page',
    name,
    url,
    description,
    inLanguage: lang,
    isPartOf: { '@id': site['@id'] },
    publisher: { '@id': org['@id'] },
  }
  const graph = [org, page]
  if (['home', 'about', 'contact'].includes(id)) page.mainEntity = { '@id': org['@id'] }
  if (id === 'about') {
    page.mentions = ['pilar', 'sanMiguel', 'gastro', 'meta', 'google', 'seo'].map(key => ({
      '@id': absolute(key, en) + '#service',
    }))
  }
  if (id !== 'home') {
    const region = Object.hasOwn(regionalCoverage, id) ? ['zonaNorte'] : []
    const crumbs = [...new Set(['home', groupOf(id), ...region, id])]
    page.breadcrumb = { '@id': url + '#breadcrumb' }
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': page.breadcrumb['@id'],
      itemListElement: crumbs.map((key, j) => ({
        '@type': 'ListItem',
        position: j + 1,
        name: label(key, en),
        item: absolute(key, en),
      })),
    })
  }
  if (id === 'research') {
    graph.push({
      '@type': 'ItemList', '@id': url + '#estudios', name: name.split(' | ')[0],
      itemListElement: Object.keys(studyData).map((slug,i)=>({
        '@type':'ListItem', position:i+1, name:title(slug,en), url:absolute(slug,en),
      })),
    })
  }
  if (Object.hasOwn(studyData, id)) {
    const study = studyData[id]
    const usage = studyUsage(en)
    graph.push({
      '@type': 'Dataset', '@id': url + '#dataset', name: name.split(' | ')[0],
      description, url, inLanguage: lang, creator: { '@id': org['@id'] },
      isAccessibleForFree: true,
      license: { '@type': 'CreativeWork', name: usage.name, url: origin + usage.path },
      mainEntityOfPage: { '@id': page['@id'] },
      spatialCoverage: study.districts.map(town => ({
        '@type': 'Place', name: town + ', Buenos Aires, Argentina',
      })),
      temporalCoverage: '2026-12-22', datePublished: '2026-12-22',
      measurementTechnique: en ? 'Manual review of public entry pages' : 'Revisión manual de páginas públicas de entrada',
      variableMeasured: study.labels.map(t=>t[+en]),
      distribution: {
        '@type': 'DataDownload', encodingFormat: 'text/csv',
        contentUrl: origin + studyCSV(id,en),
      },
    })
  }
  if (id === 'tools') {
    graph.push({
      '@type': 'ItemList',
      '@id': url + '#tools',
      name,
      mainEntityOfPage: { '@id': url + '#page' },
      itemListElement: Object.keys(toolMeta).map((key, j) => ({
        '@type': 'ListItem',
        position: j + 1,
        name: toolMeta[key].title[+en],
        url: absolute(key, en),
      })),
    })
  } else if (toolMeta[id]) {
    const meta = toolMeta[id]
    const template = meta.kind === 'template'
    graph.push({
      '@type': template ? 'DigitalDocument' : 'WebApplication',
      '@id': url + '#tool',
      name: meta.title[+en],
      description,
      url,
      inLanguage: lang,
      isAccessibleForFree: true,
      publisher: { '@id': org['@id'] },
      mainEntityOfPage: { '@id': url + '#page' },
      ...(template
        ? {
            encoding: {
              '@type': 'MediaObject',
              contentUrl: origin + '/recursos/' + meta.slug[+en] + '.csv',
              encodingFormat: 'text/csv',
            },
          }
        : { applicationCategory: 'BusinessApplication', operatingSystem: 'Any' }),
    })
  }
  const directory = id === 'services' ? serviceIDs : id === 'plans' ? packageIDs : null
  if (directory) {
    graph.push({
      '@type': 'ItemList',
      '@id': url + '#catalog',
      mainEntityOfPage: { '@id': url + '#page' },
      name: label(id, en),
      itemListElement: directory.map((key, j) => ({
        '@type': 'ListItem',
        position: j + 1,
        item: {
          '@type': 'Service',
          '@id': absolute(key, en) + '#service',
          name: label(key, en),
          url: absolute(key, en),
          provider: { '@id': org['@id'] },
        },
      })),
    })
  } else if (fieldIDs.includes(id) || serviceIDs.includes(id) || packageIDs.includes(id)) {
    graph.push({
      '@type': 'Service',
      '@id': url + '#service',
      mainEntityOfPage: { '@id': url + '#page' },
      name: fieldIDs.includes(id) ? name.split(' | ')[0] : label(id, en),
      serviceType: specialities[id]?.[+en] ?? (serviceIDs.includes(id) ? label(id, en) : en ? 'Digital marketing' : 'Marketing digital'),
      ...(relatedPlan[id] && {
        isRelatedTo: {
          '@type': 'Service',
          '@id': absolute(relatedPlan[id], en) + '#service',
          name: label(relatedPlan[id], en),
          url: absolute(relatedPlan[id], en),
        },
      }),
      description,
      url,
      areaServed: markets[id] ?? org.areaServed,
      provider: { '@id': org['@id'] },
    })
  }

  const website = webProjects[id]
  const campaign = campaigns[id]
  const cover = campaign ? picture(campaign, 'web') : website ? homeShot(website) : highlights[id]
  const projectName = caseIDs.includes(id) ? label(id, en) : (campaign || website)?.name
  if (cover)
    graph.push({
      '@type': 'CreativeWork',
      '@id': url + '#project',
      name: projectName,
      url,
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
      url,
      description,
      creator: { '@id': org['@id'] },
      mainEntityOfPage: { '@id': url + '#page' },
      inLanguage: lang,
      ...media,
    })
  }
  const article = blogPosts[id]?.[en ? 'en' : 'es']
  const image = article
    ? coverPath(id)
    : {
        ...localEntries(({ cover }) => '/assets/' + cover),
        nordelta: '/assets/portadas/vel.webp',
        escobar: '/assets/rodajes/tarento-a.webp',
        tigre: '/assets/portadas/rut.webp',
        sanIsidro: '/assets/portadas/gestion-legal-integral.webp',
        pilar: '/assets/galeria/laura-a.webp',
        sanMiguel: '/assets/rodajes/alma-b.webp',
        gastro: '/assets/captacion.webp',
        mexico: '/assets/portadas/jasman.webp',
      }[id]
  if (article) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': url + '#article',
      mainEntityOfPage: { '@id': url + '#page' },
      headline: article.title,
      description,
      url,
      articleSection: article.kicker,
      citation: article.sources.map(({ label, url }) => ({ '@type': 'WebPage', name: label, url })),
      image: [origin + image],
      inLanguage: lang,
      datePublished: published(id),
      author: { '@id': org['@id'] },
      publisher: { '@id': org['@id'] },
      isPartOf: { '@id': absolute('blog', en) + '#journal' },
    })
  } else if (id === 'blog') {
    graph.push({
      '@type': 'Blog',
      '@id': url + '#journal',
      mainEntityOfPage: { '@id': url + '#page' },
      url,
      name,
      description,
      inLanguage: lang,
      publisher: { '@id': org['@id'] },
      blogPost: articleIDs.map((key) => ({
        '@type': 'BlogPosting',
        '@id': absolute(key, en) + '#article',
        headline: label(key, en),
        url: absolute(key, en),
        image: [origin + coverPath(key)],
        author: { '@id': org['@id'] },
        datePublished: published(key),
      })),
    })
  }
  // Make the primary entity and its publisher resolvable from a single page,
  // including when the first visit is to a local guide or a specific service.
  const primary = graph.find((item) => item.mainEntityOfPage?.['@id'] === page['@id'])
  if (primary) page.mainEntity = { '@id': primary['@id'] }
  graph.push(site)
  return {
    lang,
    name,
    description,
    url,
    alternates: { es: absolute(id, false), en: absolute(id, true), 'x-default': absolute(id, false) },
    og: {
      type: article ? 'article' : 'website',
      title: name,
      description,
      url,
      site_name: 'BL Marketing',
      ...(image
        ? { image: origin + image, 'image:alt': name }
        : cover
          ? { image: origin + cover, 'image:alt': projectName }
          : work && !work.editorial
            ? { image: origin + work.base + '-a.webp', 'image:alt': work.captions[0][+en] }
            : {
                image: origin + '/assets/social-' + (en ? 'en' : 'es') + '.jpg',
                'image:width': '1200',
                'image:height': '630',
              }),
      locale: en ? 'en_US' : 'es_AR',
    },
    schema: { '@context': 'https://schema.org', '@graph': graph },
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
