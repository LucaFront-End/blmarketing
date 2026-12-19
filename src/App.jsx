import { Chapter, Atmosphere } from './components/Chapter.jsx'
import React, { useEffect } from 'react'
import { Header } from './components/Header.jsx'
import { Hero, Stage } from './components/Hero.jsx'
import { Portfolio } from './components/Portfolio.jsx'
import { Plans } from './components/Plans.jsx'
import { mail, whatsApp, Contact } from './components/Contact.jsx'
import { Showreel } from './components/Showreel.jsx'

import { mountHomeUI } from './motion/ui.js'
import { mountHomeFlight } from './motion/flight.js'

export function App({ en, restore = false }) {
  const wa = whatsApp(en)
  // UI state updates never re-create the shared stage or drive animation through React renders.
  useEffect(() => {
    const idle = mountHomeUI(en)
    const land = mountHomeFlight({ restore })
    return () => {
      land()
      idle()
    }
  }, [en, restore])
  return (
    <>
      <Atmosphere en={en} />
      <Stage en={en} />
      <Header en={en} />
      <main id="home">
        <Chapter id="portada">
          <Hero en={en} />
        </Chapter>
        <Portfolio en={en} />
        <Plans en={en} wa={wa} mail={mail} />
      </main>
      <Contact en={en} wa={wa} />
      <Showreel en={en} />
    </>
  )
}
