import React from 'react'
const times = (n, make) => Array.from({ length: n }, (_, i) => make(i))
const rot = (i, n) => 'rotate(' + (360 * i) / n + ')'
const at = (x, y) => 'translate(' + x + ' ' + y + ')'
const pale = 'var(--tint)',
  a = 'var(--glow)',
  b = 'var(--pc-ink)'
function Art({ world: w }) {
  const wheel = (n, fn) =>
    times(n, (i) => (
      <g key={i} transform={rot(i, n)}>
        {fn(i)}
      </g>
    ))
  switch (w) {
    case 'gantry':
      return (
        <>
          <rect x="-220" y="-237" width="440" height="474" rx="14" fill={pale} />
          <g className="km-mast" stroke={b} opacity=".47">
            {times(30, (i) => (
              <path key={i} d={'M199 ' + (i * 18 - 224) + 'h' + (i % 5 ? -9 : -25)} />
            ))}
          </g>
          <g stroke={b} fill="none" strokeWidth="2">
            {[-1, 1].map((i) => (
              <path key={i} d="M-240 -187v-62h59 M243 188v61h-59" transform={'scale(' + i + ' 1)'} />
            ))}
          </g>
          <g className="km-mast" fill={a}>
            {times(12, (i) => (
              <path key={i} d="M-204 181h15l-17 28h-15z" transform={at(i * 23, 0)} />
            ))}
            <path d="M168 198l-15 -8v16z" />
          </g>
          <text x="56" y="-140" fontSize="102" fontWeight="850" letterSpacing="-7" fill={b} opacity=".55">
            7 t
          </text>
        </>
      )
    case 'sundae':
      return (
        <>
          <g className="km-orbit">
            {wheel(3, (i) => (
              <circle r="155" cy="-106" fill={['#ffd1af', '#f6b8c9', '#b3e7d6'][i]} />
            ))}
          </g>
          <g className="km-turn">
            {wheel(34, (i) => (
              <rect
                width="7"
                height={i % 3 ? 21 : 15}
                rx="4"
                fill={['#fffdf3', '#c04d43', '#39ae9d', '#ffbc2a'][i % 4]}
                transform={at(0, i % 3 ? -246 : -276) + 'rotate(' + i * 54 + ')'}
              />
            ))}
          </g>
        </>
      )
    case 'window':
      return (
        <>
          <path fill="#f1d6b1" d="M-184 223V-60a184 184 0 1 1 368 0V223Z" />
          <path stroke="#fffaf0" strokeWidth="9" d="M0 -246V225M-190 -58H190M-190 82H190" />
          <circle cx="86" cy="-124" r="40" fill="#ffaa60" className="km-rise" />
        </>
      )
    case 'splash':
      return (
        <g className="km-turn">
          {wheel(15, (i) => (
            <ellipse
              cy={-160 - (i % 3) * 33}
              rx={i % 4 ? 33 : 48}
              ry={i % 3 ? 69 : 90}
              fill={['#ffa887', '#bcd886', '#ffde99'][i % 3]}
            />
          ))}
          <circle r="172" fill="#ffd8c6" />
        </g>
      )
    case 'platter':
      return (
        <g className="km-sway">
          {times(3, (i) => (
            <rect
              key={i}
              x={-225 + 18 * i}
              y={-195 + 18 * i}
              width={450 - 36 * i}
              height={390 - 36 * i}
              rx="51"
              fill={i === 0 ? pale : 'none'}
              stroke={b}
              strokeOpacity=".45"
              strokeDasharray={i === 2 ? '6 8' : 'none'}
            />
          ))}
          <circle cx="-165" cy="135" r="13" fill={a} />
        </g>
      )
    case 'shutter':
      return (
        <>
          <path d="M-208 -144H208V209H-208Z" fill={pale} />
          <g className="km-rise">
            {times(9, (i) => (
              <path
                key={i}
                d="M0 0v-96h52v96a26 26 0 0 1 -52 0"
                transform={at(i * 52 - 234, -144)}
                fill={i % 2 ? '#fff7dd' : a}
              />
            ))}
          </g>
        </>
      )
    case 'chart':
      return (
        <>
          <circle r="230" fill={pale} />
          <g className="km-turn" stroke={b} fill="none">
            {wheel(32, (i) => (
              <path d={'M0 -244v' + (i % 4 ? 8 : 24)} />
            ))}
            <circle r="200" strokeDasharray="2 9" />
          </g>
          <g className="km-drift" stroke={a} strokeWidth="4" fill="none">
            {times(3, (i) => (
              <path key={i} transform={at(-300, 130 + i * 28)} d={'M0 0' + ' q20 -26 40 0t40 0'.repeat(8)} />
            ))}
          </g>
        </>
      )
    case 'dish':
      return (
        <>
          <circle r="232" fill="#fffdf4" stroke={pale} strokeWidth="20" />
          <circle r="173" fill={pale} />
          <g className="km-orbit" stroke={b} strokeWidth="5" opacity=".54">
            {wheel(48, (i) => (
              <path d="M0 -204v20" />
            ))}
          </g>
        </>
      )
    case 'tower':
      return (
        <g className="km-sway">
          <path
            fill={a}
            d={
              times(32, (i) => {
                const r = i % 2 ? 219 : 269
                return (i ? 'L' : 'M') + r * Math.sin(i * 0.19635) + ' ' + r * Math.cos(i * 0.19635)
              }).join('') + 'Z'
            }
          />
          <g transform="rotate(-17)" fill={b} opacity=".4">
            {[-1, 1].map((i) => (
              <g key={i} transform={at(140 * i, -106 * i)}>
                <ellipse rx="43" ry="31" cy="25" />
                {times(3, (n) => (
                  <ellipse key={n} cx={n * 32 - 32} cy={n === 1 ? -30 : -17} rx="12" ry="17" />
                ))}
              </g>
            ))}
          </g>
        </g>
      )
    case 'check':
      return (
        <g className="km-rise">
          {times(42, (i) => (
            <rect
              key={i}
              width="71"
              height="71"
              x={(i % 6) * 71 - 213}
              y={Math.floor(i / 6) * 71 - 250}
              fill={(i + Math.floor(i / 6)) % 2 ? pale : a}
              opacity=".68"
            />
          ))}
        </g>
      )
    case 'wheel':
      return (
        <g className="km-orbit">
          {wheel(8, (i) => (
            <>
              <path d="M0 -12L-88 -218 Q0 -254 88 -218Z" fill={i % 2 ? '#ffc886' : '#ffe3ac'} />
              <circle cy="-177" r="27" fill={a} />
            </>
          ))}
        </g>
      )
    case 'vintage':
      return (
        <g className="km-rise" fill={pale}>
          {wheel(10, (i) => (
            <ellipse rx="78" ry="191" cx={Math.sin(i) * 90} cy="-29" />
          ))}
          <circle
            r="222"
            fill="none"
            stroke={b}
            strokeWidth="4"
            strokeDasharray="928 109"
            className="km-turn"
          />
        </g>
      )
    case 'yarn':
      return (
        <g className="km-turn">
          {wheel(13, (i) => (
            <ellipse
              rx="137"
              ry="251"
              fill="none"
              stroke={i % 2 ? b : a}
              strokeWidth={i % 2 ? 1 : 4}
              opacity=".51"
            />
          ))}
          <path d="M-270 167Q-310 290 -134 205T270 114" stroke={b} strokeWidth="4" fill="none" />
        </g>
      )
    case 'sun':
      return (
        <g className="km-orbit">
          <circle r="200" fill="#ffce8a" />
          {wheel(24, (i) => (
            <rect x="-7" y="-265" width="14" height={i % 2 ? 44 : 62} rx="7" fill={a} />
          ))}
        </g>
      )
    case 'runway':
      return (
        <g className="km-sway">
          {times(13, (i) => (
            <path
              key={i}
              d="M-6 -209L-23 209H23L6 -209Z"
              fill={i % 2 ? pale : a}
              transform={'rotate(' + (i - 6) * 5.7 + ' 0 -235)'}
            />
          ))}
        </g>
      )
    case 'lace':
      return (
        <g className="km-turn">
          {wheel(18, (i) => (
            <circle r="39" cy="-211" stroke={b} strokeDasharray="5 3" fill={pale} />
          ))}
          <circle r="194" fill={pale} />
          <circle r="222" stroke={b} strokeDasharray="5 6" strokeWidth="3" fill="none" />
        </g>
      )
    case 'promenade':
      return (
        <g className="km-drift">
          {times(3, (i) => (
            <path
              key={i}
              d="M-89 191V-98a89 89 0 0 1 178 0V191Z"
              fill={i === 1 ? a : pale}
              transform={at((i - 1) * 193, 0)}
            />
          ))}
          <path d="M-296 207H296" stroke={b} strokeWidth="2" />
        </g>
      )
    case 'hive':
      return (
        <g className="km-turn">
          {wheel(6, (i) => (
            <path d="M-94 0l47 -81h94l47 81l-47 81h-94Z" transform={at(0, -175)} fill={i % 2 ? pale : a} />
          ))}
          <circle r="87" fill={pale} />
        </g>
      )
    case 'butcher':
      return (
        <g className="km-sway">
          {times(16, (i) => (
            <rect
              key={i}
              x={-222 + i * 26}
              y="-202"
              width="26"
              height="404"
              fill={i % 2 ? pale : '#fffbec'}
            />
          ))}
          <path d="M-222 -187H194M-222 187H194" stroke={a} strokeDasharray="9 4" strokeWidth="4" />
        </g>
      )
    case 'mirror':
      return (
        <g className="km-rise">
          <ellipse rx="190" ry="248" fill={pale} stroke={a} strokeWidth="9" />
          {times(20, (i) => (
            <circle
              r="13"
              key={i}
              cx={190 * Math.cos(i * 0.314159)}
              cy={248 * Math.sin(i * 0.314159)}
              stroke={a}
              fill={i % 2 ? '#fffdf9' : '#ffda67'}
            />
          ))}
        </g>
      )
    case 'bloom':
      return (
        <g className="km-orbit">
          {[1, 2].map((k) => (
            <g key={k} transform={k === 1 ? '' : 'rotate(20) scale(.74)'}>
              {wheel(9, (i) => (
                <ellipse rx={76} ry="150" fill={k === 1 ? pale : a} cy="-109" />
              ))}
            </g>
          ))}
        </g>
      )
    case 'axon':
    case 'parcel':
      return (
        <g className={w === 'axon' ? 'km-rise' : 'km-sway'}>
          {times(4, (i) => (
            <path
              key={i}
              d="M0 -123L240 0 0 123 -240 0Z"
              transform={at(0, 115 - 76 * i)}
              fill={i % 2 ? pale : a}
              stroke="#fff"
              strokeWidth="3"
              opacity=".83"
            />
          ))}
          {w === 'parcel' && <path d="M-119 -171L119 -52v228l-50 25v-230l-238 -117z" fill="#ffdd9d" />}
        </g>
      )
    case 'swatch':
      return (
        <g className="km-turn">
          {times(8, (i) => (
            <rect
              key={i}
              x="-58"
              width="116"
              y="-259"
              height="383"
              rx="13"
              stroke="#fff"
              fill={[b, pale, a, '#efd2ba'][i % 4]}
              transform={'rotate(' + (i * 14 - 49) + ' 0 109)'}
            />
          ))}
          <circle r="15" cy="94" fill="white" />
        </g>
      )
    case 'fold':
      return (
        <g className="km-drift">
          {times(5, (i) => (
            <path
              key={i}
              d="M0 -193L91 -231V193L0 231Z"
              fill={i % 2 ? a : pale}
              stroke="#fff"
              strokeWidth="4"
              transform={at(91 * i - 228, 0) + (i % 2 ? 'translate(91 0)scale(-1 1)' : '')}
            />
          ))}
        </g>
      )
    case 'rubber':
      return (
        <g className="km-sway">
          {times(4, (i) => (
            <path
              key={i}
              fill={i === 3 ? a : pale}
              d="M-219 0L0 -71L219 0V29L0 100L-219 29Z"
              transform={at(0, 128 - 92 * i)}
              stroke="#fff"
              strokeWidth="3"
            />
          ))}
        </g>
      )
    case 'roof':
      return (
        <>
          <path d="M-193 -46L0 -193 L193 -46V197H-193Z" fill={pale} />
          <path
            d="M-245 -42L0 -233 L245 -42"
            className="km-mast"
            stroke={a}
            fill="none"
            strokeWidth="24"
            strokeLinejoin="round"
          />
          <path d="M-251 197H251" stroke={b} strokeDasharray="5 7" />
        </>
      )
    case 'tickets':
      return (
        <>
          <circle r="223" fill={pale} />
          <g stroke={a} strokeWidth="2" fill="none" className="km-turn">
            {[96, 168, 224].map((rx) => (
              <ellipse key={rx} rx={rx} ry="224" />
            ))}
            <path d="M-223 0H223M-183 123H183M-183 -123H183" />
          </g>
          <path
            fill="none"
            stroke={b}
            strokeDasharray="7 8"
            strokeWidth="3"
            d="M-247 106C-287 -116 -50 -275 156 -189S201 139 -3 105S-138 -62 27 -96S274 -62 250 72"
            className="km-route"
          />
          <circle r="11" cx="-247" cy="106" fill={b} />
        </>
      )
    case 'keyhole':
      return (
        <g className="km-sway">
          <path d="M-68 41a150 150 0 1 1 136 0L138 228H-138Z" fill={pale} stroke={a} strokeWidth="8" />
        </g>
      )
    case 'dispatch':
    case 'street':
      return (
        <g className="km-drift">
          {times(10, (i) => (
            <rect
              key={i}
              width="60"
              x={i * 61 - 308}
              height={i % 3 ? 231 : 318}
              y={i % 3 ? -94 : -181}
              fill={i % 3 ? pale : a}
            />
          ))}
          <path
            d="M-322 170H322"
            stroke={b}
            strokeDasharray={w === 'street' ? '42 20' : '4 9'}
            className="km-route"
            strokeWidth="5"
          />
        </g>
      )
    case 'garden':
      return (
        <>
          <circle r="112" cx="101" cy="-114" fill={a} />
          <g className="km-sway">
            {times(3, (i) => (
              <circle
                r="132"
                key={i}
                cx={(i - 1) * 140}
                cy={i === 1 ? 120 : 74}
                fill={['#d1eebe', '#9fdba1', '#acd888'][i]}
              />
            ))}
          </g>
        </>
      )
    case 'passage':
      return (
        <g className="km-rise">
          {times(5, (i) => (
            <rect
              x={-212 + i * 29}
              y={-242 + i * 30}
              key={i}
              width={424 - i * 58}
              height={469 - i * 60}
              rx="42"
              fill={i % 2 ? pale : '#fff'}
              stroke={a}
              strokeWidth="3"
            />
          ))}
        </g>
      )
    case 'pulse':
      return (
        <>
          <circle r="216" fill={pale} />
          <path
            className="km-route"
            fill="none"
            d="M-343 0H-257L-221 -83L-183 159L-152 0H95L141 -154L201 110L231 0H343"
            stroke={a}
            strokeWidth="9"
            strokeLinejoin="round"
            strokeDasharray="1400 85"
          />
        </>
      )
  }
}
export function Backdrop({ world }) {
  return (
    <svg viewBox="-300 -300 600 600" aria-hidden="true" className="km-art" fill="none">
      <Art world={world} />
    </svg>
  )
}
