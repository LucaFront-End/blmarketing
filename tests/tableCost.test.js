import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('Table cost divides ad spend by seated parties, in both languages', async t => {
  const server = await createServer({
    configFile: false,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    logLevel: 'silent',
  })
  t.after(() => server.close())
  const { TableCost, tableCost } = await server.ssrLoadModule('/src/pages/TableCost.jsx')
  for (const en of [false, true]) {
    const html = renderToStaticMarkup(createElement(TableCost, { en }))
    assert.equal(html.match(/<input /g).length, 3)
    assert.match(html, en ? /Cost per occupied table/ : /Costo por mesa ocupada/)
    assert.match(html, en ? /ARS 4,000/ : /ARS 4\.000/)
    const calc = (patch) => tableCost({ spend: '3000', booked: '12', attended: '8', ...patch }, en)
    assert.equal(calc({}).total, 'ARS 375')
    assert.equal(calc({ spend: '0' }).total, 'ARS 0')
    assert.equal(calc({ spend: en ? '10.50' : '10,50' }).total, en ? 'ARS 1.31' : 'ARS 1,31')
    for (const invalid of ['', '-1', 'NaN', 'Infinity', '1e6', '0.123', '9007199254740992']) {
      assert.equal(calc({ spend: invalid }).error, 'spend')
      assert.equal(calc({ booked: invalid }).error, 'booked')
      assert.equal(calc({ attended: invalid }).error, 'attended')
    }
    assert.equal(calc({ attended: '13' }).error, 'attended')
    for (const booked of ['0', '12']) {
      const result = calc({ booked, attended: '0' })
      assert.equal(result.total, undefined)
      assert.match(result.message, en ? /At least one/ : /al menos una/)
    }
  }
})
