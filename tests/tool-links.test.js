import test from 'node:test'
import assert from 'node:assert/strict'
import { href, resolvePath, toolIDs } from '../src/pages/routes.js'
import { suggestions } from '../src/tools/topics.js'

test('Every tool has three distinct, localized next steps and at least two incoming recommendations', () => {
  const incoming = new Map(toolIDs.map((id) => [id, new Set()]))
  assert.deepEqual(new Set(Object.keys(suggestions)), new Set(toolIDs))
  for (const [id, targets] of Object.entries(suggestions)) {
    assert.equal(targets.length, 3, id)
    assert.equal(new Set([id, ...targets]).size, 4, id)
    for (const target of targets) {
      assert.ok(incoming.has(target), `${id} links to unknown tool ${target}`)
      incoming.get(target).add(id)
      for (const en of [false, true]) {
        assert.deepEqual(resolvePath(href(target, en)), { id: target, en })
      }
    }
  }
  for (const [id, sources] of incoming) {
    assert.ok(sources.size >= 2, `${id} is only recommended by ${[...sources].join(', ')}`)
  }
})

test('From any tool the full library is reachable via recommendations alone', () => {
  for (const start of toolIDs) {
    const visited = new Set([start])
    for (const current of visited) {
      for (const next of suggestions[current]) visited.add(next)
    }
    const missing = toolIDs.filter((id) => !visited.has(id))
    assert.deepEqual(missing, [], `Tools unreachable from ${start}: ${missing.join(', ')}`)
  }
})
