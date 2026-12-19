import React from 'react'
import './instruments.css'

function Dial() {
  return (
    <svg className="sig-dial" aria-hidden="true" viewBox="-212 -212 424 424" fill="#163447">
      <defs>
        <linearGradient id="sig-chrome" x2=".72" y2="1">
          <stop stopColor="#fffeff" />
          <stop offset=".25" stopColor="#adc5d7" />
          <stop offset=".42" stopColor="#fff" />
          <stop offset=".78" stopColor="#829fb7" />
          <stop offset=".9" stopColor="#c6dbe7" />
          <stop offset="1" stopColor="#778eab" />
        </linearGradient>
        <radialGradient id="sig-dial" cx=".38" cy=".34" r=".7">
          <stop stopColor="white" />
          <stop offset=".82" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#e0d9ce" />
        </radialGradient>
      </defs>
      <g transform="translate(0 0)">
        <g className="sig-watch">
          <rect x="-18" y="-245" width="36" height="56" rx="6" fill="#475b71" />
          <rect x="-46" y="-251" width="92" height="34" rx="9" fill="#ef692f" />
          <rect x="-46" y="-259" width="92" height="34" rx="9" fill="#ff9953" />
          <path d="M-37-253H37" stroke="#ffc384" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M-32-244v15m13-15v15m13-15v15m13-15v15m13-15v15m13-15v15"
            stroke="#da5b28"
            strokeWidth="5"
          />
          <g transform="rotate(44)">
            <rect x="-19" y="-232" width="38" height="42" rx="5" fill="#617f96" />
            <rect x="-32" y="-245" width="64" height="31" rx="7" fill="url(#sig-chrome)" />
          </g>
          <circle cy="11" r="209" fill="#5a748e" />
          <circle r="209" fill="url(#sig-chrome)" stroke="#fff" strokeWidth="2" />
          <circle r="192" fill="#1c3851" />
          <circle cy="2" r="185" fill="url(#sig-dial)" />
          <circle
            r="174"
            fill="none"
            stroke="#ff9c55"
            strokeWidth="10"
            pathLength="1"
            className="sig-elapsed"
          />
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 6})`}
              stroke={i % 5 ? '#607586' : '#152e35'}
              strokeWidth={i % 5 ? 2.5 : 5}
              d={i % 5 ? 'M0-158v7' : 'M0-164v21'}
            />
          ))}
          <g textAnchor="middle" fontSize="34" fontWeight="780">
            <text y="-109">12</text>
            <text x="120" y="12">
              3
            </text>
            <text y="132">6</text>
            <text x="-119" y="12">
              9
            </text>
          </g>
          <g
            transform="translate(26 -79)"
            stroke="#227fb0"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <circle cx="14" cy="30" r="13" />
            <circle cx="61" cy="30" r="13" />
            <path d="M14 30l12-19h27L36 30H14m22 0L23 4h-6 13M61 30 49 0h11" />
          </g>
          <g strokeLinecap="round">
            <path className="sig-hour" d="M0 17V-92" stroke="#152e35" strokeWidth="16" />
            <path className="sig-minute" d="M0 23V-168" stroke="#ee642f" strokeWidth="9" />
            <circle r="15" fill="#152e35" />
            <circle r="7" fill="#f7bf76" />
          </g>
        </g>
      </g>
    </svg>
  )
}

function Partners() {
  return (
    <svg className="sig-steps" aria-hidden="true" viewBox="-176 -140 352 280">
      <ellipse cy="110" rx="159" ry="14" fill="#ad4359" opacity=".38" />
      <g className="sig-dancers" strokeLinecap="round" strokeLinejoin="round">
        <g className="sig-lead">
          <path
            d="M-68 8Q-89 45-119 105H-100M-60 11-33 96-13 106"
            stroke="#1c3146"
            strokeWidth="18"
            fill="none"
          />
          <path
            d="M-77-29Q-137 1-146-49M-54-37Q-19-31 10-108"
            stroke="#1c3146"
            strokeWidth="14"
            fill="none"
          />
          <path d="M-92-38Q-61-60-43-40L-32 20-102 9Z" fill="#503694" />
          <circle cx="-69" cy="-69" r="21" fill="#9e4f39" />
          <path d="M-90-58Q-115-94-78-94L-42-95Q-45-77-70-76L-78-57Z" fill="#1c3146" />
        </g>
        <g className="sig-follow">
          <path
            d="M39 10 72 57 49 101 61 109M57 16 113 103 130 103"
            stroke="#873d32"
            strokeWidth="14"
            fill="none"
          />
          <path d="M44-43Q5-55 8-107M67-38Q116-12 139-53" stroke="#933f35" strokeWidth="13" fill="none" />
          <circle cx="83" cy="-98" r="15" fill="#1c3146" />
          <circle cx="63" cy="-76" r="24" fill="#1c3146" />
          <circle cx="54" cy="-71" r="19" fill="#af553a" />
          <path d="M47-94Q48-72 80-70L74-90Z" fill="#1c3146" />
          <circle cx="69" cy="-62" r="5" fill="#ffdc55" />
          <path d="M30-45 72-48 63-7Q128 5 137 55Q54 28-10 65L37-7Z" fill="#f34f40" />
          <path d="M37-8Q13 23-7 61M52-6Q88 10 99 42" fill="none" stroke="#ff8170" strokeWidth="5" />
        </g>
      </g>
    </svg>
  )
}

// The measurements in the last scene come directly from the seating diagram.
const seats = [0, 60, 120, 180, 240, 300]
const positions = [-116, 116].flatMap((x) => [-126, 0, 126].map((y) => [x, y]))

function Venue() {
  return (
    <svg aria-hidden="true" className="sig-venue" viewBox="-460 -320 920 640">
      <defs>
        <pattern id="sig-parquet" patternUnits="userSpaceOnUse" width="32" height="32">
          <path d="M0 0H32V32H0Z" fill="#278f82" />
          <path d="M0 0H16V16H0Zm16 16h16v16H16z" fill="#72eac0" />
        </pattern>
        <g id="sig-linden" stroke="#659788" strokeWidth="1.4">
          <circle r="36" fill="#164946" />
          <circle r="29" strokeDasharray="3 5" fill="none" />
          <path d="M-20-11 0 0V-22M20-5 0 0l10 18M0 0l-15 19" fill="none" />
        </g>
        <g id="sig-place" stroke="#f9e5b2" strokeWidth="2">
          <circle r="34" fill="#225551" />
          {seats.map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <rect x="-11" y="-53" width="22" height="13" rx="4" fill="#faa970" />
              <circle cy="-24" r="6" fill="none" />
            </g>
          ))}
          <circle r="8" fill="#f9e5b2" />
        </g>
      </defs>
      <g fill="none" stroke="#7eb8ae" strokeWidth="1.5">
        <path d="M-417-251H417V245H-417ZM-404-238H404V232H-404Z" />
        <path d="M-478-24H-185M478-24H185M-478 24H-185M478 24H185M-405-63H-239V-238M405-63H239V-238M-405 63H-239V232M405 63H239V232" />
        <path d="M-209-271V271M209-271V271M-228 263H228M-228-269H228" strokeDasharray="5 6" />
      </g>
      {[-328, 328].map((x) => (
        <g key={x}>
          {[-191, -110, 113, 188].map((y) => (
            <use key={y} href="#sig-linden" x={x} y={y} />
          ))}
        </g>
      ))}
      <g stroke="#317867" fill="none">
        <path d="M-185 212V-208H-69A69 32 0 0 1 69-208H185V212H56M-56 212H-189" strokeWidth="8" />
        <path
          d="M-56 212v-56A56 56 0 0 1 0 212a56 56 0 0 1 56-56v56M-44-204a44 18 0 0 1 88 0v35H-44Z"
          strokeWidth="2.5"
        />
        <path d="M-171-192h24m294 0h24M-171 194h24m294 0h24" strokeWidth="7" />
        <rect x="-48" y="-112" width="96" height="224" fill="url(#sig-parquet)" strokeWidth="3" />
      </g>
      {positions.map(([x, y]) => (
        <use key={x + '/' + y} href="#sig-place" x={x} y={y} />
      ))}
    </svg>
  )
}

export function Instruments({ id }) {
  if (id === 'google') return <Dial />
  if (id === 'meta') return <Partners />
  if (id === 'seo') return <Venue />
  return null
}
