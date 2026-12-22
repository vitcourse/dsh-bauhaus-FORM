import assert from 'node:assert/strict'
const values = new Map(), slots = new Map(), callbacks = {}
globalThis.localStorage = {getItem:k => values.get(k),setItem:(k,v) => values.set(k,v)}
let api, scheme = 'dark'
const react = {createElement:(tag,props,...body) => ({tag,...props,body}),useCallback:f=>f}
globalThis.window = { __ModuleLoader__:{load(mod) { api=mod.factory(() => react) }} }
await import('./client.js')
const ctx = { get(){}, theme:{getTheme:()=>({active:{colorScheme:scheme}}), setTheme:s=>{scheme=s; callbacks['theme/change']()}},
 on:(k,f)=>callbacks[k]=f, effect(){}, slots:{inject:(name,f)=>f(),register:(o,c)=>slots.set(o.name,{...o,c})} }
api.apply(ctx)
const buttons = slots.get('sidebar.session.action'), {hooks:{form},update} = buttons.inject()
const view = () => buttons.c({wide:true,children:'new',useForm:fn=>fn(form.getSnapshot()),update})
const controls = () => view().body.slice(1).flatMap(g=>g.body.flatMap(el=>el.tag==='div'?el.body:el))
const hit = key => controls().find(b=>b['data-sw']===key).onClick()
for(const m of ['light','mist','dark']) for(const hue of ['green','purple','orange']) {
 hit(m); hit(hue); assert.deepEqual(form.getSnapshot(),{mode:m,hue,scope:'all'}); assert.equal(scheme,m==='dark'?'dark':'light')
 assert.equal(controls().filter(b=>b['aria-pressed']).length,3)
}
hit('ssh');assert.equal(form.getSnapshot().scope,'ssh');hit('ssh');assert.equal(form.getSnapshot().scope,'all')
hit('mist'); api.apply(ctx); assert.deepEqual(slots.get('sidebar.session.action').inject().hooks.form.getSnapshot(), {mode:'mist',hue:'orange',scope:'all'})
scheme='dark'; callbacks['theme/change'](); assert.equal(slots.get('sidebar.session.action').inject().hooks.form.getSnapshot().mode,'dark')
scheme='light'; callbacks['theme/change'](); assert.equal(slots.get('sidebar.session.action').inject().hooks.form.getSnapshot().mode,'light')
const desk=slots.get('sidebar.right.tab.guide.entry').c
for (const [cwd,kind] of [['C:/Users/me','local'],['/usr/local','local'],['dshremote://host/path','ssh'],['ssh://demo','ssh'],['C:\\mirror\\remote-workspaces\\gpu','ssh']]) {
 const v=desk({sessionId:'s',useSessions:fn=>fn({byId:{s:{cwd}}}),useTabInfo:()=>({panel:{},tab:{}}),renderFactorySlot:()=>null})
 assert.equal(v.body[1].body[0].body[0]['data-fg-kind'],kind)
}
console.log('9 palettes, scope, persistence, 5 directory types OK')
