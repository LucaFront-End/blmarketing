import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App.jsx'
import { prepareTool, toolDetails } from './tools/load.js'
import { resolvePath, resourceIDs } from './pages/routes.js'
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
import { analytics, emit, pageEvent, measureContacts } from './measurement.js'
import { syncHead } from './navigation/head.js'
import './navigation/skyway.css'
import './desktop.css'

const container = document.getElementById('root')
const initial = resolvePath(location.pathname)
// The home uses its own director. Fetch the other pages only when the
// visitor heads there. Their static HTML and CSS work even without JS.
let Site, loading, Tools, loadingTools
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

// Keep the initial SSR tree unchanged. The prompt exists only on the configured
// public origin and lets visitors revise their choice at the end of each page.
function AnalyticsPreference({ en }) {
  const [open, setOpen] = React.useState(() => analytics.choice() === null)
  const label = en ? 'Analytics preferences' : 'Preferencias de medición'
  const button = {
    background: '#e4f5ed',
    color: '#11544a',
    padding: '.65em 1.1em',
    borderRadius: '2em',
    fontSize: '.93rem',
    fontWeight: 650,
  }
  function choose(value) {
    analytics.choose(value)
    setOpen(false)
  }
  return (
    <>
      <div style={{ textAlign: 'center', padding: '1rem' }}>
        <button type="button" style={button} onClick={() => setOpen(true)}>
          {label}
        </button>
      </div>
      {open && (
        <aside
          aria-label={label}
          style={{
            position: 'fixed',
            bottom: 'max(1rem, env(safe-area-inset-bottom))',
            left: '1rem',
            zIndex: 64,
            width: 'min(23rem, calc(100vw - 2rem))',
            color: '#152e35',
            background: '#fff',
            padding: '1.1rem',
            borderRadius: '1.4rem',
            boxShadow: '0 10px 44px #152e352b',
          }}
        >
          <p style={{ marginBottom: '.8rem', fontSize: '1rem' }}>
            {en
              ? 'May we use Google Analytics cookies to measure visits, tool usage and contact clicks? You can change your choice at the bottom of the page.'
              : '¿Nos permitís usar cookies de Google Analytics para medir visitas, uso de herramientas y clics de contacto? Podés cambiar tu elección al pie de la página.'}
          </p>
          <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
            <button type="button" style={button} onClick={() => choose(false)}>
              {en ? 'Decline' : 'Rechazar'}
            </button>
            <button type="button" style={button} onClick={() => choose(true)}>
              {en ? 'Accept' : 'Aceptar'}
            </button>
          </div>
        </aside>
      )}
    </>
  )
}

const preferenceRoot = analytics && createRoot(document.body.appendChild(document.createElement('div')))

function ActiveTools(props) {
  return <Tools {...props} {...toolDetails.get(props.id)} />
}

function page(id, en, restore, key) {
  syncHead(id, en)
  selectScene(id)
  emit(pageEvent(id, en))
  preferenceRoot?.render(<AnalyticsPreference en={en} />)
  return id === 'home' ? (
    <App key={key} en={en} restore={restore} />
  ) : (
    <Site key={key} id={id} en={en} Tools={ActiveTools} />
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
