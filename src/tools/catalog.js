import { calculators } from './calculators.js'
import { generators } from './generators.js'
import { templates } from './templates.js'

import { metrics } from './metrics.js'
import { business } from './business.js'
import { sheets } from './sheets.js'
import { textTools } from './textTools.js'
import { links } from './links.js'
import { visuals } from './visuals.js'

const sources = { calculators, metrics, business, generators, textTools, links, visuals, templates, sheets }
const all = Object.fromEntries(
  Object.entries(sources).flatMap(([bundle, items]) =>
    Object.entries(items).map(([id, item]) => [
      id,
      { ...item, bundle, kind: item.fields ? 'calculator' : item.rows ? 'template' : 'generator' },
    ]),
  ),
)
const featured = [
  'markup',
  'qrWa',
  'socialCount',
  'dishPrice',
  'contentCalendar',
  'webp',
  'voiceRead',
  'adBudget',
  'swot',
  'metaProfit',
  'waLink',
  'leads',
]
export const catalog = Object.fromEntries(
  [...new Set([...featured, ...Object.keys(all)])].map((id) => [id, all[id]]),
)
