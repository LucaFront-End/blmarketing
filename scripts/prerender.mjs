import { build } from 'vite'
import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises'
import { routes, href, isCasePage } from '../src/pages/routes.js'
import { pageHead } from '../src/navigation/head.js'

// Every URL works independently on a static host, before hydration.
await build({
  build: { ssr: 'src/entry-server.jsx', outDir: '.ssr', emptyOutDir: true, copyPublicDir: false },
})
const { render } = await import('../.ssr/entry-server.js')
const chunks = (await readdir('dist/assets')).filter((file) =>
  /^(three|pilot|pilotScene|flight|ui)-.+\.js$/.test(file),
)
const xml = []
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const target = '<div id="root"></div>'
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
    await writeFile('dist/404.html', missing)
  }
  for (const id of Object.keys(routes)) {
    const isHome = id === 'home'
    const canonical = href(id, en)
    const { name, description, url, alternates, og, schema } = pageHead(id, en, homeOrg)
    const doc = render(en, id)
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
    if (!isHome)
      html = html.replace(
        /<link rel="preload" as="image"[^>]*>/g,
        isCasePage(id) ? '' : '<link rel="preload" as="image" href="/assets/orbit/hero-s.webp">',
      )
    if (!isCasePage(id))
      html = html.replace(
        '</head>',
        '<link rel="preload" as="image" href="/assets/cloud-s.webp" fetchpriority="low"></head>',
      )
    const preloads = chunks
      .filter((file) =>
        isHome ? !file.startsWith('pilotScene') : !isCasePage(id) && /^(pilot|three)/.test(file),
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
    await writeFile('dist' + canonical + 'index.html', html)
    xml.push('  <url><loc>' + url + '</loc></url>')
  }
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...xml,
  '</urlset>',
  '',
].join('\n')
await writeFile('dist/sitemap.xml', sitemap)
console.log('BL · ' + xml.length + ' static pages')
