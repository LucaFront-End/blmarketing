import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { concepts } from '../src/components/campaignData.js'

test('Café and sushi campaigns ship different fast-start reels linked to their original posts', () => {
  const originals = concepts.filter(({ instagram }) => instagram)
  assert.deepEqual(
    originals.map(({ id, handle, instagram }) => [id, handle, instagram]),
    [
      ['cholita', 'cholitacafe', 'DgQyEeAOGqa'],
      ['gaori', 'gaori.sushi', 'DN3RtdXXKUw'],
    ],
  )
  const media = originals.map(({ id, reel }) => {
    assert.equal(reel, undefined)
    const mp4 = readFileSync(new URL('../src/reels/' + id + '.mp4', import.meta.url))
    assert.equal(mp4.toString('ascii', 4, 8), 'ftyp')
    assert.ok(mp4.indexOf('moov') > 0 && mp4.indexOf('moov') < mp4.indexOf('mdat'))
    assert.ok(mp4.includes('avc1') && mp4.includes('mp4a'))
    return mp4
  })
  assert.equal(media[0].equals(media[1]), false)
})
