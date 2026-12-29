// Protocolo Sombra — optional blank-home artwork for FORM.
// Active only while FORM is in night (dark) mode with the iris-purple hue. Registers nothing on its own:
// createSombra(R, form) returns the `conversation.hero.frame` layer component that main.js registers.
function createSombra(R, form) {
  const h = R.createElement
  const { useCallback, useEffect, useRef, useState } = R

  // ---- Reference artwork text (kept verbatim from the reference video) ----
  const HEADER = 'INFORMATION IS POWER'
  const GLITCH = 'rm@7v0:;#=\\/<>_+*'
  const BOOT = 'Iniciando Protocolo Sombra v2.3'
  const ERROR_1 = 'Error al iniciar Protocolo Sombra v2.3'
  const ERROR_2 = 'E52413'
  const BOOT_MS = 20000
  const ERROR_MS = 4000
  const TICK_MS = 450

  // The purple core stays intact. Only the entrance splits into cyan and hot red.
  const INK = '#a855f7'
  const INK_BRIGHT = '#d18bff'
  const CYAN = '#00edff'
  const ROSE = '#ff205c'
  // Ink-density glyph classes for brightness levels 1..15 (the video scatters random glyphs of similar weight).
  const GLYPHS = [".`,'", ':;', 'il!', '~^', '+=', '?\\]', 'xz', 'nur', 'UJL', 'XO0', 'QG', 'MW', '#&', '8%B', '@$']

  const SOMBRA_RULES = 'html:has([data-sombra-home]) [data-content-phase="hero"] [class*="_composerHero"]::before{display:none!important}'
    + 'html:has([data-sombra-home]) [data-content-phase="hero"] [class*="_scrollBody"]{justify-content:flex-end;padding-bottom:5vh}'
    + 'html:has([data-sombra-home]) [data-content-phase="hero"] [class*="_headline"]{display:none!important}'
    + '@keyframes sombra-flash{0%,5%{opacity:.2}6%,9%{opacity:0}10%,13%{opacity:.13}14%,100%{opacity:0}}'
    + '[data-sombra-flash]{position:absolute;inset:0;pointer-events:none;background:#b565ff;opacity:0}'
    + '[data-sombra-home][data-sombra-hot] [data-sombra-flash]{animation:sombra-flash .55s steps(1) both}'
  const HOT_MS = 750
  // Both canvases use the conversation body, not the shell's header or side gutters.
  const SKULL_TOP = 8.5, SKULL_HEIGHT = 60

  // ---- Skull frames: 4-bit packed brightness levels traced from the reference video (inlined by build.mjs) ----
  const SKULL = /*SKULLFRAMES*/{ cols: 0, rows: 0, fps: 6, frames: [] }
  const LEVELS = 15

  let decoded = null
  function decodeFrames() {
    if (decoded) return decoded
    const cells = SKULL.cols * SKULL.rows
    decoded = SKULL.frames.map((b64) => {
      const bin = atob(b64)
      const out = new Uint8Array(cells)
      for (let i = 0, j = 0; i < bin.length; i++) {
        const v = bin.charCodeAt(i)
        out[j++] = v >> 4
        if (j < cells) out[j++] = v & 15
      }
      return out
    })
    return decoded
  }

  // Pick the two source frames around `timeMs` (6 fps, interpolated to screen rate).
  function sample(timeMs) {
    const count = decoded.length
    const pos = (timeMs / 1000) * SKULL.fps
    const f0 = Math.floor(pos) % count
    return { f0, f1: (f0 + 1) % count, frac: pos - Math.floor(pos) }
  }

  const MONO = 'Consolas, "Cascadia Mono", "Courier New", monospace'

  // ---- Steady skull: crisp, integer device-pixel grid ----
  function attachSteady(canvas) {
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const frames = decodeFrames()
    const cols = SKULL.cols, rows = SKULL.rows
    let cwDev = 8, chDev = 13, dpr = 1
    let raf = 0
    let disposed = false
    let glitchLeft = 0
    let nextGlitch = 2500

    function resize() {
      const hgt = canvas.clientHeight
      if (hgt < 20) return
      dpr = Math.min(2, window.devicePixelRatio || 1)
      const fontPx = Math.max(8, Math.min(30, Math.round(hgt / (rows * 1.12))))
      // integer device-pixel cells: every row and column lands exactly on the pixel grid (no resampling)
      cwDev = Math.max(4, Math.round(fontPx * 0.62 * dpr))
      chDev = Math.max(8, Math.round(fontPx * 1.12 * dpr))
      if (canvas.width !== cols * cwDev) canvas.width = cols * cwDev
      if (canvas.height !== rows * chDev) canvas.height = rows * chDev
      canvas.style.width = `${(cols * cwDev) / dpr}px`
      canvas.style.height = `${(rows * chDev) / dpr}px`
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.font = `${Math.round(fontPx * dpr)}px ${MONO}`
      ctx.textBaseline = 'top'
      draw(0)
    }

    function draw(timeMs) {
      ctx.clearRect(0, 0, cols * cwDev, rows * chDev)
      const { f0, f1, frac } = sample(timeMs)
      const a = frames[f0], b = frames[f1]
      ctx.globalAlpha = 1
      for (let cell = 0; cell < a.length; cell++) {
        const lv = a[cell] + (b[cell] - a[cell]) * frac
        if (lv < 0.5) continue
        const level = Math.max(1, Math.min(LEVELS, Math.round(lv)))
        const set = GLYPHS[level - 1]
        // glyph texture changes with each source frame, like the video's scattered characters
        const pick = (cell * 31 + f0 * 17 + level * 7) % set.length
        ctx.fillStyle = level >= 8 ? INK_BRIGHT : INK
        ctx.fillText(set[pick], (cell % cols) * cwDev, Math.floor(cell / cols) * chDev)
      }
      if (glitchLeft > 0) {
        for (let g = 0; g < cols * rows * 0.01; g++) {
          const set = GLYPHS[4 + Math.floor(Math.random() * 10)]
          ctx.globalAlpha = 0.5 + Math.random() * 0.5
          ctx.fillStyle = Math.random() < 0.5 ? INK : INK_BRIGHT
          ctx.fillText(set[Math.floor(Math.random() * set.length)], Math.floor(Math.random() * cols) * cwDev, Math.floor(Math.random() * rows) * chDev)
        }
        ctx.globalAlpha = 1
      }
    }

    let last = 0
    function frame(now) {
      if (disposed) return
      raf = requestAnimationFrame(frame)
      if (document.hidden || now - last < 33) return
      last = now
      if (now > nextGlitch) { glitchLeft = 1; nextGlitch = now + 2600 + Math.random() * 3200 }
      draw(now)
      if (glitchLeft > 0) glitchLeft--
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
    if (!reduce) raf = requestAnimationFrame(frame)

    return {
      dispose() {
        disposed = true
        ro.disconnect()
        if (raf) cancelAnimationFrame(raf)
      },
    }
  }

  // ---- Hacked entrance: full-bleed canvas covering the whole backdrop box ----
  // Variants: 'two'   — top half and bottom half slide in opposite directions;
  //           'three' — top / middle / bottom bands, the middle band slides opposite to top and bottom.
  function attachHack(canvas, onBands) {
    const ctx = canvas.getContext('2d')
    const frames = decodeFrames()
    const cols = SKULL.cols, rows = SKULL.rows
    const variant = Math.random() < 0.5 ? 'two' : 'three'
    const t0 = performance.now()
    let W = 0, H = 0, dpr = 1
    let cwDev = 8, chDev = 13, fontPxDev = 15
    let x0 = 0, y0 = 0
    let raf = 0
    let disposed = false

    function resize() {
      W = canvas.clientWidth
      H = canvas.clientHeight
      if (W < 50 || H < 50) return
      // The transient full-bleed layer has a ~2MP pixel budget, even at high DPI.
      dpr = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(2073600 / (W * H)))
      const width = Math.floor(W * dpr), height = Math.floor(H * dpr)
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      const hgt = SKULL_HEIGHT * H / 100
      const fontPx = Math.max(8, Math.min(30, Math.round(hgt / (rows * 1.12))))
      fontPxDev = Math.round(fontPx * dpr)
      cwDev = Math.max(4, Math.round(fontPx * 0.62 * dpr))
      chDev = Math.max(8, Math.round(fontPx * 1.12 * dpr))
      x0 = Math.round((W * dpr - cols * cwDev) / 2)
      y0 = Math.round(SKULL_TOP * H / 100 * dpr)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.font = `${fontPxDev}px ${MONO}`
      ctx.textBaseline = 'top'
    }

    // rows → band index
    const split2 = Math.round(rows / 2)
    const split3a = Math.round(rows / 3)
    const split3b = Math.round((rows * 2) / 3)
    const bandOf = (row) => variant === 'two' ? (row < split2 ? 0 : 1) : (row < split3a ? 0 : row < split3b ? 1 : 2)
    const bands = variant === 'two' ? 2 : 3
    const cur = new Array(bands).fill(0)
    const target = new Array(bands).fill(0)
    let lastTarget = 0

    function frame(now) {
      if (disposed) return
      raf = requestAnimationFrame(frame)
      if (document.hidden) return
      if (W < 50) return
      const el = Math.max(0, now - t0)
      const k = Math.max(0, 1 - el / HOT_MS) // 1 → 0 over the entrance
      // pick new hard targets every ~55 ms: the bands snap and jitter, not a smooth wobble
      if (now - lastTarget > 55) {
        lastTarget = now
        const lead = (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.65)
        if (variant === 'two') { target[0] = lead; target[1] = -lead }
        else { target[0] = lead; target[1] = -lead; target[2] = lead }
      }
      const amp = cwDev * (1.8 + 4.6 * k)
      for (let b = 0; b < bands; b++) cur[b] += (target[b] - cur[b]) * 0.6
      const dx = cur.map((c) => Math.round(c * amp))
      onBands(dx[0] / dpr, dx[bands - 1] / dpr)

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const { f0, f1, frac } = sample(now)
      const a = frames[f0], b = frames[f1]

      // Initial hit, shorter rebound, then a clean purple lock before the handoff.
      const split = Math.max(0, 1 - el / 350, 0.78 * (1 - Math.abs(el - 385) / 275))
      // Opposing bands separate in opposite directions. Snap to device pixels for crisp glyphs.
      const spread = cur.map(c => Math.sign(c) * Math.round(cwDev * split * (0.8 + 0.75 * Math.abs(c))))
      const rise = Math.round(dpr * split)
      const paint = (channel, color, alpha) => {
        ctx.globalCompositeOperation = channel ? 'lighter' : 'source-over'
        ctx.globalAlpha = alpha
        for (let cell = 0; cell < a.length; cell++) {
          const lv = a[cell] + (b[cell] - a[cell]) * frac
          if (lv < 0.5) continue
          const level = Math.max(1, Math.min(LEVELS, Math.round(lv)))
          const set = GLYPHS[level - 1]
          const pick = (cell * 31 + f0 * 17 + level * 7) % set.length
          ctx.fillStyle = color ?? (level >= 8 ? INK_BRIGHT : INK)
          const row = Math.floor(cell / cols), band = bandOf(row)
          const x = x0 + (cell % cols) * cwDev + dx[band]
          ctx.fillText(set[pick], x + channel * spread[band], y0 + row * chDev + channel * rise)
        }
      }
      paint(0, null, 1)
      if (spread.some(Boolean)) {
        paint(-1, CYAN, 0.74 * split)
        paint(1, ROSE, 0.82 * split)
      }
      ctx.globalCompositeOperation = 'source-over'

      // full-bleed noise: scattered glyphs over the whole backdrop, no box
      const cw = W * dpr, chh = H * dpr
      const droplets = Math.round((cw * chh) / 1500 * (0.35 + 0.65 * k))
      for (let g = 0; g < droplets; g++) {
        const set = GLYPHS[2 + Math.floor(Math.random() * 12)]
        ctx.globalAlpha = 0.25 + Math.random() * 0.75 * (0.4 + 0.6 * k)
        const r = Math.random()
        ctx.fillStyle = r < 0.55 ? INK : r < 0.9 ? INK_BRIGHT : '#f3e8ff'
        ctx.fillText(set[Math.floor(Math.random() * set.length)], Math.floor(Math.random() * cw), Math.floor(Math.random() * chh))
      }
      // horizontal streaks and scanline tears, full width
      for (let s = 0; s < 5; s++) {
        ctx.globalAlpha = 0.15 + Math.random() * 0.35 * k
        ctx.fillStyle = Math.random() < 0.5 ? INK_BRIGHT : '#e879f9'
        const sy = Math.floor(Math.random() * chh)
        const sw = (0.1 + Math.random() * 0.5) * cw
        ctx.fillRect(Math.floor(Math.random() * (cw - sw)), sy, sw, Math.max(1, Math.round(dpr)))
      }
      // Cut the scanline gaps out of the ink to reveal the actual theme underneath.
      ctx.globalCompositeOperation = 'destination-out'
      for (let s = 0; s < 3; s++) {
        ctx.globalAlpha = 0.55 + Math.random() * 0.3
        ctx.fillRect(0, Math.floor(Math.random() * chh), cw, chDev * (1 + Math.floor(Math.random() * 2)))
      }
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
    raf = requestAnimationFrame(frame)

    return {
      dispose() {
        disposed = true
        ro.disconnect()
        if (raf) cancelAnimationFrame(raf)
        onBands(0, 0)
      },
    }
  }

  // ---- Text pieces ----
  function GlitchText({ text, rate = 0.07 }) {
    const reduce = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches).current
    const [out, setOut] = useState(text)
    useEffect(() => {
      if (reduce) { setOut(text); return undefined }
      const id = setInterval(() => {
        let s = ''
        for (const ch of text) {
          s += ch !== ' ' && Math.random() < rate ? GLITCH[Math.floor(Math.random() * GLITCH.length)] : ch
        }
        setOut(s)
      }, 130)
      return () => clearInterval(id)
    }, [text, rate, reduce])
    return h('span', { style: { whiteSpace: 'pre' } }, out)
  }

  function StatusFooter({ hot, rowRef }) {
    const [tick, setTick] = useState(0)
    const start = useRef(Date.now()).current
    useEffect(() => {
      const id = setInterval(() => setTick(Math.floor((Date.now() - start) / TICK_MS)), TICK_MS)
      return () => clearInterval(id)
    }, [start])
    const elapsed = tick * TICK_MS
    const cycle = elapsed % (BOOT_MS + ERROR_MS)
    const error = cycle >= BOOT_MS
    return h('div', {
      ref: rowRef,
      style: {
        position: 'absolute', top: 'calc(100% - 5vh - 26px)', left: 0, right: 0, textAlign: 'center',
        color: '#f2f2f2', fontSize: 17, letterSpacing: '0.12em', lineHeight: 1.55, whiteSpace: 'pre',
      },
    }, h(GlitchText, {
      text: error ? ERROR_1 + '\n' + ERROR_2 : BOOT + '.'.repeat((tick % 4) + 1),
      rate: hot ? 0.5 : 0,
    }))
  }

  function Backdrop() {
    const handle = useRef(undefined)
    const headerRef = useRef(null)
    const footerRef = useRef(null)
    const reduce = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches).current
    // the "hacked" entrance: hot for HOT_MS after mount, then the backdrop settles
    const [hot, setHot] = useState(!reduce)
    useEffect(() => {
      if (!hot) return undefined
      const id = setTimeout(() => setHot(false), HOT_MS)
      return () => clearTimeout(id)
    }, [hot])

    const onBands = useCallback((topDx, bottomDx) => {
      if (headerRef.current) headerRef.current.style.transform = `translateX(${topDx}px)`
      if (footerRef.current) footerRef.current.style.transform = `translateX(${bottomDx}px)`
    }, [])
    const steadyRef = useCallback((canvas) => {
      handle.current?.dispose()
      handle.current = canvas === null ? undefined : attachSteady(canvas)
    }, [])
    const hackRef = useCallback((canvas) => {
      handle.current?.dispose()
      handle.current = canvas === null ? undefined : attachHack(canvas, onBands)
    }, [onBands])
    useEffect(() => () => { handle.current?.dispose(); handle.current = undefined }, [])

    return h('div', {
      'aria-hidden': true,
      'data-sombra-home': '',
      'data-sombra-hot': hot ? '' : undefined,
      style: {
        // Keep the glow inside the hero. At every edge it meets the same paper as the header.
        position: 'absolute', inset: 0, zIndex: -1, overflow: 'hidden',
        background: 'radial-gradient(ellipse 46% 39% at 50% 40%, color-mix(in srgb, var(--gem) 16%, transparent), transparent 100%), var(--paper)',
        pointerEvents: 'none', userSelect: 'none',
        fontFamily: 'var(--ds-font-family-code, Consolas, "Courier New", monospace)',
      },
    },
    h('div', {
      ref: headerRef,
      style: {
        position: 'absolute', top: '3%', left: 0, right: 0, textAlign: 'center', color: '#ececec',
        fontSize: 17, fontWeight: 600, letterSpacing: '0.12em',
      },
    }, h(GlitchText, { text: HEADER, rate: hot ? 0.6 : 0.07 })),
    hot
      ? h('canvas', { key: 'hack', ref: hackRef, 'data-sombra-hack': '', style: { position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' } })
      : h('canvas', {
        key: 'steady',
        ref: steadyRef,
        'data-sombra-skull': '',
        style: {
          position: 'absolute', top: SKULL_TOP + '%', height: SKULL_HEIGHT + '%', left: '50%', transform: 'translateX(-50%)',
          display: 'block',
        },
      }),
    h('style', null, SOMBRA_RULES),
    h(StatusFooter, { hot, rowRef: footerRef }),
    h('div', { 'data-sombra-flash': '' }))
  }

  // The frame layer. FORM's own preferences decide visibility: night mode + iris purple only.
  function SombraFrame({ hero, children }) {
    const prefs = R.useSyncExternalStore(form.subscribe, form.getSnapshot)
    const on = !!hero && prefs.mode === 'dark' && prefs.hue === 'purple'
    return h('div', { style: { display: 'contents' } }, on ? h(Backdrop) : null, children)
  }

  return SombraFrame
}
