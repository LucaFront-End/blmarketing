// Run manually from a trusted, full checkout after committing editorial changes:
//   node scripts/sitemap-history.mjs
// Commit scripts/sitemap-dates.json with the resulting publication history.
// Use --rebuild after changing the fingerprint. No Git or tar needed on Vercel.
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { contentKey } from './sitemap-content.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const scratch = join(root, '.vite')
const file = new URL('./sitemap-dates.json', import.meta.url)
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
if (git('rev-parse', '--is-shallow-repository') !== 'false') throw Error('Fetch the complete Git history first')
const revisions = git('log', '--first-parent', '--reverse', '--format=%H %cI', 'HEAD', '--', 'src').split('\n')
let history = { pages: {} }
if (!process.argv.includes('--rebuild')) {
  try {
    history = JSON.parse(await readFile(file, 'utf8'))
  } catch (e) {
    if (e.code !== 'ENOENT') throw e
  }
}
const start = revisions.findIndex(row => row.startsWith(history.revision + ' ')) + 1
if (history.revision && !start) throw Error('History changed. Run again with --rebuild.')

// Build each historical SSR entry in isolation without touching the working
// tree, the installed dependencies, or the deployed dist/ output.
async function snapshot(rev, date) {
  await mkdir(scratch, { recursive: true })
  if (dirname(await realpath(scratch)) !== await realpath(root)) throw Error('Unexpected scratch path')
  const dir = await mkdtemp(join(scratch, 'sitemap-'))
  try {
    const tar = execFileSync('git', ['archive', '--format=tar', rev, 'src'], { cwd: root, maxBuffer: 32e6 })
    execFileSync('tar', ['-xf', '-'], { cwd: dir, input: tar })
    await build({
      root: dir, configFile: false, publicDir: false, logLevel: 'error',
      plugins: [react()],
      build: { ssr: 'src/entry-server.jsx', outDir: 'render' },
    })
    const { render } = await import(pathToFileURL(join(dir, 'render/entry-server.js')))
    const { routes, href } = await import(pathToFileURL(join(dir, 'src/pages/routes.js')))
    const pages = {}
    let count = 0
    for (const en of [false, true]) {
      for (const id of Object.keys(routes)) {
        const path = href(id, en)
        const key = contentKey(render(en, id))
        if (!key) continue
        const prev = history.pages[path]
        if (prev?.key !== key) count++
        pages[path] = prev?.key === key ? prev : { date, key }
      }
    }
    console.log(rev.slice(0, 7), date, count, 'new or changed pages out of', Object.keys(pages).length)
    return pages
  } finally {
    if (dirname(await realpath(dir)) !== await realpath(scratch) || !dir.startsWith(join(scratch, 'sitemap-')))
      throw Error('Unexpected temporary path')
    await rm(dir, { recursive: true, force: true, maxRetries: 3 })
  }
}

for (const row of revisions.slice(start)) {
  const [revision, timestamp] = row.split(' ')
  const pages = await snapshot(revision, new Date(timestamp).toISOString())
  history = { revision, pages }
}
await writeFile(file, JSON.stringify(history, null, 2) + '\n')
