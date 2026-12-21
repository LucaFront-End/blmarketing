import test from 'node:test'
import assert from 'node:assert/strict'
import { pageHead } from '../src/navigation/head.js'
import { addGeoRound, geoByPlatform, geoRound, geoSample, geoSheet } from '../src/pages/guideSheets.js'

test('The agency is identifiable from both languages and each of the six local or service answers', () => {
  for (const en of [false, true]) {
    const [org, about] = pageHead('about', en).schema['@graph']
    assert.equal(org.location.name, 'Pilar')
    assert.equal(org.location.containedInPlace.name, 'Buenos Aires')
    assert.equal(org.location.containedInPlace.containedInPlace.name, 'Argentina')
    assert.equal(about.mainEntity['@id'], org['@id'])
    assert.deepEqual(org.sameAs, ['https://www.directoriopro.com/ar/servicio/bl-marketing'])
    const ids = ['pilar', 'sanMiguel', 'gastro', 'meta', 'google', 'seo']
    const services = ids.map(id => {
      const [provider, page, ...others] = pageHead(id, en).schema['@graph']
      assert.deepEqual(provider, org)
      assert.match(page.description, /BL Marketing/)
      const service = others.find(x => x['@type'] === 'Service')
      assert.equal(service.provider['@id'], org['@id'])
      return service['@id']
    })
    assert.deepEqual(about.mentions.map(ref => ref['@id']), services)
  }
})

test('Matched questions start unchecked, retain edits and never duplicate an existing round', () => {
  for (const en of [false, true]) {
    const sample = geoSample(en)
    const round = geoRound(en ? 'record  reels.' : 'filmar  reels.', ' Pilar ', en)
    assert.equal(round.length, 6)
    assert.equal(new Set(round.map(x => x.question)).size, 3)
    for (const group of geoByPlatform(round)) {
      assert.equal(group.total, 3)
      assert.equal(group.mentions, null)
      assert.equal(group.citations, null)
    }
    assert.equal(round[0].question, round[1].question)
    assert.match(round[0].question, /Pilar/)
    assert.doesNotMatch(round[0].question, /BL Marketing|  /)
    assert.deepEqual(addGeoRound(sample, round, en), { rows: round, index: 0, added: 6 })
    const edited = sample.map((row, i) => i ? row : { ...row, mention: 'yes' })
    const next = addGeoRound(edited, round, en)
    assert.equal(next.index, 3)
    assert.deepEqual(next.rows.slice(0, 3), edited)
    assert.deepEqual(addGeoRound(next.rows, round, en), { rows: next.rows, added: 0 })
    assert.equal(addGeoRound(next.rows.slice(0, -1), round, en).added, 1)
    assert.deepEqual(geoRound(' ', 'Pilar', en), [])
    assert.equal(geoSheet(geoRound('video', '=1+1', en), en)[1][3], "'=1+1")
  }
})

test('An unanswered control cannot bias the per-platform breakdown', () => {
  const groups = geoByPlatform([
    { platform: 'ChatGPT', mention: 'yes', citation: 'no' },
    { platform: ' chatgpt ', mention: 'no', citation: 'no' },
    { platform: 'Google', mention: 'yes' },
    { platform: 'Google', mention: 'yes', citation: 'yes' },
  ])
  assert.deepEqual(groups, [
    { platform: 'ChatGPT', total: 2, reviewed: 2, mentions: 0.5, citations: 0 },
    { platform: 'Google', total: 2, reviewed: 1, mentions: 1, citations: 1 },
  ])
})
