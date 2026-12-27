import React from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App.jsx'
import { Tools } from './tools/Tools.jsx'
import { catalog } from './tools/catalog.js'
import { TextTools } from './tools/TextTools.jsx'
import { Visuals } from './tools/Visuals.jsx'
import { Links } from './tools/Links.jsx'
import { Site } from './pages/Site.jsx'
import { Observatory } from './pages/Observatory.jsx'
const panels = { textTools: TextTools, visuals: Visuals, links: Links }
const StaticTools = (props) => (
  <Tools {...props} item={catalog[props.id]} Panel={panels[catalog[props.id]?.bundle]} />
)
export const render = (en, id = 'home') =>
  renderToString(id === 'home' ? <App en={en} /> : <Site en={en} id={id} Tools={StaticTools} Observatory={Observatory} />)
