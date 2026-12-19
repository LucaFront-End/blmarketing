import React, { createContext, useContext, useEffect, useRef, useState } from 'react'

const Selection = createContext(null)

export function Switcher({ as: Tag = 'section', initial, children, ...props }) {
  const [active, select] = useState(initial)
  const group = useRef(null)
  // Following the scroll position must never simulate a click or play a tone.
  useEffect(() => {
    const el = group.current
    const follow = (event) => select(event.detail)
    el.addEventListener('bl-follow', follow)
    return () => el.removeEventListener('bl-follow', follow)
  }, [])
  useEffect(() => {
    document.dispatchEvent(new Event('bl-layout'))
  }, [active])
  return (
    <Selection.Provider value={{ active, select }}>
      <Tag ref={group} data-group="" {...props}>
        {children}
      </Tag>
    </Selection.Provider>
  )
}

export function SwitchButton(props) {
  const { active, select } = useContext(Selection)
  function choose(e) {
    select(props['data-switch'])
    const buttons = e.currentTarget.closest('[data-group]').querySelectorAll('[data-switch]')
    e.currentTarget.dispatchEvent(
      new CustomEvent('bl-select', { bubbles: true, detail: [...buttons].indexOf(e.currentTarget) }),
    )
  }
  function handleKey(e) {
    const direction = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!direction) return
    e.preventDefault()
    const buttons = [...e.currentTarget.closest('[data-group]').querySelectorAll('[data-switch]')]
    const next = buttons[(buttons.indexOf(e.currentTarget) + direction + buttons.length) % buttons.length]
    next.focus()
    next.click()
  }
  return (
    <button
      type="button"
      {...props}
      aria-pressed={active === props['data-switch']}
      onClick={choose}
      onKeyDown={handleKey}
    />
  )
}

export function Panel({ as: Tag = 'div', ...props }) {
  const { active } = useContext(Selection)
  return <Tag {...props} hidden={active !== props.id} />
}
