import React from 'react'
import { Icon } from './Icon.jsx'

// Keep WhatsApp as the only channel until the mailbox is ready.
export const mail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || ''
const phone = '5491126547874'
export function whatsApp(en) {
  const message = en
    ? "Hi BL! I'd like to talk about my brand. Can we schedule a call?"
    : '¡Hola, BL! Me gustaría conversar sobre mi marca. ¿Coordinamos una reunión?'
  return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message)
}

export function Contact({ en, wa }) {
  const t = (es, english) => (en ? english : es)
  return (
    <dialog id="contact" aria-labelledby="dlg-title">
      <div className="modalinner">
        <button type="button" className="x" aria-label={en ? 'Close' : 'Cerrar'} data-close="">
          <Icon name="close" />
        </button>
        <p className="eyebrow">
          <i className="live" aria-hidden="true" />
          BL Marketing
        </p>
        <h2 id="dlg-title">{t('¿Hablamos?', 'Let’s talk')}</h2>
        <p>
          {t(
            'Contanos qué hacés y qué te gustaría lograr. Coordinamos una primera charla de 20 minutos sin cargo.',
            'Tell us what you do and what you want to achieve. We can arrange a free 20-minute call.',
          )}
        </p>
        <a href={wa} className="btn" rel="noopener noreferrer" target="_blank">
          <Icon name="wa" />
          {t('Abrir WhatsApp', 'Open WhatsApp')}
        </a>
        {mail && (
          <>
            <div className="email">
              <a href={'mailto:' + mail}>{mail}</a>
              <button
                id="copy"
                title={t('Copiar correo', 'Copy email')}
                aria-label={t('Copiar correo', 'Copy email')}
              >
                <Icon name="copy" />
              </button>
            </div>
            <small role="status" id="copied"></small>
          </>
        )}
      </div>
    </dialog>
  )
}
