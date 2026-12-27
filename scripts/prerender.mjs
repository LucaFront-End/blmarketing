import { build } from 'vite'
import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises'
import { routes, href, isCasePage, journalIDs, resourceIDs, studyIDs } from '../src/pages/routes.js'
import { sheets } from '../src/tools/sheets.js'
import { templates } from '../src/tools/templates.js'
import { csv } from '../src/tools/csv.js'
import { guideSheets } from '../src/pages/guideSheets.js'
import { studyData, studyCSV, studyZIP } from '../src/pages/studyData.js'
import { restaurantDistrictCSV, restaurantDistrictRows } from '../src/pages/studyUsage.js'
import { studyDownload } from './studyDownload.mjs'
import { csvPath, exportRows } from '../src/pages/observatoryData.js'
import { pageHead } from '../src/navigation/head.js'
import { sitemaps } from './sitemaps.mjs'

// Every URL works independently on a static host, before hydration.
await build({
  build: { ssr: 'src/entry-server.jsx', outDir: '.ssr', emptyOutDir: true, copyPublicDir: false },
})
const { render } = await import('../.ssr/entry-server.js')
const files = await readdir('dist/assets')
const chunks = files.filter((file) => /^(three|pilot|pilotScene|flight|ui)-.+\.js$/.test(file))
// Direct visits to inner pages need the styles before React hydrates the HTML.
const siteJS = files.find((file) => /^Site-.+\.js$/.test(file))
const siteCSS = files.find((file) => /^Site-.+\.css$/.test(file))
if (!siteJS || !siteCSS) throw Error('Missing page assets: ' + [siteJS, siteCSS].join(', '))
const toolsJS = files.find((file) => /^Tools-.+\.js$/.test(file))
const toolsCSS = files.find((file) => /^Tools-.+\.css$/.test(file))
if (!toolsJS || !toolsCSS) throw Error('Missing tool assets')
const studyJS = files.find((file) => /^Observatory-.+\.js$/.test(file))
const studyCSS = files.find((file) => /^Observatory-.+\.css$/.test(file))
if (!studyJS || !studyCSS) throw Error('Missing Observatory assets')
function withSite(html, id) {
  return html.replace(
    '</head>',
    [
      '<link rel="stylesheet" crossorigin href="/assets/' + siteCSS + '">',
      '<link rel="modulepreload" crossorigin href="/assets/' + siteJS + '">',
      ...(id === 'research' || studyIDs.includes(id)
        ? [
            '<link rel="stylesheet" crossorigin href="/assets/' + studyCSS + '">',
            '<link rel="modulepreload" crossorigin href="/assets/' + studyJS + '">',
          ]
        : []),
      ...(resourceIDs.includes(id)
        ? [
            '<link rel="stylesheet" crossorigin href="/assets/' + toolsCSS + '">',
            '<link rel="modulepreload" crossorigin href="/assets/' + toolsJS + '">',
          ]
        : []),
      '</head>',
    ].join('\n'),
  )
}
await mkdir('dist/recursos', { recursive: true })
for (const study of Object.values(studyData)) {
  for (const en of [false, true]) {
    const { data, zip } = studyDownload(study, en)
    await writeFile('dist' + studyCSV(study.id, en), data)
    await writeFile('dist' + studyZIP(study.id, en), zip)
  }
}
for (const en of [false, true]) {
  await writeFile('dist' + csvPath(en), csv(exportRows(en), en))
  await writeFile('dist' + restaurantDistrictCSV(en), csv(restaurantDistrictRows(en), en))
}
for (const { slug, rows } of Object.values({...templates,...sheets, ...guideSheets})) {
  for (const lang of [0, 1])
    await writeFile('dist/recursos/' + slug[lang] + '.csv', csv(rows[lang], Boolean(lang)))
}
const pages = []
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const target = '<div id="root"></div>'
const posterHint = '<link rel="preload" as="image" href="/assets/orbit/hero-s.webp"/>'
const homeOrg = JSON.parse(
  (await readFile('dist/index.html', 'utf8'))
    .split('<script type="application/ld+json">')[1]
    .split('</script>')[0],
)
for (const en of [false, true]) {
  const file = en ? 'dist/en/index.html' : 'dist/index.html'
  const template = await readFile(file, 'utf8')
  if (!template.includes(target)) throw Error('Missing React mount in ' + file)
  if (!en) {
    // Provide a genuine not-found document for static hosts, without a home canonical.
    const missing = template
      .replace(
        /<title>[\s\S]*?(?=<link rel="preload")/,
        '<title>Página no encontrada | BL Marketing</title><meta name="robots" content="noindex">',
      )
      .replace(/<script type="application\/ld\+json">.*?<\/script>/, '')
      .replace(/<link rel="preload" as="image"[^>]*>/g, '')
      .replace(target, () => '<div id="root">' + render(false, 'missing') + '</div>')
    await writeFile('dist/404.html', withSite(missing))
  }
  for (const id of Object.keys(routes)) {
    const isHome = id === 'home'
    // These covers show the static poster first. PagePilot starts the model after paint.
    const preloadModel = !isCasePage(id) && !journalIDs.includes(id) && !resourceIDs.includes(id)
    const canonical = href(id, en)
    const { name, description, url, alternates, og, schema } = pageHead(id, en, homeOrg)
    // Keep the earlier hint in the head. On home, only remove React's hint
    // when the responsive sizes and sources match the template's preload.
    const usePoster = !isHome && !isCasePage(id)
    const rendered = render(en, id)
    let doc = usePoster ? rendered.replace(posterHint, '') : rendered
    if (isHome) {
      const responsive = /<link rel="preload" as="image"[^>]*imagesrcset="([^"]*hero-s\.webp[^"]*)" imagesizes="([^"]+)"[^>]*>/i
      const headHint = template.match(responsive)
      const bodyHint = rendered.match(responsive)
      if (headHint && bodyHint && headHint[1] === bodyHint[1] && headHint[2] === bodyHint[2])
        doc = rendered.replace(bodyHint[0], '')
    }
    if ((doc.match(/<h1[ >]/g) || []).length !== 1) throw Error('Expected one page heading at ' + canonical)
    const tags = [
      '<title>' + escape(name) + '</title>',
      '<meta name="description" content="' + escape(description) + '">',
      '<meta name="theme-color" content="#fafbf7">',
      '<link rel="canonical" href="' + url + '">',
      ...Object.entries(alternates).map(
        ([loc, target]) => '<link rel="alternate" hreflang="' + loc + '" href="' + target + '">',
      ),
      ...Object.entries(og).map(([k, v]) => '<meta property="og:' + k + '" content="' + escape(v) + '">'),
      '<meta name="twitter:card" content="summary_large_image">',
    ]
    let html = template.replace(/<title>[\s\S]*?(?=<link rel="preload")/, () => tags.join('\n') + '\n')
    if (!isHome) html = html.replace(/<link rel="preload" as="image"[^>]*>/g, usePoster ? posterHint : '')
    if (preloadModel)
      html = html.replace(
        '</head>',
        '<link rel="preload" as="image" href="/assets/cloud-s.webp" fetchpriority="low"></head>',
      )
    const preloads = (preloadModel ? chunks : [])
      .filter((file) =>
        isHome ? !file.startsWith('pilotScene') : /^(pilot|three)/.test(file),
      )
      .map((file) => '<link rel="modulepreload" crossorigin href="/assets/' + file + '">')
      .join('\n')
    html = html
      .replace(
        /<script type="application\/ld\+json">.*?<\/script>/,
        () => '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>',
      )
      .replace('</head>', preloads + '\n</head>')
      .replace(target, () => '<div id="root">' + doc + '</div>')
    await mkdir('dist' + canonical, { recursive: true })
    await writeFile('dist' + canonical + 'index.html', isHome ? html : withSite(html, id))
    pages.push({ id, en, url, doc })
  }
}
for (const [filename, xml] of Object.entries(sitemaps(pages))) {
  await writeFile('dist/' + filename, xml)
}
console.log('BL · ' + pages.length + ' static pages')
