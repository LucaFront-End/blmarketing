import React, { useState } from 'react'
import { Copy } from './Generators.jsx'
import { runTextTool, textTools } from './textTools.js'

function fieldsFor(id, en, values) {
  const t = (es, english) => (en ? english : es)
  const field = (key, label, sample, rows = 0, optional = false) => ({ key, label, sample, rows, optional })
  const select = (key, label, options) => ({ key, label, options, sample: Object.keys(options)[0] })
  const entry = (label, sample) => field('text', label, sample, 6)
  const mode = (label, options) => select('mode', label, options)
  const site = field('site', 'URL', 'https://example.com/cafe')
  const title = field(
    'title',
    t('Título', 'Title'),
    t('Café de especialidad en Pilar', 'Specialty coffee in Pilar'),
  )
  const image = field('image', t('URL de la imagen', 'Image URL'), 'https://example.com/cafe.webp')
  const description = field(
    'description',
    t('Descripción', 'Description'),
    t(
      'Elegí tu café, conocé el origen de cada grano y coordiná el retiro en Pilar.',
      'Choose your coffee, explore the origin of each bean and schedule pickup in Pilar.',
    ),
    3,
  )
  const mail = field('mail', t('Correo de contacto', 'Contact email'), 'hola@example.com')
  const brand = field('brand', t('Marca', 'Brand'), t('Café Patio', 'Patio Coffee'), 0, true)
  const action = (label) => field('action', t('Texto del botón', 'Button label'), label)
  const terms = entry(
    t('Una palabra clave por línea', 'One keyword per line'),
    t(
      'cafetería en Pilar\n[Cafe en grano]\n“café en Pilar”\nCafetería en Pilar',
      'coffee shop in Pilar\n[coffee beans]\n“coffee in Pilar”\nCoffee shop in Pilar',
    ),
  )
  const body = field(
    'body',
    t('Mensaje inicial', 'Message'),
    t(
      'Hola, me interesa una cotización.\nCantidad estimada\nFecha deseada',
      'Hi, I would like a quote.\nEstimated quantity\nPreferred date',
    ),
    3,
    true,
  )
  const social = t(
    '¿Cuál es tu café favorito?\nEste viernes probamos tres orígenes en nuestra barra.\nReservá tu lugar por mensaje.',
    'What’s your favorite coffee?\nJoin us on Friday to try three origins at our tasting bar.\nMessage us to book a spot.',
  )
  switch (id) {
    case 'socialCount':
      return [entry(t('Texto de la publicación', 'Post text'), social)]
    case 'voiceRead':
      return [
        mode(t('Separar tomas', 'Split takes'), {
          sentence: t('Por oración', 'By sentence'),
          line: t('Por renglón', 'By line'),
        }),
        entry(
          t('Guion con [indicaciones]', 'Script with [camera notes]'),
          t(
            '[Paneo] Mirá el horno. Ya sale la primera tanda.\n[Detalle] Éste es el punto que buscamos.',
            '[Pan] Check the oven. The first batch is ready.\n[Close-up] This is the color we want.',
          ),
        ),
      ]
    case 'slugBatch':
      return [
        mode(t('Formato de salida', 'Output'), {
          slug: t('Solo slug', 'Slug only'),
          path: t('Con barra inicial', 'With leading slash'),
        }),
        entry(
          t('Un título por línea', 'One title per line'),
          t('Café frío\nCafe frio\nEnvíos a domicilio', 'Cold brew\nCold-brew\nHome delivery'),
        ),
      ]
    case 'serpPreview':
      return [
        mode(t('Vista previa', 'Preview'), {
          mobile: t('Celular', 'Mobile'),
          desktop: t('Escritorio', 'Desktop'),
        }),
        site,
        title,
        description,
      ]
    case 'openGraph':
      return [
        select('type', t('Tipo de contenido', 'Content type'), {
          website: t('Página web', 'Website'),
          article: t('Artículo', 'Article'),
        }),
        select(
          'locale',
          t('Idioma del contenido', 'Page language'),
          en
            ? { en_US: 'English (US)', es_MX: 'Español (MX)', es_AR: 'Español (AR)' }
            : { es_AR: 'Español (AR)', es_MX: 'Español (MX)', en_US: 'English (US)' },
        ),
        title,
        brand,
        site,
        image,
        field(
          'alt',
          t('Texto alternativo de la imagen', 'Image alt text'),
          t('Tres granos con distintos niveles de tueste', 'Three coffee beans roasted to different levels'),
        ),
        description,
      ]
    case 'imageAlt':
      return [
        mode(t('Función de la imagen', 'Image purpose'), {
          photo: t('Foto informativa', 'Informative photo'),
          link: t('Enlace sin texto visible', 'Link without visible text'),
          decor: t('Decoración', 'Decorative image'),
        }),
        ...((values.mode || 'photo') === 'photo'
          ? [
              field('subject', t('Sujeto', 'Subject'), t('Mesa de roble', 'Oak table')),
              field(
                'detail',
                t('Detalle relevante', 'Useful detail'),
                t('con dos extensiones abiertas', 'with both leaves extended'),
                0,
                true,
              ),
            ]
          : values.mode === 'link'
            ? [
                field(
                  'action',
                  t('Acción o destino', 'Action or destination'),
                  t('Descargar catálogo', 'Download catalog'),
                ),
              ]
            : []),
      ]
    case 'signature':
      return [
        field('name', t('Nombre', 'Name'), 'Ana Ortiz'),
        field('role', t('Cargo', 'Role'), t('Ventas', 'Sales'), 0, true),
        brand,
        mail,
        { ...site, optional: true },
        select('color', t('Acento de color', 'Accent color'), {
          '#135f52': t('Verde', 'Green'),
          '#224582': t('Azul', 'Blue'),
          '#772f46': t('Bordó', 'Wine'),
          '#182527': t('Grafito', 'Graphite'),
        }),
      ]
    case 'mailButton':
      return [
        mail,
        action(t('Pedir presupuesto', 'Get a quote')),
        field('subject', t('Asunto', 'Subject'), t('Consulta mayorista', 'Wholesale inquiry'), 0, true),
        body,
      ]
    case 'mapsLink':
      return [
        mode(t('Acción en Google Maps', 'Google Maps action'), {
          route: t('Cómo llegar', 'Directions'),
          search: t('Buscar lugar', 'Find a place'),
        }),
        ...(values.mode !== 'search'
          ? [
              select('travel', t('Medio de transporte', 'Travel mode'), {
                auto: t('Automático', 'Automatic'),
                driving: t('En auto', 'Driving'),
                walking: t('A pie', 'Walking'),
                bicycling: t('En bicicleta', 'Bicycling'),
                transit: t('Transporte público', 'Transit'),
              }),
            ]
          : []),
        field(
          'address',
          t('Destino con ciudad y país', 'Destination with city and country'),
          'Plaza 12 de Octubre, Pilar, Argentina',
        ),
        field('place', t('ID de lugar de Google', 'Google place ID'), '', 0, true),
        action(t('Ver en Maps', 'View in Maps')),
      ]
    case 'shareWa':
      return [
        site,
        action(t('Compartir por WhatsApp', 'Share on WhatsApp')),
        { ...body, sample: t('¿Vamos el sábado? Te paso el menú.', 'Saturday brunch? Here’s the menu.') },
      ]
    case 'adMatches':
      return [
        mode(t('Concordancia', 'Match type'), {
          exact: t('Exacta', 'Exact'),
          phrase: t('De frase', 'Phrase'),
          broad: t('Amplia', 'Broad'),
        }),
        terms,
      ]
    case 'keywordClean':
      return [
        select('accent', t('Tildes', 'Accents'), {
          keep: t('Distinguir', 'Distinguish'),
          ignore: t('Ignorar', 'Ignore'),
        }),
        select('markers', t('Comillas y corchetes', 'Quotes and brackets'), {
          keep: t('Distinguir', 'Distinguish'),
          ignore: t('Ignorar', 'Ignore'),
        }),
        terms,
        field(
          'skip',
          t('Excluir coincidencias con esta lista', 'Exclude entries in this list'),
          t('cafetería en Pilar', 'coffee shop in Pilar'),
          3,
          true,
        ),
      ]
    case 'productSchema':
      return [
        {
          ...title,
          label: t('Nombre del producto', 'Product name'),
          sample: t('Café en grano 250 g', 'Whole bean coffee 250 g'),
        },
        brand,
        { ...site, label: t('URL de la ficha', 'Product URL') },
        image,
        field(
          'price',
          t('Precio sin separar miles', 'Price without group separators'),
          en ? '15.50' : '14500,50',
        ),
        select(
          'currency',
          t('Moneda', 'Currency'),
          en ? { USD: 'USD', MXN: 'MXN', ARS: 'ARS' } : { ARS: 'ARS', MXN: 'MXN', USD: 'USD' },
        ),
        select('stock', t('Disponibilidad', 'Availability'), {
          InStock: t('En stock', 'In stock'),
          OutOfStock: t('Agotado', 'Out of stock'),
          PreOrder: t('Preventa', 'Preorder'),
        }),
        field('sku', 'SKU', 'CAF-250', 0, true),
        {
          ...description,
          sample: t(
            'Café en grano de tueste medio, bolsa de 250 g.',
            'Medium roast whole bean coffee in a 250 g bag.',
          ),
        },
      ]
    case 'copyBrief':
      return [
        field(
          'hook',
          t('Beneficio que llama la atención', 'Attention-grabbing benefit'),
          t('Tu cena lista al salir del trabajo.', 'Dinner ready when you leave work.'),
          2,
        ),
        field(
          'problem',
          t('Problema del cliente', 'Customer problem'),
          t('¿Llegás tarde y todavía tenés que cocinar?', 'Getting home late and still need to cook?'),
          2,
        ),
        field(
          'impact',
          t('Consecuencia concreta', 'Specific consequence'),
          t(
            'Entre las compras y la cocina, se te va la noche.',
            'Shopping and cooking can take up your evening.',
          ),
          2,
        ),
        field(
          'solution',
          t('Cómo lo resolvés', 'Your solution'),
          t(
            'Elegí el menú al mediodía y retiralo a la vuelta.',
            'Choose a meal at lunch and collect it on the way home.',
          ),
          2,
        ),
        field(
          'proof',
          t('Detalle que respalda la oferta', 'Detail supporting the offer'),
          t(
            'Al confirmar, te reservamos un horario de retiro.',
            'We reserve a pickup slot when you confirm.',
          ),
          2,
        ),
        field(
          'action',
          t('Invitación final', 'Call to action'),
          t('Pedí la carta por mensaje.', 'Message us for the menu.'),
          2,
        ),
      ]
    case 'hashTags':
      return [
        mode(t('Estilo', 'Style'), {
          caps: t('Iniciales en mayúscula', 'Capitalize words'),
          lower: t('Minúsculas', 'Lowercase'),
        }),
        select('layout', t('Separación', 'Separator'), {
          row: t('Espacio', 'Space'),
          list: t('Salto de línea', 'Line break'),
        }),
        entry(
          t('Frases o hashtags', 'Phrases or hashtags'),
          t('SEO local, café de Pilar, #SEOLocal', 'Local SEO, coffee in Pilar, #LocalSEO'),
        ),
      ]
    case 'igBreaks':
      return [
        mode(t('Separación', 'Spacing'), {
          space: t('Línea en blanco', 'Blank line'),
          single: t('Salto simple', 'Single break'),
          dot: t('Punto al medio', 'Centered dot'),
        }),
        entry(t('Texto de Instagram', 'Instagram caption'), social),
      ]
    case 'letterCase':
      return [
        mode(t('Formato', 'Style'), {
          sentence: t('Oración', 'Sentence case'),
          upper: t('MAYÚSCULAS', 'UPPERCASE'),
          lower: t('minúsculas', 'lowercase'),
          title: t('Cada Palabra', 'Every Word'),
        }),
        field('keep', t('Proteger palabras', 'Protect words'), 'SEO, CDMX', 0, true),
        entry(
          t('Texto o títulos', 'Text or titles'),
          t(
            'NUEVA GUÍA SEO PARA CDMX\nHERRAMIENTAS PARA TU WEB',
            'NEW SEO GUIDE FOR CDMX\nTOOLS FOR YOUR WEBSITE',
          ),
        ),
      ]
    case 'cleanLinks':
      return [
        mode(t('Quitar parámetros', 'Remove parameters'), {
          utm: t('Solo UTM', 'UTM only'),
          all: t('UTM e identificadores de clic', 'UTM and click IDs'),
        }),
        entry(
          t('Una URL por línea', 'One URL per line'),
          'https://example.com/shop?size=M&utm_source=email#product\nhttps://example.com/?gclid=example&color=red',
        ),
      ]
  }
}

function Output({ id, en, text, label, extension = 'txt', second = false }) {
  if (!text) return null
  const slug = textTools[id].slug[+en]
  function save() {
    const mime = { txt: 'text/plain', html: 'text/html', json: 'application/json' }[extension]
    const file =
      extension === 'html'
        ? '<!doctype html><meta charset="utf-8"><title>' + slug + '</title>\n' + text
        : text
    const download = document.createElement('a')
    download.href = URL.createObjectURL(new Blob([file], { type: mime + ';charset=utf-8' }))
    download.download = slug + (second ? '-2' : '') + '.' + extension
    document.body.append(download)
    download.click()
    download.remove()
    setTimeout(() => URL.revokeObjectURL(download.href), 30000)
  }
  return (
    <div className="tx-result">
      <strong>{label || (en ? 'Result' : 'Resultado')}</strong>
      <pre
        dir="auto"
        tabIndex={0}
        className={label?.includes('HTML') || extension === 'json' ? 'tx-code' : ''}
      >
        {text}
      </pre>
      <div className="tk-actions">
        <Copy en={en} text={text} label={en ? 'Copy' : 'Copiar'} />
        <button type="button" className="tk-secondary" data-export="" onClick={save}>
          {en ? 'Download' : 'Descargar'} {extension.toUpperCase()} ↓
        </button>
      </div>
    </div>
  )
}

function Preview({ id, data: d, en }) {
  if (id === 'serpPreview')
    return (
      <div className={'tx-preview tx-serp tx-' + d.mode}>
        <small>{new URL(d.site).hostname}</small>
        <span>{d.title}</span>
        <p>{d.description}</p>
      </div>
    )
  if (id === 'signature')
    return (
      <div className="tx-preview tx-sign" style={{ borderColor: d.color }}>
        <strong style={{ color: d.color }}>{d.name}</strong>
        <span>{[d.role, d.brand].filter(Boolean).join(' · ')}</span>
        <span style={{ color: d.color }}>{d.mail}</span>
        {d.site.trim() && <span style={{ color: d.color }}>{new URL(d.site).hostname}</span>}
      </div>
    )
  if (id === 'openGraph')
    return (
      <div className="tx-preview tx-card">
        <small>
          {d.brand || new URL(d.site).hostname} · {d.locale}
        </small>
        <strong>{d.title}</strong>
        <p>{d.description}</p>
        <small>
          {en ? 'Image description' : 'Descripción de imagen'} · {d.alt}
        </small>
      </div>
    )
  if (['mapsLink', 'mailButton', 'shareWa'].includes(id))
    return (
      <div className="tx-preview tx-link">
        <small>{en ? 'Button preview' : 'Vista previa del botón'}</small>
        <span>{d.action}</span>
      </div>
    )
  return null
}

function TextField({ spec, value, en, update }) {
  const { key, label, optional, rows, sample, options } = spec
  const Tag = rows ? 'textarea' : 'input'
  const bind = { value, onChange: (e) => update(key, e.target.value) }
  const wide = rows >= 3 || ['alt', 'address'].includes(key)
  return (
    <label className={'tk-field' + (wide ? ' tk-wide' : '')}>
      {label}
      {optional && (en ? ' (optional)' : ' (opcional)')}
      {options ? (
        <select {...bind}>
          {Object.entries(options).map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
      ) : (
        <Tag
          {...bind}
          rows={rows || undefined}
          required={!optional}
          autoComplete="off"
          placeholder={sample}
          inputMode={
            key === 'price'
              ? 'decimal'
              : key === 'mail'
                ? 'email'
                : ['site', 'image'].includes(key)
                  ? 'url'
                  : undefined
          }
          maxLength={key === 'text' ? 25000 : ['site', 'image'].includes(key) ? 2000 : rows ? 900 : 240}
        />
      )}
    </label>
  )
}

function Workspace({ id, en }) {
  const [draft, set] = useState({})
  const fields = fieldsFor(id, en, draft)
  const values = Object.fromEntries(fields.map((f) => [f.key, draft[f.key] ?? (f.options ? f.sample : '')]))
  const missing = fields.filter((f) => !f.optional && !values[f.key].trim())
  const started = fields.some((f) => !f.options && values[f.key].trim())
  const result = missing.length ? null : runTextTool(id, values, en)
  function example() {
    set(Object.fromEntries(fields.map((f) => [f.key, f.options ? values[f.key] : f.sample])))
  }
  const update = (key, value) => set({ ...draft, [key]: value })
  return (
    <div className="tx-work">
      <div className="tk-fields">
        {fields.map((spec) => (
          <TextField key={spec.key} {...{ spec, en, update }} value={values[spec.key]} />
        ))}
      </div>
      {fields.some((f) => !f.options) && (
        <div className="tk-actions">
          {started ? (
            <button type="button" className="tk-secondary" onClick={() => set({})}>
              {en ? 'Clear fields' : 'Limpiar campos'}
            </button>
          ) : (
            <button type="button" className="tk-secondary" onClick={example}>
              {en ? 'Try an example' : 'Probar un ejemplo'}
            </button>
          )}
        </div>
      )}
      {missing.length > 0 && (
        <div className="tk-output tk-note" role="status">
          {started
            ? (en ? 'Next field · ' : 'Siguiente campo · ') + missing[0].label
            : en
              ? 'Fill the fields or load the example to see the result.'
              : 'Completá los campos o probá el ejemplo para ver el resultado.'}
        </div>
      )}
      {result && (
        <div className="tk-output tx-stack">
          {result.warning && (
            <p role="status" className="tk-error">
              {result.warning}
            </p>
          )}
          {result.stats && (
            <div className="tx-stats" aria-live="polite">
              {result.stats.map(([label, count]) => (
                <div key={label}>
                  {label}
                  <strong className={count < 0 ? 'tk-error' : ''}>{count}</strong>
                </div>
              ))}
            </div>
          )}
          {result.note && <p className="tk-note">{result.note}</p>}
          {!result.warning && <Preview id={id} en={en} data={values} />}
          {!result.text && !result.warning && (
            <p className="tk-note">
              {en
                ? 'No entries left. Check the input and selected options.'
                : 'Sin resultados. Revisá el texto y las opciones seleccionadas.'}
            </p>
          )}
          <Output id={id} en={en} label={result.label} text={result.text} extension={result.extension} />
          <Output
            id={id}
            en={en}
            label={result.extraLabel}
            text={result.extra}
            extension={result.extraExtension}
            second
          />
        </div>
      )}
    </div>
  )
}

export function TextTools({ id, en }) {
  return <Workspace key={id} id={id} en={Boolean(en)} />
}
