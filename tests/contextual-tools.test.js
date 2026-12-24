import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { answers } from '../src/tools/answers.js'
import { articleIDs, serviceIDs, packageIDs, fieldIDs, toolIDs, resolvePath, href } from '../src/pages/routes.js'

test('Contextual links are visible in initial HTML in both languages, without interaction', async (t) => {
  // Load the actual prerender entry without building the site or listening on a port.
  const server = await createServer({
    configFile: false,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    logLevel: 'silent',
  })
  t.after(() => server.close())
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  const sources = [...articleIDs, ...serviceIDs, ...packageIDs, ...fieldIDs, 'measure', 'story-vespucio']
  const destinations = {}
  for (const id of sources) {
    for (const en of [false, true]) {
      const html = render(en, id)
      const page = href(id, en)
      const notes = [...html.matchAll(/<p class="bl-tool-note">([\s\S]*?)<\/p>/g)]
      assert.equal(notes.length, 1, page)
      const note = notes[0][1]
      assert.doesNotMatch(note, /\[|\]|hidden|nofollow/i, page)
      const links = [...note.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)]
      assert.ok(links.length >= 1 && links.length <= 2, page)
      const targets = links.map(([, path, text]) => {
        const target = resolvePath(path).id
        assert.ok(toolIDs.includes(target), page + ' → ' + path)
        assert.equal(path, href(target, en))
        assert.ok(text.trim().length > 5, path)
        return target
      })
      assert.equal(new Set(targets).size, targets.length, page)
      if (en) assert.deepEqual(targets, destinations[id], page)
      else destinations[id] = targets
    }
  }
  for (const id of ['budget', 'google', 'web', 'captacion']) {
    assert.ok(destinations[id].includes('landingAudit'), id)
  }
  for (const id of ['escobar', 'mexico', 'story-vespucio']) {
    assert.ok(destinations[id].includes('reorderPoint'), id)
  }
  assert.doesNotMatch(render(false, 'story-miguel'), /bl-tool-note/)
  // Check link order as well as the set of tools. Both URLs can be valid
  // while the buyer profile and the product checklist open in reverse.
  assert.deepEqual(destinations.garin, ['b2bPersona', 'productAudit'])
  assert.deepEqual(destinations.sanFernando, ['landingAudit', 'leadQuality'])
  for (const [article, area] of Object.entries({
    shoot: 'grandBourg', tables: 'bellaVista', chatSales: 'joseCPaz', geoCheck: 'sanFernando',
  })) {
    for (const en of [false, true]) {
      const html = render(en, article)
      const examples = [...html.matchAll(/<p class="jn-example">[\s\S]*?<a href="([^"]+)">([^<]+)<\/a>/g)]
      assert.equal(examples.length, 1, href(article, en))
      assert.equal(examples[0][1], href(area, en))
      assert.ok(examples[0][2].length > 12)
    }
  }
  for (const [id, [question, answer]] of Object.entries(answers)) {
    assert.ok(toolIDs.includes(id))
    for (const en of [false, true]) {
      const html = render(en, id)
      assert.ok(html.includes(question[+en]), href(id, en))
      assert.ok(html.includes(answer[+en]), href(id, en))
    }
  }
})
