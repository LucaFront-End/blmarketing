import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fieldIDs, href, title, resolvePath, enquiryHref } from '../src/pages/routes.js'
import { pageHead } from '../src/navigation/head.js'
import { relatedWork } from '../src/pages/relatedWork.js'
import { pageEvent, contactEvent } from '../src/measurement.js'
test('Case links connect a unique phrase to a reachable page in both languages', () => {
  assert.equal(Object.keys(relatedWork).length, 36)
  for (const [from, [to, ...copy]] of Object.entries(relatedWork)) {
    for (const path of [from, to]) {
      const { id } = resolvePath(path)
      assert.equal(href(id), path)
      assert.equal(resolvePath(href(id, true)).id, id)
    }
    for (const line of copy) assert.equal(line.split(/\[([^\]]+)\]/).length, 3)
  }
})
test('Areas describe coverage and enquiries preserve the chosen topic', () => {
  for (const id of fieldIDs)
    for (const en of [true, false]) {
      const page = pageHead(id, en)
      const service = page.schema['@graph'].find((node) => node['@type'] === 'Service')
      assert.ok(service.areaServed.length)
      assert.ok(!service.address)
      const contact = new URL(enquiryHref(en, id), page.url)
      assert.equal(contact.searchParams.get('proyecto'), id)
      assert.equal(contact.searchParams.get('pais') === 'mx', id === 'mexico')
      assert.equal(page.name, title(id, en))
      assert.equal(page.url, 'https://blmarketing.com.ar' + href(id, en))
    }
})
test('Contact analytics exclude addresses, text and phone numbers. A click never reports a lead.', () => {
  const origin = { id: 'gastro', en: false }
  const event = contactEvent({ ...origin, target: 'https://wa.me/123456?text=PRIVATE', topic: 'PRIVATE' })
  assert.equal(event.event, 'click_whatsapp')
  assert.doesNotMatch(JSON.stringify(event), /123456|PRIVATE|generate_lead/)
  assert.equal(contactEvent({ ...origin, target: 'mailto:x@example.com?body=test' }).event, 'click_email')
  assert.equal(contactEvent({ ...origin, target: enquiryHref(false, 'pilar') }).service, 'pilar')
  assert.equal(contactEvent({ ...origin, target: href('home') }), undefined)
  assert.equal(pageEvent('missing', false), undefined)
})
