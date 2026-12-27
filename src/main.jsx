import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App.jsx'
import { prepareTool, toolDetails } from './tools/load.js'
import { resolvePath, resourceIDs, studyIDs } from './pages/routes.js'
import './pages/site.css'
import './main.css'
import './chapters.css'
import './projects.css'
import './cinema.css'
import './reviews.css'
import './plans.css'
import './agency.css'
import './webFlight.css'

import { flushSync } from 'react-dom'
import { connectRoutes } from './navigation/router.js'
import { selectScene } from './navigation/voyage.js'
import { emit, pageEvent, measureContacts } from './measurement.js'
import { syncHead } from './navigation/head.js'
import './navigation/skyway.css'
import './desktop.css'

const container = document.getElementById('root')
const initial = resolvePath(location.pathname)
// The home uses its own director. Fetch the other pages only when the
// visitor heads there. Their static HTML and CSS work even without JS.
let Site, loading, Tools, loadingTools
let Observatory, loadingObservatory
function prepare(id) {
  if (id === 'home') return
  if (!Site && !loading) {
    loading = import('./pages/Site.jsx')
      .then((module) => {
        Site = module.Site
      })
      .finally(() => {
        loading = undefined
      })
  }
  if (id === 'research' || studyIDs.includes(id)) {
    if (Observatory) return loading
    loadingObservatory ??= import('./pages/Observatory.jsx')
      .then(module => { Observatory = module.Observatory })
      .finally(() => { loadingObservatory = undefined })
    return Promise.all([loading, loadingObservatory])
  }
  if (!resourceIDs.includes(id)) return loading
  const pending = prepareTool(id)
  if (Tools) return pending || loading
  if (!loadingTools) {
    loadingTools = import('./tools/Tools.jsx')
      .then((module) => {
        Tools = module.Tools
      })
      .finally(() => {
        loadingTools = undefined
      })
  }
  return Promise.all([loading, loadingTools, pending])
}

function ActiveTools(props) {
  return <Tools {...props} {...toolDetails.get(props.id)} />
}

function page(id, en, restore, key) {
  syncHead(id, en)
  selectScene(id)
  emit(pageEvent(id, en))
  return id === 'home' ? (
    <App key={key} en={en} restore={restore} />
  ) : (
    <Site key={key} id={id} en={en} Tools={ActiveTools} Observatory={Observatory} />
  )
}

function start() {
  measureContacts()
  let visit = 0
  const tree = page(initial.id, initial.en, false, visit)
  const prerendered = initial.id !== 'missing' && container.hasChildNodes()
  const root = prerendered ? hydrateRoot(container, tree) : createRoot(container)
  if (!prerendered) root.render(tree)
  connectRoutes((id, en, restore) => {
    flushSync(() => root.render(page(id, en, restore, ++visit)))
  }, prepare)
}

const first = prepare(initial.id)
if (first) first.then(start)
else start()

// Replacing one half of the renderer/router pair would orphan its live
// WebGL owner during development. Refresh the pair together when editing it.
if (import.meta.hot) {
  import.meta.hot.on('vite:beforeUpdate', ({ updates }) => {
    if (
      updates.some(({ path, acceptedPath }) =>
        [path, acceptedPath].some((name) => /^\/src\/navigation\/.*\.js$/.test(name)),
      )
    )
      location.reload()
  })
}
