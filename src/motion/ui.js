// Every visit owns its DOM listeners, media and frame loops.
export function mountHomeUI(en = document.documentElement.lang === 'en') {
  const controller = new AbortController()
  const { signal } = controller
  const on = (target, type, handler, options) =>
    target.addEventListener(type, handler, { ...options, signal })
  const root = document.getElementById('root')
  const $ = (s) => root.querySelector(s),
    $$ = (s) => [...root.querySelectorAll(s)]
  const model = $('.sculpture')
  const header = $('header')
  const prefers = matchMedia('(prefers-reduced-motion: reduce)')
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
  const hero = $('.intro'),
    sky = $('.sky'),
    main = $('.pilot'),
    planet = $('.planet'),
    scene = $('.galaxy')
  const stack = $$('.service')
  const services = $$('.point')
  let layoutFrame = 0,
    underSky = true,
    hShift = 0
  function updatePage() {
    layoutFrame = 0
    if (signal.aborted) return
    const y = window.scrollY,
      H = innerHeight
    if (document.documentElement.classList.contains('directed')) {
      header.style.setProperty('--read', clamp(y / Math.max(1, document.documentElement.scrollHeight - H)))
      underSky = y < H
      hShift = 0
      if (underSky) startSky()
      return
    }
    const end = hero.offsetHeight
    const scrollable = document.documentElement.scrollHeight - H
    const outro = $('.outro'),
      footy = $('#contacto').getBoundingClientRect().top
    outro.style.setProperty('--rise', clamp(footy / H) * 64 + 'px')
    const pos = services.map((p) => p.getBoundingClientRect().top)
    header.classList.toggle('fixed', y > 24)
    header.style.setProperty('--read', clamp(y / Math.max(1, scrollable)))
    underSky = y < end + 10
    hShift = prefers.matches ? 0 : clamp(y / end)
    sky.style.setProperty('--par', hShift * end * 0.32 + 'px')
    main.style.setProperty('--shift', hShift * end * 0.18 + 'px')
    stack.forEach((s, i) => {
      const sticky = !document.documentElement.classList.contains('flight-calm') && H > 698
      const k = clamp((pos[i] - H * 0.12) / (H * 0.87))
      const scale = i === stack.length - 1 ? 1 : 1 - clamp((H - pos[i + 1]) / (0.87 * H)) * 0.046
      s.style.setProperty('--scale', sticky ? scale : 1)
      const posY = clamp((H - pos[i]) / H, 0, 1.6)
      s.style.setProperty('--lift', !prefers.matches ? 14 * k + '%' : '0%')
      s.style.setProperty('--ang', (posY - 1) * 19 + 'deg')
      s.style.setProperty('--bx', -85 * (1 - posY) + '%')
      s.style.setProperty('--by', 165 * (1 - posY) + '%')
    })
    if (underSky) startSky()
  }
  function repaint() {
    if (!layoutFrame && !signal.aborted) layoutFrame = requestAnimationFrame(updatePage)
  }
  on(window, 'scroll', repaint, { passive: true })
  on(window, 'resize', repaint)
  on(prefers, 'change', repaint)
  on(document, 'flight-mode', repaint)
  const resize = new ResizeObserver(repaint)
  resize.observe(document.body)
  let boost = -10,
    dx = 0,
    dy = 0,
    tx = 0,
    ty = 0,
    t0 = 0,
    now = 0,
    animation = 0
  const bodies = [$$('.sun'), $$('.pearl')]
  function setPosition(couple, t) {
    const depth = Math.sin(t),
      x = 50 + 49.9 * Math.cos(t),
      y = 50 + 49.9 * depth
    const item = couple[+(depth >= 0)]
    item.style.visibility = 'visible'
    couple[+(depth < 0)].style.visibility = 'hidden'
    item.style.left = x + '%'
    item.style.top = y + '%'
    item.style.transform = 'translate(-50%,-50%) scale(' + (1 + 0.28 * depth) + ') rotate(24deg)'
  }
  function fly(ms) {
    animation = 0
    if (!underSky || document.hidden || $('dialog[open]')) return
    const calm = prefers.matches
    const dt = clamp((ms - t0) / 1000, 0, 0.06)
    t0 = ms
    if (!calm) now += dt
    const v = 1 - Math.exp(-5 * dt)
    dx = calm ? 0 : dx + (tx - dx) * v
    dy = calm ? 0 : dy + (ty - dy) * v
    main.style.setProperty('--x', dx * 17 + 'px')
    main.style.setProperty('--y', dy * 13 + 'px')
    planet.style.setProperty('--px', dx * -20 + 'px')
    planet.style.setProperty('--py', dy * -21 + 'px')
    const turn = calm
      ? 0
      : now * 0.105 + hShift * 2.6 + Math.PI * (1 - Math.cos(Math.PI * clamp((now - boost) / 1.88)))
    setPosition(bodies[0], 2.8 - turn)
    setPosition(bodies[1], -0.18 - turn)
    if (!calm) startSky()
  }
  function startSky() {
    if (!signal.aborted && !animation) animation = requestAnimationFrame(fly)
  }
  on(
    hero,
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || prefers.matches) return
      tx = (e.clientX / innerWidth - 0.5) * 2
      ty = (e.clientY / innerHeight - 0.5) * 2
    },
    { passive: true },
  )
  on(hero, 'pointerleave', () => {
    tx = ty = 0
  })
  on(document, 'visibilitychange', startSky)
  updatePage()
  on(document, 'bl-layout', repaint)
  on(document, 'bl-select', (e) => tone(440 + e.detail * 110, 0.19, 0, 0.022))
  const contact = $('#contact')
  const contactLink = $('#contact .btn'),
    original = contactLink.href
  const copied = $('#copied')
  const copy = $('#copy')
  for (const trigger of $$('[data-contact]')) {
    on(trigger, 'click', (e) => {
      e.preventDefault()
      const topic = trigger.dataset.topic
      let msg = en
        ? "Hi BL! I'd like to talk about " + topic + '. Can we schedule a call?'
        : '¡Hola, BL! Me interesa el servicio de ' + topic + '. ¿Coordinamos una charla?'
      contactLink.href = topic ? original.split('?')[0] + '?text=' + encodeURIComponent(msg) : original
      if (copied) copied.textContent = ''
      contact.showModal()
    })
  }
  const dialogs = $$('dialog')
  for (const d of dialogs) {
    on(d, 'close', startSky)
    const close = d.querySelector('[data-close]')
    if (close) on(close, 'click', () => d.close())
    on(d, 'click', (e) => {
      if (e.target === d) d.close()
    })
  }
  if (copy && copied) {
    on(copy, 'click', async () => {
      const email = $('.email a')
      try {
        await navigator.clipboard.writeText(email.textContent)
        if (signal.aborted) return
        copied.textContent = en ? 'Email copied' : 'Correo copiado'
      } catch {
        if (signal.aborted) return
        getSelection().selectAllChildren(email)
        copied.textContent = en ? 'Copy selected email' : 'Copiá el correo seleccionado'
      }
    })
  }
  let audio,
    enabled = false
  const sound = $('#audio'),
    music = $('#music')
  function tone(hz, duration = 0.28, delay = 0, volume = 0.04) {
    if (!audio || !enabled) return
    let at = audio.currentTime + delay,
      g = audio.createGain(),
      osc = audio.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = hz
    g.gain.setValueAtTime(0.0001, at)
    g.gain.exponentialRampToValueAtTime(volume, at + 0.017)
    g.gain.exponentialRampToValueAtTime(0.0001, at + duration)
    osc.connect(g).connect(audio.destination)
    osc.start(at)
    osc.stop(at + duration + 0.01)
  }
  function ring() {
    model.classList.remove('ring')
    void model.offsetWidth
    model.classList.add('ring')
    ;[0, 0.105, 0.21, 0.315].forEach((a, i) => {
      tone(i % 2 ? 1174 : 987, 0.33, a, 0.044)
      tone(i % 2 ? 1568 : 1318, 0.29, a, 0.018)
    })
  }
  on(model, 'ring', ring)
  function toggleSound() {
    if (!audio) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return
      audio = new AC()
    }
    if (audio.state === 'suspended') audio.resume()
    enabled = !enabled
    ;[sound, music].forEach((a) => a.setAttribute('aria-pressed', enabled))
    sound.querySelector('b').textContent = enabled ? 'On' : 'Off'
    if (enabled) {
      tone(440)
      tone(659, 0.4, 0.12)
      tone(880, 0.65, 0.24)
    }
  }
  on(sound, 'click', toggleSound)
  on(music, 'click', toggleSound)
  const show = $('#show'),
    movie = $('.movie'),
    slides = $$('.slide'),
    toggle = $('#toggleMovie'),
    seek = $('#seek')
  let playing = false,
    elapsed = 0,
    last = 0,
    frame = 0,
    beat = -1,
    shot = -1
  function draw() {
    const j = [2, 5.5, 9, 12.5, 16].filter((x) => elapsed >= x).length
    if (j !== shot) {
      slides.forEach((s, i) => s.classList.toggle('active', i === j))
      shot = j
    }
    const s = Math.floor(elapsed * 4)
    if (playing && beat !== s && elapsed < 18) {
      const notes = [
        293.66, 440, 587.33, 659.25, 493.88, 440, 369.99, 440, 261.63, 392, 523.25, 659.25, 587.33, 392,
        329.63, 392,
      ]
      tone(notes[s % 16], 0.45, 0, 0.045)
      if (s % 4 === 0) tone(notes[s % 16] / 4, 0.78, 0, 0.08)
      beat = s
    }
    seek.value = elapsed
    $('#timer').textContent = '00:' + String(Math.floor(elapsed)).padStart(2, '0') + ' / 00:18'
  }
  function update(now) {
    if (!playing) return
    elapsed = Math.min(18, elapsed + (now - last) / 1000)
    last = now
    draw()
    if (elapsed >= 18) setPlaying(false)
    else frame = requestAnimationFrame(update)
  }
  function setPlaying(go) {
    cancelAnimationFrame(frame)
    playing = go
    if (go && elapsed >= 18) elapsed = 0
    movie.classList.toggle('paused', !go)
    toggle.setAttribute('aria-label', go ? (en ? 'Pause' : 'Pausar') : en ? 'Play' : 'Reproducir')
    draw()
    if (go) {
      last = performance.now()
      frame = requestAnimationFrame(update)
    }
  }
  on($('[data-reel]'), 'click', () => {
    show.querySelectorAll('img').forEach((img) => (img.loading = 'eager'))
    show.showModal()
    elapsed = 0
    shot = -1
    beat = -1
    setPlaying(!prefers.matches)
  })
  on(show, 'close', () => setPlaying(false))
  on(toggle, 'click', () => setPlaying(!playing))
  on(seek, 'input', () => {
    elapsed = +seek.value
    last = performance.now()
    draw()
  })
  on(document, 'visibilitychange', () => {
    if (document.hidden && playing) setPlaying(false)
  })
  on(show, 'keydown', (e) => {
    if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
      e.preventDefault()
      setPlaying(!playing)
    }
  })
  function useTurntable() {
    const canvas = $('#model'),
      poster = $('.fallback')
    canvas.tabIndex = 0
    let start = 0,
      current = 0,
      original = 0,
      dragging = false,
      changed = false,
      id = 0
    const views = [poster],
      urls = [poster.src]
    function warm() {
      if (views.length > 1) return
      for (let i = 1; i < 24; i++) {
        const img = new Image()
        img.src = '/assets/rotary/' + i + '.webp'
        views.push(img)
        urls.push(img.src)
      }
    }
    function set(heading) {
      current = heading
      const i = ((Math.round(current) % 24) + 24) % 24
      const put = () => {
        if (i === ((Math.round(current) % 24) + 24) % 24) poster.src = urls[i]
      }
      if (views[i].complete) put()
      else views[i].onload = put
    }
    function reset() {
      const destination = Math.round(current / 24) * 24
      cancelAnimationFrame(id)
      if (prefers.matches) return set(destination)
      const tick = () => {
        const d = destination - current
        if (Math.abs(d) < 0.42) {
          set(destination)
          return
        }
        set(current + d * 0.2)
        id = requestAnimationFrame(tick)
      }
      tick()
    }
    on(canvas, 'pointerdown', (e) => {
      warm()
      cancelAnimationFrame(id)
      start = e.clientX
      original = current
      dragging = true
      changed = false
      canvas.setPointerCapture(e.pointerId)
    })
    on(canvas, 'pointermove', (e) => {
      if (!dragging) return
      if (Math.abs(e.clientX - start) > 4) changed = true
      set(original + ((e.clientX - start) * 24) / canvas.clientWidth)
    })
    const end = (e) => {
      if (!dragging) return
      dragging = false
      if (!changed && e.type === 'pointerup') ring()
      reset()
    }
    on(canvas, 'pointerup', end)
    on(canvas, 'pointercancel', end)
    on(canvas, 'blur', reset)
    on(canvas, 'keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'Enter', ' '].includes(e.key)) return
      e.preventDefault()
      if (e.key === 'Enter' || e.key === ' ') ring()
      else {
        warm()
        set(e.key === 'Home' ? 0 : current + (e.key === 'ArrowLeft' ? -1 : 1))
      }
    })
    return () => {
      cancelAnimationFrame(id)
      for (const img of views) img.onload = null
      poster.src = urls[0]
      model.classList.remove('flat')
    }
  }

  // The radius is projected onto the two arcs, so a planet passes behind the pilot
  // for half a revolution. One click briefly accelerates the complete orbit.
  const bursts = new Map()
  on(main, 'click', () => {
    tone(392, 0.34)
    tone(523.25, 0.35, 0.09)
    tone(784, 0.76, 0.18)
    if (prefers.matches || now - boost < 1.95) return
    boost = now
    const ns = 'http://www.w3.org/2000/svg',
      cloud = document.createElementNS(ns, 'svg')
    cloud.setAttribute('viewBox', '0 0 100 100')
    cloud.setAttribute('aria-hidden', 'true')
    cloud.classList.add('orbitalfx')
    scene.append(cloud)
    for (let n = 0; n < 24; n++) {
      const c = document.createElementNS(ns, 'circle'),
        a = (Math.PI * 2 * n) / 24 + ((0.026 * n) % 1)
      const speed = 0.68 + Math.random() * 0.32,
        duration = 970 + Math.random() * 620
      c.setAttribute('cx', '50')
      c.setAttribute('cy', '50')
      c.setAttribute('r', 0.24 + Math.random() * 0.6)
      c.setAttribute('fill', ['white', '#FF9347', '#83F9D5', 'white'][n % 4])
      cloud.append(c)
      const keyframes = Array.from({ length: 32 }, (_, j) => {
        const t = j / 31,
          phi = a + 1.9 * t,
          d = (18 + 29 * (1 - (1 - t) ** 3)) * speed
        return {
          transform:
            'translate(' +
            d * Math.cos(phi) +
            'px,' +
            (d * Math.sin(phi) + 9 * t * t) +
            'px) scale(' +
            (1 - t * 0.76) +
            ')',
          opacity: Math.min(1, t * 8, (1 - t) * 2),
        }
      })
      c.animate(keyframes, { duration, fill: 'both' })
    }
    const timer = setTimeout(() => {
      cloud.remove()
      bursts.delete(timer)
    }, 1710)
    bursts.set(timer, cloud)
  })
  const entrances = new IntersectionObserver(
    (entries) => {
      if (signal.aborted) return
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add('overview-in')
          entrances.unobserve(e.target)
        }
    },
    { threshold: 0.09 },
  )
  for (const el of $$(
    '.agency h2,.agency .bodycopy,.services .headline2,.workintro,.chaptertop,.questions h2,.flow dl',
  ))
    entrances.observe(el)
  // The interactive phone is only needed outside the main flight. A late
  // import must never attach the previous visit's controller to the next one.
  let phoneFrame = 0,
    requested = false,
    stopPhone
  function fallback() {
    if (signal.aborted) return
    model.classList.add('flat')
    stopPhone = useTurntable()
  }
  function loadPhone() {
    cancelAnimationFrame(phoneFrame)
    phoneFrame = 0
    if (signal.aborted || requested || document.documentElement.classList.contains('directed')) return
    requested = true
    if (!window.WebGL2RenderingContext) return fallback()
    import('../phone.js')
      .then(({ mountPhone }) => {
        if (!signal.aborted) stopPhone = mountPhone(model, fallback)
      })
      .catch(fallback)
  }
  on(document, 'flight-mode', () => {
    if (!requested && !phoneFrame && document.documentElement.classList.contains('flight-calm'))
      phoneFrame = requestAnimationFrame(loadPhone)
  })
  const watch = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        watch.disconnect()
        loadPhone()
      }
    },
    { rootMargin: '1250px' },
  )
  watch.observe(model)

  on(document, 'flight-contact', (ev) => {
    const id = ev.detail
    if (id === 1) {
      tone(1360, 0.08, 0, 0.025)
      tone(680, 0.085, 0.08, 0.021)
    }
    if (id === 2) {
      tone(523, 0.23)
      tone(659, 0.24, 0.11)
      tone(784, 0.34, 0.2)
    }
    if (id === 3) {
      tone(784, 0.18)
      tone(1046, 0.4, 0.16)
    }
    if (id === 9) ring()
  })

  return () => {
    if (signal.aborted) return
    controller.abort()
    resize.disconnect()
    entrances.disconnect()
    watch.disconnect()
    cancelAnimationFrame(layoutFrame)
    cancelAnimationFrame(animation)
    cancelAnimationFrame(frame)
    cancelAnimationFrame(phoneFrame)
    stopPhone?.()
    for (const [timer, cloud] of bursts) {
      clearTimeout(timer)
      cloud.getAnimations?.({ subtree: true }).forEach((effect) => effect.cancel())
      cloud.remove()
    }
    bursts.clear()
    for (const dialog of dialogs) if (dialog.open) dialog.close()
    if (audio && audio.state !== 'closed') audio.close().catch(() => {})
  }
}
