import { catalog } from './catalog.js'

// Only these fields need to be bundled with the home page.
export const toolMeta = Object.fromEntries(
  Object.entries(catalog).map(([id, { slug, title, short, description, kind, bundle, service }]) => [
    id,
    { slug, title, short, description, kind, bundle, service },
  ]),
)
