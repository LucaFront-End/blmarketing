import { test } from 'node:test'
import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { clients } from '../src/components/clients.js'
import { campaigns, picture } from '../src/pages/campaignData.js'
import { label, groupOf, href, resolvePath } from '../src/pages/routes.js'
import { modelFactory } from '../src/pages/directions.js'
import { playCase } from '../src/pages/playCase.js'
test('all 8 logo links resolve to the matching case in both languages', () => {
  for (const en of [false, true]) {
    const paths = new Set()
    for (const brand of clients) {
      const link = href(brand.page, en)
      assert.equal(label(brand.page, en), brand.name)
      assert.equal(groupOf(brand.page), 'work')
      assert.deepEqual(resolvePath(link), { id: brand.page, en })
      paths.add(link)
    }
    assert.equal(paths.size, 8)
  }
})
test('social and web cases have real local media and reversible models', async () => {
  for (const c of Object.values(campaigns)) {
    assert.equal(c.beats.length, 3)
    for (const line of c.beats) assert.ok(line.length === 4 && line.every(Boolean))
    for (const shot of ['portada', 'web', ...c.posts.map((p) => p[0])])
      assert.ok(statSync(new URL('../public' + picture(c, shot), import.meta.url)).size > 2500)
    const factory = await modelFactory(c.id)
    const model = factory(c.id)
    const signature = (progress) => {
      const { pose, dx, dy, size } = playCase(c.id, factory, progress, false, 0, 0, 0, 0, 0)
      assert.ok([dx, dy, size, pose.exhibit.turn].every(Number.isFinite))
      model.userData.animate(progress, 0)
      model.updateMatrixWorld()
      const entries = []
      model.traverse((node) => {
        if (node.isMesh) entries.push(...node.matrixWorld.elements)
      })
      assert.ok(entries.length > 16 && entries.every(Number.isFinite))
      return entries
    }
    const middle = signature(0.53)
    assert.notDeepEqual(middle, signature(1))
    assert.deepEqual(middle, signature(0.53))
  }
})
