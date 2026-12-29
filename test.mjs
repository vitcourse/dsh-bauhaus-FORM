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
 return {nodes,find,labels,tucked:nodes.find(n=>n.className==='fg-housing')['aria-hidden']===true}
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
const dragView=draw(), dataTransfer={setData(){}}
dragView.find('Gamma').onDragStart({dataTransfer})
dragView.find('Renamed').onDrop({preventDefault(){},currentTarget:{dataset:{}}})
assert.deepEqual(draw().labels,['Gamma','Renamed','Beta'])
assert.deepEqual(draw(true).labels,['Gamma','Renamed','Beta'])
draw().find('Gamma').onKeyDown({altKey:true,key:'ArrowDown',preventDefault(){},stopPropagation(){}})
assert.deepEqual(draw().labels,['Renamed','Gamma','Beta'])
clickDock('更多 · 管理固定图标');clickDock('恢复默认材质和顺序');assert.deepEqual(draw().labels,['Renamed','Beta','Gamma'])
values.set('dsh.form.glass.rail.v1','{invalid');assert.equal(draw(true).tucked,false)
console.log('Dock navigation, unpinned launch, reload, renamed/new plugins, empty rail, reset and damaged preferences OK')


// Rail preference is opt-out. Neither resetting material nor pinning tools changes it.
const setting='模型选择与推理等级'
clickDock('更多 · 管理固定图标')
assert.equal(draw().find(setting)['aria-checked'],true)
const panel=draw(),settings=panel.nodes.find(n=>n.tag==='details'),footer=panel.nodes.find(n=>n.tag==='footer')
assert.equal(settings.body[0].body[0],'Bauhaus-FORM 设置')
assert.equal(settings.body.at(-1),panel.find(setting))
assert.deepEqual(footer.body.filter(n=>n.tag==='button').map(n=>n['aria-label']),['全部固定','恢复默认材质和顺序'])
assert.match(footer.body[2].body[0],/Alt/)
for (const [name,value] of [['不透明度',35],['颗粒强度',55]]) {
  const input=draw().find(name)
  assert.equal(input.className,'fg-range');assert.equal(input.type,'range');assert.equal(input.step,5)
  input.onChange({target:{value:String(value)}})
  assert.equal(draw().find(name)['aria-valuetext'],value+'%')
  assert.equal(draw().find(name).style['--fg-level'],value+'%')
}
console.log('Bauhaus-FORM settings, range fills and always-visible footer actions OK')
clickDock(setting);clickDock('恢复默认材质和顺序')
assert.deepEqual(['不透明度','颗粒强度'].map(name=>draw().find(name).value),[50,50])
draw(true);clickDock('更多 · 管理固定图标')
assert.equal(draw().find(setting)['aria-checked'],false)
clickDock(setting);draw();draw(true);clickDock('更多 · 管理固定图标')
assert.equal(draw().find(setting)['aria-checked'],true)
clickDock('更多 · 管理固定图标')
{
 const oldLayout=react.useLayoutEffect, oldDoc=globalThis.document, oldObserver=globalThis.MutationObserver
 let sync,stop,focused,closed=false
 const handlers={}, search={value:''}, group=(id,count,selected=false)=>{
   const attrs=new Map(),head={textContent:'same label',dataset:{},
     closest:()=>head,focus:()=>{focused=head},scrollIntoView(){},
     toggleAttribute(k,on){if(on)attrs.set(k,'');else attrs.delete(k)},
     matches:q=>q==='[data-fg-provider]' && head.dataset.fgProvider!==undefined,
     hasAttribute:k=>attrs.has(k),getAttribute:k=>attrs.get(k),setAttribute:(k,v)=>attrs.set(k,v),
     removeAttribute(k){attrs.delete(k);if(k==='data-fg-provider')delete head.dataset.fgProvider}}
   const rows=Array.from({length:count},(_,i)=>({title:id+i,getAttribute:()=>String(selected && !i),
     querySelector:()=>({dataset:{providerId:id}}),matches:()=>false,focus(){focused=this}}))
   return {head,rows,querySelector:()=>head,querySelectorAll:()=>rows}
 }
 const a=group('first',2),b=group('second',3,true),providers=[a,b]
 let list={querySelectorAll:()=>providers,querySelector:()=>b.rows[0]},levels=[]
 const menu={dataset:{},isConnected:true,contains:()=>true,matches:()=>true,
   querySelector:q=>q.includes('searchbox')?search:list,querySelectorAll:()=>levels,
   addEventListener:(n,f)=>{handlers[n]=f},removeEventListener:(n,f)=>{if(handlers[n]===f)delete handlers[n]},
   removeAttribute:()=>{delete menu.dataset.fgModels}}
 globalThis.document={body:{},documentElement:{dataset:{}},querySelector:()=>menu}
 globalThis.MutationObserver=class {constructor(cb){sync=cb}observe(){}disconnect(){closed=true}}
 react.useLayoutEffect=fn=>{const dispose=fn();if(handlers.click&&!stop)stop=dispose}
 draw(true)
 const key=(target,key)=>handlers.keydown({target,key,preventDefault(){},stopPropagation(){}})
 const expanded=()=>providers.map(g=>g.head.getAttribute('aria-expanded'))
 assert.deepEqual(expanded(),['false','false']);assert.match(b.head.dataset.fgProvider,/second0.*3/)
 handlers.click({target:a.head});assert.deepEqual(expanded(),['true','false'])
 key(a.head,'ArrowDown');assert.equal(focused,a.rows[0])
 handlers.click({target:b.head});assert.deepEqual(expanded(),['false','true'])
 search.value='match';handlers.input();assert.deepEqual(expanded(),[undefined,undefined])
 search.value='';handlers.input();assert.deepEqual(expanded(),['false','true'])
 key(b.head,'ArrowLeft');assert.deepEqual(expanded(),['false','false'])
 list=null;levels=b.rows;sync([{target:menu}]);assert.equal(menu.dataset.fgModels,'effort')
 assert.equal(b.head.dataset.fgProvider,undefined)
 key(levels[0],'ArrowRight');assert.equal(focused,levels[1])
 key(focused,'End');assert.equal(focused,levels[2])
 key(focused,'ArrowLeft');assert.equal(focused,levels[1])
 // Render the option against a session directory, never a real user selection.
 const oldHooks={useLayoutEffect:react.useLayoutEffect,useState:react.useState,useSyncExternalStore:react.useSyncExternalStore}
 let choice,preview=null,events=[],clean=[],dismissed=0,error,fail=false
 const reasoning={efforts:['off','low','high','persistent'].map(id=>({id,name:id})),defaultEffort:'high'}
 const current={provider:'deepseek-account',model:'demo'}
 const snap={current,groups:[{id:current.provider,models:[{id:'demo',reasoning}]}]}
 const directory={store:{getSnapshot:()=>snap},select:async next=>{choice=next;return fail?{ok:false,error:{message:'rejected'}}:{ok:true}}}
 const scoped={slots:ctx.slots,get:()=>({directoryFor:()=>directory})}
 api.apply({...ctx,inject:(_,fn)=>fn(scoped)})
 const option=slots.get('conversation.input.model.options')
 const inline=option.c({...option.inject('demo'),dismiss:()=>{dismissed++},reportFailure:msg=>{error=msg}})
 const attrs=new Map(),label={dataset:{},textContent:"high"},button={textContent:"推理等级high",dataset:{},querySelector:()=>label,focus(){focused=button},
   setAttribute:(k,v)=>attrs.set(k,v),hasAttribute:k=>attrs.has(k),removeAttribute:k=>attrs.delete(k),
   addEventListener:(k,fn)=>attrs.set(k,fn),removeEventListener:k=>attrs.delete(k)}
 const panel={style:{setProperty(){},removeProperty(){}},getBoundingClientRect:()=>({bottom:400}),querySelectorAll:()=>[{querySelector:()=>null},{...button,textContent:'速度high'},button]}
 react.useSyncExternalStore=(_,read)=>read();react.useState=()=>[preview,x=>{preview=x}];react.useLayoutEffect=f=>events.push(f)
 function paint(locked=false){
   clean.forEach(f=>f());events=[]
   const box=inline.tag({...inline,locked})
   if(!box)return null
   box.ref.current={closest:()=>panel};const input=box.body[0].body[0];input.ref.current={focus(){focused=input}}
   clean=events.map(f=>f()).filter(Boolean);return input
 }
 const ev={preventDefault(){},stopPropagation(){}}
 button.textContent='其他high';paint();assert.equal(attrs.has('click'),false)
 button.textContent='Reasoning efforthigh';assert.equal(paint().className,'fg-range');assert.ok(attrs.has('click'))
 button.textContent='推理等级high'
 assert.equal(paint().max,2);attrs.get('click')(ev);let range=paint()
 assert.equal(range['aria-valuetext'],'high');assert.equal(attrs.get('aria-expanded'),'true')
 range.onChange({currentTarget:{value:'2'}});range=paint();assert.equal(label.dataset.fgPreview,'persistent');assert.equal(choice,undefined)
 range.onKeyDown({...ev,key:'Escape'});paint();assert.equal(preview,null);assert.equal(label.dataset.fgPreview,undefined)
 attrs.get('click')(ev);range=paint();attrs.get('click')(ev)
 assert.equal(focused,button);assert.equal(preview,null);assert.equal(dismissed,0);paint()
 attrs.get('click')(ev);range=paint();range.onPointerUp({button:0,currentTarget:{value:'1'}})
 assert.equal(choice,undefined);assert.equal(focused,button);assert.equal(preview,null);assert.equal(dismissed,0);paint()
 attrs.get('click')(ev);range=paint();range.onPointerUp({button:0,currentTarget:{value:'2'}})
 assert.equal(preview,null);assert.equal(focused,button);await Promise.resolve()
 assert.deepEqual(choice,{...current,reasoningEffort:'persistent'});assert.equal(dismissed,0)
 choice=undefined;paint(true).onPointerUp({button:0,currentTarget:{value:'0'}});assert.equal(choice,undefined)
 fail=true;delete reasoning.defaultEffort;current.reasoningEffort='high';range=paint();range.onPointerUp({button:0,currentTarget:{value:'0'}});await Promise.resolve()
 assert.deepEqual(choice,{provider:'deepseek-account',model:'demo'});assert.equal(error,'rejected');assert.equal(dismissed,0)
 reasoning.efforts=[];assert.equal(paint(),null);assert.equal(attrs.size,0)
 Object.assign(react,oldHooks)
 console.log('Model menu stays open on collapse, same level, commit and error; locking and fallback OK')
 stop();assert.deepEqual(option.inject('demo'),{});assert.ok(closed);assert.deepEqual(handlers,{});assert.equal(menu.dataset.fgModels,undefined)
 react.useLayoutEffect=oldLayout;globalThis.document=oldDoc;globalThis.MutationObserver=oldObserver
 console.log('Model switch persistence, provider identity, accordion, search, horizontal steps and cleanup OK')
}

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
 const meter={textContent:'64%',getAttribute(k){return this[k]},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}}
 const stat={...meter,textContent:'3.4M tok · 缓存命中 77%'}
 bar.dataset={status:'active'}
 timeline.querySelector=q=>q==='.timeline-dock-bar'?bar:meter
 todo.querySelector=()=>({textContent:'2/3'})
 let tasks=todo
 strip.closest=()=>({querySelectorAll:()=>[stat],querySelector:q=>q==='.timeline-dock'?timeline:tasks})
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
 assert.equal(stat['data-fg-reading'],'命中 77%')
 meter.textContent='67.23%';refresh();assert.equal(meter['data-fg-percent'],'67.2%')
 bar.dataset.status='done';meter.textContent='100.00%';refresh()
 assert.equal(strip.children[0].textContent,'时间线 100%');assert.equal(timeline.small,true)
 click(strip.children[0]);refresh();assert.equal(timeline.small,false)
 bar.dataset.status='active';meter.textContent='0.00%';refresh();assert.equal(timeline.small,false)
 bar.dataset.status='done'; refresh();assert.equal(timeline.small,true)
 bar.dataset.status='active';refresh();assert.equal(timeline.small,false)
 click(bar.children[0]); dispose();assert.equal(stat['data-fg-reading'],undefined);assert.equal(meter['data-fg-percent'],undefined); assert.equal(timeline.small,false)
 assert.equal(bar.children.length+todo.children.length+strip.children.length,0)
 console.log('Mini tabs: minimize, restore, panel replacement and cleanup OK')
}


// Logo returns from an open panel to the current session and never creates one.
{
 const listeners={}, previousDocument=globalThis.document, previousMO=globalThis.MutationObserver, previousRO=globalThis.ResizeObserver, previousMM=globalThis.matchMedia, previousRAF=globalThis.requestAnimationFrame, previousCAF=globalThis.cancelAnimationFrame, layoutEffect=react.useLayoutEffect
 const node=()=>({style:{setProperty(){},removeProperty(){}},classList:{contains:()=>false},dataset:{},setAttribute(){},removeAttribute(){},hasAttribute:()=>false,getAttribute:()=>null,append(){},remove(){},contains:()=>false,querySelector:()=>null,querySelectorAll:()=>[],closest:()=>null,isConnected:true})
 globalThis.document={documentElement:{dataset:{}},head:node(),body:node(),createElement:node,addEventListener:(n,f)=>{listeners[n]=f},removeEventListener:(n,f)=>{if(listeners[n]===f)delete listeners[n]},querySelectorAll:()=>[],querySelector:()=>null}
 globalThis.matchMedia=()=>({matches:false})
 globalThis.ResizeObserver=class{observe(){}disconnect(){}}; globalThis.MutationObserver=class{observe(){}disconnect(){}}
 let frame; globalThis.requestAnimationFrame=fn=>{frame=fn;return 1}; globalThis.cancelAnimationFrame=()=>{}
 let disposed, panelId='plugins', returned=[], blocked=0
 const selectPanel=id=>{returned.push(id);panelId=id}
 react.useLayoutEffect=fn=>fn()
 const dockView=slots.get('shell.overlay'), draw=()=>dockView.c({...dockView.inject(),usePanelInfo:fn=>fn({activePanelId:panelId}),renderFactorySlot:()=>null})
 draw()
 const store={getSnapshot:()=>({items:[]}),subscribe:()=>()=>{}}
 const effectCtx={...ctx,on:()=>{},effect:f=>{disposed=f()},get:k=>k==='workspaces'?{list:store}:k==='sessions'?{list:store}:{registry:{invoke(){}}},layout:{selectPanel}}
 const headerTabs=[{id:'chat',label:'对话'},{id:'report',label:'上下文'},{id:'context',label:'上下文'}]
 const tabButtons=headerTabs.map(t=>({textContent:t.label,toggleAttribute(key,on){assert.equal(key,'data-fg-stats');this.stats=on}}))
 const strip={querySelectorAll:()=>tabButtons}
 document.querySelectorAll=q=>q==='[data-conversation-tabs]'?[strip]:[]
 const observable=value=>({getSnapshot:()=>value,subscribe(fn){this.changed=fn;return ()=>{delete this.changed}}})
 const pins=[], hooks={conversationViews:observable(headerTabs),entryActions:observable(true),entryPins:observable(pins)}
 const registered={'conversation.view':[{module:'dsh-context',options:{id:'context'}}],
   'conversation.session.header':[{module:'@deepseek-ai/dsh-client-ui-conversation',inject:()=>({hooks})}]}
 effectCtx.slots={...ctx.slots,entriesOfSlot:key=>registered[key]||[]}
 api.apply(effectCtx)
 const initial={'aria-label':'新会话','aria-keyshortcuts':'Ctrl+N',title:'新会话'},attributes={...initial}
 const brand={...node(),getAttribute:k=>attributes[k]??null,hasAttribute:k=>k in attributes,setAttribute:(k,v)=>attributes[k]=v,removeAttribute:k=>delete attributes[k]}
 const rail={...node(),querySelector:()=>brand},foot={...node(),parentElement:rail},dockNode=node()
 const nav={...node(),closest:q=>q==='.fg-dock'?dockNode:null,parentElement:{querySelector:()=>({...node(),nextElementSibling:node()})}}
 document.querySelector=q=>q==='.fg-stack'?nav:q.includes('_footArea')?foot:null
 frame();assert.deepEqual(attributes,{'aria-label':'返回当前会话'})
 // Only a hovered rail owns a move listener; prose and the composer should stay idle.
 assert.equal(listeners.pointermove,undefined)
 const local={},surface=nav.parentElement,ordinary=node()
 Object.assign(surface,{isConnected:true,contains:t=>t===nav,addEventListener:(k,f)=>local[k]=f,removeEventListener:k=>delete local[k]})
 listeners.pointerover({type:'pointerover',target:ordinary});assert.equal(local.pointermove,undefined)
 listeners.pointerover({type:'pointerover',target:nav,clientY:30});assert.ok(local.pointermove);frame()
 local.pointerleave();assert.equal(local.pointermove,undefined)
 listeners.pointerover({type:'pointerover',target:nav,pointerType:'touch'});assert.equal(local.pointermove,undefined)
 const flags=()=>tabButtons.map(t=>t.stats)
 assert.deepEqual(flags(),[false,false,true])
 headerTabs.push(headerTabs.splice(1,1)[0]); hooks.conversationViews.changed()
 assert.deepEqual(flags(),[false,true,false])
 pins.push('context');tabButtons.pop();hooks.entryPins.changed();assert.deepEqual(flags(),[false,false])
 pins.pop();hooks.entryPins.changed();assert.deepEqual(flags(),[false,true])
 const logo={closest:q=>q==='[data-fg-rail]'?{}:q==='button[class*="_brand"]'?logo:null}, ev=()=>({target:logo,preventDefault(){},stopImmediatePropagation(){blocked++}})
 listeners.click(ev()); assert.deepEqual(returned,[null]); assert.equal(panelId,null); assert.equal(blocked,1)
 draw() // React re-renders Dock after panel selection changes.
 listeners.click(ev()); assert.deepEqual(returned,[null]); assert.equal(blocked,2)
 panelId='plugins'; draw(); listeners.click(ev()); assert.deepEqual(returned,[null,null]); assert.equal(panelId,null); disposed()
 assert.deepEqual(flags(),[false,false]);assert.equal(hooks.entryPins.changed,undefined)
 console.log('Context dashboard label follows source, reorder, hidden and overflow tabs; cleanup OK')
 assert.deepEqual(attributes,initial)
 assert.equal(listeners.click,undefined)
 react.useLayoutEffect=layoutEffect; globalThis.document=previousDocument; globalThis.MutationObserver=previousMO; globalThis.ResizeObserver=previousRO
 globalThis.matchMedia=previousMM; globalThis.requestAnimationFrame=previousRAF; globalThis.cancelAnimationFrame=previousCAF
 console.log('Logo returns to current session only when a panel is open, and restores on dispose OK')
}

// Five actions and More balance into two rows, but shrink with the guide.
{
 const prevRef=react.useRef,prevEffect=react.useLayoutEffect,prevMO=globalThis.MutationObserver,prevRO=globalThis.ResizeObserver
 let resize,cleanup,menuOpen=false,changed
 const vars=new Map(),cells=Array.from({length:5},(_,i)=>({dataset:{sidebarRightGuideEntry:String(i)},closest:()=>null,toggleAttribute(){}}))
 const guideNode={clientWidth:386,style:{setProperty:(k,v)=>vars.set(k,v),removeProperty:k=>vars.delete(k)},
   querySelector:q=>q.includes('aria-expanded')&&!menuOpen?null:{},querySelectorAll:q=>q==='[data-sidebar-right-guide-entry]'?cells:[]}
 react.useRef=()=>({current:{closest:()=>guideNode}});react.useLayoutEffect=f=>{cleanup=f()}
 globalThis.ResizeObserver=class {constructor(f){resize=f} observe(){}disconnect(){}}
 globalThis.MutationObserver=class {constructor(fn){changed=fn}observe(){}disconnect(){}}
 const dial=desk({sessionId:'s',useSessions:fn=>fn({byId:{}}),useTabInfo:()=>({panel:{},tab:{}})}).body[0].tag
 dial()
 const layout=()=>[vars.get('--fg-cols'),vars.get('--fg-rows')]
 assert.deepEqual(layout(),[3,2])
 guideNode.clientWidth=226;resize();assert.deepEqual(layout(),[2,3])
 guideNode.clientWidth=760;resize();assert.deepEqual(layout(),[3,2])
 menuOpen=true;cells.splice(3);resize();assert.deepEqual(layout(),[3,2])
 menuOpen=false;changed();assert.deepEqual(layout(),[4,1])
 cleanup();assert.equal(vars.size,0)
 react.useRef=prevRef;react.useLayoutEffect=prevEffect;globalThis.ResizeObserver=prevRO;globalThis.MutationObserver=prevMO
 console.log('Balanced six-action guide, narrow layout, changing count and disposal OK')
}
assert.match(geometry,/\[data-trigger-menu\]\s*\{[^}]*--dsw-menu-surface-fill:var\(--tile\)[^}]*background:var\(--tile\)/)
assert.ok(geometry.includes('--thumb:calc(var(--track-h) - 4px)') && geometry.includes('inset:2px auto auto 2px'))
console.log('Opaque trigger menu and inset switch dimensions OK')

// Start page: the SSH branch must never render the local mirror navigator.
{
  window.location={protocol:'dsh-app:'}
  const cwd='C:/me/remote-workspaces/ubuntu/项目', requests=[]
  let opened, localCalls=0
  const home=(root,visible=true)=>desk({sessionId:'sid',useSessions:fn=>fn({byId:{sid:{cwd:root}}}),
    useTabInfo:()=>({panel:{id:'dock'},tab:{visible,actions:{openResource:a=>opened=a}}}),renderFactorySlot:(name,props)=>name==='sidebar.files.tree'?props:++localCalls})
  home('/local');home(cwd,false)
  const level=home(cwd).body[1].body[1].body[0]
  assert.equal(localCalls,1)
  const fetchBefore=globalThis.fetch
  globalThis.fetch=async (url,opts)=>{
    const u=new URL(url,'https://example.invalid'); requests.push(u)
    assert.equal(u.searchParams.get('sessionId'),'sid');assert.equal(u.searchParams.get('local'),cwd)
    assert.equal(opts.cache,'no-store')
    return {ok:true,json:async()=>u.pathname.endsWith('/resolve-mirror')?{remotePath:'/项目'}:
      {bound:true,items:[{name:'a #.py',type:'file'},{name:'子目录',type:'dir'},{name:'.gitignore',type:'file'}]}}
  }
  const draw=props=>{cursor=0;effects=[];return props.tag(props)}
  state=[]; draw(level); const stop=effects[0]();await new Promise(setImmediate)
  assert.deepEqual(requests.map(u=>u.pathname),['/api/dsh-remote/resolve-mirror','/api/dsh-remote/ls'])
  const tree=()=>draw(level).body[1].body[0]
  const root=tree();assert.equal(root.entries.length,3)
  const folder=root.entries.find(e=>e.meta.kind==='directory')
  assert.equal(folder.meta.remote,'/项目/子目录');assert.equal(requests.length,2)
  root.onOpen(root.entries.find(e=>e.name.endsWith('.py')))
  assert.equal(opened,'dsh-resource://dsh-remote/sid/'+encodeURIComponent('/项目/a #.py'))
  root.onToggle(folder,true);await new Promise(setImmediate)
  assert.equal(requests[2].searchParams.get('path'),'/项目/子目录')
  assert.deepEqual(tree().expanded,[folder.path]);assert.equal(tree().entries.length,6)
  tree().onToggle(folder,false);assert.equal(tree().entries.length,3)
  tree().onToggle(folder,true);tree().onToggle(folder,false);await new Promise(setImmediate)
  assert.deepEqual(tree().expanded,[])
  draw(level).body[0].onClick();stop();await new Promise(setImmediate)
  assert.equal(tree().directories[''].loading,true)
  globalThis.fetch=fetchBefore
  console.log('SSH guide routing, lazy children, hidden files, resource URLs and cancellation OK')
}

assert.match(geometry,/data-sidebar-collapsed\] > \.m-centerCol\s*\{[^}]*padding-inline-start:var\(--fg-gutter\)/)
assert.doesNotMatch(geometry,/\.fg-pin[^{}]*\{[^}]*url\(/)
assert.match(geometry,/\.fg-pin\[aria-checked=true\] i::after\s*\{[^}]*translateX/)
console.log('Dock ordering, stable open menu, completed timeline, compact stats and unified sliders OK')
