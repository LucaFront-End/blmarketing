import React from 'react'
const frames = {
  coffee: ['m_cholitaigg.jpg', 820, 1550, 276, 521, 264, 294],
  cake: ['m_cholitaigg.jpg', 820, 1550, 277, 871, 264, 307],
  table: ['m_cholitaigg.jpg', 820, 1550, 549, 192, 265, 259],
  dessert: ['m_cholitaigg.jpg', 820, 1550, 548, 515, 265, 299],
  toast: ['m_cholitaigg.jpg', 820, 1550, 3, 558, 265, 254],
  sushi: ['m_gaorigg.jpg', 820, 1550, 547, 161, 266, 260],
  roll: ['m_gaorigg.jpg', 820, 1550, 3, 868, 265, 244],
  chair: ['velvet.jpg', 1430, 900, 820, 117, 609, 684],
  japan: ['ruta.jpg', 1430, 900, 770, 292, 207, 285],
  fuji: ['ruta.jpg', 1430, 900, 1007, 337, 171, 235],
}
export function Shot({ name }) {
  const [file, w, h, l, t, x, y] = frames[name]
  return (
    <span className="jl-shot" aria-hidden="true">
      <span
        style={{
          width: 'max(100%, ' + (100 * x) / y + 'cqh)',
          height: 'max(100%, ' + (100 * y) / x + 'cqw)',
        }}
      >
        <img
          alt=""
          draggable="false"
          fetchPriority="low"
          decoding="async"
          src={'/assets/' + file}
          style={{
            width: (100 * w) / x + '%',
            height: (100 * h) / y + '%',
            left: (-100 * l) / x + '%',
            top: (-100 * t) / y + '%',
          }}
        />
      </span>
    </span>
  )
}
