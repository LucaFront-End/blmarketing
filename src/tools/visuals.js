export const visuals = {
  compress: {
    slug: ['comprimir-imagen-200-kb', 'compress-image-to-200-kb'],
    title: ['Comprimir una imagen a 200 KB o menos', 'Compress an image to 200 KB or less'],
    short: ['Comprimir imagen', 'Compress image'],
    description: [
      'Reducí el peso de una foto a 200 KB o elegí otro máximo. Compará peso y resolución antes de descargar el JPG generado en tu navegador.',
      'Reduce a photo to 200 KB or set another target. Compare the original and final size and resolution before downloading a JPEG locally.',
    ],
    service: 'web',
    guide: 'maps',
    how: [
      'Elegí una foto y fijá el peso máximo. Probamos distintas calidades de JPG y, si hace falta, reducimos las dimensiones. Cada KB representa 1000 bytes.',
      'Choose a photo and set the maximum size. We test JPEG quality levels and reduce dimensions if needed. Each KB is 1,000 bytes.',
    ],
    example: [
      'Para una ficha con un máximo de 200 KB, empezá con ese objetivo. Ampliá el JPG al tamaño de publicación y revisá las texturas del producto.',
      'For a product listing capped at 200 KB, start with that target. View the JPEG at its publication size and check the product texture.',
    ],
    tip: [
      'La transparencia se rellena con blanco y la salida tiene hasta 4096 px en su lado mayor. Si el archivo supera el límite, lo indicamos junto al peso real.',
      'Transparency becomes white and the longest side is capped at 4096 px. If the file is still too large, we show a warning next to the actual size.',
    ],
  },
  webp: {
    slug: ['convertir-jpg-png-webp', 'jpg-png-to-webp'],
    title: ['Convertir JPG y PNG a WebP en lote', 'Batch convert JPG and PNG to WebP'],
    short: ['Conversor WebP', 'WebP converter'],
    description: [
      'Convertí varias fotos JPG, PNG o WebP desde tu navegador. Elegí la calidad, compará el tamaño de los archivos y descargá los WebP por separado.',
      'Convert several JPG, PNG or WebP images in your browser. Choose the quality, compare file sizes and download each WebP individually.',
    ],
    service: 'web',
    guide: 'maps',
    how: [
      'Elegí hasta ocho imágenes estáticas. Se procesan una por vez con la misma calidad y cada resultado conserva el nombre de origen con extensión WebP.',
      'Select up to eight still images. They are processed one at a time at the same quality and each output keeps the original name with a WebP extension.',
    ],
    example: [
      'Para una carta digital probá calidad 82. Ampliá una foto con letras pequeñas y otra con sombras antes de reemplazar las originales.',
      'For a digital menu try quality 82. Zoom into a photo with small lettering and one with shadows before replacing the originals.',
    ],
    tip: [
      'Conservá los archivos fuente. La salida se limita a 4096 px de lado y 12 megapíxeles. En algunos navegadores la exportación WebP puede no estar disponible.',
      'Keep your source files. Output is limited to 4096 px on either side and 12 megapixels. Some browsers cannot export WebP.',
    ],
  },
  instaFit: {
    slug: ['ajustar-foto-instagram-sin-recortar', 'fit-instagram-photo'],
    title: ['Ajustar una foto para Instagram sin recortar', 'Resize photos for Instagram without cropping'],
    short: ['Foto para Instagram', 'Instagram photo'],
    description: [
      'Adaptá una foto a una historia, un post cuadrado o vertical de Instagram. Elegí el color de fondo y el margen y descargá la imagen completa.',
      'Fit a photo into an Instagram story, square post or portrait. Set the background color and padding and download the complete image.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'El lienzo cambia con el formato y la foto se centra manteniendo su proporción. Elegí un fondo, ajustá el margen y exportá en JPG o PNG.',
      'The canvas follows the selected format and centers the photo at its original aspect ratio. Choose a background, adjust padding and export JPEG or PNG.',
    ],
    example: [
      'Para mostrar un plato horizontal en una historia, elegí 1080 × 1920 y un fondo parecido a la mesa. Aprovechá el espacio libre para sumar texto al publicar.',
      'For a landscape food photo in a story, choose 1080 × 1920 and a background close to the table color. Use the extra space for text when you post.',
    ],
    tip: [
      'El margen se aplica a cada borde del lienzo. Revisá el encuadre que muestra la aplicación en la cuadrícula del perfil antes de compartir.',
      'Padding applies to all four canvas edges. Check how the app displays the image in your profile grid before sharing.',
    ],
  },
  favicon: {
    slug: ['generador-favicon-png', 'png-favicon-generator'],
    title: ['Generador de favicon PNG para sitios web', 'PNG favicon generator for websites'],
    short: ['Crear favicon', 'Create favicon'],
    description: [
      'Transformá tu logo en un favicon PNG. Descargá seis tamaños de 16 a 512 píxeles y copiá las etiquetas HTML para identificar tu sitio.',
      'Turn your logo into a PNG favicon. Download six sizes from 16 to 512 pixels and copy the HTML tags to identify your site in browser tabs.',
    ],
    service: 'web',
    guide: 'maps',
    how: [
      'Elegí un logo y decidí si querés que se vea completo o que llene el cuadrado. Descargá los tamaños necesarios y copiá las etiquetas correspondientes.',
      'Pick a logo and choose between keeping the full image and filling the square. Download the sizes you need and copy the matching tags.',
    ],
    example: [
      'Para una pestaña probá los PNG de 16 y 32 px. Si la marca tiene un nombre largo, prepará una versión con el símbolo solo y compará ambas a tamaño real.',
      'For a browser tab try the 16 and 32 px PNGs. If the name is long, use just the brand symbol and compare both versions at actual size.',
    ],
    tip: [
      'Las rutas HTML suponen que guardás los archivos en la raíz del sitio. Adaptalas a tu carpeta y quitá las etiquetas de los tamaños que no vayas a usar.',
      'HTML paths assume the files are at the root of your site. Adjust the directory and remove tags for sizes you will not use.',
    ],
  },
  palette: {
    slug: ['extraer-paleta-colores-imagen', 'image-color-palette'],
    title: ['Extraer una paleta de colores de una imagen', 'Extract a color palette from an image'],
    short: ['Paleta desde una foto', 'Image palette'],
    description: [
      'Obtené los colores representativos de una foto o logo. Elegí cuántos tonos querés y copiá los códigos HEX o las variables CSS para tu marca.',
      'Extract representative colors from a photo or logo. Pick the number of shades and copy individual HEX codes or CSS variables for your brand.',
    ],
    service: 'social',
    guide: 'shoot',
    how: [
      'Tomamos una muestra reducida de la imagen y agrupamos tonos parecidos. Los colores aparecen de mayor a menor presencia en la muestra.',
      'We take a small sample of the image and group similar shades. Colors appear in order of their share of the sample, starting with the largest.',
    ],
    example: [
      'Probá con una foto de tu mostrador. Tomá el tono predominante como base y elegí un acento entre los colores menos frecuentes.',
      'Try a photo of your counter. Use the most common shade as a starting point and choose an accent among the less frequent colors.',
    ],
    tip: [
      'Los colores son aproximados. Ignoramos píxeles con menos de la mitad de opacidad y podemos devolver menos tonos si la imagen es uniforme.',
      'Colors are approximate. Pixels below half opacity are ignored and a uniform image may produce fewer shades than requested.',
    ],
  },
  contrast: {
    slug: ['comprobar-contraste-colores-wcag', 'color-contrast-checker'],
    title: ['Comprobar contraste de colores según WCAG', 'WCAG color contrast checker'],
    short: ['Contraste de colores', 'Color contrast'],
    description: [
      'Probá el contraste entre texto y fondo con códigos HEX. Revisá los criterios AA y AAA para texto normal y grande con una vista previa editable.',
      'Check contrast between text and background using HEX colors. Review AA and AAA thresholds for regular and large text in an editable preview.',
    ],
    service: 'web',
    guide: 'maps',
    how: [
      'Elegí dos colores sólidos o pegá sus códigos HEX. Calculamos luminancia relativa en sRGB y contrastamos la relación sin redondear con los criterios de WCAG 2.2.',
      'Pick two solid colors or paste their HEX codes. We calculate relative luminance in sRGB and compare the unrounded ratio against WCAG 2.2 criteria.',
    ],
    example: [
      'El gris #777777 sobre blanco da cerca de 4,48 a 1. Para texto normal queda por debajo del mínimo AA de 4,5. Probá oscurecerlo a #767676.',
      'Gray #777777 on white is about 4.48 to 1. For regular text it falls below the AA minimum of 4.5. Try darkening it to #767676.',
    ],
    tip: [
      'Texto grande equivale al menos a 18 puntos o a 14 puntos en negrita. La prueba se limita a colores planos. En una foto, revisá el área de menor contraste.',
      'Large text means at least 18 points or 14 points bold. This test covers flat colors. For a photo, check the area with the least contrast.',
    ],
  },
}

export const iconSizes = [16, 32, 48, 180, 192, 512]
export const faviconTags = iconSizes
  .map(
    (size) =>
      '<link rel="' +
      (size === 180 ? 'apple-touch-icon' : 'icon') +
      '" type="image/png" sizes="' +
      size +
      'x' +
      size +
      '" href="/favicon-' +
      size +
      '.png">',
  )
  .join('\n')
export const photoFormats = {
  '4:5': [1080, 1350],
  '1:1': [1080, 1080],
  '9:16': [1080, 1920],
  '3:4': [1080, 1440],
  '1.91:1': [1080, 566],
}

export function fullHex(input) {
  const code = input.trim().replace(/^#/, '').toUpperCase()
  if (/^[0-9A-F]{3}$/.test(code)) return '#' + Array.from(code, (c) => c + c).join('')
  return /^[0-9A-F]{6}$/.test(code) ? '#' + code : ''
}

// WCAG 2.2 relative luminance in sRGB. Compare before rounding for display.
function luminance(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((pair) => {
      const value = parseInt(pair, 16) / 255
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function colorCheck(fg, bg) {
  const colors = [fg, bg].map(fullHex)
  if (!colors.every(Boolean)) return null
  const [a, b] = colors.map(luminance)
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  return { colors, ratio, checks: [4.5, 3, 7, 4.5].map((min) => ({ min, pass: ratio >= min })) }
}

export function imageBounds(width, height) {
  const scale = Math.min(1, 4096 / Math.max(width, height), Math.sqrt(12e6 / (width * height)))
  return [width, height].map((d) => Math.max(1, Math.floor(d * scale)))
}

export function photoRect(sourceWidth, sourceHeight, width, height, padding = 0, fill = false) {
  const factor = (fill ? Math.max : Math.min)(
    (width - 2 * padding) / sourceWidth,
    (height - 2 * padding) / sourceHeight,
  )
  const w = factor * sourceWidth,
    h = factor * sourceHeight
  return [(width - w) / 2, (height - h) / 2, w, h]
}

// Try quality first, then reduce dimensions. Every decision uses the actual
// encoded bytes because JPEG size depends strongly on the image and codec.
export async function compressPhoto(width, height, maxBytes, encode) {
  let [w, h] = imageBounds(width, height)
  let best
  async function attempt(q) {
    const blob = await encode(w, h, q)
    const candidate = { blob, width: w, height: h, quality: q, fits: blob.size <= maxBytes }
    if (!best || blob.size < best.blob.size) best = candidate
    return candidate
  }
  for (;;) {
    const high = await attempt(0.92)
    if (high.fits) return high
    const low = await attempt(0.48)
    if (low.fits) {
      let lo = 0.48,
        hi = 0.92,
        result = low
      for (let n = 0; n < 6; n++) {
        const middle = (lo + hi) / 2
        const trial = await attempt(middle)
        if (trial.fits) {
          lo = middle
          result = trial
        } else hi = middle
      }
      return result
    }
    const side = Math.max(w, h)
    if (side <= 128) return best
    const scale = Math.max(128 / side, Math.min(0.82, Math.sqrt(maxBytes / low.blob.size) * 0.94))
    w = Math.max(1, Math.floor(w * scale))
    h = Math.max(1, Math.floor(h * scale))
  }
}

const toHex = (values) =>
  '#' +
  values
    .map((channel) => Math.round(channel).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()

// Weighted median-cut, splitting the widest color channel in each group.
// Ignore mostly transparent pixels to avoid a false black background.
export function samplePalette(rgba, count = 5) {
  const samples = []
  for (let i = 0; i + 3 < rgba.length; i += 4)
    if (rgba[i + 3] >= 128) samples.push([rgba[i], rgba[i + 1], rgba[i + 2]])
  if (!samples.length) return []
  function group(pixels) {
    let score = 0,
      axis = 0
    for (let channel = 0; channel < 3; channel++) {
      let min = 255,
        max = 0
      for (const pixel of pixels) {
        if (pixel[channel] < min) min = pixel[channel]
        if (pixel[channel] > max) max = pixel[channel]
      }
      const weight = (max - min) * Math.sqrt(pixels.length)
      if (weight > score) {
        score = weight
        axis = channel
      }
    }
    return { pixels, axis, score }
  }
  const buckets = [group(samples)]
  while (buckets.length < count) {
    buckets.sort((a, b) => b.score - a.score)
    if (!buckets[0].score) break
    const { pixels, axis } = buckets.shift()
    pixels.sort((a, b) => a[axis] - b[axis])
    const half = Math.floor(pixels.length / 2)
    let end = half,
      start = half
    while (end < pixels.length && pixels[end][axis] === pixels[half][axis]) end++
    while (start > 0 && pixels[start - 1][axis] === pixels[half][axis]) start--
    const split = !start || (end < pixels.length && end - half < half - start) ? end : start
    buckets.push(group(pixels.slice(0, split)), group(pixels.slice(split)))
  }
  return buckets
    .sort((a, b) => b.pixels.length - a.pixels.length)
    .map(({ pixels }) => {
      const rgb = [0, 1, 2].map((channel) => pixels.reduce((sum, p) => sum + p[channel], 0) / pixels.length)
      return { hex: toHex(rgb), weight: pixels.length / samples.length }
    })
}
