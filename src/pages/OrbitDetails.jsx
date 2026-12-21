import React from 'react'
import './orbitDetails.css'

// Drawn in LocalOrbit's 500 × 500 viewBox. Keep the middle clear for the pilot.
function Workshop() {
  return (
    <>
      <g className="lo-main">
        <path d="M58 146a36 36 0 0 1 44-47l-24 24 5 18 19 5 24-24a36 36 0 0 1-46 45l-32 68a15 15 0 0 1-27-13Z" fill="white" />
        <circle cx="36" cy="227" r="6" fill="var(--orbit-pop)" />
      </g>
      <g className="od-wheel">
        <circle cx="383" cy="357" r="86" fill="var(--orbit-side)" />
        <circle cx="383" cy="357" r="76" strokeWidth="8" strokeDasharray="2 13" />
        <circle cx="383" cy="357" r="59" fill="white" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <path key={angle} transform={`rotate(${angle} 383 357)`} d="m375 343-7-32q15-6 30 0l-7 32" fill="var(--tint)" />
        ))}
        <circle cx="383" cy="357" r="19" fill="var(--orbit-pop)" />
        <circle cx="383" cy="357" r="6" fill="white" />
      </g>
    </>
  )
}

function Box({ x, y, colour }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="84" height="72" rx="6" fill={colour} />
      <path d="M33 0h18v26l-9-6-9 6Z" fill="var(--orbit-pop)" />
      <path d="M12 49h22m-22 9h13m36-13v15m7-15v15m6-15v15" />
    </g>
  )
}

function Dispatch() {
  return (
    <>
      <g className="lo-float">
        <path d="M334 109 457 49l-36 106-32-27-18 20 1-29Z" fill="white" />
        <path d="m371 148 1-29 85-70-68 79Z" fill="var(--orbit-pop)" />
        <path d="m344 148-40 34m53-17-19 17" strokeDasharray="4 8" />
      </g>
      <g className="od-dispatch">
        <Box x={32} y={307} colour="white" />
        <Box x={125} y={307} colour="var(--tint)" />
      </g>
      <rect x="22" y="379" width="264" height="34" rx="17" fill="var(--orbit-side)" />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={42 + i * 32} cy="396" r="8" fill="white" />)}
      <path d="M66 413v23m175-23v23m-196 0h43m132 0h43" />
    </>
  )
}

function Balloon({ x, y, colour }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 39C-47 11-40-40 0-40S47 11 0 39l6 8H-6Z" fill={colour} />
      <path d="M-20-8q0-16 14-18" stroke="white" strokeWidth="6" />
    </g>
  )
}

function Party() {
  return (
    <>
      <g className="od-balloons">
        <path d="m369 171 46 107 34-99m-41-54 7 153q-17 13 4 30t-2 27" />
        <Balloon x={406} y={82} colour="var(--orbit-side)" />
        <Balloon x={448} y={137} colour="white" />
        <Balloon x={371} y={139} colour="var(--orbit-pop)" />
        <path d="M415 278c-36-27-37 18 0 0 31-34 42 12 0 0Z" fill="white" />
      </g>
      <g className="lo-main">
        <g transform="rotate(-13 117 392)">
          <rect x="45" y="346" width="144" height="94" rx="10" fill="white" />
          <path d="m50 435 67-53 67 53M49 350l68 56 68-56" />
          <circle cx="117" cy="400" r="15" fill="var(--orbit-pop)" />
        </g>
      </g>
      <path d="m58 318-13-9m38-9-4-16m29 24 8-12" strokeWidth="6" />
    </>
  )
}

function Picnic() {
  return (
    <>
      <g className="od-sun">
        <circle cx="379" cy="104" r="45" fill="var(--orbit-pop)" />
        <circle cx="379" cy="104" r="61" pathLength="120" strokeWidth="8" strokeDasharray="1 9" />
      </g>
      <g className="lo-main">
        <path d="M69 340q0-141 105 0" strokeWidth="9" />
        <path d="M55 345q-41-86-12-91 24-4 49 86Zm-12-62 17-10m-8 33 16-10" fill="var(--orbit-pop)" />
        <path d="M145 340v-38q0-10 12-16v-34h20v34q12 6 12 16v38" fill="var(--orbit-side)" />
        <path d="M154 255h26" strokeWidth="7" />
        <path d="M28 335h190l-22 93H52Z" fill="var(--tint)" />
        <path d="M47 369h152M55 396h137M70 350l16 78m84-78-16 78m-36-78v78" strokeOpacity=".4" />
        <rect x="22" y="327" width="202" height="20" rx="10" fill="white" />
        <path d="M76 321h65l-6 63-60 9Z" fill="white" />
        <path d="m88 325-1 61m27-61-4 59m-31-48 58-2m-58 29 54-5" stroke="var(--orbit-pop)" opacity=".72" strokeWidth="9" strokeLinecap="butt" />
      </g>
    </>
  )
}

function Office() {
  return (
    <>
      <g className="lo-float">
        <path d="m34 209 64-116 26 14-65 116-25 16Z" fill="var(--orbit-pop)" />
        <path d="m34 209 25 14-25 16Zm52-94 25 14M50 209l47-86" fill="white" />
      </g>
      <g className="lo-main">
        <path d="M284 415V291q0-10 10-10h53l16 18h76q10 0 10 10v106Z" fill="var(--orbit-side)" />
        <g className="od-sheet">
          <path d="M305 398V264h93l28 28v106Z" fill="white" />
          <path d="M398 264v28h28m-98-1h41m-41 22h73m-73 17h51" />
          <path d="M318 277v-16a9 9 0 1 1 18 0v14" stroke="var(--orbit-pop)" strokeWidth="6" />
        </g>
        <path d="M284 420l21-72h169l-19 72Z" fill="var(--tint)" />
        <rect x="347" y="373" width="60" height="15" rx="7" fill="var(--orbit-pop)" />
      </g>
    </>
  )
}

function Home() {
  return (
    <>
      <g className="lo-float">
        <path d="M312 410V318l73-61 73 61v92Z" fill="white" />
        <path d="M419 286v-29h23v49M294 322l91-82 92 82-12 13-80-70-80 70Z" fill="var(--orbit-side)" />
        <path d="M335 410v-62h43v62Z" fill="var(--orbit-pop)" />
        <path d="M398 342h40v36h-40Zm20 0v36m-20-18h40m-73 19h3m-75 31h185" />
      </g>
      <g className="od-key">
        <path d="M99 139a35 35 0 1 1 20 12l-33 91-29-11 7-18-17-6 8-20 17 6 5-13-13-5 8-18 12 5Z" fill="var(--orbit-pop)" />
        <circle cx="128" cy="107" r="11" fill="white" />
      </g>
    </>
  )
}

function Present() {
  return (
    <>
      <g className="lo-float">
        <path d="M61 429V320h142v109Z" fill="white" />
        <path d="M119 320h26v109h-26Z" fill="var(--orbit-pop)" />
        <g className="od-lid">
          <path d="M132 311c-85-90-100 18 0 0 74-91 115 10 0 0Z" fill="var(--orbit-pop)" />
          <rect x="49" y="306" width="166" height="32" rx="7" fill="var(--tint)" />
          <path d="M116 306h32v32h-32Z" fill="var(--orbit-pop)" />
        </g>
      </g>
      <g className="lo-main" strokeWidth="7">
        <path d="M365 56c38 26 0 68-16 39s52-27 58 11-34 49-8 77" stroke="var(--orbit-pop)" />
        <path d="m355 145-11 9m83-75 6-18m7 72 20 7" />
        <circle cx="387" cy="32" r="4" />
      </g>
    </>
  )
}

function Crate({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="144" height="72" rx="6" fill="var(--orbit-side)" />
      <path d="M10 14h124M10 59h124" stroke="white" strokeOpacity=".75" />
      <rect y="22" width="144" height="28" rx="4" fill="var(--tint)" />
      <rect x="50" y="30" width="44" height="12" rx="6" fill="white" />
    </g>
  )
}

function Wholesale() {
  return (
    <>
      <Crate x={302} y={354} />
      <g className="od-crate">
        {[337, 379, 421].map((x) => <circle key={x} cx={x} cy="286" r="21" fill="var(--orbit-pop)" />)}
        <path d="M377 267q-1-37 32-28-5 25-32 28Zm-39 1q2-19-16-20m98 19q-2-12 12-19" fill="var(--orbit-side)" />
        <Crate x={307} y={281} />
      </g>
      <g className="lo-main">
        <rect x="38" y="114" width="106" height="74" rx="12" fill="white" />
        <path d="M53 128v32m13-32v32m21-32v32m15-32v32m28-32v32m-74 13h69" />
        <path d="M75 130v28m41-28v28" strokeWidth="8" />
      </g>
    </>
  )
}

function SparePart() {
  return (
    <>
      <g className="od-gear">
        <circle cx="120" cy="357" r="69" fill="var(--orbit-side)" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 30} 120 357)`} d="m104 292 5-22h22l5 22" fill="var(--orbit-side)" />
        ))}
        <circle cx="120" cy="357" r="51" fill="white" />
        <circle cx="120" cy="357" r="32" fill="var(--orbit-pop)" />
        <path d="M112 342v-9h16v9a17 17 0 1 1-16 0Z" fill="white" />
      </g>
      <g className="lo-float">
        <g transform="rotate(32 379 122)">
          <path d="M361 85h36v100l-9 9h-18l-9-9Z" fill="white" />
          <path d="M343 59h72v31h-72Zm17 0v31m38-31v31" fill="var(--orbit-side)" />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M360 ${113 + i * 12}l38-9`} />)}
        </g>
      </g>
    </>
  )
}

function Coffee() {
  return (
    <>
      <g className="lo-main">
        <path d="M414 332q64-25 50 27-7 24-58 24" fill="none" strokeWidth="10" />
        <ellipse cx="361" cy="415" rx="99" ry="20" fill="white" />
        <path d="M289 327q0 91 72 91t72-91" fill="var(--tint)" />
        <ellipse cx="361" cy="327" rx="72" ry="21" fill="white" />
        <ellipse cx="361" cy="331" rx="57" ry="13" fill="var(--orbit-pop)" />
        <path d="M360 337q-42-17 0-11 39-8 0 11Z" fill="white" stroke="none" />
        <path className="od-steam" d="M344 290q-19-13 0-29t0-28m31 57q-16-10 0-20t0-18" />
      </g>
      <g className="lo-float" fill="var(--orbit-pop)">
        <path d="M35 187q-18-73 60-84t89 65q-26-15-48-10-30 12-59 7-29 0-42 22Z" />
        <path d="M52 123q15-25 43-20l4 60-31 7Z" />
        <path d="M106 98q24-7 47 15l-13 48-37-1Z" />
        <path d="M79 98q19-11 45-3l-2 67q-14 8-29 4Z" fill="var(--orbit-paper)" />
      </g>
    </>
  )
}

export const details = {
  donTorcuato: Workshop,
  generalPacheco: Dispatch,
  benavidez: Party,
  olivos: Picnic,
  florida: Office,
  acassuso: Home,
  villaBallester: Present,
  joseCPaz: Wholesale,
  garin: SparePart,
  maschwitz: Coffee,
}
