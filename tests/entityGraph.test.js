import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pageHead } from '../src/navigation/head.js'
import { blogPosts } from '../src/pages/blogPosts.js'
import { routes, href, fieldIDs, packageIDs, serviceIDs } from '../src/pages/routes.js'

const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const agency = JSON.parse(home.split('<script type="application/ld+json">')[1].split('</script>')[0])
const data = (id, en) => pageHead(id, en, agency).schema['@graph']
const canonical = (id, en) => new URL(href(id, en), agency.url).href

test('Every entry point identifies BL and its site, with resolvable page and breadcrumb references', () => {
  for (const en of [false, true]) {
    for (const id of Object.keys(routes)) {
      const graph = data(id, en)
      const [org, page] = graph
      const find = (ref) => graph.find((node) => node['@id'] === ref['@id'])
      assert.equal(new Set(graph.map((node) => node['@id'])).size, graph.length, id)
      assert.equal(org['@id'], agency.url + '#agency')
      assert.equal(org.telephone, agency.contactPoint.telephone)
      assert.equal(find(page.publisher), org)
      const site = find(page.isPartOf)
      assert.equal(site['@type'], 'WebSite')
      assert.equal(find(site.publisher), org)
      assert.ok(!org.address && !org.geo)
      if (id !== 'home') {
        const crumbs = find(page.breadcrumb)
        assert.equal(crumbs['@type'], 'BreadcrumbList')
        assert.equal(crumbs.itemListElement.at(-1).item, canonical(id, en))
      }
      if (['home', 'contact', 'about'].includes(id)) assert.equal(find(page.mainEntity), org)
      for (const node of graph.filter((item) => item.mainEntityOfPage)) {
        assert.equal(find(node.mainEntityOfPage), page)
        assert.equal(find(page.mainEntity), node)
        if (node.url) assert.equal(node.url, canonical(id, en))
      }
    }
  }
})

test('The plan and service directories reference their own localized detail pages, without prices', () => {
  for (const en of [false, true]) {
    for (const [id, keys] of [['services', serviceIDs], ['plans', packageIDs]]) {
      const list = data(id, en).find((node) => node['@type'] === 'ItemList')
      assert.equal(list.itemListElement.length, keys.length)
      for (const [i, key] of keys.entries()) {
        const { position, item } = list.itemListElement[i]
        const service = data(key, en).find((node) => node['@type'] === 'Service')
        assert.equal(position, i + 1)
        assert.equal(item.url, canonical(key, en))
        assert.equal(item['@id'], service['@id'])
        assert.equal(item.name, service.name)
        assert.deepEqual(item.provider, service.provider)
        assert.ok(service.serviceType && !service.offers && !item.offers)
      }
    }
  }
})

test('The regional hub covers the exact areas of the individual guides, with no extra offices', () => {
  const guides = fieldIDs.filter((id) => href(id).startsWith('/zonas/') && id !== 'zonaNorte')
  for (const en of [false, true]) {
    const coverage = guides.flatMap((id) => {
      const graph = data(id, en)
      const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList')
      assert.equal(crumbs.itemListElement.at(-2).item, canonical('zonaNorte', en))
      const service = graph.find((node) => node['@type'] === 'Service')
      assert.equal(service.provider['@id'], agency.url + '#agency')
      assert.ok(!graph.some((node) => node['@type'] === 'LocalBusiness' || node.address))
      return service.areaServed
    })
    const region = data('zonaNorte', en).find((node) => node['@type'] === 'Service')
    assert.deepEqual(region.areaServed.toSorted(), coverage.toSorted())
    assert.equal(new Set(coverage).size, coverage.length)
    assert.ok(coverage.includes('Nordelta, Tigre, Buenos Aires, Argentina'))
  }
})

test('Article citations match the sources published under each guide in its own language', () => {
  for (const [id, post] of Object.entries(blogPosts)) {
    for (const en of [false, true]) {
      const article = data(id, en).find((node) => node['@type'] === 'BlogPosting')
      assert.deepEqual(
        article.citation.map(({ name, url }) => ({ label: name, url })),
        post[en ? 'en' : 'es'].sources.map(({ label, url }) => ({ label, url })),
      )
    }
  }
})
