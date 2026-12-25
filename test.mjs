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

// Render the dock against a tiny stateful hook harness; reload from storage by
// dropping the hooks. The panel registry is independent of sidebar width.
let entries = [{id:'b', label:()=>'Beta', order:2},{id:'a', label:'Alpha', order:1}]
ctx.slots.entriesOfSlot = name => { assert.equal(name,'sidebar.panellist'); return entries.map(options=>({options})) }
let selected = null
ctx.layout = {selectPanel:id=>{selected=id}}
const dock = slots.get('shell.overlay')
assert.equal(dock.id,'form.rail')
let state=[], cursor=0, effects=[]
react.useRef = () => ({current:null})
react.useState = init => {
 const n=cursor++
 if (!(n in state)) state[n]=typeof init==='function'?init():init
 return [state[n],next=>{state[n]=typeof next==='function'?next(state[n]):next}]
}
react.useLayoutEffect = () => {}
react.useEffect = fn => effects.push(fn)
globalThis.requestAnimationFrame = fn => fn()
ctx.slots.subscribe = () => () => {}
ctx.locale = {subscribe:()=>()=>{}}
const draw = (reload=false) => {
 if (reload) state=[]
 cursor=0; effects=[]
 const view=dock.c({...dock.inject(),usePanelInfo:fn=>fn({activePanelId:selected}),renderFactorySlot:(_,p)=>p.id})
 effects.forEach(fn=>fn())
 const walk = node => node?.body ? [node,...node.body.flatMap(walk)] : []
 const nodes=walk(view)
 const find=label=>nodes.find(node=>node['aria-label']===label)
 const labels=find('固定插件').body.map(node=>node['aria-label'])
 return {find,labels,tucked:nodes.find(n=>n.className==='fg-housing')['aria-hidden']===true}
}
const clickDock = label => draw().find(label).onClick()
assert.deepEqual(draw().labels,['Alpha','Beta'])
clickDock('Alpha');assert.equal(selected,'a');clickDock('Alpha');assert.equal(selected,null)
clickDock('更多 · 管理固定图标');clickDock('固定Alpha');assert.deepEqual(draw().labels,['Beta'])
clickDock('打开Alpha');assert.equal(selected,'a');assert.deepEqual(draw().labels,['Beta'])
clickDock('收起悬浮栏');assert.ok(draw().tucked)
entries[1].label='Renamed';entries.push({id:'c',label:'Gamma',order:3})
assert.deepEqual(draw(true).labels,['Beta','Gamma']);assert.ok(draw().tucked)
clickDock('展开悬浮栏');assert.equal(draw().tucked,false)
clickDock('更多 · 管理固定图标');clickDock('固定Beta');clickDock('固定Gamma')
assert.deepEqual(draw().labels,[]);clickDock('全部固定');assert.deepEqual(draw().labels,['Renamed','Beta','Gamma'])
values.set('dsh.form.glass.rail.v1','{invalid');assert.equal(draw(true).tucked,false)
console.log('Dock navigation, unpinned launch, reload, renamed/new plugins, empty rail, reset and damaged preferences OK')

// Geometry contract: square cards, subtle surface corners and true circles.
const { readFileSync } = await import("node:fs")
const geometry = readFileSync(new URL("./src/theme.css", import.meta.url), "utf8")
for (const [, value] of geometry.matchAll(/[;{]\s*(?:border(?:-[a-z]+){0,2}-radius|--[\w-]*radius[\w-]*)\s*:\s*([^;}]+)/g)) {
  for (const [, n] of value.matchAll(/([\d.]+)px/g)) assert.ok(Number(n) <= 3, `Large corner: ${value}`)
}
for (const size of ["xs", "sm", "md", "lg", "xl", "panel", "full"]) assert.ok(geometry.includes(`--dsw-radius-${size}:`))
console.log("FORM corner limits and host radius tokens OK")

react.useSyncExternalStore = (_,read) => read()
const choices = slots.get('sidebar.right.tab.guide.actions').c
const guide = () => choices({entries:[{id:'files:tree',pinned:true},{id:'term:1',label:'Terminal',pinned:true},{id:'web:1',label:'Web',pinned:true}]}).body.slice(1)
const toggleGuide = i => guide()[i].onClick({stopPropagation(){}})
assert.equal(guide().length,2)
toggleGuide(0); toggleGuide(1)
assert.deepEqual(guide().map(row=>row['aria-checked']),[false,false])
assert.deepEqual(JSON.parse(values.get('dsh.form.glass.guide.v1')),['term','web'])
toggleGuide(1); assert.deepEqual(guide().map(row=>row['aria-checked']),[false,true])
assert.ok(geometry.includes('.timeline-dock .timeline-progress>[data-part=done]'))
console.log('Guide toggle, fixed file browser, persistence and progress style OK')

// Exercise both dock controls independently, including unmount and replacement.
{
 let refresh, mount
 const el = () => ({children:[],append(n){this.children.push(n);n.parentNode=this},
   remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null},
   setAttribute(){},removeAttribute(){this.small=false},toggleAttribute(_,small){this.small=small},focus(){}})
 const strip=el(), bar=el(), timeline=el(), todo=el()
 timeline.querySelector=q=>q==='.timeline-dock-bar'?bar:{textContent:'64%'}
 todo.querySelector=()=>({textContent:'2/3'})
 let tasks=todo
 strip.closest=()=>({querySelector:q=>q==='.timeline-dock'?timeline:tasks})
 react.useRef=()=>({current:strip}); react.useLayoutEffect=f=>{mount=f}
 globalThis.document={createElement:el}
 globalThis.MutationObserver=class {constructor(fn){refresh=fn} observe(){} disconnect(){}}
 slots.get('conversation.input.dock').c({session:{id:'demo'}})
 const dispose=mount(), click=b=>b.onclick({stopPropagation(){}})
 click(bar.children[0]); click(todo.children[0]); refresh()
 assert.deepEqual(strip.children.map(b=>b.hidden),[false,false])
 assert.equal(strip.children[0].textContent,'时间线 64%')
 click(strip.children[0]); assert.equal(timeline.small,false); assert.equal(todo.small,true)
 tasks=null; refresh(); assert.equal(strip.children[1].hidden,true)
 tasks=todo; refresh(); assert.equal(todo.small,false)
 click(bar.children[0]); dispose(); assert.equal(timeline.small,false)
 assert.equal(bar.children.length+todo.children.length+strip.children.length,0)
 console.log('Mini tabs: minimize, restore, panel replacement and cleanup OK')
}


// Logo returns from an open panel to the current session and never creates one.
{
 const listeners={}, previousDocument=globalThis.document, previousMO=globalThis.MutationObserver, previousRO=globalThis.ResizeObserver, previousMM=globalThis.matchMedia, previousRAF=globalThis.requestAnimationFrame, previousCAF=globalThis.cancelAnimationFrame, layoutEffect=react.useLayoutEffect
 const node=()=>({style:{setProperty(){},removeProperty(){}},classList:{contains:()=>false},dataset:{},setAttribute(){},removeAttribute(){},hasAttribute:()=>false,getAttribute:()=>null,append(){},remove(){},contains:()=>false,querySelector:()=>null,querySelectorAll:()=>[],closest:()=>null,isConnected:true})
 globalThis.document={documentElement:{dataset:{}},head:node(),body:node(),createElement:node,addEventListener:(n,f)=>{listeners[n]=f},removeEventListener:(n,f)=>{if(listeners[n]===f)delete listeners[n]},querySelectorAll:()=>[],querySelector:()=>null}
 globalThis.matchMedia=()=>({matches:true})
 globalThis.ResizeObserver=class{observe(){}disconnect(){}}; globalThis.MutationObserver=class{observe(){}disconnect(){}}
 globalThis.requestAnimationFrame=()=>1; globalThis.cancelAnimationFrame=()=>{}
 let disposed, panelId='plugins', returned=[], blocked=0
 const selectPanel=id=>{returned.push(id);panelId=id}
 react.useLayoutEffect=fn=>fn()
 const dockView=slots.get('shell.overlay'), draw=()=>dockView.c({...dockView.inject(),usePanelInfo:fn=>fn({activePanelId:panelId}),renderFactorySlot:()=>null})
 draw()
 const store={getSnapshot:()=>({items:[]}),subscribe:()=>()=>{}}
 const effectCtx={...ctx,on:()=>{},effect:f=>{disposed=f()},get:k=>k==='workspaces'?{list:store}:k==='sessions'?{list:store}:{registry:{invoke(){}}},layout:{selectPanel}}
 api.apply(effectCtx)
 const logo={closest:q=>q==='[data-fg-rail]'?{}:q==='button[class*="_brand"]'?logo:null}, ev=()=>({target:logo,preventDefault(){},stopImmediatePropagation(){blocked++}})
 listeners.click(ev()); assert.deepEqual(returned,[null]); assert.equal(panelId,null); assert.equal(blocked,1)
 draw() // React re-renders Dock after panel selection changes.
 listeners.click(ev()); assert.deepEqual(returned,[null]); assert.equal(blocked,2)
 panelId='plugins'; draw(); listeners.click(ev()); assert.deepEqual(returned,[null,null]); assert.equal(panelId,null); disposed()
 assert.equal(listeners.click,undefined)
 react.useLayoutEffect=layoutEffect; globalThis.document=previousDocument; globalThis.MutationObserver=previousMO; globalThis.ResizeObserver=previousRO
 globalThis.matchMedia=previousMM; globalThis.requestAnimationFrame=previousRAF; globalThis.cancelAnimationFrame=previousCAF
 console.log('Logo returns to current session only when a panel is open, and restores on dispose OK')
}
