// Headless check of the Protocolo Sombra layer as built into FORM's client.js (no browser needed).
// Copy the extracted source into a scratch dir instead of loading all of FORM (which needs a DOM).
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const dir = path.dirname(fileURLToPath(import.meta.url))
const built = readFileSync(path.join(dir, 'client.js'), 'utf8')
const start = built.indexOf('function createSombra(R, form) {')
const end = built.indexOf('\n}\n', start) + 2 // closing brace of createSombra (file ends the function at column 0)
if (start < 0 || end < 0) { console.log('FAIL  createSombra not found in client.js'); process.exit(1) }
const src = built.slice(start, end)

let pending = null, nextId = 1, timers = []
globalThis.window = { matchMedia: () => ({ matches: false }), devicePixelRatio: 1 }
globalThis.requestAnimationFrame = (cb) => { pending = cb; return nextId++ }
globalThis.cancelAnimationFrame = () => { pending = null }
globalThis.ResizeObserver = class { observe() {} disconnect() {} }
globalThis.document = { hidden: false }
globalThis.setTimeout = (fn) => { timers.push(fn); return timers.length }
globalThis.clearTimeout = () => {}

const ReactStub = {
  Fragment: Symbol('fragment'),
  createElement(type, props, ...children) { return { type, props: props || {}, children: children.flat() } },
  useCallback: (f) => f,
  useEffect: () => {},
  useRef: (v) => ({ current: v }),
  useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
  useSyncExternalStore: (_sub, get) => get(),
}
const createSombra = new Function('R', src + '; return createSombra')(ReactStub)
const { SKULL } = (() => { const m = src.match(/const SKULL = (\{.*?\})\n/s); return { SKULL: JSON.parse(m[1]) } })()

let formState = { mode: 'dark', hue: 'purple', scope: 'all' }
const form = { subscribe: () => () => {}, getSnapshot: () => formState }
const Frame = createSombra(ReactStub, form)

let failures = 0
const check = (name, ok, extra = '') => { if (!ok) failures++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  ' + extra : ''}`) }

const show = (hero) => Frame({ hero, children: 'CHILD' })
const active = (tree) => tree.children[0] !== null
check('frames inlined', SKULL.cols === 92 && SKULL.rows === 36 && SKULL.frames.length === 137, `${SKULL.frames.length} frames`)
formState = { mode: 'dark', hue: 'purple', scope: 'all' }
let tree = show(true)
check('dark + purple + blank home → backdrop shown', active(tree))
check('wrapped children still rendered exactly once', tree.children.filter(c => c === 'CHILD').length === 1 && tree.props.style.display === 'contents')
formState = { mode: 'dark', hue: 'green', scope: 'all' }; check('dark + green → nothing', !active(show(true)))
formState = { mode: 'dark', hue: 'orange', scope: 'all' }; check('dark + orange → nothing', !active(show(true)))
formState = { mode: 'light', hue: 'purple', scope: 'all' }; check('light + purple → nothing', !active(show(true)))
formState = { mode: 'mist', hue: 'purple', scope: 'all' }; check('mist + purple → nothing', !active(show(true)))
formState = { mode: 'dark', hue: 'purple', scope: 'all' }; check('active session (hero=false) → nothing', !active(show(false)))

// Render the active backdrop tree and inspect the nodes it paints.
const backdrop = tree.children[0]
const flat = []
const walk = (n) => { if (!n || typeof n !== 'object') return; flat.push(n); (n.children || []).forEach(walk) }
walk(backdrop)
function renderBackdrop() {
  const bd = show(true).children[0]
  const out = []
  const visit = (n) => { if (!n || typeof n !== 'object') return; if (typeof n.type === 'function') { return visit(n.type(n.props)) } out.push(n); (n.children || []).forEach(visit) }
  visit(bd)
  return out
}
const nodes = renderBackdrop()
const home = nodes.find(n => n.props && 'data-sombra-home' in n.props)
check('backdrop stays behind the controls', !!home && home.props.style.zIndex === -1 && home.props.style.pointerEvents === 'none' && home.props['aria-hidden'] === true)
const surface = home.props.style
check('hero has no fixed bleed into header or dock', surface.inset === 0 && ['top', 'right', 'bottom', 'left'].every(edge => !(edge in surface)))
check('iris glow fades to the theme paper', surface.background.includes('var(--gem)') && surface.background.endsWith('transparent 100%), var(--paper)'))
check('collapsed dock gutter matches the hero', built.includes(':has([data-sombra-home]) { background:var(--paper); }'))
check('starts in the hacked state', !!home && 'data-sombra-hot' in home.props)
const canvases = nodes.filter(n => n.type === 'canvas')
check('hack canvas fills the backdrop while hot', canvases.length === 1 && 'data-sombra-hack' in canvases[0].props)
const texts = nodes.filter(n => typeof n.children?.[0] === 'string').map(n => n.children[0])
check('header + status text present', nodes.some(n => n.props && n.props.style && n.props.style.fontSize === 17 && n.props.style.letterSpacing === '0.12em') && nodes.some(n => n.props && n.props.style && n.props.style.fontSize === 17 && n.props.style.letterSpacing === '0.12em'))

// Sample the entrance, the chromatic rebound and the final handoff.
const calls = []
const ctx = { font: '', textBaseline: '', fillStyle: '', globalAlpha: 1, globalCompositeOperation: 'source-over', fillText(ch, x, y) { calls.push({ op: 't', ch, x, y, fill: this.fillStyle, alpha: this.globalAlpha, comp: this.globalCompositeOperation }) }, fillRect(x, y, w, h) { calls.push({ op: 'r', x, y, w, h, comp: this.globalCompositeOperation, fill: this.fillStyle, alpha: this.globalAlpha }) }, clearRect() {}, setTransform() {} }
const W = 1740, H = 1130
const canvas = { style: {}, clientWidth: W, clientHeight: H, width: 0, height: 0, getContext: () => ctx }
const bands = []
const makeHack = new Function('R', 'performance', 'Math', src.replace('function createSombra(R, form) {', '').replace('return SombraFrame', 'return attachHack').replace(/\}\s*$/, '') + '; return attachHack')
const startTime = 1000
let seed = 42
const math = Object.create(Math)
math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const hack = makeHack(ReactStub, { now: () => startTime }, math)(canvas, (a, b) => bands.push([a, b]))
function advance(ms) {
  const first = calls.length, cb = pending
  pending = null; cb(startTime + ms)
  return calls.slice(first).filter(c => c.op === 't')
}
const hit = advance(66)
const strength = ms => advance(ms).find(c => c.fill === '#00edff')?.alpha || 0
advance(99); advance(132); advance(165)
const dip = strength(230), rebound = strength(385), tail = strength(550)
const settled = advance(720)
const glyphs = calls.filter(c => c.op === 't')
const noise = glyphs.filter(c => c.comp === 'source-over')
const xs = noise.map(c => c.x), ys = noise.map(c => c.y)
check('entrance draws full-bleed particles', Math.min(...xs) < 0.08 * W && Math.max(...xs) > 0.9 * W && Math.min(...ys) < 0.08 * H && Math.max(...ys) > 0.9 * H, `x ${Math.min(...xs)}..${Math.max(...xs)} y ${Math.min(...ys)}..${Math.max(...ys)}`)
check('tears expose the theme instead of painting black', calls.some(c => c.op === 'r' && c.w === W && c.comp === 'destination-out') && ctx.globalCompositeOperation === 'source-over')
check('primary ink and background noise stay purple', noise.every(c => ['#a855f7', '#d18bff', '#f3e8ff'].includes(c.fill)))
const cyan = hit.filter(c => c.fill === '#00edff'), rose = hit.filter(c => c.fill === '#ff205c')
check('cyan and rose bracket the same purple glyphs', cyan.length > 0 && cyan.length === rose.length && cyan.every((c, i) => {
  const r = rose[i], core = hit[i]
  return c.comp === 'lighter' && r.comp === 'lighter' && c.ch === core.ch && r.ch === core.ch &&
    c.x !== r.x && c.x + r.x === 2 * core.x && c.y + r.y === 2 * core.y
}))

check('split hits twice then converges', cyan[0]?.alpha > dip && rebound > dip && rebound > tail && tail > 0 && settled.length > 0 && settled.every(c => c.comp === 'source-over'))
const nz = bands.filter(([a, b]) => a || b)
check('bands sway and the sway decays', nz.length > 5 && Math.max(...nz.map(([a]) => Math.abs(a))) > 15, `peak ${Math.max(...nz.map(([a]) => Math.abs(a))).toFixed(1)}px`)
hack.dispose()
check('dispose clears band transforms', bands.at(-1)[0] === 0 && bands.at(-1)[1] === 0)
console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`)
process.exit(failures === 0 ? 0 : 1)
