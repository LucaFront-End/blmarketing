import React from 'react'

// Original line drawings. Each badge follows the subject of the shoot.
export const marks = {
  cone: 'M14 24L24 44 34 24ZM19 34L28 25M24 42L31 31M17 26L27 36 M12 24a6 6 0 0 1-1-11 13 13 0 0 1 26 0 6 6 0 0 1-1 11 M17 12q1-5 7-5',
  cup: 'M6 19h30v6a13 13 0 0 1-13 13h-4A13 13 0 0 1 6 25Z M36 20h3a6 6 0 0 1 0 12h-5 M5 42h34 M14 14C8 8 19 9 14 4M23 14c-6-6 5-5 0-11M31 14c-5-5 5-4 0-9',
  fish: 'M4 24Q20 4 36 21L44 13V35L36 27Q20 44 4 24Z M17 15Q24 24 17 33 M13 23h1 M22 15l6-6 4 10 M23 33l6 5 2-8',
  board:
    'M5 17q0-4 4-4h30q4 0 4 4v20q0 4-4 4H9q-4 0-4-4ZM19 13V9a5 5 0 0 1 10 0v4 M10 24l9-6 4 9H10ZM27 21a5 5 0 1 1 10 0 5 5 0 0 1-10 0M11 34h26',
  fork: 'M6 5v11a8 8 0 0 0 16 0V5 M14 5v38 M39 43V5Q28 9 29 28H39',
  ship: 'M4 30h40l-7 9H11ZM24 30V4L8 25H24 M29 10L40 25H29Z M4 43q5-3 10 0t10 0 10 0 10 0',
  burger:
    'M5 19q1-13 19-13t19 13Z M4 26q4-6 10-2t10 0 10 0 10 0 M5 32h38l-2 5q-1 4-5 4H12q-4 0-5-4ZM16 13h1M23 10h1M29 14h1',
  slice:
    'M4 13Q22-4 43 12L24 44ZM7 18Q25 4 40 17 M14 22a4 4 0 1 0 8 0 4 4 0 0 0-8 0 M27 18l2 1 M23 32a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
  wine: 'M12 4H36L39 19A15 15 0 0 1 9 19Z M9 18q7-5 15-1t15-1 M24 34v9M14 44h20',
  stitch:
    'M7 6l33 33 M40 6L7 39 M4 3l6 1-5 6Z M43 3l-6 1 5 6Z M15 35a9 9 0 1 0 18 0 9 9 0 0 0-18 0M19 41l12-10M24 44l9-8M33 38q1 7 11 4',
  hanger: 'M18 11a6 6 0 1 1 6 6v5L5 34q-4 6 3 6h32q7 0 3-6L24 22',
  dress: 'M16 5l-3 10 6 6L6 41q18 5 36 0L29 21l6-6L32 5H28Q24 16 20 5ZM18 21h12M23 26l-3 10M27 26l3 11',
  store: 'M9 18v25h30V18 M3 17L10 6h28l7 11q0 8-10 3-5 6-11 0-5 6-11 0-10 5-10-3ZM14 29h10v14M29 29h5v6h-5Z',
  honey:
    'M9 6h30v7H9ZM13 13L7 21v17q0 5 5 5h24q5 0 5-5V21l-6-8ZM7 24h8l5-5h8l5 5h8M17 29l7-5 7 5v5l-7 4-7-4Z',
  van: 'M5 34V10h23v24H17M28 17h9l7 10v7h-4M28 34h2M5 34h2 M7 34a5 5 0 1 1 10 0 5 5 0 1 1-10 0M30 34a5 5 0 1 1 10 0 5 5 0 1 1-10 0 M32 20v6h10 M10 18h10M10 23h6',
  spark:
    'M18 8Q18 24 4 25Q18 26 18 41Q19 26 34 25Q19 24 18 8ZM36 3Q36 11 28 12Q36 13 36 21Q37 13 44 12Q37 11 36 3ZM37 33v10M32 38h10',
  bloom:
    'M18 15C6-2 42-2 30 15C48 5 50 33 34 26C48 42 20 49 24 32C25 51-3 38 14 26C-3 33 1 3 18 15ZM18 23a6 6 0 1 1 12 0 6 6 0 1 1-12 0',
  slab: 'M5 13l25-7 13 7-25 8Z M5 13v23l13 7V21M18 43l25-7V13 M23 27l9-3 3 3 8-2M9 20l5 5-3 3 6 6',
  window: 'M4 8l10 5 10-5 10 5 10-5v29l-10 5-10-5-10 5-10-5ZM14 13v29M24 8v29M34 13v29M9 14v14',
  weight: 'M3 22h4v5H3ZM7 15h6v19H7ZM13 10h6v29h-6ZM19 24h10 M29 10h6v29h-6ZM35 15h6v19h-6ZM41 22h4v5h-4Z',
  lift: 'M4 34V22h6l4-14h11l5 16v10 M10 22h19M34 4v34h11M6 35a5 5 0 1 0 10 0 5 5 0 1 0-10 0M21 35a5 5 0 1 0 10 0 5 5 0 1 0-10 0M16 35h5',
  home: 'M3 22L24 4l21 18 M9 17v25h30V17M18 42V27h12v15M34 10V5h5v10',
  plane: 'M4 28L18 20 10 5l6-2 14 13 9-4c7-3 10 4 3 7l-9 5-1 18-6 2-4-16-13 6-4 7-2-1 2-8Z',
  parcel: 'M4 14L24 4l20 10v20L24 44 4 34ZM4 14l20 11 20-11M24 25v19M14 9l20 10v9',
  key: 'M21 25a12 12 0 1 1 5 5L13 43H5v-8h5v-5h5ZM30 14a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
  sun: 'M13 24a11 11 0 1 0 22 0 11 11 0 1 0-22 0M24 3v5M24 40v5M3 24h5M40 24h5M9 9l4 4M35 35l4 4M9 39l4-4M35 13l4-4',
  door: 'M6 43h36M10 42V5h28v37 M10 5l21 6v31M24 26h1',
  heart: 'M24 42C-19 16 16-7 24 12C32-7 67 16 24 42ZM6 24h11l4-8 6 14 4-6h10',
}

const points = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 ? 42 : 49
  return [50 + r * Math.cos((i * Math.PI) / 16), 50 + r * Math.sin((i * Math.PI) / 16)].join(',')
}).join(' ')
export function Badge({ mark }) {
  return (
    <svg viewBox="0 0 100 100" className="pc-seal" aria-hidden="true">
      <polygon
        points={points}
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="currentColor"
      />
      <path
        d={marks[mark]}
        transform="translate(25 25) scale(1.04)"
        fill="none"
        stroke="white"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
