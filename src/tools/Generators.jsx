import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { bios, bioLength, campaignLink, copyScript, quoteTotals, shots, whatsAppLink } from './generators.js'
import './generators.css'

function useDraft(initial) {
  const [values, set] = useState(initial)
  const patch = (changes) => set((current) => ({ ...current, ...changes }))
  const bind = (field) => ({ value: values[field], onChange: (e) => patch({ [field]: e.target.value }) })
  return [values, bind, patch]
}

function Field({ label, wide, rows, ...props }) {
  const Tag = rows ? 'textarea' : 'input'
  return (
    <label className={'tk-field' + (wide ? ' tk-wide' : '')}>
      {label}
      <Tag autoComplete="off" rows={rows} maxLength={120} {...props} />
    </label>
  )
}

export function Copy({ en, text, label, disabled }) {
  const [status, set] = useState('')
  useEffect(() => {
    if (status !== 'ok') return
    const timer = setTimeout(() => set(''), 2400)
    return () => clearTimeout(timer)
  }, [status])
  useEffect(() => set(''), [text])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      set('ok')
    } catch {
      set('manual')
    }
  }
  return (
    <>
      <button
        type="button"
        className="tk-primary"
        disabled={disabled || !text}
        data-export=""
        onClick={copy}
        aria-live="polite"
      >
        {status === 'ok' ? (en ? 'Copied ✓' : 'Copiado ✓') : label}
      </button>
      {status === 'manual' && (
        <label className="tk-field gen-copy">
          {en ? 'Select the text and copy it manually.' : 'Seleccioná el texto y copialo manualmente.'}
          <textarea readOnly rows={4} onFocus={(e) => e.currentTarget.select()} value={text} />
        </label>
      )}
    </>
  )
}

function LinkResult({ en, text, error, hint }) {
  return (
    <div className="tk-output gen-stack">
      {text ? (
        <>
          <strong>{en ? 'Your link' : 'Tu enlace'}</strong>
          <code dir="ltr" className="gen-url">
            {text}
          </code>
          <div className="tk-actions">
            <Copy en={en} text={text} label={en ? 'Copy link' : 'Copiar enlace'} />
          </div>
        </>
      ) : (
        <p className={error ? 'tk-error' : 'tk-note'} role="status">
          {error || hint}
        </p>
      )}
    </div>
  )
}

function WhatsApp({ en }) {
  const [values, bind] = useDraft({ country: 'AR', phone: '', message: '' })
  const { country, phone, message } = values
  const text = whatsAppLink(country, phone, message)
  const hint = {
    AR: en
      ? 'Enter your 10 digits with the area code. We also accept 0 and 15.'
      : 'Ingresá los 10 dígitos con código de área. También podés usar el 0 y el 15.',
    MX: en
      ? 'Use the 10-digit local number. We add 521 for WhatsApp.'
      : 'Ingresá los 10 dígitos locales. Agregamos 521 para WhatsApp.',
    other: en
      ? 'Use the full international number, including the country code.'
      : 'Usá el número internacional completo con el código de país.',
  }[country]
  return (
    <>
      <div className="tk-fields">
        <label className="tk-field">
          {en ? 'Country' : 'País'}
          <select {...bind('country')}>
            <option value="AR">Argentina (+54)</option>
            <option value="MX">{en ? 'Mexico' : 'México'} (+52)</option>
            <option value="other">{en ? 'Other country' : 'Otro país'}</option>
          </select>
        </label>
        <Field
          label={en ? 'Mobile number' : 'Celular'}
          type="tel"
          maxLength={30}
          placeholder={{ AR: '011 15 1234 5678', MX: '55 1234 5678', other: '+1 202 555 0123' }[country]}
          {...bind('phone')}
        />
        <Field
          wide
          rows={3}
          maxLength={600}
          label={en ? 'Suggested message (optional)' : 'Mensaje sugerido (opcional)'}
          placeholder={
            en ? 'Hi! Can I book a table for tonight?' : '¡Hola! ¿Puedo reservar una mesa para hoy?'
          }
          {...bind('message')}
        />
      </div>
      <LinkResult
        en={en}
        text={text}
        hint={hint}
        error={phone.trim() && !text && (en ? 'Check this number. ' : 'Revisá el número. ') + hint}
      />
      {text && (
        <p className="tk-note">
          {en
            ? 'The link opens a draft. Only the visitor can send the message.'
            : 'El enlace abre un borrador. Quien lo abre decide si envía el mensaje.'}
        </p>
      )}
    </>
  )
}

function Campaign({ en }) {
  const [values, bind, patch] = useDraft({
    url: '',
    source: '',
    medium: '',
    campaign: '',
    content: '',
    term: '',
    id: '',
    source_platform: '',
  })
  const presets = [
    ['Instagram Ads', 'instagram', 'paid_social', 'meta'],
    ['Google Ads', 'google', 'cpc', 'google'],
    ['Newsletter', 'newsletter', 'email', ''],
  ]
  const text = campaignLink(values)
  const bad = values.url.trim() && !campaignLink({ url: values.url, source: 'a', medium: 'b', campaign: 'c' })
  return (
    <>
      <Field
        label={en ? 'Destination URL' : 'URL de destino'}
        type="url"
        maxLength={2000}
        autoCapitalize="none"
        placeholder="https://example.com/"
        {...bind('url')}
      />
      <div className="gen-stack">
        <span className="tk-note">
          {en ? 'Fill source, medium and platform' : 'Completá fuente, medio y plataforma'}
        </span>
        <div className="gen-options">
          {presets.map(([name, source, medium, source_platform]) => (
            <button type="button" key={name} onClick={() => patch({ source, medium, source_platform })}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="tk-fields">
        <Field
          label={en ? 'Source' : 'Fuente'}
          placeholder="instagram"
          autoCapitalize="none"
          {...bind('source')}
        />
        <Field
          label={en ? 'Medium' : 'Medio'}
          placeholder="paid_social"
          autoCapitalize="none"
          {...bind('medium')}
        />
        <Field
          label={en ? 'Campaign' : 'Campaña'}
          placeholder={en ? 'opening' : 'apertura'}
          autoCapitalize="none"
          {...bind('campaign')}
        />
        <Field
          label={en ? 'Content (optional)' : 'Contenido (opcional)'}
          placeholder="reel_01"
          autoCapitalize="none"
          {...bind('content')}
        />
      </div>
      <details className="gen-more">
        <summary>
          {en
            ? 'Term, campaign ID and platform (optional)'
            : 'Término, ID de campaña y plataforma (opcionales)'}
        </summary>
        <div className="tk-fields">
          <Field label="utm_term" placeholder={en ? 'coffee shop' : 'cafetería'} {...bind('term')} />
          <Field label="utm_id" placeholder="12345" {...bind('id')} />
          <Field label="utm_source_platform" placeholder="meta" {...bind('source_platform')} />
        </div>
      </details>
      <LinkResult
        en={en}
        text={text}
        hint={
          en
            ? 'Enter a URL, source, medium and campaign to see your link.'
            : 'Completá URL, fuente, medio y campaña para ver tu enlace.'
        }
        error={
          bad &&
          (en
            ? 'Check the address. Include https:// and remove any login details.'
            : 'Revisá la dirección. Incluí https:// y evitá credenciales de acceso.')
        }
      />
    </>
  )
}

function Bio({ en }) {
  const [values, bind] = useDraft({ offer: '', area: '', detail: '', action: '' })
  const [active, choose] = useState(0)
  const [edits, setEdits] = useState({})
  const variants = bios(values)
  const original = variants[active]
  const ready = values.offer.trim() && values.action.trim()
  const text = edits[active] ?? original
  const count = bioLength(text)
  const over = count > 150
  function edit(value) {
    setEdits({ ...edits, [active]: value })
  }
  return (
    <>
      <div className="tk-fields">
        <Field
          label={en ? 'What you offer' : 'Qué ofrecés'}
          placeholder={en ? 'Sourdough bakery' : 'Panadería de masa madre'}
          {...bind('offer')}
        />
        <Field label={en ? 'Area (optional)' : 'Zona (opcional)'} placeholder="Pilar" {...bind('area')} />
        <Field
          label={en ? 'Distinctive detail (optional)' : 'Diferencial (opcional)'}
          placeholder={en ? 'Two fresh batches a day' : 'Dos horneadas por día'}
          {...bind('detail')}
        />
        <Field
          label={en ? 'Next step' : 'Qué querés que hagan'}
          placeholder={en ? 'Reserve on WhatsApp' : 'Reservá por WhatsApp'}
          {...bind('action')}
        />
      </div>
      <div className="tk-output gen-stack">
        <div className="gen-options">
          {(en
            ? ['By line', 'Compact', 'Detail first']
            : ['Por líneas', 'Compacta', 'Diferencial primero']
          ).map((name, i) => (
            <button type="button" key={name} onClick={() => choose(i)} aria-pressed={i === active}>
              {name}
            </button>
          ))}
        </div>
        {ready ? (
          <>
            <Field
              label={en ? 'Edit this version' : 'Editá esta versión'}
              rows={4}
              maxLength={600}
              value={text}
              onChange={(e) => edit(e.target.value)}
            />
            <div className="gen-line">
              <span className={over ? 'tk-error' : 'tk-note'} aria-live="polite">
                {count} / 150 {en ? 'characters' : 'caracteres'}
              </span>
              {over && (
                <span className="tk-error">
                  {en ? 'Trim ' : 'Recortá '}
                  {count - 150}
                </span>
              )}
            </div>
            <div className="tk-actions">
              <Copy
                en={en}
                label={en ? 'Copy bio' : 'Copiar bio'}
                text={text}
                disabled={!text.trim() || over}
              />
              {edits[active] !== undefined && (
                <button type="button" className="tk-secondary" onClick={() => edit(undefined)}>
                  {en ? 'Use latest fields' : 'Usar datos actuales'}
                </button>
              )}
            </div>
            {edits[active] !== undefined && (
              <p className="tk-note">
                {en
                  ? 'Your custom version stays as typed until you use the latest fields.'
                  : 'Esta versión conserva tus cambios hasta que elijas usar los datos actuales.'}
              </p>
            )}
          </>
        ) : (
          <p className="tk-note">
            {en
              ? 'Add an offer and a next step to customize the three versions.'
              : 'Completá qué ofrecés y qué querés que hagan para ajustar las tres versiones.'}
          </p>
        )}
      </div>
    </>
  )
}

function Reel({ en }) {
  const [values, bind, patch] = useDraft({
    duration: 30,
    brand: '',
    question: '',
    process: '',
    result: '',
    action: '',
  })
  const example = en
    ? {
        brand: 'Patio Café',
        question: 'How fresh is this coffee?',
        process: 'We grind the beans when you order.',
        result: 'See the grounds go straight into the portafilter.',
        action: 'Come try a cup at the bar.',
      }
    : {
        brand: 'Café Patio',
        question: '¿Cuándo molemos tu café?',
        process: 'Recién cuando nos hacés el pedido.',
        result: 'Mirá cómo pasa del molino al portafiltro.',
        action: 'Vení a probarlo en la barra.',
      }
  const scenes = shots(values, en)
  const ready = values.brand.trim() && scenes.every((s) => s.line)
  const fields = ['question', 'process', 'result', 'action']
  const labels = en
    ? ['Customer question', 'What you do', 'Visible result', 'Invitation']
    : ['Pregunta del cliente', 'Lo que hacés', 'Resultado visible', 'Invitación']
  const [edits, set] = useState({})
  const script = scenes.map((scene, index) => ({ ...scene, camera: edits[index] ?? scene.camera }))
  const pristine = !values.brand && fields.every((field) => !values[field])
  return (
    <>
      <div className="gen-line">
        <strong>{en ? 'Reel length' : 'Duración del Reel'}</strong>
        <div className="gen-options">
          {[15, 30, 45].map((duration) => (
            <button
              key={duration}
              type="button"
              aria-pressed={values.duration === duration}
              onClick={() => patch({ duration })}
            >
              {duration} s
            </button>
          ))}
        </div>
      </div>
      <div className="tk-fields">
        <Field wide label={en ? 'Business' : 'Negocio'} placeholder={example.brand} {...bind('brand')} />
        {fields.map((field, i) => (
          <Field
            key={field}
            rows={3}
            label={labels[i]}
            maxLength={260}
            placeholder={example[field]}
            {...bind(field)}
          />
        ))}
      </div>
      {pristine && (
        <div className="tk-actions">
          <button type="button" className="tk-secondary" onClick={() => patch(example)}>
            {en ? 'Try the café example' : 'Probar con la cafetería'}
          </button>
        </div>
      )}
      {ready ? (
        <>
          <div className="gen-line">
            <strong>
              {values.brand} · {values.duration} s
            </strong>
            <Copy
              en={en}
              text={copyScript(values.brand, script, en)}
              label={en ? 'Copy script' : 'Copiar guion'}
            />
          </div>
          <ol className="gen-shots">
            {script.map(({ name, camera, start, end, line }, i) => {
              const words = line.trim().split(/\s+/).length
              const rushed = words > (end - start) * 2.5
              return (
                <li key={i} className="gen-shot">
                  <div className="gen-line">
                    <strong>{name}</strong>
                    <span>
                      {start}–{end} s
                    </span>
                  </div>
                  <p>“{line}”</p>
                  {rushed && (
                    <span className="tk-error">
                      {en ? 'Try fewer words for this shot.' : 'Probá acortar la frase para esta toma.'}
                    </span>
                  )}
                  <Field
                    rows={2}
                    maxLength={300}
                    value={camera}
                    label={en ? 'Shot direction' : 'Qué filmar'}
                    onChange={(e) => set({ ...edits, [i]: e.target.value })}
                  />
                </li>
              )
            })}
          </ol>
          <div className="tk-actions">
            <Copy
              en={en}
              text={copyScript(values.brand, script, en)}
              label={en ? 'Copy script' : 'Copiar guion'}
            />
            {!!Object.keys(edits).length && (
              <button type="button" className="tk-secondary" onClick={() => set({})}>
                {en ? 'Restore camera directions' : 'Restaurar indicaciones'}
              </button>
            )}
          </div>
        </>
      ) : (
        <p className="tk-note">
          {en
            ? 'Fill all five fields to see four timed shots. You can edit the lines above and the camera directions below.'
            : 'Completá los cinco campos para ver las cuatro tomas con sus tiempos. Podés corregir las frases arriba y las indicaciones de cámara abajo.'}
        </p>
      )}
    </>
  )
}

const newRow = (key) => ({ key, name: '', qty: '1', price: '' })

function localDay() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function QuoteSheet({ en, values, items, total, format }) {
  const { issuer, recipient, date, currency, terms } = values
  const displayDate = date.split('-').reverse().join('/')
  return (
    <div className="gen-sheet">
      <div className="gen-line gen-top">
        <strong>{en ? 'Quote' : 'Presupuesto'}</strong>
        <time dateTime={date}>{en ? date : displayDate}</time>
      </div>
      <div className="gen-parties">
        <div>
          <small>{en ? 'Issued by' : 'Emite'}</small>
          {issuer}
        </div>
        <div>
          <small>{en ? 'Prepared for' : 'Para'}</small>
          {recipient}
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>{en ? 'Service' : 'Servicio'}</th>
            <th>{en ? 'Qty' : 'Cant.'}</th>
            <th>{en ? 'Unit price' : 'Precio unitario'}</th>
            <th>{en ? 'Amount' : 'Subtotal'}</th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ name, count, cents, subtotal }, index) => (
            <tr key={index}>
              <td>{name}</td>
              <td>{count}</td>
              <td>{format(cents)}</td>
              <td>{format(subtotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="gen-line gen-total">
        <span>Total · {currency}</span>
        <strong>{format(total)}</strong>
      </div>
      {terms.trim() && (
        <div className="gen-terms">
          <strong>{en ? 'Terms' : 'Condiciones'}</strong>
          <p>{terms}</p>
        </div>
      )}
    </div>
  )
}

function Quote({ en }) {
  const [values, bind, patch] = useDraft({
    issuer: '',
    recipient: '',
    date: '',
    currency: en ? 'USD' : 'ARS',
    terms: '',
  })
  const [rows, set] = useState([newRow(0)])
  useEffect(() => {
    patch({ date: localDay() })
  }, [])
  function change(key, field) {
    return (e) => set(rows.map((row) => (row.key === key ? { ...row, [field]: e.target.value } : row)))
  }
  const { items, total } = quoteTotals(rows)
  const valid = total !== null && values.date && values.issuer.trim() && values.recipient.trim()
  const nf = new Intl.NumberFormat(en ? 'en-US' : 'es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (cents) => nf.format(cents / 100)
  const sheet = valid ? <QuoteSheet {...{ en, values, items, total, format }} /> : null
  return (
    <>
      <div className="tk-fields">
        <Field
          label={en ? 'Issued by' : 'Quién presupuesta'}
          placeholder={en ? 'Your name or company' : 'Tu nombre o empresa'}
          {...bind('issuer')}
        />
        <Field
          label={en ? 'Client' : 'Cliente'}
          placeholder={en ? 'Client name' : 'Nombre del cliente'}
          {...bind('recipient')}
        />
        <Field type="date" label={en ? 'Date' : 'Fecha'} {...bind('date')} />
        <label className="tk-field">
          {en ? 'Currency' : 'Moneda'}
          <select {...bind('currency')}>
            {['ARS', 'MXN', 'USD'].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      {rows.map(({ key, name, qty, price }, i) => {
        const amount = items[i].subtotal
        return (
          <fieldset key={key} className="gen-item">
            <legend>
              {en ? 'Item ' : 'Ítem '}
              {i + 1}
            </legend>
            <div className="tk-fields">
              <Field
                wide
                label={en ? 'Service' : 'Servicio'}
                placeholder={en ? 'Video production' : 'Jornada de filmación'}
                value={name}
                onChange={change(key, 'name')}
              />
              <Field
                label={en ? 'Quantity' : 'Cantidad'}
                type="number"
                inputMode="numeric"
                min={1}
                max={999}
                step={1}
                value={qty}
                onChange={change(key, 'qty')}
              />
              <Field
                label={en ? 'Unit price' : 'Precio unitario'}
                inputMode="decimal"
                placeholder={en ? '150.00' : '150.000,00'}
                maxLength={15}
                value={price}
                onChange={change(key, 'price')}
              />
            </div>
            <div className="gen-line">
              {amount !== null ? (
                <strong>
                  {values.currency} {format(amount)}
                </strong>
              ) : (
                price && (
                  <span className="tk-error">
                    {en
                      ? 'Enter 1–999 units and a nonnegative price below one billion, up to two decimals.'
                      : 'Ingresá de 1 a 999 unidades y un precio desde cero, menor a mil millones y con hasta dos decimales.'}
                  </span>
                )
              )}
              {rows.length > 1 && (
                <button
                  type="button"
                  aria-label={(en ? 'Remove item ' : 'Quitar ítem ') + (i + 1)}
                  onClick={() => set(rows.filter((row) => row.key !== key))}
                >
                  {en ? 'Remove' : 'Quitar'}
                </button>
              )}
            </div>
          </fieldset>
        )
      })}
      <div className="tk-actions">
        <button
          type="button"
          className="tk-secondary"
          disabled={rows.length >= 20}
          onClick={() => set([...rows, newRow(rows.at(-1).key + 1)])}
        >
          {en ? '+ Add item' : '+ Agregar ítem'}
        </button>
        {rows.length >= 20 && <small>{en ? '20 items maximum' : 'Máximo de 20 ítems'}</small>}
      </div>
      <Field
        label={en ? 'Terms (optional)' : 'Condiciones (opcional)'}
        rows={3}
        maxLength={1500}
        placeholder={
          en ? 'Validity, scope, payment terms and taxes' : 'Vigencia, alcance, forma de pago e impuestos'
        }
        {...bind('terms')}
      />
      {!valid && (
        <div className="tk-output gen-stack">
          {total !== null && (
            <strong>
              Total · {values.currency} {format(total)}
            </strong>
          )}
          <p className="tk-note">
            {en
              ? 'Fill in the issuer, client, date and all item details to see your quote.'
              : 'Completá quién presupuesta, cliente, fecha y todos los ítems para ver el presupuesto.'}
          </p>
        </div>
      )}
      {sheet}
      <div className="tk-actions">
        <button
          type="button"
          disabled={!valid}
          className="tk-primary"
          data-export=""
          onClick={() => window.print()}
        >
          {en ? 'Print or save PDF' : 'Imprimir o guardar PDF'}
        </button>
      </div>
      {valid &&
        typeof document !== 'undefined' &&
        createPortal(<div className="gen-print">{sheet}</div>, document.body)}
    </>
  )
}

const forms = { waLink: WhatsApp, utmLink: Campaign, quote: Quote, bio: Bio, reelScript: Reel }

export function Generator({ id, en }) {
  const Form = forms[id]
  return (
    <div className="gen-work">
      <Form en={en} />
    </div>
  )
}
