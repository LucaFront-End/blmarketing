import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { analytics } from '../measurement.js'

// Only the public origin has analytics. Keep the SSR and hydration trees
// identical and mount the prompt outside the home's translated chapters.
export function AnalyticsPreference({ en }) {
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(() => analytics?.choice() === null)
  const trigger = useRef(null)
  const prompt = useRef(null)
  const openedFromFooter = useRef(false)
  useEffect(() => {
    if (analytics) setReady(true)
  }, [])
  useEffect(() => {
    if (openedFromFooter.current && open) prompt.current?.focus({ preventScroll: true })
  }, [open])
  if (!ready) return null
  const label = en ? 'Analytics preferences' : 'Preferencias de medición'
  const button = {
    background: '#e4f5ed',
    color: '#11544a',
    padding: '.65em 1.1em',
    borderRadius: '2em',
    fontSize: '.93rem',
    fontWeight: 650,
  }
  function dismiss() {
    if (openedFromFooter.current) {
      trigger.current?.focus({ preventScroll: true })
      openedFromFooter.current = false
    }
    setOpen(false)
  }
  function choose(value) {
    analytics.choose(value)
    dismiss()
  }
  return (
    <>
      <button
        className="bf-preferences"
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={open ? 'bl-measurement' : undefined}
        onClick={() => {
          openedFromFooter.current = true
          if (open) prompt.current?.focus({ preventScroll: true })
          else setOpen(true)
        }}
      >
        {label}
      </button>
      {open && createPortal(
        <aside
          id="bl-measurement"
          tabIndex={-1}
          ref={prompt}
          aria-label={label}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && analytics.choice() !== null) dismiss()
          }}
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
            {analytics.choice() !== null && (
              <button type="button" style={{ ...button, background: 'transparent' }} onClick={dismiss}>
                {en ? 'Close' : 'Cerrar'}
              </button>
            )}
          </div>
        </aside>,
        document.body,
      )}
    </>
  )
}
