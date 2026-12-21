import React, { useId } from 'react'

// Nine half-circle cuts per side, with a little paper left at each corner.
const edge = (x, y) => ('a2.5 2.5 0 0 0 ' + x + ' ' + y + 'l' + x + ' ' + y).repeat(9)
const paper =
  'M2.5 .5h5' +
  edge(5, 0) +
  'Q99.5 .5 99.5 2.5v5' +
  edge(0, 5) +
  'Q99.5 99.5 97.5 99.5h-5' +
  edge(-5, 0) +
  'Q.5 99.5 .5 97.5v-5' +
  edge(0, -5) +
  'Q.5 .5 2.5 .5Z'

const skies = [
  ['#7862be', '#eed8ff'],
  ['#f67255', '#ffdb8a'],
  ['#126383', '#95f2d5'],
  ['#395ca9', '#a6dfff'],
  ['#c7597b', '#ffaf78'],
  ['#4b468d', '#b698ea'],
]

function Rings() {
  return (
    <>
      <g transform="rotate(-24 50 44)">
        <ellipse cx="50" cy="44" rx="41" ry="10" stroke="#ffebbc" fill="none" strokeWidth="4" />
        <circle cx="50" cy="44" r="25" fill="#ffaf52" />
        <path fill="#f8783f" d="M27 34Q50 43 73 34A25 25 0 0 1 27 34" />
        <path fill="#df5054" d="M27 54Q50 66 73 54A25 25 0 0 1 27 54" />
        <path fill="#ffdb8a" d="M32 27Q50 32 68 27Q50 38 32 27M25 40Q50 50 75 40V43Q50 54 25 43Z" />
        <path fill="none" stroke="#fff7da" strokeWidth="4" d="M9 44a41 10 0 0 0 82 0" />
      </g>
      <path fill="#8868c0" d="M6 67 21 64 49 77 75 67 94 55V94H6Z" />
      <path fill="#463774" d="M6 69Q24 78 51 79T94 68V94H6Z" />
    </>
  )
}

function Launch() {
  return (
    <>
      <circle cx="50" cy="49" r="30" fill="#ffe6a3" />
      <g transform="rotate(30 51 45)">
        <path fill="#ff7436" d="M43 59 51 106 59 59Z" />
        <path fill="#fffdda" d="M47 59 51 91 55 59Z" />
        <path fill="#a83232" d="M44 43Q29 49 32 69L44 59H58L70 69Q73 49 58 43Z" />
        <path fill="#253858" d="M43 56H59V63H43Z" />
        <path fill="#fffcf1" d="M43 58Q35 29 51 9Q67 29 59 58Z" />
        <path fill="#e6b8aa" d="M51 9Q67 29 59 58H52Q58 30 51 9" />
        <path fill="#ef4525" d="M42 27Q44 17 51 9Q58 17 60 27Z" />
        <circle cx="51" cy="39" r="6.5" fill="#213c59" />
        <circle cx="49" cy="37" r="2.5" fill="#b9edff" />
      </g>
      <path fill="#fffaec" d="M5 70Q14 63 22 71Q30 63 39 74Q54 66 61 77Q74 61 94 63V94H5Z" />
      <path fill="#af3e49" d="M5 76Q18 70 37 79T94 70V94H5Z" />
    </>
  )
}

function Moons() {
  return (
    <>
      <circle cx="67" cy="24" r="10" fill="#ffc468" />
      <circle cx="42" cy="48" r="26" fill="#d9fff1" />
      <path fill="#61dcc6" d="M30 25A26 26 0 0 1 63 63Q30 71 30 25" />
      <g fill="#239baf">
        <circle cx="52" cy="39" r="6" />
        <circle cx="43" cy="49" r="3.5" />
        <circle cx="56" cy="55" r="2.5" />
      </g>
      <path fill="#309ca8" d="M6 54Q37 72 60 69L79 55 94 49V94H6Z" />
      <path fill="#155471" d="M6 68Q41 83 94 58V94H6Z" />
      <path fill="#89f2d1" d="M28 94Q77 74 46 73Q89 73 53 94Z" />
    </>
  )
}

function Satellite() {
  return (
    <>
      <g transform="rotate(30 50 45)">
        <path stroke="#fff1ca" strokeWidth="4" d="M17 45H83" />
        <path fill="#203d79" stroke="#bbecff" strokeWidth="1.5" d="M9 35H35V55H9ZM65 35H91V55H65Z" />
        <path stroke="#74b5fc" strokeWidth="1.4" d="M18 36V54M26 36V54M74 36V54M82 36V54M10 45H34M66 45H90" />
        <path fill="#ffaf31" d="M41 33H59V58H41Z" />
        <path fill="#ffecad" d="M41 33H47V58H41Z" />
        <path fill="#24345f" d="M43 57H57L61 62H39Z" />
        <path fill="#fff9eb" d="M36 22H64A14 14 0 0 1 36 22" />
        <path stroke="#fff9eb" strokeWidth="2" d="M50 22V14" />
        <circle cx="50" cy="13" r="3" fill="#ff9655" />
      </g>
      <path fill="#d2f9ff" d="M6 75Q50 56 94 82V94H6Z" />
      <path fill="#2261ae" d="M6 79Q50 60 94 84V94H6Z" />
      <path fill="#76dec9" d="M39 71Q62 69 86 80L72 85H53L60 79Z" />
    </>
  )
}

function Sunset() {
  return (
    <>
      <circle cx="51" cy="49" r="30" fill="#ff9d66" />
      <circle cx="51" cy="49" r="24" fill="#fff4af" />
      <path fill="#ea6553" d="M6 57 36 43 49 58 70 47 94 53V94H6Z" />
      <path fill="#ad3e59" d="M6 34 20 40 52 66 83 38 94 39V94H6Z" />
      <path fill="#ffaf68" d="M6 63H94V94H6Z" />
      <path stroke="#fff4af" strokeWidth="2.5" d="M40 66H63M45 71H58M40 76H60M46 81H54" />
      <path fill="#622f59" d="M6 55 33 70 20 74 53 86 94 61V94H6Z" />
    </>
  )
}

function Comet() {
  return (
    <>
      <path fill="#69e2d9" d="M22 44Q40 22 100 3Q81 12 65 29L93 20Q77 45 42 65Z" />
      <path fill="#c8ffe3" d="M24 47Q43 28 77 16L46 43 75 31 39 61Z" />
      <path fill="#fff9cd" d="M27 49 54 34 39 55Z" />
      <circle cx="33" cy="54" r="15" fill="#fff9cd" />
      <circle cx="33" cy="54" r="10" fill="#ffad55" />
      <path stroke="#b1fff1" strokeLinecap="round" strokeWidth="2" d="M32 24 48 15M60 64 80 51" />
      <path fill="#7050a3" d="M6 73 22 66 35 74 56 63 61 67 84 51 94 57V94H6Z" />
      <path fill="#302f69" d="M6 74Q44 83 94 62V94H6Z" />
    </>
  )
}

const scenes = [Rings, Launch, Moons, Satellite, Sunset, Comet]

export function ReviewStamp({ index }) {
  const id = 'bl-post-' + index + '-' + useId()
  const Scene = scenes[index % scenes.length]
  const [top, bottom] = skies[index % skies.length]
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="90%">
          <stop stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <clipPath id={id + '-frame'}>
          <rect x="7" y="7" width="86" height="86" rx="1.5" />
        </clipPath>
      </defs>
      <path d={paper} fill="#fffef9" stroke="#24303a" strokeOpacity=".14" strokeWidth=".85" />
      <g clipPath={'url(#' + id + '-frame)'}>
        <rect width="100" height="100" fill={'url(#' + id + ')'} />
        <g fill="#fffef9">
          <path d="M21 14Q22 21 27 21Q22 22 21 28Q20 22 15 21Q20 21 21 14" />
          <path d="M83 31Q84 36 88 36Q84 37 83 42Q82 37 78 36Q82 36 83 31" />
          <circle cx="34" cy="15" r="1.35" />
          <circle cx="14" cy="34" r="1.3" />
          <circle cx="84" cy="17" r="1.6" />
          <circle cx="73" cy="25" r="1.25" />
        </g>
        <Scene />
        <g transform="translate(12 77.5) scale(.12)">
          <path
            fill="#fffef9"
            fillRule="evenodd"
            d="M14 4H36C68 4 74 32 57 45C81 55 71 90 39 90H14Q3 90 3 79V15Q3 4 14 4ZM25 22V38H36C49 38 49 22 36 22ZM25 54V72H39C53 72 53 54 39 54ZM87 4Q98 4 98 15V62Q98 70 106 70H124Q135 70 135 80Q135 90 124 90H101Q76 90 76 65V15Q76 4 87 4Z"
          />
          <circle cx="123" cy="48" r="12" fill="#fda66a" />
        </g>
      </g>
    </svg>
  )
}
