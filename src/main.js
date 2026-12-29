window.__ModuleLoader__.load({
  id: 'dsh-form-glass',
  factory(require) {
    const R = require('react'), h = R.createElement
    const css = /*THEME*/, poster = /*PRINT*/
    /*SOMBRA*/
    const modes = ['light', 'mist', 'dark']
    const hues = ['green', 'purple', 'orange']
    // Foreground on porcelain, key color, poster counterpoint, foreground on silver.
    const palette = {
      green: ['#006744', '#00835b', '#ff592e', '#00482e', '#45dba6', '#ffffff'],
      purple: ['#654c6f', '#654c6f', '#ffc33b', '#33213f', '#caa7df', '#f2e9ff'],
      orange: ['#922e00', '#ff783e', '#007dff', '#782200'],
    }
    const shapes = {
      refresh:'M20 10a8 8 0 1 0 0 5M20 4v6h-6',
      light: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
      mist: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 3v18M8 5v14M5 8v8',
      dark: 'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z',
      local: 'M3 4h18v13H3zM8 21h8m-4-4v4',
      ssh: 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
      settings: 'M4 7h4m5 0h7M4 17h8m5 0h3M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
      fold:'M13 6l-6 6 6 6M18 6v12',
      close:'M6 6l12 12M18 6 6 18',
      apps:'M3 3h7v7H3zM3 14h7v7H3zM14 14h7v7h-7zM14 6.5h7M17.5 3v7',
      expand: 'M6 18L18 6M7 6h11v11',
    }
    const icon = (key, size = 15) => h('svg', { width:size, height:size, viewBox:'0 0 24 24', fill:'none', stroke:'currentColor', strokeWidth:1.8, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':true }, h('path', { d:shapes[key] }))
    function directory(state, id) {
      return state?.projectionsBySession?.[id]?.values?.workingDirectory ?? state?.byId?.[id]?.projectionValues?.workingDirectory ?? state?.byId?.[id]?.cwd
    }
    function locationOf(value) {
      if (!value || typeof value !== 'string') return ''
      return /^(?:ssh|dshremote):\/\//i.test(value) || /[\\/]remote-workspaces[\\/]/i.test(value) ? 'ssh' : 'local'
    }
    function preferences(theme) {
      const key = 'dsh.form.glass.v1'
      let saved = {}
      try { saved = JSON.parse(localStorage.getItem(key)) || {} } catch {}
      const scheme = () => theme.getTheme().active.colorScheme
      let state = { mode: scheme() === 'dark' ? 'dark' : saved.mode === 'mist' ? 'mist' : 'light', hue: hues.includes(saved.hue) ? saved.hue : 'green', scope:'all' }
      const listeners = new Set()
      function update(patch) {
        state = { ...state, ...patch }
        try { localStorage.setItem(key, JSON.stringify({ mode:state.mode, hue:state.hue })) } catch {}
        if (patch.mode) {
          const target = state.mode === 'dark' ? 'dark' : 'light'
          if (scheme() !== target) theme.setTheme(target)
        }
        listeners.forEach(fn => fn())
      }
      return { update, getSnapshot: () => state, subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
        sync() { if ((state.mode === 'dark') !== (scheme() === 'dark')) update({ mode:scheme() }) } }
    }
    function Controls({ wide, children, useForm, update }) {
      const { mode, hue, scope } = useForm(s => s)
      if (!wide) return children
      function button(id, label, on, click, ...body) {
        return h('button', { key:id, type:'button', title:label, 'aria-label':label, 'aria-pressed':on, 'data-sw':id, onClick:click }, ...body)
      }
      const filter = (id, label) => button(id, (scope === id ? '显示全部工作区' : '只看' + label + '工作区'), scope === id, () => update({scope: scope === id ? 'all' : id}), icon(id, 14), label)
      return h('div', {className:'fg-controls'}, children,
        h('div', {className:'fg-switches'},
          h('div', {role:'group', 'aria-label':'背景明度'}, ...modes.map((m,i) => button(m, ['亮 · 瓷白','灰 · 银灰','暗 · 墨黑'][i], m === mode, () => update({mode:m}), icon(m)))),
          h('div', {role:'group', 'aria-label':'主题色'}, ...hues.map((v,i) => button(v, ['绿 · 翡翠','紫 · 鸢尾','橙 · 柑橘'][i], v === hue, () => update({hue:v}), h('i', {style:{'--sw':palette[v][1]}}))))),
        h('div', {className:'fg-scopes', role:'group', 'aria-label':'工作区筛选'},
          button('all', '显示全部工作区', scope === 'all', () => update({scope:'all'}), '全部'), filter('local','本地'), filter('ssh','SSH')))
    }
    function Settings({ open }) {
      return h('button', {type:'button', className:'fg-settings', title:'设置', 'aria-label':'设置', onClick:open}, icon('settings',18))
    }
    // Match the host's offered efforts, including its provider-default choice.
    function effortScale({current,groups}) {
      if (!current) return null
      const group = groups?.find(g => g.id === current.provider)
      const reasoning = group?.models.find(m => m.id === current.model)?.reasoning
      if (!reasoning?.efforts?.length) return null
      const hideOff = ['deepseek-account','deepseek-official'].includes(current.provider)
      const levels = reasoning.efforts.filter(e => !hideOff || e.id !== 'off' || reasoning.defaultEffort === 'off')
      if (reasoning.defaultEffort === undefined) levels.unshift({id:undefined,name:'默认'})
      const index = levels.findIndex(e => e.id === (current.reasoningEffort ?? reasoning.defaultEffort))
      return index < 0 || levels.length < 2 ? null : {levels,index}
    }
    let modelMenusEnabled = false
    function EffortOption({directory,...controls}) {
      if (!modelMenusEnabled || !directory?.store || !directory.select) return null
      return h(InlineEffort,{...controls,directory})
    }
    function InlineEffort({directory,locked,reportFailure}) {
      const state = R.useSyncExternalStore(fn => directory.store.subscribe(fn),() => directory.store.getSnapshot())
      const scale = effortScale(state)
      const box = R.useRef(null), slider = R.useRef(null), row = R.useRef(null)
      const [preview,setPreview] = R.useState(null)
      const open = preview !== null && !!scale && preview < scale.levels.length
      const active = open ? preview : scale?.index
      const disabled = locked || !!state.pending
      R.useLayoutEffect(() => {
        const panel = box.current?.closest('[data-model-menu]')
        if (!panel || !scale) return
        // Host extensions can insert rows. Only enhance an unambiguous effort control.
        const matches = [...panel.querySelectorAll(':scope > button[role=menuitem]')].filter(cell => {
          const value = cell.querySelector('[class*="_cellValue"]')
          if (!value || cell.hasAttribute('data-model-menu-pane') || cell.hasAttribute('aria-expanded')) return false
          const title = cell.textContent.replace(value.textContent,'').trim()
          return /^(推理等级|推理強度|推理强度|推理等級|思考强度|思考強度|reasoning(?: effort| level)?|thinking effort)$/i.test(title)
        })
        if (matches.length !== 1) return
        const button = matches[0]
        row.current = button
        function toggle(e) {
          e.preventDefault(); e.stopPropagation()
          if (disabled) return
          if (open) return collapse()
          const room = window.innerHeight - panel.getBoundingClientRect().bottom - 8
          panel.style.setProperty('--fg-drop',Math.max(0,room)+'px')
          setPreview(scale.index)
        }
        button.addEventListener('click',toggle,true)
        button.dataset.fgEffort = ''
        button.setAttribute('aria-expanded',String(open))
        if (open) slider.current.focus({preventScroll:true})
        return () => {
          button.removeEventListener('click',toggle,true)
          if (open) panel.style.removeProperty('--fg-drop')
          button.removeAttribute('aria-expanded'); delete button.dataset.fgEffort; row.current = null
        }
      },[open,disabled,scale?.index])
      R.useLayoutEffect(() => {
        const label = row.current?.querySelector('[class*="_cellValue"]')
        if (!open || !label) return
        if (active === scale.index) return
        label.dataset.fgPreview = scale.levels[active].name
        return () => { delete label.dataset.fgPreview }
      },[open,active,scale?.index,scale?.levels[active]?.name])
      if (!scale) return null
      const {levels,index} = scale
      async function commit(i) {
        const live = directory.store.getSnapshot()
        if (disabled || live.pending || live.current !== state.current || !levels[i]) return
        collapse()
        if (i === index) return
        const {provider,model} = state.current, effort = levels[i].id
        try {
          const result = await directory.select({provider,model,...(effort === undefined ? {} : {reasoningEffort:effort})})
          if (result?.error) reportFailure(result.error.message)
        } catch (e) { reportFailure(e.message || '未能设置推理等级') }
      }
      function collapse() {
        // Hiding or disabling a focused range sends a blur outside the host menu.
        // Hand focus back before hiding it or starting the asynchronous save.
        row.current?.focus({preventScroll:true})
        setPreview(null)
      }
      function keys(e) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); collapse() }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); commit(active) }
        else if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)) e.stopPropagation()
      }
      return h('div',{className:'fg-effort',hidden:!open,ref:box},
        h('div',{className:'fg-scale',style:{'--steps':levels.length,'--fg-intervals':levels.length-1,'--fg-level':(active/(levels.length-1)*100)+'%'}},
          h('input',{ref:slider,className:'fg-range',type:'range',min:0,max:levels.length-1,step:1,value:active,disabled,
            'aria-label':'推理等级','aria-valuetext':levels[active].name,onKeyDown:keys,
            onChange:e=>setPreview(Number(e.currentTarget.value)),
            onPointerDown:e=>{ if (e.button === 0) e.currentTarget.setPointerCapture(e.pointerId) },
            onPointerUp:e=>{ if (e.button === 0) commit(Number(e.currentTarget.value)) },onPointerCancel:()=>setPreview(index)}),
          ...levels.map(({id,name},i)=>h('span',{key:id ?? 'default',title:name,'aria-hidden':true,
            'data-active':active === i || undefined,onClick:()=>commit(i)},name))))
    }
    // Enhance only DSH's portaled model menu. Keep native buttons, search, busy states,
    // provider badges and selection callbacks; leave third-party detail panes alone.
    function attachModelMenus() {
      modelMenusEnabled = true
      const selector = '[data-model-menu][style*="--dsh-model-anchor"]'
      const radio = 'button[role=menuitemradio]'
      const heading = '[data-menu-group-heading]'
      const managed = '[data-fg-provider]'
      let menu, list, expanded, back, groups = []
      function resetHead(head) {
        for (const attr of ['role','tabindex','aria-expanded','aria-label','data-fg-provider','data-fg-current']) head.removeAttribute(attr)
      }
      function clear() {
        groups.forEach(({head}) => resetHead(head))
        groups = []; list = expanded = undefined
        back?.remove(); back = undefined
        menu?.removeAttribute('data-fg-models')
      }
      function render() {
        const query = !!menu.querySelector('[role=searchbox]')?.value
        for (const {head,id,name,rows} of groups) {
          const current = rows.find(row => row.getAttribute('aria-checked') === 'true')
          const label = current?.title || current?.textContent.trim()
          head.dataset.fgProvider = (label ? label + '   ·   ' : '') + rows.length
          head.toggleAttribute('data-fg-current',!!current)
          head.setAttribute('aria-label',name + (label ? ' · ' + label : '') + ' · ' + rows.length)
          if (query) {
            head.removeAttribute('role'); head.removeAttribute('tabindex'); head.removeAttribute('aria-expanded')
          } else {
            head.setAttribute('role','button'); head.tabIndex = 0
            head.setAttribute('aria-expanded',String(expanded === id))
          }
        }
      }
      function refresh() {
        if (!menu) return
        const next = menu.querySelector(':scope > [role=menu]')
        if (list && list !== next) clear()
        if (!next) {
          const levels = menu.querySelectorAll(':scope > .scrollable > button[role=menuitemradio]')
          if (menu.matches('[role=menu]') && levels.length && [...levels].every(b => b.querySelector('[class*="_modelName"]'))) menu.dataset.fgModels = 'effort'
          else if (menu.querySelector(':scope > button[role=menuitem] [class*="_cellValue"]')) {
            menu.dataset.fgModels = 'root'
            if (!menu.querySelector('[data-fg-effort][aria-expanded=true]')) menu.style.setProperty('--fg-page-height',Math.max(170,parseFloat(getComputedStyle(menu).height))+'px')
          }
          else menu.removeAttribute('data-fg-models')
          return
        }
        // Use the host's own Escape path so the root entry also regains focus.
        if (!back && menu.style?.getPropertyValue('--fg-page-height')) {
          back = document.createElement('button')
          back.type = 'button'; back.className = 'fg-model-back'
          back.setAttribute('aria-label','返回模型设置'); back.title = '返回模型设置 · Esc'
          back.onclick = () => next.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}))
          menu.append(back)
        }
        const found = []
        for (const section of next.querySelectorAll(':scope > [data-menu-group]')) {
          const head = section.querySelector(':scope > '+heading)
          const rows = [...section.querySelectorAll(':scope > '+radio)]
          const id = rows[0]?.querySelector('[data-provider-id]')?.dataset.providerId
          // Never repurpose a heading another plugin has turned into a control.
          if (!id || !head || (!head.matches(managed) && head.matches('[role],[tabindex],[aria-expanded],[aria-label],:has(button)'))) {
            clear(); return
          }
          found.push({head,id,name:head.textContent.trim(),rows})
        }
        if (!found.length) { groups = []; list = next; menu.dataset.fgModels = 'providers'; return }
        if (list !== next) expanded = found.length === 1 && !menu.querySelector('[role=searchbox]')?.value ? found[0].id : null
        list = next; groups = found; menu.dataset.fgModels = 'providers'
        render()
      }
      function toggle(head) {
        const group = groups.find(g => g.head === head)
        if (!group || !head.hasAttribute('aria-expanded')) return
        expanded = expanded === group.id ? null : group.id
        render()
        head.focus({preventScroll:true})
        head.scrollIntoView({block:'nearest'})
        // Keep the clicked header in place unless the first models would be below the fold.
        if (expanded === group.id) group.rows[Math.min(1,group.rows.length-1)]?.scrollIntoView?.({block:'nearest'})
      }
      function click(event) {
        const head = event.target.closest?.(managed)
        if (head) toggle(head)
      }
      function keys(event) {
        if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        const {target,key} = event
        let action
        if (menu.dataset.fgModels === 'effort' && ['ArrowLeft','ArrowRight','Home','End'].includes(key)) {
          const levels = [...menu.querySelectorAll(':scope > .scrollable > '+radio+':enabled')]
          const index = levels.indexOf(target)
          if (index < 0) return
          const to = key === 'Home' ? 0 : key === 'End' ? levels.length-1 : index + (key === 'ArrowRight' ? 1 : -1)
          action = () => levels[Math.max(0,Math.min(to,levels.length-1))].focus()
        } else if (list && groups.length && !menu.querySelector('[role=searchbox]')?.value) {
          const head = target.matches(managed)
          if (head && ['Enter',' ','ArrowLeft','ArrowRight'].includes(key)) {
            action = () => {
              if (!key.startsWith('Arrow') || (key === 'ArrowRight') !== (target.getAttribute('aria-expanded') === 'true')) toggle(target)
            }
          } else if (key === 'ArrowUp' || key === 'ArrowDown') {
            // DSH would otherwise navigate and commit invisible rows from a closed provider.
            const items = groups.flatMap(g => g.id === expanded ? [g.head,...g.rows.filter(row => !row.disabled)] : [g.head])
            const i = items.indexOf(target), step = key === 'ArrowDown' ? 1 : -1
            const to = i < 0 ? (step > 0 ? 0 : items.length-1) : (i+step+items.length)%items.length
            action = () => items[to].focus()
          } else if (target.matches('[role=searchbox]') && (key === 'Enter' || key === 'Tab')) {
            const active = list.querySelector('[data-highlighted]')
            const group = groups.find(g => g.rows.includes(active))
            if (group && group.id !== expanded) action = () => toggle(group.head)
          }
        }
        if (action) { event.preventDefault(); event.stopPropagation(); action() }
      }
      function disconnect() {
        clear()
        menu?.style?.removeProperty('--fg-page-height')
        menu?.removeEventListener('click',click)
        menu?.removeEventListener('keydown',keys,true)
        menu?.removeEventListener('input',render)
        menu = undefined
      }
      function sync(records) {
        if (menu && !menu.isConnected) disconnect()
        if (menu) {
          if (records.some(r => menu.contains(r.target))) refresh()
          return
        }
        // Look only inside newly mounted subtrees, not the entire conversation as it streams.
        if (!records.length) menu = document.querySelector(selector)
        else outer: for (const record of records) {
          for (const node of record.addedNodes) {
            if (node.nodeType !== 1 || !node.isConnected) continue
            menu = node.matches(selector) ? node : node.querySelector(selector)
            if (menu) break outer
          }
        }
        if (!menu) return
        menu.addEventListener('click',click)
        menu.addEventListener('keydown',keys,true)
        menu.addEventListener('input',render)
        refresh()
      }
      const observer = new MutationObserver(sync)
      observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-checked']})
      sync([])
      return () => { modelMenusEnabled = false; observer.disconnect(); disconnect() }
    }
    const railKey = 'dsh.form.glass.rail.v1'
    function loadRail() {
      let data
      try { data = JSON.parse(localStorage.getItem(railKey)) } catch {}
      const ids = value => Array.isArray(value) ? [...new Set(value.filter(id => typeof id === 'string'))] : []
      const range = n => Number.isFinite(n) ? Math.max(0,Math.min(100,n)) : 50
      return { modelMenu:data?.modelMenu !== false, order:ids(data?.order), opacity:range(data?.opacity), grain:range(data?.grain), tucked:data?.tucked === true, hidden:ids(data?.hidden) }
    }
    // Read the same list and localized labels as the native sidebar. Keep pin choices
    // local to FORM, keyed by registration id (not display text or icon position).
    function railSource(ctx) {
      const slot = 'sidebar.panellist'
      return {
        list:() => ctx.slots.entriesOfSlot(slot).map(({options:{id,label,order=0}}) => ({
          id, order, label:(typeof label === 'function' ? label() : label) || id,
        })).sort((a,b) => a.order-b.order),
        subscribe(fn) {
          const off = ctx.slots.subscribe(slot,fn), language = ctx.locale.subscribe(fn)
          return () => { off(); language() }
        },
        open:id => ctx.layout.selectPanel(id),
      }
    }
    let activePanelId = null
    function Dock({source, renderFactorySlot, usePanelInfo}) {
      const [panels, refresh] = R.useState(source.list)
      const [prefs, save] = R.useState(loadRail)
      const {tucked,hidden,order,opacity,grain,modelMenu} = prefs
      R.useLayoutEffect(() => modelMenu ? attachModelMenus() : undefined,[modelMenu])
      const drag = R.useRef(null)
      const [editing, edit] = R.useState(false)
      const more = R.useRef(null), picker = R.useRef(null), fold = R.useRef(null), edge = R.useRef(null)
      const active = usePanelInfo(s => s.activePanelId)
      activePanelId = active ?? null
      const rank = new Map(order.map((id,i) => [id,i]))
      const sorted = [...panels].sort((a,b) => (rank.get(a.id) ?? order.length) - (rank.get(b.id) ?? order.length))
      const pinned = sorted.filter(p => !hidden.includes(p.id))
      function reorder(from,to) {
        const ids = sorted.map(p => p.id), a = ids.indexOf(from), b = ids.indexOf(to)
        if (a < 0 || b < 0 || a === b) return
        ids.splice(a,1); ids.splice(b,0,from)
        save(prev => ({...prev,order:ids}))
      }
      function dragProps(id) {
        return { draggable:true, 'aria-keyshortcuts':'Alt+ArrowUp Alt+ArrowDown',
          onDragStart:e => { drag.current=id; e.dataTransfer.effectAllowed='move'; e.dataTransfer.setData('application/x-form-pin',id) },
          onDragOver:e => { if (drag.current) { e.preventDefault(); e.dataTransfer.dropEffect='move'; e.currentTarget.dataset.fgDrop='' } },
          onDragLeave:e => { delete e.currentTarget.dataset.fgDrop },
          onDrop:e => { if (!drag.current) return; e.preventDefault(); delete e.currentTarget.dataset.fgDrop; reorder(drag.current,id); drag.current=null },
          onDragEnd:() => { drag.current=null },
          onKeyDown:e => {
            if (!e.altKey || !['ArrowUp','ArrowDown'].includes(e.key)) return
            e.preventDefault(); e.stopPropagation()
            reorder(id,pinned[pinned.findIndex(p=>p.id===id)+(e.key==='ArrowUp'?-1:1)]?.id)
          }}
      }
      function slider(label,key,value) {
        return h('label',null,label,h('input',{className:'fg-range',type:'range','aria-label':label,'aria-valuetext':value+'%',min:0,max:100,step:5,value,style:{'--fg-level':value+'%'},onChange:e=>{
          const next = Number(e.target.value); save(prev=>({...prev,[key]:next}))
        }}),h('output',null,value+'%'))
      }
      R.useEffect(() => {
        const update = () => refresh(source.list())
        const off = source.subscribe(update); update(); return off
      },[source])
      R.useLayoutEffect(() => {
        const root = document.documentElement
        root.dataset.fgDock = tucked ? 'in' : 'out'
        return () => { delete root.dataset.fgDock }
      },[tucked])
      R.useEffect(() => {
        try { localStorage.setItem(railKey,JSON.stringify(prefs)) } catch {}
      },[prefs])
      R.useLayoutEffect(() => {
        const style = document.documentElement.style
        if (!style) return
        style.setProperty('--fg-alpha-shift',(opacity-50)*.007)
        style.setProperty('--fg-grain-opacity',grain*.0024)
        return () => { style.removeProperty('--fg-alpha-shift'); style.removeProperty('--fg-grain-opacity') }
      },[opacity,grain])
      function toggle() {
        edit(false); save({...prefs,tucked:!tucked})
        const target = tucked ? fold : edge
        requestAnimationFrame(() => target.current?.focus({preventScroll:true}))
      }
      function dismiss() { edit(false); more.current?.focus({preventScroll:true}) }
      R.useLayoutEffect(() => {
        if (!editing) return
        const outside = e => {
          if (!picker.current?.contains(e.target) && !more.current?.contains(e.target)) edit(false)
        }
        const escape = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dismiss() } }
        document.addEventListener('keydown',escape,true)
        document.addEventListener('pointerdown',outside,true)
        document.addEventListener('focusin',outside,true)
        // Keep the opening position while details grow; CSS clamps to the viewport.
        picker.current.style.setProperty('--fg-anchor',-picker.current.offsetHeight/2+'px')
        picker.current.querySelector('button')?.focus({preventScroll:true})
        return () => {
          document.removeEventListener('keydown',escape,true)
          document.removeEventListener('pointerdown',outside,true)
          document.removeEventListener('focusin',outside,true)
        }
      },[editing])
      function pin(id) {
        save(prev => ({ ...prev,hidden:prev.hidden.includes(id) ? prev.hidden.filter(x => x !== id) : [...prev.hidden,id] }))
      }
      const glyph = (id,size) => h('span',{className:'fg-glyph','aria-hidden':true},renderFactorySlot('sidebar.panel.icon',{id,size,active:id === active}))
      const button = (label,props,...children) => h('button',{type:'button','aria-label':label,...props},...children)
      return h('div',{className:'fg-dock'},
        h('div',{className:'fg-housing', 'aria-hidden':tucked || undefined},
          h('div',{className:'fg-light-mask','aria-hidden':true},h('i',{className:'fg-beam'}),h('i',{className:'fg-hot-tile'})),
          h('div',{className:'fg-stack'},
            button('收起悬浮栏',{className:'fg-fold',ref:fold,onClick:toggle,'aria-expanded':true},icon('fold',14)),
            h('nav',{'aria-label':'固定插件',className:'fg-pins'},...pinned.map(({id,label}) =>
              button(label,{key:id,...dragProps(id),onClick:() => source.open(active === id ? null : id),'aria-current':id === active ? 'page' : undefined},glyph(id,17)))),
            button('更多 · 管理固定图标',{ref:more,className:'fg-more','aria-expanded':editing,'aria-haspopup':'dialog',onClick:() => edit(!editing)},icon('apps',17)))),
        button('展开悬浮栏',{ref:edge,className:'fg-edge',onClick:toggle,'aria-expanded':false,title:'展开悬浮栏'},icon('fold',14)),
        editing && h('section',{className:'fg-picker',ref:picker,role:'dialog','aria-label':'管理固定图标'},
          h('header',null,h('strong',null,'固定到悬浮栏'),h('span',null,pinned.length+' / '+panels.length),button('关闭',{onClick:dismiss},icon('close',15))),
          h('div',{className:'fg-choices'},...sorted.map(({id,label}) => {
            const on = !hidden.includes(id)
            return h('div',{key:id,className:'fg-choice'},
              button('打开'+label,{className:'fg-launch',title:'打开'+label,onClick:() => { dismiss(); source.open(id) }},glyph(id,16),h('span',null,label)),
              button('固定'+label,{className:'fg-pin',role:'switch','aria-checked':on,title:(on?'取消固定':'固定')+label,onClick:() => pin(id)},h('i',null)))
          })),
          h('details',{className:'fg-material'},h('summary',null,'Bauhaus-FORM 设置'),
            slider('不透明度','opacity',opacity),slider('颗粒强度','grain',grain),
            button('模型选择与推理等级',{className:'fg-pin fg-model-setting',role:'switch','aria-checked':modelMenu,
              title:'使用 FORM 供应商折叠和内嵌滑块；与其他插件冲突时可关闭',
              onClick:() => save(prev => ({...prev,modelMenu:!prev.modelMenu}))},
              h('span',null,'模型选择与推理等级',h('small',null,modelMenu ? 'FORM · 供应商折叠 / 内嵌滑块' : '使用原有设计')),h('i',{'aria-hidden':true}))),
          h('footer',null,
            h('span',null,'点名称打开 · 右侧开关固定'),
            button('全部固定',{disabled:pinned.length === panels.length,onClick:() => save({...prefs,hidden:hidden.filter(id => !panels.some(p => p.id === id))})},'全部固定'),
            h('span',null,'拖动常驻图标或 Alt + ↑ ↓'),
            button('恢复默认材质和顺序',{title:'重置玻璃材质与图标顺序',onClick:()=>save({...prefs,opacity:50,grain:50,order:[]})},'重置'))))
    }
    // Guide pins in DSH 0.4 are session-only. Keep FORM's visibility by
    // tab kind, the stable identifier exposed on the native guide buttons.
    const guideKey = 'dsh.form.glass.guide.v1'
    const guideListeners = new Set()
    let excluded = []
    try {
      const saved = JSON.parse(localStorage.getItem(guideKey))
      if (Array.isArray(saved)) excluded = saved.filter(k => typeof k === 'string' && k !== 'files')
    } catch {}
    function subscribeGuide(fn) { guideListeners.add(fn); return () => guideListeners.delete(fn) }
    function setExcluded(next) {
      excluded = next
      try { localStorage.setItem(guideKey,JSON.stringify(next)) } catch {}
      guideListeners.forEach(fn => fn())
    }
    const guideSnapshot = () => excluded
    function GuideChoices({entries,onPinnedChange}) {
      const hidden = R.useSyncExternalStore(subscribeGuide,guideSnapshot)
      const items = entries.filter(e => !e.id.startsWith('files:'))
      if (!items.length) return null
      return h('div',{className:'fg-guide-options',role:'group','aria-label':'开始页按钮'},
        h('strong',null,'开始页按钮'),
        ...items.map(({id,label,pinned}) => {
          const kind = id.split(':')[0]
          const visible = pinned && !hidden.includes(kind)
          return h('button',{key:id,type:'button',role:'menuitemcheckbox','aria-checked':visible,
            className:'fg-pin',onClick:e => {
              e.stopPropagation()
              if (!pinned) onPinnedChange(id,true)
              setExcluded(visible ? [...excluded,kind] : excluded.filter(k => k !== kind))
            }},h('span',null,label),h('i',{'aria-hidden':true}))
        }))
    }
    // Mount after native input docks; leave their own expand/open actions intact.
    function MiniTabs({session}) {
      const ref = R.useRef(null)
      R.useLayoutEffect(() => {
        const strip = ref.current, seat = strip.closest('[data-composer-seat]')
        if (!seat) return
        const entries = [
          ['时间线','.timeline-dock','.timeline-dock-bar','.timeline-dock-percent'],
          ['任务卡','[data-testid="todo-panel"]',null,'[class*="_progress"]'],
        ].map(([label,selector,anchor,progress]) => {
          const make = (name,cls) => {
            const button = document.createElement('button')
            button.type = 'button'; button.className = cls
            button.title = name+label; button.setAttribute('aria-label',button.title)
            return button
          }
          const minus = make('最小化','fg-minimize'), tab = make('恢复','fg-mini-tab')
          minus.textContent = '−'; tab.hidden = true; strip.append(tab)
          let panel, minimized = false, wasDone = false, percentNode, title
          function clearPercent() {
            percentNode?.removeAttribute?.('data-fg-percent'); percentNode = null
          }
          function show(small) {
            minimized = small
            panel?.toggleAttribute('data-fg-minimized',small)
            tab.hidden = !small
          }
          minus.onclick = e => { e.stopPropagation(); show(true); tab.focus({preventScroll:true}) }
          tab.onclick = e => { e.stopPropagation(); show(false); minus.focus({preventScroll:true}) }
          function sync() {
            const next = seat.querySelector(selector)
            if (panel !== next) {
              panel?.removeAttribute('data-fg-minimized'); minus.remove(); panel = next
              wasDone = false; clearPercent()
              if (!panel) minimized = false
              show(minimized)
            }
            if (!panel) return
            const host = anchor ? panel.querySelector(anchor) : panel
            if (host && minus.parentNode !== host) host.append(minus)
            const meter = panel.querySelector(progress)
            let value = meter?.textContent.trim()
            if (anchor && host) {
              const done = host.dataset?.status === 'done'
              const nextTitle = host.querySelector?.('.timeline-dock-title')?.textContent
              if (done && (!wasDone || title !== nextTitle)) show(true)
              if (!done && wasDone) show(false)
              wasDone = done; title = nextTitle
              if (percentNode !== meter) { clearPercent(); percentNode = meter }
              const match = value?.match(/^(\d+(?:[.,]\d+)?)\s*%$/)
              if (match) {
                const n = Number(match[1].replace(',','.'))
                value = (done ? 100 : Math.min(n < 100 ? 99.9 : 100, Math.round(n*10)/10))+'%'
                if (meter.getAttribute('data-fg-percent') !== value) meter.setAttribute('data-fg-percent',value)
              } else clearPercent()
            }
            if (anchor && title) tab.title = '恢复时间线 · '+title
            const text = value ? label+' '+value : label
            if (tab.textContent !== text) tab.textContent = text
          }
          return {sync,dispose() { clearPercent(); show(false); minus.remove(); tab.remove() }}
        })
        // Preserve native text, accessible names and the detailed statistics dialog.
        const stats = '[data-composer-stat] [class*="_pill"] > [class*="_label"]'
        function refresh() {
          entries.forEach(entry => entry.sync())
          for (const el of seat.querySelectorAll?.(stats) || []) {
            const parts = el.textContent.split('·')
            if (parts.length !== 2) { el.removeAttribute('data-fg-reading'); continue }
            const detail = parts[1].trim().replace(/^缓存命中\s*/, '命中 ')
            if (el.getAttribute('data-fg-reading') !== detail) el.setAttribute('data-fg-reading',detail)
          }
        }
        const observer = new MutationObserver(refresh)
        refresh(); observer.observe(seat,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['data-status']})
        return () => { observer.disconnect(); seat.querySelectorAll?.('[data-fg-reading]').forEach(el=>el.removeAttribute('data-fg-reading')); entries.forEach(entry => entry.dispose()) }
      },[session.id])
      return h('div',{ref,className:'fg-mini-tabs',role:'group','aria-label':'已最小化的面板'})
    }
    function Dial() {
      const ref = R.useRef(null)
      R.useLayoutEffect(() => {
        const guide = ref.current.closest('[data-sidebar-right-guide]')
        if (!guide) return
        function layout() {
          // The portal follows its trigger. Keep the grid stable until the menu closes.
          if (guide.querySelector('[class*="_moreAnchor"] [aria-haspopup="menu"][aria-expanded="true"]')) return
          let count = guide.querySelector('[class*="_moreAnchor"]') ? 1 : 0
          for (const button of guide.querySelectorAll('[data-sidebar-right-guide-entry]')) {
            const cell = button.closest('[class*="_entryCell"]') || button
            const hide = excluded.includes(button.dataset.sidebarRightGuideEntry)
            cell.toggleAttribute('data-fg-excluded',hide)
            if (!hide) count++
          }
          const capacity = Math.max(1, Math.floor((guide.clientWidth-16)/84))
          const cols = Math.min(capacity, count === 6 ? 3 : Math.max(1,count))
          guide.style.setProperty('--fg-cols',cols)
          guide.style.setProperty('--fg-rows',Math.max(1, Math.ceil(count / cols)))
        }
        const ro = new ResizeObserver(layout), mo = new MutationObserver(layout)
        const off = subscribeGuide(layout)
        ro.observe(guide); mo.observe(guide,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded']}); layout()
        return () => { off(); ro.disconnect(); mo.disconnect(); guide.querySelectorAll('[data-fg-excluded]').forEach(el => el.removeAttribute('data-fg-excluded')); guide.style.removeProperty('--fg-cols'); guide.style.removeProperty('--fg-rows') }
      },[])
      const [time, refresh] = R.useState(() => new Date())
      R.useEffect(() => {
        let timer
        function tick() { const now = new Date(); refresh(now); timer = setTimeout(tick,60030-Date.now()%60000) }
        tick(); return () => clearTimeout(timer)
      }, [])
      const two = x => String(x).padStart(2,'0')
      return h('div', { className:'fg-dial', ref },
        h('strong', null, two(time.getHours())+':'+two(time.getMinutes())),
        h('span', null, `${two(time.getMonth()+1)} / ${two(time.getDate())}　周${'日一二三四五六'[time.getDay()]}`))
    }
    // Same mount and resource scheme as dsh-remote. Never list the active
    // machine without a session binding, or fall back to the partial mirror.
    async function sshGet(route, query, signal) {
      const base = window.location.protocol === 'dsh-app:' ? '/api/' : new URL('.', document.baseURI).pathname
      const response = await fetch(base + 'dsh-remote/' + route + '?' + new URLSearchParams(query), {signal, cache:'no-store'})
      const data = await response.json().catch(() => null)
      if (!response.ok || !data || data.error) throw new Error(data?.error || '远程文件服务不可用')
      return data
    }
    // The native tree uses slash-separated view keys. Keep the actual SSH
    // address separate so Windows servers also open the original path.
    function SshTree({sessionId,cwd,onOpen,renderFactorySlot}) {
      const [levels,setLevels] = R.useState(new Map())
      const [requests] = R.useState(() => new Map())
      function cancel(key) {
        for (const [id,controller] of requests) if (id === key || id.startsWith(key+'/')) {
          controller.abort(); requests.delete(id)
        }
      }
      function load(key,path) {
        cancel(key)
        const controller = new AbortController(), signal = controller.signal
        requests.set(key,controller)
        setLevels(old => {
          const next = new Map(old)
          for (const id of old.keys()) if (id.startsWith(key+'/')) next.delete(id)
          return next.set(key,{loading:true})
        })
        function finish(value) {
          if (signal.aborted) return
          requests.delete(key)
          setLevels(old => new Map(old).set(key,value))
        }
        async function read() {
          if (!sessionId) throw new Error('未选择 SSH 会话')
          const query = /^(ssh|dshremote):\/\//i.test(cwd) ? {sessionId} : {sessionId,local:cwd}
          const root = path ?? (await sshGet('resolve-mirror',query,signal)).remotePath
          if (!root) throw new Error('未找到此会话绑定的远程目录')
          const data = await sshGet('ls',{...query,path:root},signal)
          if (data.missing || !Array.isArray(data.items) || data.bound === false) throw new Error('远程目录不存在或会话未绑定')
          const entries = data.items.filter(i => i.name && i.name !== '.' && i.name !== '..').map(i => ({
            name:i.name, path:key+'/'+i.name, meta:{kind:i.type==='dir'?'directory':'file',
              remote:i.path || root.replace(/[\\/]+$/, '') + '/' + i.name}
          }))
          finish({entries})
        }
        read().catch(e => finish({failure:h('button',{type:'button',onClick:()=>load(key,path)},e.message+' · 点击重试')}))
      }
      R.useEffect(() => { load(''); return () => cancel('') },[sessionId,cwd])
      function toggle(entry,open) {
        if (open) return load(entry.path,entry.meta.remote)
        cancel(entry.path)
        setLevels(old => new Map([...old].filter(([id])=>id!==entry.path && !id.startsWith(entry.path+'/'))))
      }
      const entries=[], directories=Object.create(null), expanded=[]
      for (const [key,level] of levels) {
        if (key) expanded.push(key)
        directories[key]=level
        if (level.entries) for (const entry of level.entries) entries.push(entry)
      }
      return h(R.Fragment,null,
        h('button',{type:'button',className:'fg-ssh-refresh',onClick:()=>load(''),title:'刷新远程目录','aria-label':'刷新远程目录'},icon('refresh')),
        h('div',{className:'fg-ssh-scroll'},renderFactorySlot('sidebar.files.tree',{
          root:'',entries,directories,expanded,onToggle:toggle,
          onOpen:entry=>onOpen('dsh-resource://dsh-remote/'+encodeURIComponent(sessionId)+'/'+encodeURIComponent(entry.meta.remote))
        },{fallback:'文件树不可用'})))
    }
    function Workbench({ title, kind, sessionId, useTabInfo, renderFactorySlot, useSessions }) {
      const { tab, panel } = useTabInfo()
      const cwd = useSessions(s => directory(s,sessionId))
      const where = locationOf(cwd)
      const onOpen = R.useCallback(address => {
        if (panel.isFloating) tab.actions.openResource(address)
        else tab.actions.openResource(address, {paneId: panel.id})
      }, [panel.id, panel.isFloating, tab.actions])
      const full = () => { tab.actions.openTab(kind,{replaceTab:true}); tab.actions.close() }
      const label = typeof cwd === 'string' && cwd.split(/[\\/]/).filter(Boolean).pop() || title
      return h(R.Fragment, null, h(Dial), h('section', {className:'fg-files', 'data-fg-ssh':where==='ssh'||undefined},
        h('button', {type:'button', onClick:full, title:'打开完整文件面板', className:'fg-path'},
          where && h('b', {'data-fg-kind':where}, icon(where,13), where === 'ssh' ? 'SSH' : '本地'), h('span',{title:cwd},label), icon('expand')),
        cwd ? h('div', {className:'fg-tree', 'data-files-content':''}, where === 'ssh' ? (tab.visible === false ? null : h(SshTree,{key:JSON.stringify([sessionId,cwd]),sessionId,cwd,onOpen,renderFactorySlot})) : renderFactorySlot('sidebar.files.navigator',{useTabInfo,page:true,onOpen},{fallback:null})) : null))
    }
    // Header buttons expose no id in DSH 0.4. Read the same view and pin snapshots
    // as the stock header. Never guess which of two equal labels is the dashboard.
    function contextTabs(slots) {
      let hooks, contextId, unsubscribe = []
      function update() {
        const tabs = hooks?.conversationViews?.getSnapshot() || []
        const hidden = hooks?.entryActions?.getSnapshot() ? hooks.entryPins.getSnapshot() : []
        const visible = [...tabs.filter(t => t.id === 'chat'), ...tabs.filter(t => t.id !== 'chat' && !hidden.includes(t.id))]
        for (const strip of document.querySelectorAll('[data-conversation-tabs]')) {
          const buttons = [...strip.querySelectorAll('button[role=tab]')]
          const matches = buttons.every((b,i) => b.textContent === visible[i]?.label)
          buttons.forEach((b,i) => b.toggleAttribute('data-fg-stats', matches && visible[i].id === contextId && visible[i].label === '上下文'))
        }
      }
      function reset() {
        unsubscribe.forEach(stop => stop()); unsubscribe = []; hooks = contextId = undefined
      }
      function connect() {
        reset()
        const entry = slots.entriesOfSlot('conversation.view').find(e => e.module === 'dsh-context' && e.options.id === 'context')
        const header = slots.entriesOfSlot('conversation.session.header')[0]
        if (entry && header?.module === '@deepseek-ai/dsh-client-ui-conversation') {
          // The stock header exposes shared stores, independent of session actions.
          try { hooks = header.inject?.()?.hooks } catch { hooks = undefined }
          if ([hooks?.conversationViews,hooks?.entryPins,hooks?.entryActions].every(s => s?.getSnapshot && s.subscribe)) {
            contextId = entry.options.id
            unsubscribe = [hooks.conversationViews,hooks.entryPins,hooks.entryActions].map(store => store.subscribe(update))
          } else hooks = undefined
        }
        update()
      }
      const off = ['conversation.view','conversation.session.header'].map(name => slots.subscribe(name,connect))
      connect()
      return { update, dispose() { off.forEach(stop => stop()); reset(); update() } }
    }
    function install(form, workspaces, sessions, selectPanel, slots) {
      const root = document.documentElement
      const style = document.createElement('style'), art = document.createElement('style')
      style.textContent = css
      document.head.append(style, art)
      let nav, foot, rail, beam, tile, hot, pending, previous, modeKey, previousScope
      const reduced = matchMedia('(prefers-reduced-motion: reduce)')
      function paint() {
        const {mode, hue, scope} = form.getSnapshot()
        if (previousScope !== scope) { previousScope = scope; root.dataset.fgScope = scope; queue() }
        if (modeKey === mode+hue) return
        modeKey = mode+hue
        const [ink, gem, secondary, silverInk, nightInk = gem, onGem] = palette[hue], night = mode === 'dark'
        const print = poster.replaceAll('GEM',gem).replaceAll('SECOND',secondary).replaceAll('FRONT',night ? '#f6f3e9' : '#161719').replaceAll('REVERSE',night ? '#141619' : '#faf9f5')
        root.dataset.formGlass = mode
        art.textContent = `html[data-form-glass]{--fg-a:${night ? nightInk : mode === 'mist' ? silverInk : ink};--gem:${gem};${onGem ? `--fg-on-gem:${onGem};--fg-hover-mix:black;` : ''}--ink:${ink};${hue === 'orange' ? '--ssh:'+(night ? '#80e0de' : '#00484a')+';' : ''}--poster:url("data:image/svg+xml,${encodeURIComponent(print)}")}`
      }
      // Use actual heights, including added plugin actions; never move React nodes.
      const tip = document.createElement('div')
      tip.className = 'fg-tooltip'; tip.hidden = true; tip.setAttribute('aria-hidden','true'); document.body.append(tip)
      let tipTimer
      function resetTile() {
        if (hot) tile?.style.removeProperty('transform')
        hot = null
      }
      function placeTile(button) {
        if (hot === button) return
        if (!button) return resetTile()
        hot = button
        const y = button.getBoundingClientRect().top - tile.parentElement.getBoundingClientRect().top
        tile.style.transform = `translate3d(0,${y}px,0)`
      }
      const hide = () => { clearTimeout(tipTimer); if (!tip.hidden) tip.hidden = true }
      function describe(e) {
        if (e.type === 'pointerover') enter(e)
        const button = e.target.closest?.('button[aria-label]')
        if (!button || !nav?.contains(button) || e.pointerType === 'touch') return hide()
        // Programmatic focus can land before the glass has finished sliding.
        if (e.type === 'focusin' && (!button.matches(':focus-visible') || button.matches('.fg-fold,.fg-more'))) return hide()
        if (nav.querySelector('.fg-more[aria-expanded=true]')) return hide()
        if (e.relatedTarget?.nodeType && button.contains(e.relatedTarget)) return
        hide()
        // Passing over several icons should not measure and paint each tooltip.
        tipTimer = setTimeout(() => {
          if (!button.isConnected || !button.matches(':hover,:focus-visible') || root.dataset.fgDock === 'in') return
          const bounds = button.getBoundingClientRect()
          tip.textContent = button.getAttribute('aria-label')
          tip.style.left = bounds.right+13+'px'; tip.style.top = bounds.top+bounds.height/2+'px'; tip.hidden = false
        }, e.type === 'focusin' ? 0 : 145)
      }
      const events = [['pointerover',describe],['pointerout',e => { if (!e.target.closest?.('button')?.contains(e.relatedTarget)) hide() }],['focusin',describe],['focusout',hide],['pointerdown',hide],['pointercancel',hide],['scroll',() => { hide(); resetTile() }],['keydown',hide]]
      for (const [event,listener] of events) document.addEventListener(event,listener,true)
      function measure() {
        if (!nav?.isConnected || !foot?.isConnected) return
        resetTile()
        const head = nav.offsetHeight+'px', tail = foot.offsetHeight+'px'
        for (const node of [nav.closest('.fg-dock'),foot]) {
          node.style.setProperty('--fg-stack-h',head)
          node.style.setProperty('--fg-foot-h',tail)
        }
        hide()
      }
      const sizes = new ResizeObserver(measure)
      let brandNode, brandAttrs
      function trackBrand(node) {
        if (node === brandNode) return
        if (brandNode) for (const [key,value] of brandAttrs) {
          if (value === null) brandNode.removeAttribute(key)
          else brandNode.setAttribute(key,value)
        }
        brandNode = node
        brandAttrs = node && ['aria-label','aria-keyshortcuts','title'].map(key => [key,node.getAttribute(key)])
      }
      function detach() {
        clear()
        trackBrand(null)
        hide()
        sizes.disconnect()
        if (rail) delete rail.dataset.fgRail
        for (const node of [nav?.closest('.fg-dock'),foot]) {
          node?.style.removeProperty('--fg-stack-h'); node?.style.removeProperty('--fg-foot-h')
        }
        resetTile(); tile = beam = null
        nav = foot = rail = null
      }
      function scan() {
        pending = 0
        tabs.update()
        const area = document.querySelector('[data-sidebar-scrollport]')
        const next = document.querySelector('.fg-stack')
        const footer = document.querySelector('[class*="_footArea"]:has(.fg-settings)')
        const base = footer?.parentElement
        if (nav !== next || footer !== foot || rail !== base) {
          detach()
          if (next && footer && base) {
            rail = base; nav = next; foot = footer; rail.dataset.fgRail = ''
            beam = nav.parentElement.querySelector('.fg-beam')
            tile = beam.nextElementSibling
            sizes.observe(nav); sizes.observe(foot); measure()
          }
        }
        const brand = rail?.querySelector('button[class*="_brand"]')
        trackBrand(brand)
        if (brand) {
          if (brand.getAttribute('aria-label') !== '返回当前会话') brand.setAttribute('aria-label','返回当前会话')
          if (brand.hasAttribute('aria-keyshortcuts')) brand.removeAttribute('aria-keyshortcuts')
          if (brand.hasAttribute('title')) brand.removeAttribute('title')
        }
        if (!area) return
        const kinds = new Map(), parents = new Map()
        for (const item of workspaces.getSnapshot()?.items || []) {
          const type = locationOf(item.path)
          kinds.set('workspace:'+item.workspaceId,type)
          for (const id of item.sessionIds || []) parents.set(id,type)
        }
        const snapshot = sessions.getSnapshot(), filter = form.getSnapshot().scope
        const sections = new Map()
        let hasMatch = false
        for (const row of area.querySelectorAll('[data-row-key]')) {
          const key = row.dataset.rowKey, id = key.slice(key.indexOf(':')+1)
          const isProject = key.startsWith('workspace:')
          if (!isProject && !key.startsWith('session:')) continue
          const kind = isProject ? kinds.get(key) : locationOf(directory(snapshot,id)) || parents.get(id)
          if (row.dataset.fgKind !== kind) {
            if (kind) row.dataset.fgKind = kind; else delete row.dataset.fgKind
          }
          if (kind === filter) hasMatch = true
          const visible = !kind || filter === 'all' || filter === kind
          row.toggleAttribute('data-fg-skip', !visible && !isProject)
          const group = row.closest('[class*="_groupSection"]')
          if (group) sections.set(group, visible || sections.get(group) || false)
          else if (isProject) row.toggleAttribute('data-fg-skip', !visible)
        }
        // Propagate visibility to ancestor groups once, not all pairs of groups.
        for (const [group,visible] of sections) if (visible) {
          for (let p = group.parentElement; p && p !== area; p = p.parentElement) {
            if (sections.has(p)) sections.set(p,true)
          }
        }
        for (const [group,visible] of sections) group.toggleAttribute('data-fg-skip',!visible)
        area.toggleAttribute('data-fg-empty',filter !== 'all' && !hasMatch)
      }
      function queue() { if (!pending) pending = requestAnimationFrame(scan) }
      const tabs = contextTabs(slots)
      const mount = '[data-sidebar-scrollport],.fg-stack,.fg-settings,button[class*="_brand"],[data-conversation-tabs]'
      const observer = new MutationObserver(records => {
        if (records.some(rec => rec.attributeName === 'data-sidebar-scrollport' || rec.target.matches?.('button[class*="_brand"]') ||
          rec.target.closest?.('[data-sidebar-scrollport],[data-conversation-tabs]') ||
          (rail && (!rail.isConnected || !nav.isConnected || !foot.isConnected)) ||
          [...rec.addedNodes,...rec.removedNodes].some(n => n.nodeType === 1 && (n.matches(mount) || n.querySelector(mount))))) queue()
      })
      observer.observe(document.body, { childList:true, subtree:true, attributes:true, attributeFilter:['data-sidebar-scrollport','data-row-key','aria-label'] })
      // Track only the hovered glass rail or poster. No document-wide move loop.
      let lightFrame = 0, surface = null, target, x, y
      function clear() {
        if (lightFrame) cancelAnimationFrame(lightFrame)
        lightFrame = 0
        surface?.removeEventListener('pointermove',move)
        surface?.removeEventListener('pointerleave',clear)
        surface?.removeEventListener('pointercancel',clear)
        surface = target = null
        resetTile()
        if (previous && previous === beam) beam.style.removeProperty('transform')
        else if (previous) { previous.removeAttribute('data-fg-poster'); previous.style.removeProperty('--tilt') }
        previous = null
      }
      function shine() {
        lightFrame = 0
        if (!surface?.isConnected || reduced.matches) return clear()
        if (beam && (surface === nav.parentElement || surface === foot)) {
          placeTile(target.closest?.('.fg-pins button,.fg-more'))
          beam.style.transform = `translate3d(0,calc(${Math.round(y)}px - var(--dock-y) - 68px),0)`
          previous = beam; return
        }
        const rect = surface.getBoundingClientRect(), art = getComputedStyle(surface,'::before')
        const dx = x - rect.left - rect.width/2, dy = y - rect.top, width = parseFloat(art.width)
        if (art.display === 'none' || !(Math.abs(dx) <= width/2 && dy >= 0 && dy <= parseFloat(art.height))) {
          if (previous) { previous.removeAttribute('data-fg-poster'); previous.style.removeProperty('--tilt'); previous = null }
          return
        }
        surface.toggleAttribute('data-fg-poster',true)
        surface.style.setProperty('--tilt',(dx/width*6).toFixed(1)+'deg')
        previous = surface
      }
      function move(e) {
        if (e.pointerType === 'touch' || reduced.matches) return clear()
        target = e.target; x = e.clientX; y = e.clientY
        if (!lightFrame) lightFrame = requestAnimationFrame(shine)
      }
      function enter(e) {
        const el = e.target
        const next = beam && nav.parentElement?.contains(el) ? nav.parentElement : beam && foot.contains(el) ? foot :
          el.matches?.('[class*="_composerHero"]') ? el : null
        if (next === surface) return
        if (surface) clear()
        if (!next || reduced.matches || e.pointerType === 'touch') return
        surface = next
        surface.addEventListener('pointermove',move,{passive:true})
        surface.addEventListener('pointerleave',clear)
        surface.addEventListener('pointercancel',clear)
        move(e)
      }
      function brandClick(e) {
        const logo = e.target.closest?.('button[class*="_brand"]')
        if (!logo || !logo.closest?.('[data-fg-rail]')) return
        // Intercept the native new-session click in capture phase.
        e.preventDefault(); e.stopImmediatePropagation(); hide()
        if (activePanelId) selectPanel(null)
      }
      document.addEventListener('click',brandClick,true)
      const off = [form.subscribe(paint),workspaces.subscribe(queue),sessions.subscribe(queue)]
      paint(); queue()
      return () => {
        off.forEach(stop => stop()); sizes.disconnect(); observer.disconnect(); tabs.dispose()
        cancelAnimationFrame(pending)
        document.removeEventListener('click',brandClick,true)
        detach()
        hide(); tip.remove(); for (const [event,listener] of events) document.removeEventListener(event,listener,true)
        for (const k of ['kind','skip','empty']) document.querySelectorAll(`[data-fg-${k}]`).forEach(n => n.removeAttribute('data-fg-'+k))
        style.remove(); art.remove(); delete root.dataset.formGlass; delete root.dataset.fgScope
      }
    }
    return {
      inject: ['theme','slots','sessions','workspaces','shortcuts','layout','locale'],
      apply(ctx) {
        const form = preferences(ctx.theme)
        const shortcuts = ctx.get('shortcuts')
        ctx.on('theme/change', () => form.sync())
        ctx.effect(() => install(form,ctx.get('workspaces').list,ctx.get('sessions').list,id => ctx.layout.selectPanel(id),ctx.slots), 'FORM surfaces')
        const add = (name, options, component) => ctx.slots.inject(name, () => ctx.slots.register({ name, ...options },component))
        // Optional host service: if absent or incompatible, keep the stock effort pane.
        ctx.inject?.(['modelDirectories'],scope => {
          const name = 'conversation.input.model.options'
          scope.slots.inject(name,() => scope.slots.register({name,id:'form.effort',order:-10000,inject:sessionId => {
            if (!modelMenusEnabled) return {}
            try { return {directory:scope.get('modelDirectories').directoryFor(sessionId)} } catch { return {} }
          }},EffortOption))
        })
        const source = railSource(ctx)
        add('conversation.input.dock',{id:'form.mini.tabs',order:100},MiniTabs)
        add('shell.overlay',{id:'form.rail',order:10,inject:() => ({source})},Dock)
        add('sidebar.session.action',{id:'form.controls',order:90,inject:() => ({hooks:{form},update:form.update})},Controls)
        add('sidebar.footer.action',{id:'form.settings',order:90,inject:() => ({open:() => shortcuts.registry.invoke('settings.open',{region:'page',modal:null,target:null})})},Settings)
        add('sidebar.right.tab.guide.actions',{id:'form.guide.visibility',order:-10},GuideChoices)
        add('sidebar.right.tab.guide.entry',{key:'@deepseek-ai/dsh-client-ui-sidebar-files'},Workbench)
        // Protocolo Sombra blank-home backdrop (dark + purple only); see src/sombra.js.
        add('conversation.hero.frame',{id:'sombra-hero',order:100},createSombra(R,form))
      },
    }
  },
})
