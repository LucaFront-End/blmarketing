import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { href, serviceIDs } from '../src/pages/routes.js'
import { localIDs, localAreas } from '../src/pages/localAreas.js'
import { north } from '../src/pages/northData.js'

test('Each local exercise is linked from a matching service in the initial HTML in both languages', async (t) => {
  const server = await createServer({
    configFile: false,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    logLevel: 'silent',
  })
  t.after(() => server.close())
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  for (const en of [false, true]) {
    const linked = []
    for (const service of serviceIDs) {
      const html = render(en, service)
      const group = html.match(/<div class="br-examples">([\s\S]*?)<\/div>/)?.[1]
      assert.ok(group, href(service, en))
      const anchors = [...group.matchAll(/<a href="([^"]+)">([^<]+)/g)]
      assert.ok(anchors.length >= 1 && anchors.length <= 3)
      for (const [, target, text] of anchors) {
        const area = localIDs.find((id) => href(id, en) === target)
        assert.ok(area, target)
        assert.ok(north[area].services.some(([id]) => id === service), service + ' → ' + area)
        assert.ok(text.includes(localAreas[area].name.replace(/^Ingeniero /, '')), text)
        linked.push(area)
      }
    }
    assert.deepEqual(linked.sort(), [...localIDs].sort())
  }
})
