import React from 'react'
import './localOrbit.css'
import { details } from './OrbitDetails.jsx'

function Parcel() {
  return (
    <g fill="var(--tint)">
      <path d="m0 19 41-17 41 17v45L41 82 0 64Z" />
      <path d="m41 37 41-18v45L41 82Z" fill="var(--orbit-side)" />
      <path d="M0 19 41 2l41 17-41 18Z" fill="white" />
      <path d="m14 13 40 18v18l11-5V26L25 9Z" fill="var(--orbit-pop)" />
      <path d="m10 48 18 8m-18-1 10 4" />
    </g>
  )
}

function Pallet() {
  return (
    <>
      <g className="lo-float">
        <path d="M67 354V210m-13 14 13-14 13 14M96 287v-58" strokeDasharray="4 9" />
        <g transform="translate(35 316) scale(.95)"><Parcel /></g>
      </g>
      <g className="lo-main">
        <path d="m285 389 79-34 104 41v17l-80 35-103-42Z" fill="var(--orbit-side)" />
        <path d="m285 389 79-34 104 41-80 35Z" fill="white" />
        <path d="M388 431v17m-82-50v15m59 8v16m43-14v14m42-32v15" />
        <g transform="translate(296 313)"><Parcel /></g>
        <g transform="translate(367 325)"><Parcel /></g>
        <g className="lo-stack"><g transform="translate(350 251)"><Parcel /></g></g>
      </g>
    </>
  )
}

function Sailboat() {
  return (
    <>
      <g className="lo-float" stroke="none">
        <circle cx="126" cy="108" r="43" fill="var(--orbit-pop)" />
        <path d="M43 122h59m-25 13h64" stroke="white" strokeWidth="7" />
      </g>
      <g className="lo-main">
        <path d="M286 380h173q-16 34-52 34h-89Z" fill="white" />
        <path d="M300 393h148q-14 21-41 21h-89Z" fill="var(--orbit-side)" />
        <path d="M375 381V214m-7 21q-10 69-63 128h63Z" fill="white" />
        <path d="M385 244q62 66 65 119h-65Z" fill="var(--orbit-pop)" />
        <path d="m375 214 39 10-39 9Z" fill="currentColor" />
      </g>
      <path className="lo-wake" d="M76 414q14 11 28 0t28 0t28 0t28 0m74 8q14 11 28 0t28 0t28 0t28 0t28 0t28 0t28 0m-139 17q14 11 28 0t28 0t28 0" />
    </>
  )
}

function Setting() {
  return (
    <>
      <circle cx="250" cy="250" r="163" fill="white" strokeOpacity=".45" />
      <circle cx="250" cy="250" r="136" fill="var(--orbit-paper)" strokeDasharray="2 8" />
      <g className="lo-float" fill="white">
        <path d="M38 171v55q0 10 12 13l-6 105a10 10 0 0 0 20 0l-6-105q12-3 12-13v-55m-21 0v44m10-44v44" />
        <path d="M446 166q-24 17-24 95l12 3-5 80a10 10 0 0 0 20 0Z" />
      </g>
      <g className="lo-main">
        <circle cx="392" cy="110" r="47" fill="white" />
        <circle cx="392" cy="110" r="38" fill="var(--tint)" />
        <path d="M369 100a38 38 0 0 1 76 0Zm38 0V62m0 38-27-27m27 27 27-27" fill="var(--orbit-pop)" />
      </g>
      <g transform="rotate(-18 104 390)">
        <path d="M56 346h98v92H56Z" fill="var(--orbit-side)" />
        <path d="m56 346 98 92H56Z" fill="white" />
        <path d="M66 377v51h55" strokeDasharray="3 6" />
      </g>
    </>
  )
}

function Showroom() {
  return (
    <>
      <g className="lo-float">
        <path d="M115 38v64" />
        <circle cx="115" cy="148" r="13" fill="var(--orbit-pop)" />
        <path d="M64 146q12-50 51-50t51 50Z" fill="white" />
        <path d="m86 164-7 12m36-4v15m29-23 7 12" />
      </g>
      <g className="lo-main">
        <path d="m269 420-4 17h11l6-17m139 0 6 17h11l-4-17" fill="currentColor" />
        <rect x="249" y="310" width="208" height="104" rx="26" fill="var(--orbit-side)" />
        <path d="M353 311v67" />
        <rect x="275" y="332" width="45" height="43" rx="9" fill="var(--orbit-pop)" transform="rotate(-14 297 354)" />
        <rect x="383" y="333" width="41" height="42" rx="9" fill="white" transform="rotate(11 403 354)" />
        <rect x="255" y="371" width="194" height="43" rx="15" fill="white" />
        <path d="M353 371v25" />
        <path d="M246 422q-14 0-14-14v-37a17 17 0 0 1 34 0v25h173v-25a17 17 0 0 1 34 0v37q0 14-14 14Z" fill="var(--tint)" />
      </g>
    </>
  )
}

function Itinerary() {
  const path = 'M62 333q-30-105 66-121t59-110q-19-66 85-45t60 127q-26 62 51 68t28 121'
  return (
    <>
      <path d="m71 204 247 227m-181-69 224-241M82 316l92 94m60-324 199 188M392 337 136 103" stroke="white" strokeWidth="10" />
      <path d={path} strokeDasharray="3 10" />
      <path d={path} pathLength="1" className="lo-path" strokeWidth="5" />
      <g fill="white">
        <circle cx="62" cy="333" r="10" />
        <circle cx="272" cy="57" r="10" />
        <ellipse cx="411" cy="384" rx="44" ry="12" />
      </g>
      <g className="lo-float">
        <path d="M411 378q-59-64-59-100a59 59 0 1 1 118 0q0 36-59 100Z" fill="var(--orbit-pop)" />
        <circle cx="411" cy="278" r="22" fill="white" />
      </g>
    </>
  )
}

function Delivery() {
  return (
    <>
      <g className="lo-float"><g transform="translate(353 49) rotate(10)"><Parcel /></g></g>
      <path d="M39 423h397m-351 15h134m35 0h44" strokeOpacity=".5" />
      <g className="lo-truck">
        <path d="M68 339h-40m29 15H17m54 18H43" />
        <rect x="77" y="302" width="123" height="99" rx="10" fill="white" />
        <path d="M200 328h35l31 39v34h-66Z" fill="var(--orbit-pop)" />
        <path d="M211 341h33l20 26h-53Z" fill="var(--tint)" />
        <path d="M77 388h123v13H77Z" fill="var(--orbit-side)" />
        <path d="M109 346h52m-15-15 15 15-15 15" />
        {[112, 232].map((x) => (
          <g key={x}>
            <circle cx={x} cy="401" r="22" fill="currentColor" />
            <circle cx={x} cy="401" r="10" fill="white" />
          </g>
        ))}
      </g>
    </>
  )
}

function Shopping() {
  return (
    <>
      <g className="lo-main">
        <path d="M365 276v-17a31 31 0 0 1 62 0v17" />
        <path d="M302 276h147l20 145H288Z" fill="var(--orbit-side)" />
        <path d="M302 276h120l8 145H288Z" fill="white" />
        <path d="M331 293v-38a30 30 0 1 1 60 0v38" />
        <path d="M360 321q0 35 35 35-35 0-35 35 0-35-35-35 35 0 35-35Z" fill="var(--orbit-pop)" />
      </g>
      <g className="lo-float">
        <path d="M124 115q-35-54 13-60t-6 66" />
        <path d="m41 178 56-77 45 9 14 43-57 76Z" fill="var(--orbit-pop)" />
        <circle cx="120" cy="132" r="9" fill="white" />
        <path d="m85 156 30 24m-42-9 20 16" />
      </g>
    </>
  )
}

const illustrations = {
  ...details,
  tortuguitas: Pallet,
  sanFernando: Sailboat,
  bellaVista: Setting,
  martinez: Showroom,
  grandBourg: Itinerary,
  delViso: Delivery,
  vicenteLopez: Shopping,
}

export function LocalOrbit({ id, step }) {
  const Illustration = illustrations[id]
  if (!Illustration) return null
  return (
    <svg className="local-orbit" viewBox="0 0 500 500" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="250" cy="250" r="222" strokeOpacity=".2" strokeWidth="1.5" />
      <g className="lo-dots">
        {[0, 1, 2].map((n) => (
          <circle key={n} cx="250" cy="28" r="7" strokeWidth="2" transform={`rotate(${n * 120} 250 250)`}
            fill={n === step ? 'currentColor' : 'white'} />
        ))}
      </g>
      <Illustration />
    </svg>
  )
}
