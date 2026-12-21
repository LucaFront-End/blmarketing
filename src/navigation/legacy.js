// A short-lived, inert copy of the departing viewport for browsers without
// View Transitions. Shadow DOM keeps local IDs and SVG references intact
// without making them available to the next page's selectors or anchors.
import { foreground } from './layers.js'
let styles
function sceneStyles() {
  if (styles) return styles
  const rules = []
  for (const sheet of document.styleSheets) {
    if (sheet.disabled) continue
    try {
      for (const rule of sheet.cssRules) rules.push(rule.cssText)
    } catch {
      // Foreign stylesheets cannot be read. BL's own CSS is same-origin.
    }
  }
  rules.push(
    '*,*::before,*::after{animation:none!important;transition:none!important;pointer-events:none!important}',
  )
  styles = rules.join('\n')
  return styles
}

function stills(source, clone) {
  const media = source.querySelectorAll('video,canvas')
  clone.querySelectorAll('video,canvas').forEach((copy, index) => {
    const original = media[index]
    const video = original.localName === 'video'
    if (video) {
      copy.removeAttribute('autoplay')
      copy.removeAttribute('src')
      copy.replaceChildren()
      if (original.readyState < 2) return
    }
    const rect = original.getBoundingClientRect()
    if (!rect.width || !rect.height || rect.bottom <= 0 || rect.top >= innerHeight) return
    try {
      const frame = video ? document.createElement('canvas') : copy
      if (video) {
        const scale = Math.min(1, 720 / Math.max(original.videoWidth, original.videoHeight))
        frame.width = original.videoWidth * scale
        frame.height = original.videoHeight * scale
      }
      frame.getContext('2d').drawImage(original, 0, 0, frame.width, frame.height)
      if (video) copy.poster = frame.toDataURL('image/jpeg', 0.88)
    } catch {
      // Retain the original poster if the frame is unavailable.
    }
  })
}

export function freezeDeparture(arriving = false) {
  const source = document.getElementById('root')
  const top = window.scrollY
  const host = document.createElement('div')
  host.className = arriving ? 'bl-arrival' : 'bl-departure'
  host.inert = true
  host.setAttribute('aria-hidden', 'true')
  host.style.cssText =
    'position:fixed;inset:0;overflow:hidden;contain:paint;z-index:48;pointer-events:none;background:var(--paper)'
  if (arriving) host.style.zIndex = '47'
  const shadow = host.attachShadow({ mode: 'closed' })
  const style = document.createElement('style')
  style.textContent = sceneStyles()
  // Keep the scroller separate from the paint container so fixed home
  // chapters stay viewport-relative while sticky sections retain scrollY.
  const scroll = document.createElement('div')
  scroll.className = document.documentElement.className
  scroll.lang = document.documentElement.lang
  scroll.style.cssText =
    document.documentElement.style.cssText +
    ';position:absolute;inset:0;overflow:hidden;overflow-anchor:none;scroll-behavior:auto'
  const clone = source.cloneNode(true)
  stills(source, clone)
  clone
    .querySelectorAll(
      'header.bl-nav,.skip,.atlas,#transport,dialog,iframe,script,.astro,.pp-poster,.studio-still,.bf-dock img,#traveler,.studio-ship',
    )
    .forEach((node) => node.remove())
  scroll.append(clone)
  shadow.append(style, scroll)
  return {
    attach() {
      document.body.append(host)
      scroll.scrollTop = top
      // The host always fills the viewport. Move its foreground objects
      // separately without changing any layout or sticky measurements.
      const html = document.documentElement
      const duration = parseFloat(html.style.getPropertyValue('--cross-time'))
      const dir = (html.dataset.bearing === 'back' ? -1 : 1) * (arriving ? -1 : 1)
      const drift = parseFloat(getComputedStyle(html).getPropertyValue('--drift')) || 1
      for (const { node, kind } of foreground(clone)) {
        if (!node.animate) continue
        const css = getComputedStyle(node)
        const start = css.transform === 'none' ? '' : css.transform
        const distance = (kind === 'type' ? 104 : kind === 'image' ? 92 : 32) * dir * drift
        const step = (offset, portion, opacity, easing) => ({
          offset,
          transform: 'translateX(' + -distance * portion + 'vw) ' + start,
          opacity: opacity * Number(css.opacity),
          easing,
        })
        const frames = [
          step(0, 0, 1, 'cubic-bezier(.46,0,.77,.51)'),
          step(0.49, 0.5, drift < 1 ? 0 : 0.94, 'cubic-bezier(.24,.57,.53,1)'),
          step(0.94, 1, 0, 'linear'),
          step(1, 1, 0, 'linear'),
        ]
        node.animate(frames, { duration, fill: 'both', direction: arriving ? 'reverse' : 'normal' })
      }
    },
    remove() {
      host.remove()
    },
  }
}
