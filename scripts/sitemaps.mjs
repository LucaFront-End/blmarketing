import { toolIDs, href } from '../src/pages/routes.js'

const tools = new Set(toolIDs)
const prefix = 'https://blmarketing.com.ar'

function xml(rows) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows.map(({ url }) => '  <url><loc>' + url.replaceAll('&', '&amp;') + '</loc></url>'),
    '</urlset>',
    '',
  ].join('\n')
}

// Keep the established site-wide feed. The two additional feeds are filters
// for Search Console reporting, each excluding the directory and translations.
export function sitemaps(pages) {
  if (new Set(pages.map(({ url }) => url)).size !== pages.length) throw Error('Duplicate sitemap URL')
  const files = { 'sitemap.xml': xml(pages) }
  for (const en of [false, true]) {
    const items = pages.filter((page) => page.en === en && tools.has(page.id))
    if (items.length !== tools.size || items.some(({ id, url }) => url !== prefix + href(id, en))) {
      throw Error('Missing or non-canonical tool in ' + (en ? 'EN' : 'ES') + ' sitemap')
    }
    files[en ? 'sitemap-tools-en.xml' : 'sitemap-herramientas.xml'] = xml(items)
  }
  return files
}
