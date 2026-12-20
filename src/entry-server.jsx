import React from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App.jsx'
import { Tools } from './tools/Tools.jsx'
import { Site } from './pages/Site.jsx'
export const render = (en, id = 'home') =>
  renderToString(id === 'home' ? <App en={en} /> : <Site en={en} id={id} Tools={Tools} />)
