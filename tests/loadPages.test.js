import { test } from 'node:test'
import assert from 'node:assert/strict'
import { routeGate } from '../src/navigation/router.js'

test('slow route loads cannot override a newer click or a history change', async () => {
  const log = []
  let release
  const pending = new Promise(resolve => { release = resolve })
  const ready = routeGate(id => id === 'home' ? undefined : pending, assert.fail)
  ready({id:'pilar'}, () => log.push('pilar'))
  ready({id:'home'}, () => log.push('home'))
  assert.deepEqual(log, ['home'])
  ready({id:'services'}, () => log.push('services'))
  ready(null)
  release()
  await pending
  assert.deepEqual(log, ['home'])
})

test('only the last destination commits and failed imports fall back to that static URL', async () => {
  const log = []
  const ready = routeGate(id => id === 'blog' ? Promise.reject() : Promise.resolve(), url => log.push(url))
  ready({id:'pilar'}, assert.fail)
  ready({id:'work'}, () => log.push('work'))
  await Promise.resolve()
  ready({id:'blog', url: new URL('https://blmarketing.com.ar/blog/#notas')}, assert.fail)
  await Promise.resolve()
  assert.deepEqual(log, ['work','https://blmarketing.com.ar/blog/#notas'])
})
