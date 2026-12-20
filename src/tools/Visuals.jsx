import React, { useEffect, useRef, useState } from 'react'
import { Copy } from './Generators.jsx'
import {
  colorCheck,
  compressPhoto,
  faviconTags,
  fullHex,
  iconSizes,
  imageBounds,
  photoFormats,
  photoRect,
  samplePalette,
} from './visuals.js'

const example = {
  src: '/assets/rodajes/nazaret-a.webp',
  name: 'nazaret-a.webp',
  size: 59100,
  type: 'image/webp',
}
const defaults = {
  target: '200',
  quality: 82,
  ratio: '4:5',
  bg: '#FAFBF7',
  margin: 0,
  format: 'jpeg',
  fit: 'contain',
  tones: 5,
}
const fileStem = (name) => name.replace(/\.[^.]*$/, '') || 'image'
const kb = (size, en) =>
  new Intl.NumberFormat(en ? 'en-US' : 'es-AR', { maximumFractionDigits: 3, useGrouping: false }).format(
    size / 1000,
  ) + ' KB'
const dimensions = (w, h) => w + ' × ' + h + ' px'

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('image'))
    image.src = src
  })
}

function renderCanvas(image, width, height, { color, pad, fill } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('image')
  if (color) {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, width, height)
  }
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, ...photoRect(image.naturalWidth, image.naturalHeight, width, height, pad, fill))
  return canvas
}

function encode(canvas, format, quality) {
  const mime = 'image/' + format
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob?.type === mime) resolve(blob)
        else reject(new Error(blob ? 'format' : 'image'))
      },
      mime,
      quality,
    )
  })
}

async function processPhoto(id, file, settings, objectUrl, check) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('type')
  if (file.size > 20000000) throw new Error('size')
  const src = file === example ? file.src : objectUrl(file)
  const img = await loadImage(src)
  check()
  const w = img.naturalWidth,
    h = img.naturalHeight
  const input = { src, name: file.name, size: file.size, width: w, height: h }
  const stem = fileStem(file.name)
  const outputs = []
  const record = (blob, name, width, height, props = {}) => {
    check()
    outputs.push({ name, width, height, src: objectUrl(blob), size: blob.size, ...props })
  }
  let canvas
  async function exportImage(width, height, format, name, quality, options) {
    check()
    canvas = renderCanvas(img, width, height, options)
    const blob = await encode(canvas, format, quality)
    record(blob, name, width, height)
    canvas.width = 0
  }
  try {
    if (id === 'palette') {
      const scale = Math.min(1, 128 / Math.max(w, h))
      canvas = renderCanvas(img, Math.max(1, Math.round(w * scale)), Math.max(1, Math.round(h * scale)))
      const rgba = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data
      const colors = samplePalette(rgba, settings.tones)
      if (!colors.length) throw new Error('transparent')
      return { input, colors }
    }
    if (id === 'webp') {
      const [width, height] = imageBounds(w, h)
      await exportImage(width, height, 'webp', stem + '.webp', settings.quality / 100)
    }
    if (id === 'favicon') {
      for (const size of iconSizes)
        await exportImage(size, size, 'png', 'favicon-' + size + '.png', undefined, {
          fill: settings.fit === 'cover',
        })
    }
    if (id === 'instaFit') {
      const [width, height] = photoFormats[settings.ratio]
      const format = settings.format
      const name = stem + '-' + width + 'x' + height + (format === 'jpeg' ? '.jpg' : '.png')
      await exportImage(width, height, format, name, 0.94, {
        pad: settings.margin,
        color: fullHex(settings.bg),
      })
    }
    if (id === 'compress') {
      const result = await compressPhoto(
        w,
        h,
        Number(settings.target) * 1000,
        async (width, height, quality) => {
          check()
          if (canvas?.width !== width || canvas.height !== height) {
            if (canvas) canvas.width = 0
            canvas = renderCanvas(img, width, height, { color: '#FFFFFF' })
          }
          return encode(canvas, 'jpeg', quality)
        },
      )
      record(result.blob, stem + '-' + result.width + '.jpg', result.width, result.height, {
        fits: result.fits,
        quality: Math.round(result.quality * 100),
      })
    }
    return { input, outputs }
  } finally {
    if (canvas) canvas.width = 0
  }
}

function usePhotos(id, files, settings, ready) {
  const [results, update] = useState([])
  useEffect(() => {
    update([])
    if (!files.length || !ready) return
    let cancelled = false
    const urls = []
    function check() {
      if (cancelled) throw new Error('cancelled')
    }
    function objectUrl(blob) {
      const value = URL.createObjectURL(blob)
      urls.push(value)
      return value
    }
    async function run() {
      const batch = []
      for (const file of files) {
        if (cancelled) return
        try {
          const result = await processPhoto(id, file, settings, objectUrl, check)
          batch.push(result)
        } catch (error) {
          batch.push({ error: error.message, name: file.name })
        }
        if (!cancelled) update([...batch])
      }
    }
    const timer = setTimeout(run, 130)
    return () => {
      cancelled = true
      clearTimeout(timer)
      for (const value of urls) URL.revokeObjectURL(value)
    }
  }, [id, files, settings, ready])
  return results
}

function ColorField({ value, change, label }) {
  return (
    <div className="tk-field">
      {label}
      <span className="vs-color">
        <input
          aria-label={label + ' HEX'}
          type="text"
          value={value}
          placeholder="#FAFBF7"
          maxLength={7}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => change(e.target.value)}
          aria-invalid={!fullHex(value)}
        />
        <input
          type="color"
          aria-label={label}
          value={fullHex(value) || '#ffffff'}
          onChange={(e) => change(e.target.value.toUpperCase())}
        />
      </span>
    </div>
  )
}

function Range({ min, max, step = 1, label, value, change, unit = '' }) {
  return (
    <label className="tk-field">
      <span className="vs-row">
        {label}
        <strong>
          {value}
          {unit}
        </strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => change(Number(e.target.value))}
      />
    </label>
  )
}

function Settings({ id, en, settings: s, update }) {
  const set = (k) => (v) => update((prev) => ({ ...prev, [k]: v }))
  if (id === 'compress')
    return (
      <label className="tk-field">
        {en ? 'Maximum size in KB (1–20000)' : 'Peso máximo en KB (1 a 20000)'}
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={20000}
          step={1}
          value={s.target}
          onChange={(e) => set('target')(e.target.value)}
        />
      </label>
    )
  if (id === 'webp')
    return (
      <Range
        value={s.quality}
        label={en ? 'WebP quality' : 'Calidad WebP'}
        min={10}
        max={100}
        change={set('quality')}
      />
    )
  if (id === 'palette')
    return (
      <Range
        value={s.tones}
        label={en ? 'Number of colors' : 'Cantidad de colores'}
        min={2}
        max={8}
        change={set('tones')}
      />
    )
  if (id === 'favicon')
    return (
      <label className="tk-field">
        {en ? 'Square framing' : 'Encuadre cuadrado'}
        <select value={s.fit} onChange={(e) => set('fit')(e.target.value)}>
          <option value="contain">
            {en ? 'Full logo · transparent padding' : 'Logo completo · margen transparente'}
          </option>
          <option value="cover">
            {en ? 'Fill the square · center crop' : 'Llenar el cuadrado · recorte central'}
          </option>
        </select>
      </label>
    )
  return (
    <div className="tk-fields">
      <label className="tk-field">
        {en ? 'Canvas size' : 'Tamaño del lienzo'}
        <select value={s.ratio} onChange={(e) => set('ratio')(e.target.value)}>
          {Object.entries(photoFormats).map(([ratio, [w, h]]) => (
            <option key={ratio} value={ratio}>
              {ratio + ' · ' + w + '×' + h}
            </option>
          ))}
        </select>
      </label>
      <label className="tk-field">
        {en ? 'Format' : 'Formato'}
        <select value={s.format} onChange={(e) => set('format')(e.target.value)}>
          <option value="jpeg">JPG</option>
          <option value="png">PNG</option>
        </select>
      </label>
      <ColorField label={en ? 'Background' : 'Fondo'} value={s.bg} change={set('bg')} />
      <Range
        value={s.margin}
        label={en ? 'Padding' : 'Margen'}
        min={0}
        max={180}
        step={4}
        unit=" px"
        change={set('margin')}
      />
    </div>
  )
}

function Download({ en, output }) {
  const file = output.name.split('.').at(-1).toUpperCase()
  return (
    <a data-export="" className="tk-primary" href={output.src} download={output.name}>
      {en ? 'Download ' : 'Descargar '}
      {file} ↓
    </a>
  )
}

function Palette({ en, colors }) {
  const css =
    ':root {\n' + colors.map(({ hex }, i) => '  --color-' + (i + 1) + ': ' + hex + ';').join('\n') + '\n}'
  return (
    <>
      <div className="vs-strip" aria-hidden="true">
        {colors.map(({ hex, weight }) => (
          <span key={hex} style={{ backgroundColor: hex, flexGrow: weight }} />
        ))}
      </div>
      <div className="vs-grid">
        {colors.map(({ hex, weight }) => (
          <div key={hex} className="vs-swatch">
            <span style={{ backgroundColor: hex }} />
            <strong>{hex}</strong>
            <small>{(weight * 100).toFixed(1)}%</small>
            <Copy en={en} text={hex} label={en ? 'Copy' : 'Copiar'} />
          </div>
        ))}
      </div>
      <div className="tk-actions">
        <Copy
          en={en}
          text={colors.map((c) => c.hex).join('\n')}
          label={en ? 'Copy palette' : 'Copiar paleta'}
        />
        <Copy en={en} text={css} label={en ? 'Copy CSS' : 'Copiar CSS'} />
      </div>
    </>
  )
}

function PhotoResult({ en, id, result }) {
  const { error, input, outputs, colors } = result
  const first = outputs?.[0]
  const messages = {
    type: en ? 'Select a JPG, PNG or WebP.' : 'Elegí un JPG, PNG o WebP.',
    size: en ? 'The file exceeds 20 MB.' : 'El archivo supera los 20 MB.',
    format: en
      ? 'This browser cannot export the requested format. Try another browser.'
      : 'Este navegador no exporta el formato pedido. Probá en otro navegador.',
    transparent: en ? 'Select an image with visible pixels.' : 'Elegí una imagen con píxeles visibles.',
  }
  if (error)
    return (
      <p className="tk-error" role="alert">
        {result.name} ·{' '}
        {messages[error] ||
          (en
            ? 'We could not open this image. Try a smaller file.'
            : 'No pudimos procesar esta imagen. Probá un archivo más chico.')}
      </p>
    )
  return (
    <div className="tk-output vs-result">
      <div className="vs-original">
        <img alt="Original" src={input.src} />
        <div>
          <strong>{input.name}</strong>
          <small>
            {dimensions(input.width, input.height)} · {kb(input.size, en)}
          </small>
        </div>
      </div>
      {colors ? (
        <Palette en={en} colors={colors} />
      ) : id === 'favicon' ? (
        <>
          <div className="vs-grid">
            {outputs.map((output) => (
              <div className="vs-icon" key={output.name}>
                <div>
                  <img src={output.src} alt={output.name} width={Math.min(76, output.width)} />
                </div>
                <strong>
                  {output.width} × {output.height}
                </strong>
                <Download en={en} output={output} />
              </div>
            ))}
          </div>
          <div className="tk-actions">
            <Copy en={en} text={faviconTags} label={en ? 'Copy HTML tags' : 'Copiar etiquetas HTML'} />
          </div>
        </>
      ) : (
        <div className="vs-finished">
          <img alt={en ? 'Export preview' : 'Vista previa del resultado'} src={first.src} />
          <div>
            <strong>{kb(first.size, en)}</strong>
            <span>{dimensions(first.width, first.height)}</span>
            {first.quality && (
              <span>
                {en ? 'JPG quality' : 'Calidad JPG'} · {first.quality}
              </span>
            )}
            {first.fits === false && (
              <p className="tk-error" role="status">
                {en
                  ? 'Target not reached. This is the smallest file we obtained. Try a higher limit.'
                  : 'No alcanzamos el objetivo. Este es el menor peso obtenido. Probá un límite mayor.'}
              </p>
            )}
            {first.fits === true && <span>{en ? 'Within your limit' : 'Dentro del límite'} ✓</span>}
            {first.size > input.size && id !== 'instaFit' && (
              <p className="tk-note">
                {en
                  ? 'Your original is smaller. Keep it if you only need to save space.'
                  : 'El original pesa menos. Conservalo si solo querés ahorrar espacio.'}
              </p>
            )}
            <Download en={en} output={first} />
          </div>
        </div>
      )}
    </div>
  )
}

function ImageTool({ id, en }) {
  const [files, select] = useState([])
  const [settings, update] = useState(defaults)
  const picker = useRef(null)
  const batch = id === 'webp'
  const max = batch ? 8 : 1
  const invalid =
    settings.target === '' ||
    !Number.isInteger(Number(settings.target)) ||
    Number(settings.target) < 1 ||
    Number(settings.target) > 20000
  const validation =
    id === 'compress' && invalid
      ? en
        ? 'Use a whole number from 1 to 20000.'
        : 'Usá un entero entre 1 y 20000.'
      : id === 'instaFit' && !fullHex(settings.bg)
        ? en
          ? 'Use a three or six digit HEX color.'
          : 'Usá un color HEX de tres o seis dígitos.'
        : files.length > max
          ? en
            ? 'Select up to eight images per batch.'
            : 'Elegí hasta ocho imágenes por lote.'
          : ''
  const results = usePhotos(id, files, settings, !validation)
  const busy = !validation && results.length < files.length
  return (
    <div className="vs-work">
      <div className="vs-picker">
        <input
          ref={picker}
          type="file"
          hidden
          multiple={batch}
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const chosen = Array.from(e.target.files)
            if (chosen.length) select(chosen)
            e.target.value = ''
          }}
        />
        <div className="tk-actions">
          <button type="button" className="tk-primary" onClick={() => picker.current.click()}>
            {batch ? (en ? 'Choose images' : 'Elegir imágenes') : en ? 'Choose image' : 'Elegir imagen'}
          </button>
          <button type="button" className="tk-secondary" onClick={() => select([example])}>
            {en ? 'Try an example' : 'Probar con ejemplo'}
          </button>
        </div>
        <p className="tk-note">
          {batch && (en ? 'Up to 8 images · ' : 'Hasta 8 imágenes · ')}
          {en
            ? 'Still JPG, PNG or WebP · 20 MB each · Processed on this device.'
            : 'JPG, PNG o WebP estático · 20 MB por imagen · Se procesa en tu dispositivo.'}
        </p>
      </div>
      <Settings {...{ id, en, settings, update }} />
      {validation && (
        <p role="alert" className="tk-error">
          {validation}
        </p>
      )}
      {!!files.length && (
        <div className="vs-row">
          <span role="status" className="tk-note">
            {busy
              ? (en ? 'Processing…' : 'Procesando…') + ' ' + results.length + ' / ' + files.length
              : files.length === 1
                ? files[0].name
                : files.length + (en ? ' images' : ' imágenes')}
          </span>
          <button type="button" className="vs-remove" onClick={() => select([])}>
            {en ? 'Clear' : 'Limpiar'}
          </button>
        </div>
      )}
      {!validation && results.map((result, i) => <PhotoResult key={i} {...{ id, en, result }} />)}
    </div>
  )
}

function Contrast({ en }) {
  const [fg, setFg] = useState('#152E35')
  const [bg, setBg] = useState('#FAFBF7')
  const [phrase, setPhrase] = useState(en ? 'Our new collection' : 'Nuestra nueva colección')
  const data = colorCheck(fg, bg)
  const title = (i) =>
    (i < 2 ? 'AA' : 'AAA') +
    ' · ' +
    (i % 2 === 0 ? (en ? 'Regular text' : 'Texto normal') : en ? 'Large text' : 'Texto grande')
  const verdict = (pass) => (pass ? (en ? 'Pass' : 'Cumple') : en ? 'Fail' : 'No cumple')
  const ratio = data && data.ratio.toFixed(3) + ' : 1'
  return (
    <div className="vs-work">
      <div className="tk-fields">
        <ColorField label={en ? 'Text color' : 'Color de texto'} value={fg} change={setFg} />
        <ColorField label={en ? 'Background' : 'Fondo'} value={bg} change={setBg} />
        <label className="tk-field tk-wide">
          {en ? 'Preview text' : 'Texto de prueba'}
          <input value={phrase} maxLength={90} onChange={(e) => setPhrase(e.target.value)} />
        </label>
      </div>
      <div className="tk-actions">
        <button
          type="button"
          className="tk-secondary"
          onClick={() => {
            setFg(bg)
            setBg(fg)
          }}
        >
          {en ? 'Swap colors' : 'Invertir colores'}
        </button>
        <button
          type="button"
          className="tk-secondary"
          onClick={() => {
            setFg('#777777')
            setBg('#FFFFFF')
          }}
        >
          {en ? 'Try an example' : 'Probar con ejemplo'}
        </button>
      </div>
      {!data ? (
        <p className="tk-error" role="status">
          {en ? 'Use three or six HEX digits per color.' : 'Usá tres o seis dígitos HEX por color.'}
        </p>
      ) : (
        <>
          <div className="vs-type" style={{ background: data.colors[1], color: data.colors[0] }}>
            <strong>{phrase || 'Aa'}</strong>
            <span>{phrase || 'Aa'}</span>
          </div>
          <div className="tk-output vs-result" aria-live="polite">
            <div className="vs-row">
              <strong className="vs-ratio">{ratio}</strong>
              <span>WCAG 2.2</span>
            </div>
            {data.checks.map(({ pass, min }, i) => (
              <div key={i} className="vs-rating">
                <span>
                  {title(i)} · {min}:1
                </span>
                <strong className={pass ? '' : 'tk-error'}>{verdict(pass)}</strong>
              </div>
            ))}
          </div>
          <div className="tk-actions">
            <Copy
              en={en}
              label={en ? 'Copy results' : 'Copiar resultados'}
              text={[
                data.colors.join(' / '),
                ratio,
                ...data.checks.map(({ pass }, i) => title(i) + ' · ' + verdict(pass)),
              ].join('\n')}
            />
          </div>
        </>
      )}
    </div>
  )
}

export function Visuals({ id, en }) {
  return id === 'contrast' ? <Contrast en={en} /> : <ImageTool key={id} en={en} id={id} />
}
