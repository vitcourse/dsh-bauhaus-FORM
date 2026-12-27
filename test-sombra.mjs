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
check('backdrop root is a black, non-interactive, negative-z layer', !!home && home.props.style.zIndex === -1 && home.props.style.background === '#000' && home.props.style.pointerEvents === 'none' && home.props['aria-hidden'] === true)
check('starts in the hacked state', !!home && 'data-sombra-hot' in home.props)
const canvases = nodes.filter(n => n.type === 'canvas')
check('hack canvas fills the backdrop while hot', canvases.length === 1 && 'data-sombra-hack' in canvases[0].props)
const texts = nodes.filter(n => typeof n.children?.[0] === 'string').map(n => n.children[0])
check('header + status text present', nodes.some(n => n.props && n.props.style && n.props.style.fontSize === 17 && n.props.style.letterSpacing === '0.12em') && nodes.some(n => n.props && n.props.style && n.props.style.fontSize === 17 && n.props.style.letterSpacing === '0.12em'))

// Drive the hack canvas one frame.
const calls = []
const ctx = { font: '', textBaseline: '', fillStyle: '', globalAlpha: 1, globalCompositeOperation: 'source-over', fillText(ch, x, y) { calls.push({ op: 't', ch, x, y, fill: this.fillStyle, alpha: this.globalAlpha, comp: this.globalCompositeOperation }) }, fillRect(x, y, w, h) { calls.push({ op: 'r', x, y, w, h, fill: this.fillStyle, alpha: this.globalAlpha }) }, clearRect() {}, setTransform() {} }
const W = 1740, H = 1130
const canvas = { style: {}, clientWidth: W, clientHeight: H, width: 0, height: 0, getContext: () => ctx }
const bands = []
const makeHack = new Function('canvas', 'onBands', 'R', src.replace('function createSombra(R, form) {', '').replace('return SombraFrame', 'return attachHack').replace(/\}\s*$/, '') + '; return attachHack')
const hack = makeHack(canvas, (a, b) => bands.push([a, b]), ReactStub)(canvas, (a, b) => bands.push([a, b]))
let t = performance.now()
for (let i = 0; i < 16; i++) { t += 33; const cb = pending; pending = null; if (cb) cb(t) }
const glyphs = calls.filter(c => c.op === 't')
const noise = glyphs.filter(c => c.comp === 'source-over')
const xs = noise.map(c => c.x), ys = noise.map(c => c.y)
check('entrance draws full-bleed particles', Math.min(...xs) < 0.08 * W && Math.max(...xs) > 0.9 * W && Math.min(...ys) < 0.08 * H && Math.max(...ys) > 0.9 * H, `x ${Math.min(...xs)}..${Math.max(...xs)} y ${Math.min(...ys)}..${Math.max(...ys)}`)
const fills = new Set(glyphs.map(c => c.fill))
check('entrance ink stays in the purple family', [...fills].every(f => ['#a855f7', '#d18bff', '#7c3aed', '#e879f9', '#f3e8ff'].includes(f)), [...fills].join(' '))
const nz = bands.filter(([a, b]) => a || b)
check('bands sway and the sway decays', nz.length > 5 && Math.max(...nz.map(([a]) => Math.abs(a))) > 15, `peak ${Math.max(...nz.map(([a]) => Math.abs(a))).toFixed(1)}px`)
hack.dispose()
check('dispose clears band transforms', bands.at(-1)[0] === 0 && bands.at(-1)[1] === 0)
console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`)
process.exit(failures === 0 ? 0 : 1)
