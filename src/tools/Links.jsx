import React, { useState, useEffect } from 'react'
import qrcode from 'qrcode-generator'
import { vCard, publicLink, miniSite } from './links.js'
import { whatsAppLink } from './generators.js'
import { Copy } from './Generators.jsx'

function save(text, mime, filename) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
function Input({ label, onChange, value, type = 'text', max = 80, wide = false, placeholder }) {
  return (
    <label className={'tk-field' + (wide ? ' tk-wide' : '')}>
      {label}
      <input
        type={type}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        maxLength={max}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

function BioPage({ en }) {
  const [data, set] = useState({ name: '', intro: '', color: '#156b57', items: [{ label: '', url: '' }] })
  const patch = (d) => set({ ...data, ...d })
  const field = (key) => ({ value: data[key], onChange: (v) => patch({ [key]: v }) })
  const change = (i, d) => patch({ items: data.items.map((r, j) => (i === j ? { ...r, ...d } : r)) })
  const html = miniSite(data, en)
  return (
    <>
      <div className="tk-fields">
        <Input label={en ? 'Profile or business' : 'Nombre o negocio'} {...field('name')} max={65} />
        <Input label={en ? 'Accent colour' : 'Color de acento'} type="color" {...field('color')} />
        <Input
          label={en ? 'One-line description' : 'Descripción en una línea'}
          max={155}
          wide
          {...field('intro')}
        />
      </div>
      {data.items.map(({ label, url }, i) => (
        <div className="lb-row" key={i}>
          <Input
            value={label}
            label={(en ? 'Button ' : 'Botón ') + (i + 1)}
            max={54}
            onChange={(label) => change(i, { label })}
          />
          <Input
            value={url}
            label="URL"
            placeholder="https://"
            type="url"
            max={750}
            onChange={(url) => change(i, { url })}
          />
          {data.items.length > 1 && (
            <button
              type="button"
              onClick={() => patch({ items: data.items.filter((_, j) => i !== j) })}
              aria-label={(en ? 'Remove button ' : 'Quitar botón ') + (i + 1)}
            >
              ×
            </button>
          )}
        </div>
      ))}
      <div className="tk-actions">
        {data.items.length < 5 && (
          <button
            type="button"
            className="tk-secondary"
            onClick={() => patch({ items: [...data.items, { label: '', url: '' }] })}
          >
            {en ? '+ Add link' : '+ Agregar enlace'}
          </button>
        )}
        <button
          type="button"
          className="tk-secondary"
          onClick={() =>
            patch({
              name: 'BL Marketing',
              intro: en ? 'Free digital marketing resources' : 'Recursos gratuitos de marketing',
              items: [
                {
                  label: en ? 'Tools' : 'Herramientas',
                  url: en
                    ? 'https://blmarketing.com.ar/en/tools/'
                    : 'https://blmarketing.com.ar/herramientas/',
                },
                { label: 'Blog', url: 'https://blmarketing.com.ar/blog/' },
              ],
            })
          }
        >
          {en ? 'Load example' : 'Cargar ejemplo'}
        </button>
      </div>
      <div className="lb-preview" style={{ '--lb': data.color }}>
        <strong>{data.name || (en ? 'Your brand' : 'Tu marca')}</strong>
        <p>{data.intro}</p>
        {data.items.map((r, i) => (
          <span key={i}>{r.label || (en ? 'Button' : 'Botón') + ' ' + (i + 1)}</span>
        ))}
      </div>
      {!html && (
        <p className="tk-note">
          {en
            ? 'Add a name and complete each label and URL starting with http:// or https://.'
            : 'Completá el nombre y cada botón con título y URL que empiece con http:// o https://.'}
        </p>
      )}
      <div className="tk-actions">
        <button
          className="tk-primary"
          type="button"
          data-export=""
          disabled={!html}
          onClick={() => save(html, 'text/html;charset=utf-8', 'index.html')}
        >
          {en ? 'Download HTML' : 'Descargar HTML'}
        </button>
        <Copy en={en} label={en ? 'Copy HTML' : 'Copiar HTML'} text={html} />
      </div>
    </>
  )
}

// Use UTF-8 byte mode so names and accents survive the scan.
qrcode.stringToBytes = (text) => Array.from(new TextEncoder().encode(text))
function drawCode(value, sign, name, seat, color, en) {
  if (!value) return ''
  const qr = qrcode(0, 'M')
  qr.addData(value, 'Byte')
  qr.make()
  const n = qr.getModuleCount(),
    cell = Math.floor(1100 / (n + 8)),
    size = (n + 8) * cell
  const c = document.createElement('canvas')
  c.width = sign ? 1320 : size
  c.height = sign ? 1800 : size
  const g = c.getContext('2d')
  g.fillStyle = '#fff'
  g.fillRect(0, 0, c.width, c.height)
  const x = Math.floor((c.width - size) / 2),
    y = sign ? Math.floor((c.height - size) / 2) : 0
  g.fillStyle = '#101e28'
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (qr.isDark(i, j)) g.fillRect(x + (j + 4) * cell, y + (i + 4) * cell, cell, cell)
  if (sign) {
    g.strokeStyle = color
    g.lineWidth = 26
    g.strokeRect(36, 36, 1248, 1728)
    g.fillStyle = '#142d36'
    g.textAlign = 'center'
    g.font = 'bold 88px sans-serif'
    g.fillText(name, 660, 238, 1070)
    g.font = 'bold 78px sans-serif'
    g.fillText(en ? 'Scan for our menu' : 'Escaneá para ver el menú', 660, 1540, 1100)
    g.font = '54px sans-serif'
    g.fillText(seat, 660, 1650, 1050)
  }
  return c.toDataURL('image/png')
}
function Code({ id, en }) {
  const [data, set] = useState({
    country: 'AR',
    phone: '',
    message: '',
    name: '',
    last: '',
    business: '',
    email: '',
    url: '',
    seat: '',
    color: '#156b57',
  })
  const [preview, display] = useState(null)
  const field = (key) => ({ value: data[key], onChange: (v) => set({ ...data, [key]: v }) })
  const menu = id === 'menuSign',
    wa = id === 'qrWa'
  const { country, phone, message, name, seat, color } = data
  const value = menu
    ? name.trim() && publicLink(data.url)
    : wa
      ? whatsAppLink(country, phone, message)
      : vCard(data)
  const identity = JSON.stringify([value, name, seat, color, en])
  const current = value && preview?.key === identity ? preview : null
  useEffect(() => {
    if (!value) return
    const timer = setTimeout(() => {
      try {
        display({ key: identity, png: drawCode(value, menu, name, seat, color, en) })
      } catch {
        display({ key: identity, error: true })
      }
    }, 180)
    return () => clearTimeout(timer)
  }, [identity, value, menu, name, seat, color, en])
  return (
    <>
      <div className="tk-fields">
        {wa ? (
          <>
            <label className="tk-field">
              {en ? 'Country' : 'País'}
              <select value={country} onChange={(e) => field('country').onChange(e.target.value)}>
                <option value="AR">Argentina (+54)</option>
                <option value="MX">{en ? 'Mexico' : 'México'} (+52)</option>
                <option value="other">{en ? 'Other' : 'Otro'}</option>
              </select>
            </label>
            <Input
              label={en ? 'Mobile' : 'Celular'}
              type="tel"
              max={26}
              placeholder={country === 'other' ? '+…' : country === 'AR' ? '11 1234 5678' : '55 1234 5678'}
              {...field('phone')}
            />
            <Input
              label={en ? 'Message (optional)' : 'Mensaje (opcional)'}
              wide
              {...field('message')}
              max={260}
            />
          </>
        ) : menu ? (
          <>
            <Input label={en ? 'Restaurant name' : 'Nombre del local'} max={34} {...field('name')} />
            <Input
              label={en ? 'Table (optional)' : 'Mesa (opcional)'}
              placeholder={en ? 'Garden · 4' : 'Patio · 4'}
              max={30}
              {...field('seat')}
            />
            <Input
              label={en ? 'Public menu URL' : 'URL pública del menú'}
              wide
              type="url"
              placeholder="https://"
              max={500}
              {...field('url')}
            />
            <Input label={en ? 'Frame colour' : 'Color del marco'} type="color" {...field('color')} />
          </>
        ) : (
          <>
            <Input label={en ? 'First name' : 'Nombre'} max={40} {...field('name')} />
            <Input label={en ? 'Last name' : 'Apellido'} max={40} {...field('last')} />
            <Input label={en ? 'Company' : 'Empresa'} {...field('business')} />
            <Input
              label={en ? 'Mobile with country code' : 'Celular con prefijo internacional'}
              type="tel"
              max={24}
              {...field('phone')}
            />
            <Input label="Email" type="email" max={120} wide {...field('email')} />
          </>
        )}
      </div>

      <div className="tk-output lb-code">
        {current?.png ? (
          <>
            <img src={current.png} alt={en ? 'QR preview' : 'Vista previa del QR'} />
            <div>
              <p>{menu || wa ? value : name + ' ' + data.last}</p>
              <div className="tk-actions">
                <a href={current.png} download={id + '.png'} className="tk-primary">
                  {en ? 'Download PNG' : 'Descargar PNG'}
                </a>
                {!menu && !wa && (
                  <button
                    type="button"
                    className="tk-secondary"
                    data-export=""
                    onClick={() => save(value, 'text/vcard;charset=utf-8', 'contact.vcf')}
                  >
                    {en ? 'Save VCF' : 'Guardar VCF'}
                  </button>
                )}
                {wa && <Copy text={value} en={en} label={en ? 'Copy link' : 'Copiar enlace'} />}
              </div>
            </div>
          </>
        ) : (
          <p className="tk-note" role="status">
            {current?.error
              ? en
                ? 'Try a shorter message or link.'
                : 'Probá con un mensaje o enlace más corto.'
              : value
                ? en
                  ? 'Preparing…'
                  : 'Preparando…'
                : menu
                  ? en
                    ? 'Add a venue name and a public URL with https://.'
                    : 'Completá el nombre del local y una URL pública con https://.'
                  : wa
                    ? en
                      ? 'Enter 10 local digits for Argentina or Mexico, or an international number for other countries.'
                      : 'Ingresá 10 dígitos locales para Argentina o México, o el número internacional para otros países.'
                    : en
                      ? 'Enter a first name and a valid email or phone. Check both if provided.'
                      : 'Ingresá el nombre y al menos un celular o email válido. Si completás ambos, revisá los dos.'}
          </p>
        )}
      </div>
      <small className="tk-note">
        {en
          ? 'Created on this device. Scan the file to confirm the details before sharing.'
          : 'Se genera en tu dispositivo. Escaneá el archivo y verificá los datos antes de compartirlo.'}
      </small>
    </>
  )
}
export function Links({ id, en }) {
  return id === 'miniBio' ? <BioPage en={en} /> : <Code id={id} en={en} />
}
