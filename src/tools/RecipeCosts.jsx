import React from 'react'
import './recipeCosts.css'

function pizzaExample(en) {
  return [
    { id: 1, name: en ? 'Flour' : 'Harina', price: '2400', purchased: '1000', used: '3000', unit: 'g' },
    { id: 2, name: 'Mozzarella', price: '12000', purchased: '1000', used: '2000', unit: 'g' },
    { id: 3, name: en ? 'Sauce' : 'Salsa', price: '2000', purchased: '500', used: '1200', unit: 'g' },
  ]
}

function unitLabel(unit, en) {
  return unit === 'each' ? (en ? 'units' : 'unid.') : unit
}

export function recipeLines(rows, totals, format, en) {
  return rows.map((row, index) => {
    const name = row.name.trim() || (en ? 'Ingredient ' : 'Ingrediente ') + (index + 1)
    const unit = unitLabel(row.unit, en)
    return name + ' — ' + format(Number(row.price.replace(',', '.')), 'money') +
      ' × ' + row.used + ' ' + unit + ' / ' + row.purchased + ' ' + unit +
      ' = ' + format(totals.costs[index], 'money')
  })
}

export function RecipeCosts({ recipe, setRecipe, totals, currency, format, en }) {
  const t = (es, english) => en ? english : es
  const active = !!recipe?.active
  const rows = recipe?.rows
  const update = (id, key, value) => setRecipe({
    ...recipe,
    rows: rows.map(row => row.id === id ? { ...row, [key]: value } : row),
  })
  function add() {
    const next = { id: recipe.nextId, name: '', unit: 'g', price: '', purchased: '', used: '' }
    setRecipe({ ...recipe, rows: [...rows, next], nextId: recipe.nextId + 1 })
  }
  return (
    <div className="tk-recipe">
      <button type="button" className="tk-recipe-mode" aria-expanded={active}
        onClick={() => setRecipe(recipe ? { ...recipe, active: !active } : {
          active: true, nextId: 4, rows: pizzaExample(en),
        })}>
        <span>{active ? t('Volver al total manual', 'Back to manual total') : t('Calcular por ingrediente', 'Calculate by ingredient')}</span>
        <span aria-hidden="true">{active ? '−' : '+'}</span>
      </button>
      {active && <>
        <p>{t(
          'Ejemplo para 12 pizzas. Usá la misma unidad para el envase y la receta. Si la bolsa es de un kilo y usás 250 g, cargá 1000 y 250.',
          'Example for 12 pizzas. Use the same unit for the package and the recipe. For 250 g from a one-kilo bag, enter 1000 and 250.',
        )}</p>
        {rows.map((row, i) => {
          const id = t('Ingrediente ', 'Ingredient ') + (i + 1)
          const unit = unitLabel(row.unit, en)
          const cost = totals.costs[i]
          return (
            <fieldset key={row.id}>
              <legend>{id}</legend>
              <div className="tk-recipe-row">
                <label className="tk-field">
                  {t('Nombre', 'Name')}
                  <input value={row.name} maxLength={60} onChange={e => update(row.id, 'name', e.target.value)} />
                </label>
                <label className="tk-field">
                  {t('Unidad', 'Unit')}
                  <select value={row.unit} onChange={e => update(row.id, 'unit', e.target.value)}>
                    {['g', 'kg', 'ml', 'L', 'each'].map(u => <option key={u} value={u}>{unitLabel(u, en)}</option>)}
                  </select>
                </label>
                {[
                  ['price', t('Precio del envase', 'Pack price') + ' (' + currency + ')'],
                  ['purchased', t('Contenido', 'Pack size') + ' (' + unit + ')'],
                  ['used', t('En la receta', 'Used') + ' (' + unit + ')'],
                ].map(([key, label]) =>
                  <label key={key} className="tk-field">
                    {label}
                    <input inputMode="decimal" maxLength={15} value={row[key]}
                      onChange={e => update(row.id, key, e.target.value)} />
                  </label>
                )}
                <div className="tk-recipe-sub">
                  <span>{t('Costo usado', 'Cost used')}</span>
                  <strong>{cost == null ? '—' : format(cost, 'money')}</strong>
                </div>
              </div>
              <div className="tk-recipe-actions">
                {cost == null && <small className="tk-error">{t('Ingresá tres valores positivos.', 'Enter three positive values.')}</small>}
                {rows.length > 1 && <button type="button" aria-label={t('Quitar ', 'Remove ') + id}
                  onClick={() => setRecipe({ ...recipe, rows: rows.filter(r => r.id !== row.id) })}>
                  {t('Quitar', 'Remove')}
                </button>}
              </div>
            </fieldset>
          )
        })}
        <button type="button" className="tk-secondary" onClick={add}>
          + {t('Sumar ingrediente', 'Add ingredient')}
        </button>
      </>}
    </div>
  )
}
