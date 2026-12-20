import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pageHead, syncHead } from '../src/navigation/head.js'
import { href, routes, fieldIDs, serviceIDs, packageIDs, title, intro, isCasePage } from '../src/pages/routes.js'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const agency = JSON.parse(html.split('<script type="application/ld+json">')[1].split('</script>')[0])

test('Client navigation matches direct loads across all routes and keeps a single agency record', () => {
  const nodes = new Map()
  function querySelector(key) {
    if (!nodes.has(key))
      nodes.set(key, {
        setAttribute(name, value) {
          this[name] = value
        },
      })
    return nodes.get(key)
  }
  const doc = { documentElement: {}, head: { querySelector } }
  const script = querySelector('script[type="application/ld+json"]')
  script.textContent = JSON.stringify(agency)
  for (const id of [...Object.keys(routes), 'home']) {
    for (const en of [true, false]) {
      syncHead(id, en, doc)
      const url = 'https://blmarketing.com.ar' + href(id, en)
      const lang = en ? 'en' : 'es-AR'
      assert.equal(doc.documentElement.lang, lang)
      assert.equal(doc.title, title(id, en))
      assert.equal(querySelector('meta[name="description"]').content, intro(id, en))
      assert.equal(querySelector('link[rel="canonical"]').href, url)
      assert.equal(querySelector('meta[property="og:url"]').content, url)
      assert.equal(querySelector('meta[property="og:title"]').content, doc.title)
      assert.equal(querySelector('meta[property="og:locale"]').content, en ? 'en_US' : 'es_AR')
      const alternate = querySelector('link[rel="alternate"][hreflang="' + (en ? 'es' : 'en') + '"]')
      assert.equal(alternate.href, 'https://blmarketing.com.ar' + href(id, !en))
      const data = JSON.parse(script.textContent)
      assert.deepEqual(data, pageHead(id, en, agency).schema)
      const [org, mainPage] = data['@graph']
      assert.equal(org['@type'], 'Organization')
      assert.equal(org.description, intro('home', en))
      assert.deepEqual(org.contactPoint, agency.contactPoint)
      assert.equal(mainPage.isPartOf['@id'], 'https://blmarketing.com.ar/#website')
      if (id === 'home') {
        const site = data['@graph'][2]
        assert.equal(site['@type'], 'WebSite')
        assert.equal(site.url, 'https://blmarketing.com.ar/')
        assert.equal(site.name, org.name)
        assert.equal(site.publisher['@id'], org['@id'])
        assert.equal(site['@id'], mainPage.isPartOf['@id'])
        assert.equal(mainPage.url, url)
      } else {
        const [, page, crumbs, service] = data['@graph']
        assert.equal(page.url, url)
        assert.equal(page.inLanguage, lang)
        assert.equal(crumbs.itemListElement.at(-1).item, url)
        assert.equal(
          service?.['@type'] === 'Service',
          fieldIDs.includes(id) || serviceIDs.includes(id) || packageIDs.includes(id),
        )
        assert.equal(
          service?.['@type'] === 'CreativeWork',
          isCasePage(id),
        )
      }
    }
  }
})
