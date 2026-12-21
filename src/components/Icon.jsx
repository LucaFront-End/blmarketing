import React from 'react'

const drawings = {
  book: (
    <path d="M12 6C9 4 5.5 4 2.5 5v14c3-1 6.5-1 9.5 1 3-2 6.5-2 9.5-1V5C18.5 4 15 4 12 6Zm0 0v14" />
  ),
  toolbox: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
      <path d="M17.5 3v7M14 6.5h7" />
    </>
  ),
  schedule: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="4" />
      <path d="M7.5 3v4m9-4v4M3 10h18m-13 5 2.5 2.5 5-5" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="5" width="13" height="14" rx="3" />
      <path d="m15 10 5-3q2-1 2 1v8q0 2-2 1l-5-3z" />
    </>
  ),
  target: (
    <>
      <path d="M20.7 10.3a9 9 0 1 1-7-7M16.5 12a4.5 4.5 0 1 1-4.5-4.5M12 12l5-5V4l3-2v3h3l-3 2h-3" />
    </>
  ),
  meeting: (
    <>
      <path d="M16 15.8A9 9 0 0 1 9 17l-5 2 1-4a7 7 0 0 1-2-5c0-4 3.7-7 8.4-7 4.8 0 8.6 3 8.6 7a7 7 0 0 1-4 5.8Z" />
      <path d="M12 19a7 7 0 0 0 5 .7l4 1.3-1-3a5.5 5.5 0 0 0 1.8-5M8 10h.1m3.3 0h.1m3.3 0h.1" />
    </>
  ),
  report: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 16v-3.5m4 3.5V8m4 8v-6" />
    </>
  ),
  menu: (
    <>
      <path d="M3 8h18M3 16h18" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6L6 18" />
    </>
  ),
  world: (
    <>
      <circle cx="12" cy="12" r="9.4" />
      <ellipse cx="12" cy="12" rx="4.5" ry="9.4" />
      <path d="M2.6 12h18.8" />
    </>
  ),
  chat: (
    <>
      <path d="M21 11.4c0 5.3-4.2 9-9.4 9a10 10 0 0 1-4.1-.89L3 21l1.2-4.5a9 9 0 0 1-1.6-5C2.6 6.24 6.82 3 12 3c5.08 0 9 3.46 9 8.4Z" />
      <path d="M8.2 11.9h.1m3.6 0h.1m3.6 0h.1" strokeWidth="2.4" />
    </>
  ),
  mouse: (
    <>
      <rect x="5" y="1.6" width="14" height="20.8" rx="7" />
      <path className="tick" d="M12 7v3" />
    </>
  ),
  drag: (
    <>
      <path d="M7 12v-1.6a1.6 1.6 0 0 1 3.2 0V4.7a1.65 1.65 0 0 1 3.3 0v5.7a1.55 1.55 0 0 1 3.1 0V12a1.55 1.55 0 1 1 3.1 0v3.6a6.5 6.5 0 0 1-6.6 6.1h-1.7c-2.2 0-3.7-1.6-5-3.2l-3.2-4.2a1.6 1.6 0 0 1 2.3-2.2L8.9 15" />
    </>
  ),
  silent: <path d="M3 9h4l5-4v14l-5-4H3zM16.5 9.5l5 5m0-5-5 5" />,
  speaker: <path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m2.8-9a8 8 0 0 1 0 12" />,
  sound: (
    <>
      <path d="M3 10v4M7.5 6.5v11M12 3v18M16.5 7v10M21 10v4" />
    </>
  ),
  plus: (
    <>
      <path d="M4 12h16M12 4v16" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="4" />
      <path d="m3.4 6.6 6.8 5.1a3 3 0 0 0 3.6 0l6.8-5.1" />
    </>
  ),
  play: (
    <>
      <path
        fill="currentColor"
        stroke="none"
        d="M6 4.7Q6 2.6 7.9 3.6L20 10.7q2.3 1.3 0 2.6L7.9 20.4Q6 21.4 6 19.3Z"
      />
    </>
  ),
  pause: (
    <>
      <path d="M8 5v14m8-14v14" strokeWidth="4" />
    </>
  ),
  wa: (
    <>
      <path d="M20.8 11.7a8.8 8.8 0 0 1-13 7.8L3 21l1.45-4.64A8.8 8.8 0 1 1 20.8 11.7Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M9.2 7c-.32-.6-1.45-.42-1.8 0-2.07 2.35.22 5.69 2.17 7.58 2.66 2.55 6.87 3.72 7.57.33.19-.89-.28-.95-2.28-1.93-.7-.32-1 .35-1.42.84-.34.38-.44.5-1.1.14-1.76-.94-2.52-2.24-2.72-2.6-.22-.4.12-.69.52-1.21.51-.62.1-.96-.94-3.15Z"
      />
    </>
  ),
  orbit: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M4.8 11c-5 5-4.2 7-.8 7 6.9 0 20.5-9.3 18-11.8-1-1-2.1-.9-4.6 0" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="2.5" />
      <path d="M4 15V5a2 2 0 0 1 2-2h9" />
    </>
  ),
}

export function Icon({ name }) {
  return (
    <svg
      className={'ico ' + name}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  )
}
