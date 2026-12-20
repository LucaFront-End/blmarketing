import { toolMeta } from './metadata.js'

// Gate the transition on just the selected workspace, never all 100 tools.
const loaders = {
  calculators: () => import('./calculators.js'),
  metrics: () => import('./metrics.js'),
  business: () => import('./business.js'),
  generators: () => import('./generators.js'),
  templates: () => import('./templates.js'),
  sheets: () => import('./sheets.js'),
  textTools: () => import('./textTools.js'),
  links: () => import('./links.js'),
  visuals: () => import('./visuals.js'),
}
const panels = {
  textTools: () => import('./TextTools.jsx').then((mod) => mod.TextTools),
  links: () => import('./Links.jsx').then((mod) => mod.Links),
  visuals: () => import('./Visuals.jsx').then((mod) => mod.Visuals),
}
const pending = new Map()
export const toolDetails = new Map()
export function prepareTool(id) {
  const meta = toolMeta[id]
  if (!meta || toolDetails.has(id)) return
  const { bundle } = meta
  if (!pending.has(id)) {
    const prepare = Promise.all([loaders[bundle](), panels[bundle]?.()])
      .then(([items, Panel]) => {
        const item = items[bundle][id]
        if (!item) throw Error('Missing tool ' + id)
        toolDetails.set(id, { item: { ...item, ...meta }, Panel })
      })
      .finally(() => pending.delete(id))
    pending.set(id, prepare)
  }
  return pending.get(id)
}
