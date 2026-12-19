import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { sites, webProjects, webIDs, formats, srcFor } from '../src/pages/webWork.js'
import { href, title } from '../src/pages/routes.js'

test('Web collection groups versions by brand and shares the two existing case routes', () => {
  assert.equal(sites.length, 30)
  assert.equal(new Set(sites.map((x) => x.name)).size, sites.length)
  assert.equal(new Set(sites.map((x) => href(x.id, false))).size, sites.length)
  assert.equal(webIDs.length, 28)
  assert.deepEqual(
    sites.filter((x) => !webProjects[x.id]).map((x) => x.id),
    ['rut', 'vel'],
  )
  for (const entry of sites) {
    assert.ok(formats[entry.format])
    for (const url of [srcFor(entry), srcFor(entry, 1), srcFor(entry, 0, true)]) {
      assert.ok(existsSync(new URL('../public' + url, import.meta.url)), url)
    }
    if (!entry.slug) continue
    assert.equal(entry.steps.length, 2)
    for (const en of [true, false]) {
      assert.equal(href(entry.id, en), (en ? '/en/portfolio/web/' : '/portafolio/web/') + entry.slug + '/')
      assert.ok(title(entry.id, en).includes(entry.name))
      assert.ok(entry.field[+en] && entry.lead[+en])
      for (const step of entry.steps) assert.ok(step[+en] && step[2 + +en])
    }
  }
})

test('Only public demos are embedded and the XV invitation stays anonymous', () => {
  assert.equal(sites.filter((x) => x.url).length, 22)
  const cab = webProjects['site-grupo-cab']
  assert.ok(cab.alt && cab.alt !== cab.url)
  for (const entry of sites) {
    for (const url of [entry.url, entry.alt].filter(Boolean)) {
      assert.match(url, /^https:\/\/[a-z0-9-]+\.vercel\.app$/)
      assert.doesNotMatch(url, /dilo-contenido|cureo/i)
    }
  }
  const xv = webProjects['site-invitacion-xv']
  assert.ok(xv)
  assert.doesNotMatch(JSON.stringify(xv), /https?:|\d{2}[/-]\d{2}[/-]|@/)
})
