import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('Restaurant calculator measures cost, attendance and optional ad coverage in both languages', async t => {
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
    const inputs = html.match(/<input [^>]+>/g)
    assert.equal(inputs.length, 4)
    assert.ok(inputs.slice(0, 3).every(field => field.includes('required')))
    assert.doesNotMatch(inputs[3], /required/)
    assert.match(inputs[3], /inputMode="decimal"/i)
    assert.match(inputs[3], /value=""/)
    assert.match(inputs[3], /aria-describedby="[^"]+-hint"/)
    assert.match(html, en ? /Margin per table \(optional\)/ : /Margen por mesa \(opcional\)/)
    assert.match(html, en ? /minus variable costs/ : /menos los costos variables/)
    assert.match(html, en ? /Reset/ : /Reiniciar/)
    assert.match(html, en ? /Cost per occupied table/ : /Costo por mesa ocupada/)
    assert.match(html, en ? /ARS 4,000/ : /ARS 4\.000/)
    assert.match(html, /75%/)
    assert.doesNotMatch(html, /Tables to cover ad spend|Mesas para cubrir la pauta/)
    const calc = (patch) => tableCost({ spend: '3000', booked: '12', attended: '8', ...patch }, en)
    assert.equal(calc({}).total, 'ARS 375')
    assert.equal(calc({}).rate, en ? '66.7%' : '66,7%')
    assert.equal(calc({ margin: '' }).breakEven, undefined)
    assert.equal(calc({ margin: '' }).balance, undefined)
    assert.equal(calc({ spend: '0' }).total, 'ARS 0')
    assert.equal(calc({ spend: en ? '10.50' : '10,50' }).total, en ? 'ARS 1.31' : 'ARS 1,31')
    const short = calc({ margin: '374.99' })
    assert.equal(short.breakEven, '9')
    assert.equal(short.balance, en ? 'ARS 0.08' : 'ARS 0,08')
    assert.match(short.balanceLabel, en ? /shortfall/ : /Falta/)
    const surplus = calc({ margin: '375,01' })
    assert.equal(surplus.breakEven, '8')
    assert.equal(surplus.balance, en ? 'ARS 0.08' : 'ARS 0,08')
    assert.match(surplus.balanceLabel, en ? /Left/ : /Queda/)
    const exact = calc({ spend: '0.29', booked: '1', attended: '1', margin: '0.29' })
    assert.equal(exact.breakEven, '1')
    assert.equal(exact.balance, 'ARS 0')
    assert.equal(exact.rate, '100%')
    assert.match(exact.balanceLabel, en ? /exactly/ : /cubierta/)
    // Round only the cost for display. Compare the unrounded total with ad spend.
    const halfCent = calc({ spend: '2.01', attended: '2', margin: '1.00' })
    assert.equal(halfCent.total, en ? 'ARS 1.01' : 'ARS 1,01')
    assert.equal(halfCent.breakEven, '3')
    assert.equal(halfCent.balance, en ? 'ARS 0.01' : 'ARS 0,01')
    assert.equal(calc({ spend: '0.07', margin: '0.01' }).breakEven, '7')
    assert.equal(calc({ spend: '0', margin: '0' }).breakEven, '0')
    assert.match(calc({ margin: '0' }).breakEven, en ? /zero margin/ : /margen cero/)
    const large = calc({ spend: '90071992547409.91', margin: '90071992547409.90', attended: '2' })
    assert.equal(large.breakEven, '2')
    assert.equal(large.balance, en ? 'ARS 90,071,992,547,409.89' : 'ARS 90.071.992.547.409,89')
    for (const invalid of ['', '-1', 'NaN', 'Infinity', '1e6', '0.123', '9007199254740992']) {
      assert.equal(calc({ spend: invalid }).error, 'spend')
      assert.equal(calc({ booked: invalid }).error, 'booked')
      assert.equal(calc({ attended: invalid }).error, 'attended')
      if (invalid) {
        const badMargin = calc({ margin: invalid })
        assert.equal(badMargin.error, 'margin')
        assert.match(badMargin.marginError, en ? /leave it blank/ : /dejalo vacío/)
        assert.equal(badMargin.total, 'ARS 375')
        assert.equal(badMargin.balance, undefined)
      }
    }
    assert.equal(calc({ attended: '13' }).error, 'attended')
    for (const booked of ['0', '12']) {
      const result = calc({ booked, attended: '0', margin: '375' })
      assert.equal(result.total, undefined)
      assert.match(result.message, en ? /At least one/ : /al menos una/)
      assert.equal(result.rate, booked === '0' ? undefined : '0%')
      assert.equal(result.breakEven, '8')
      assert.equal(result.balance, en ? 'ARS 3,000' : 'ARS 3.000')
    }
  }
})
