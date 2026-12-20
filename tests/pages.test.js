import { campaignIDs } from '../src/pages/campaignData.js'
import { webIDs } from '../src/pages/webWork.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  routes,
  resourceIDs,
  journalIDs,
  fieldIDs,
  enquiryHref,
  serviceIDs,
  caseIDs,
  packageIDs,
  href,
  resolvePath,
  intro,
  title,
  groupOf,
} from '../src/pages/routes.js'

test('Enquiries keep the chosen service or plan and market in either language', () => {
  for (const english of [false, true]) {
    const base = href('contact', english)
    for (const topic of [...serviceIDs, ...packageIDs]) {
      assert.equal(enquiryHref(english, topic, true), base + '?servicio=' + topic + '&pais=mx')
      assert.equal(enquiryHref(english, topic, false), base + '?servicio=' + topic)
    }
    assert.equal(enquiryHref(english, 'home'), base)
    assert.equal(enquiryHref(english, 'plans', true), base + '?pais=mx')
  }
})

test('Each page has distinct English and Spanish paths and can load directly', () => {
  const pages = Object.keys(routes)
  const paths = new Set()
  assert.equal(
    pages.length,
    54 + fieldIDs.length + webIDs.length + campaignIDs.length + journalIDs.length + resourceIDs.length,
  )
  for (const en of [true, false]) {
    const titles = new Set()
    for (const id of pages) {
      const url = href(id, en)
      assert.match(url, /^\/(?:[a-z0-9-]+\/)*$/)
      assert(!paths.has(url))
      paths.add(url)
      for (const version of [url, url + 'index.html', url.slice(0, -1)])
        assert.deepEqual(resolvePath(version), { id, en })
      assert.equal(resolvePath(href(id, !en)).id, id)
      assert.match(title(id, en), /BL Marketing/)
      assert(intro(id, en).length > 40)
      assert(!titles.has(title(id, en)))
      titles.add(title(id, en))
    }
  }
  assert.equal(
    paths.size,
    108 + (fieldIDs.length + webIDs.length + campaignIDs.length + journalIDs.length + resourceIDs.length) * 2,
  )
  assert.equal(resolvePath('/no-such-service/').id, 'missing')
  assert.throws(() => href('unknown'))
})
test('All curated detail pages belong to their menu and use the correct translated parent', () => {
  assert.deepEqual([serviceIDs.length, caseIDs.length, packageIDs.length], [6, 4, 3])
  for (const [group, ids] of Object.entries({ services: serviceIDs, work: caseIDs, plans: packageIDs })) {
    for (const id of ids) {
      assert.equal(groupOf(id), group)
      for (const en of [false, true]) assert(href(id, en).startsWith(href(group, en)))
    }
  }
})
