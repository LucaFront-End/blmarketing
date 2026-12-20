import { calculators } from './calculators.js'
import { generators } from './generators.js'
import { templates } from './templates.js'

const group = (data, kind) => Object.entries(data).map(([id, item]) => [id, { ...item, kind }])
const all = Object.fromEntries([
  ...group(calculators, 'calculator'),
  ...group(generators, 'generator'),
  ...group(templates, 'template'),
])
const featured = ['adBudget', 'waLink', 'contentCalendar', 'metaProfit', 'utmLink', 'leads']
export const catalog = Object.fromEntries(
  [...new Set([...featured, ...Object.keys(all)])].map((id) => [id, all[id]]),
)
