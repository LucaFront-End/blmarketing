import { readFileSync } from 'node:fs'
import { toolIDs, href, serviceIDs, packageIDs, fieldIDs } from '../src/pages/routes.js'
import { verifiedLastmod } from './sitemap-content.mjs'

const { pages: history } = JSON.parse(readFileSync(new URL('./sitemap-dates.json', import.meta.url), 'utf8'))

const tools = new Set(toolIDs)
const commercial = new Set([
  'home', 'about', 'work', 'services', ...serviceIDs, 'plans', ...packageIDs, ...fieldIDs, 'contact',
])
const prefix = 'https://blmarketing.com.ar'

function xml(rows) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows.map(({ url, lastmod }) => {
      const modified = lastmod ? '<lastmod>' + lastmod + '</lastmod>' : ''
      return '  <url><loc>' + url.replaceAll('&', '&amp;') + '</loc>' + modified + '</url>'
    }),
    '</urlset>',
    '',
  ].join('\n')
}

// Keep the site-wide feed. Subsets let Search Console report coverage of
// commercial pages separately from the tools and the English translations.
export function sitemaps(input, dates = history) {
  const pages = input.map(({ id, en, url, doc }) => ({
    id, en, url,
    lastmod: verifiedLastmod(doc, dates[new URL(url).pathname]),
  }))
  if (new Set(pages.map(({ url }) => url)).size !== pages.length) throw Error('Duplicate sitemap URL')
  const files = { 'sitemap.xml': xml(pages) }
  const business = pages.filter(({ id, en }) => !en && commercial.has(id))
  if (business.length !== commercial.size || business.some(({ id, url }) => url !== prefix + href(id)))
    throw Error('Missing or non-canonical Spanish business page')
  files['sitemap-comercial.xml'] = xml(business)
  files['sitemap-zonas.xml'] = xml(business.filter(({ id }) => href(id).startsWith('/zonas/')))
  for (const en of [false, true]) {
    const items = pages.filter((page) => page.en === en && tools.has(page.id))
    if (items.length !== tools.size || items.some(({ id, url }) => url !== prefix + href(id, en))) {
      throw Error('Missing or non-canonical tool in ' + (en ? 'EN' : 'ES') + ' sitemap')
    }
    files[en ? 'sitemap-tools-en.xml' : 'sitemap-herramientas.xml'] = xml(items)
  }
  return files
}
