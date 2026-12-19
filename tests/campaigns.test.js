import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { concepts } from '../src/components/campaignData.js'

test('each campaign has distinct shots and local frames that fit their source image', () => {
  assert.deepEqual(
    concepts.map((item) => item.id),
    ['cholita', 'gaori', 'velvet'],
  )
  for (const item of concepts) {
    const frames = [...(item.instagram ? [item.cover] : item.reel), item.shot, item.hero]
    assert.equal(new Set(frames.map((photo) => JSON.stringify(photo))).size, item.instagram ? 3 : 5)
    if (item.avatar) frames.push(item.avatar)
    for (const { x, y, w, h, width, height, src } of frames) {
      assert.ok(src.startsWith('/assets/') && existsSync(new URL('../public' + src, import.meta.url)), src)
      assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= width && y + h <= height, src)
    }
  }
})

test('each ad and its local demo are usable in both languages', () => {
  for (const item of concepts) {
    assert.equal(item.story.length, 3)
    for (const lang of [0, 1]) {
      const labels = [
        item.hook,
        item.heading,
        item.stamp,
        item.offer,
        item.cta,
        item.product,
        item.prompt,
        item.action,
        item.result,
        item.summary,
        ...item.story,
      ]
      for (const label of labels) assert.ok(label[lang]?.trim(), item.id)
      assert.equal(new Set(item.options[lang]).size, 2)
    }
  }
})

test('the home projection grid stays independent of the tall sticky stage used on inner pages', () => {
  const source = (name) => readFileSync(new URL('../src/' + name, import.meta.url), 'utf8')
  const campaign = source('components/Campaigns.jsx')
  const classes = [...campaign.matchAll(/className="([^"]+)"/g)].flatMap((hit) => hit[1].split(' '))
  // Each extra pixel of stage height is repeated for Reel, Ad and Web.
  assert.ok(!classes.includes('studio'))
  assert.ok(classes.includes('campaign-grid'))
  assert.ok(source('cinema.css').includes('#ideas .campaign-grid'))
  assert.ok(source('motion/director.js').includes("'.campaign-grid'"))
})
