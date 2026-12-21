// Keep the gradient, light and clouds in the full-bleed viewport. Only
// foreground objects move far enough to leave the screen during a turn.
const planes = [
  [
    'sky',
    '.cosmos .ice-moon,.cosmos .amber-planet,.cosmos .pathway,.jl-planet,.jl-orbit,.pf-sun,.sig-sun,.wf-pointer,.bf-dock',
  ],
  [
    'image',
    [
      '.field-visuals,.field-scene,.jl-fan,.jl-lift,.jl-streams,.jl-demo,.jl-system>a,.jl-art>:not(.jl-pilot)',
      '.gl-window,.bk-tea,.bk-sushi,.bk-salon,.bk-places,.sp-contact>.sp-composer',
      '.sf-tile,.sf-post,.cin-sprockets,.cin-movie,.cin-take,.wf-frame',
      '.ag-plate,.ag-brands,.ag-half img,.cf-place,.cf-track,.cf-alcove,.cf-sample,.cf-cal',
      '.pf-object,.pf-editor,.pf-screen,.pf-print,.sig-rider,.sig-print,.sig-envelope,.sig-glider',
      '.workstage,.sculpture,.lab .examples,.reviews .review-book,.reviews .mail-orbit,.plans .catalog,.fan',
    ].join(','),
  ],
  [
    'type',
    [
      '#portada .line,#portada .eyebrow,#portada .lead,#portada .actions,#portada .footline,.atlas',
      '.field-copy,.field-controls,.jl-team h1,.jl-focus,.jl-lead,.jl-low,.jl-notes,.jl-deck-title,.jl-pick,.jl-services>.jl-cta,.jl-info>*',
      '.gl-copy,.gl-explore,.gl-tray,.bk-stage .bk-meta,.bk-stage .bk-text>p,.bk-stage .bk-links',
      '.sp-contact>.sp-pin,.sf-begin,.sf-question,.sf-reply,.cin-scene,.wf-result',
      '.ag-words,.ag-num,.ag-final,.cf-bill,.cf-editorial,.cf-log,.pf-answer,.pf-subs,.pf-query,.sig-enter,.sig-annotation,.sig-write',
      '.workintro,.chaptertop,.brief,.headline2,.questions h2,.agency h2,.outro,.bodycopy',
      'h1,h2,h3,.bf-group,.bf-intro,.bf-return,.bf-legal,.sp-actions',
    ].join(','),
  ],
]
const selector = planes.map(([, match]) => match).join(',')

function visible(node, root) {
  const rect = node.getBoundingClientRect()
  if (
    rect.width < 1 ||
    rect.height < 1 ||
    rect.bottom <= 0 ||
    rect.top >= innerHeight ||
    rect.right <= 0 ||
    rect.left >= innerWidth
  )
    return false
  for (let el = node; el && el !== root; el = el.parentElement) {
    const style = getComputedStyle(el)
    if (style.visibility === 'hidden' || +style.opacity < 0.015 || style.display === 'none') return false
  }
  return true
}

export function foreground(root) {
  const groups = []
  if (!root) return groups
  for (const node of root.querySelectorAll(selector)) {
    if (groups.length >= 23) break
    if (node.closest('header.bl-nav,dialog,.studio-dock,.pp-space,[hidden],.directed .leg:not(.present)'))
      continue
    if (groups.some((entry) => entry.node.contains(node)) || !visible(node, root)) continue
    const [kind] = planes.find(([, match]) => node.matches(match))
    groups.push({ node, kind })
  }
  return groups
}

// Unique names tell the browser that the outgoing heading and incoming
// heading are different objects. In particular they must never morph.
export function captureLayers() {
  const sheet = document.createElement('style')
  document.head.append(sheet)
  const marks = []
  function capture(incoming) {
    const side = incoming ? 'new' : 'old'
    const rules = []
    const groups = foreground(document.getElementById('root'))
    for (const { node, kind } of groups) {
      const name = 'flight-' + side + '-' + marks.length
      marks.push([node, node.style.viewTransitionName])
      node.style.viewTransitionName = name
      const depth = kind === 'sky' ? 2 : kind === 'image' ? 4 : 6
      rules.push('html[data-sailing]::view-transition-group(' + name + '){z-index:' + depth + '}')
      rules.push(
        'html[data-sailing]::view-transition-' +
          side +
          '(' +
          name +
          '){' +
          'animation: bl-' +
          kind +
          ' var(--cross-time) linear ' +
          (incoming ? 'reverse' : 'normal') +
          ' both;' +
          '--heading:' +
          (incoming ? -1 : 1) +
          ';}',
      )
    }
    sheet.append(document.createTextNode(rules.join('\n')))
  }
  function remove() {
    sheet.remove()
    for (const [el, prior] of marks) if (el.isConnected) el.style.viewTransitionName = prior || ''
  }
  return { capture, remove }
}
