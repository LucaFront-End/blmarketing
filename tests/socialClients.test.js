import test from 'node:test'
import assert from 'node:assert/strict'
import { clients, filterClients, sectors } from '../src/pages/socialClients.js'

test('the 35 social credits are unique, bilingual and grouped, with 26 identified profiles', () => {
  assert.equal(clients.length, 35)
  assert.equal(new Set(clients.map((c) => c.name)).size, 35)
  assert.equal(clients.filter((c) => c.url).length, 26)
  assert.equal(Object.keys(sectors).flatMap((k) => filterClients(k, '')).length, 35)
  for (const c of clients) {
    assert.equal(c.role.filter(Boolean).length, 2)
    if (c.url) assert.match(c.url, /^https:\/\/www\.(instagram|facebook)\.com\/[a-z0-9_.]+\/$/i)
  }
})
test('Flex, Valencio and stonework searches preserve distinct clients with and without diacritics', () => {
  const find = (q, group = '') => filterClients(group, q).map((c) => c.name)
  assert.deepEqual(find('  flex  '), ['Envíos Flex', 'Logística Flex'])
  assert.deepEqual(find('Valencio'), ['Valencio Atelier', 'Valencio Noche'])
  assert.deepEqual(find('marmoleria'), ['Casa Nazaret', 'Marmolería San José'])
  assert.deepEqual(find('Marmolería Nazaret'), ['Casa Nazaret'])
  assert.deepEqual(find('@PIZZERIADELVA'), ['Pizzería Delva'])
  assert.deepEqual(find('gaori', 'shop'), [])
  assert.deepEqual(find('kNiTWeAr', 'shop'), ['Cool Tejidos'])
  assert.deepEqual(find('maquinarias forklift'), ['Forklift Argentina'])
})
