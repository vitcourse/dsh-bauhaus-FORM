window.__ModuleLoader__.load({
  id: 'dsh-form-glass',
  factory(require) {
    const R = require('react'), h = R.createElement
    const css = /*THEME*/, poster = /*PRINT*/
    const modes = ['light', 'mist', 'dark']
    const hues = ['green', 'purple', 'orange']
    // Foreground on porcelain, key color, poster counterpoint, foreground on silver.
    const palette = {
      green: ['#006744', '#00835b', '#ff592e', '#00482e', '#45dba6', '#ffffff'],
      purple: ['#654c6f', '#654c6f', '#ffc33b', '#33213f', '#caa7df', '#f2e9ff'],
      orange: ['#922e00', '#ff783e', '#007dff', '#782200'],
    }
    const shapes = {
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
    const railKey = 'dsh.form.glass.rail.v1'
    function loadRail() {
      let data
      try { data = JSON.parse(localStorage.getItem(railKey)) } catch {}
      return { tucked:data?.tucked === true, hidden:Array.isArray(data?.hidden) ? data.hidden.filter(id => typeof id === 'string') : [] }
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
      const [{tucked,hidden}, save] = R.useState(loadRail)
      const [editing, edit] = R.useState(false)
      const more = R.useRef(null), picker = R.useRef(null), fold = R.useRef(null), edge = R.useRef(null)
      const active = usePanelInfo(s => s.activePanelId)
      activePanelId = active ?? null
      const pinned = panels.filter(p => !hidden.includes(p.id))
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
        try { localStorage.setItem(railKey,JSON.stringify({tucked,hidden})) } catch {}
      },[tucked,hidden])
      function toggle() {
        edit(false); save({tucked:!tucked,hidden})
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
              button(label,{key:id,onClick:() => source.open(active === id ? null : id),'aria-current':id === active ? 'page' : undefined},glyph(id,17)))),
            button('更多 · 管理固定图标',{ref:more,className:'fg-more','aria-expanded':editing,'aria-haspopup':'dialog',onClick:() => edit(!editing)},icon('apps',17)))),
        button('展开悬浮栏',{ref:edge,className:'fg-edge',onClick:toggle,'aria-expanded':false,title:'展开悬浮栏'},icon('fold',14)),
        editing && h('section',{className:'fg-picker',ref:picker,role:'dialog','aria-label':'管理固定图标'},
          h('header',null,h('strong',null,'固定到悬浮栏'),h('span',null,pinned.length+' / '+panels.length),button('关闭',{onClick:dismiss},icon('close',15))),
          h('div',{className:'fg-choices'},...panels.map(({id,label}) => {
            const on = !hidden.includes(id)
            return h('div',{key:id,className:'fg-choice'},
              button('打开'+label,{className:'fg-launch',title:'打开'+label,onClick:() => { dismiss(); source.open(id) }},glyph(id,16),h('span',null,label)),
              button('固定'+label,{className:'fg-pin',role:'switch','aria-checked':on,title:(on?'取消固定':'固定')+label,onClick:() => pin(id)},h('i',null)))
          })),
          h('footer',null,h('span',null,'点名称打开 · 右侧开关固定'),button('全部固定',{disabled:pinned.length === panels.length,onClick:() => save({tucked,hidden:hidden.filter(id => !panels.some(p => p.id === id))})},'全部固定'))))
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
          let panel, minimized = false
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
              if (!panel) minimized = false
              show(minimized)
            }
            if (!panel) return
            const host = anchor ? panel.querySelector(anchor) : panel
            if (host && minus.parentNode !== host) host.append(minus)
            const value = panel.querySelector(progress)?.textContent.trim()
            const text = value ? label+' '+value : label
            if (tab.textContent !== text) tab.textContent = text
          }
          return {sync,dispose() { show(false); minus.remove(); tab.remove() }}
        })
        const refresh = () => entries.forEach(entry => entry.sync())
        const observer = new MutationObserver(refresh)
        refresh(); observer.observe(seat,{subtree:true,childList:true,characterData:true})
        return () => { observer.disconnect(); entries.forEach(entry => entry.dispose()) }
      },[session.id])
      return h('div',{ref,className:'fg-mini-tabs',role:'group','aria-label':'已最小化的面板'})
    }
    function Dial() {
      const ref = R.useRef(null)
      R.useLayoutEffect(() => {
        const guide = ref.current.closest('[data-sidebar-right-guide]')
        if (!guide) return
        function layout() {
          let count = guide.querySelector('[class*="_moreAnchor"]') ? 1 : 0
          for (const button of guide.querySelectorAll('[data-sidebar-right-guide-entry]')) {
            const cell = button.closest('[class*="_entryCell"]') || button
            const hide = excluded.includes(button.dataset.sidebarRightGuideEntry)
            cell.toggleAttribute('data-fg-excluded',hide)
            if (!hide) count++
          }
          const cols = Math.max(1, Math.min(count, Math.floor((guide.clientWidth-16)/84)))
          guide.style.setProperty('--fg-cols',cols)
          guide.style.setProperty('--fg-rows',Math.max(1, Math.ceil(count / cols)))
        }
        const ro = new ResizeObserver(layout), mo = new MutationObserver(layout)
        const off = subscribeGuide(layout)
        ro.observe(guide); mo.observe(guide,{childList:true}); layout()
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
      return h(R.Fragment, null, h(Dial), h('section', {className:'fg-files'},
        h('button', {type:'button', onClick:full, title:'打开完整文件面板', className:'fg-path'},
          where && h('b', {'data-fg-kind':where}, icon(where,13), where === 'ssh' ? 'SSH' : '本地'), h('span',{title:cwd},label), icon('expand')),
        cwd ? h('div', {className:'fg-tree', 'data-files-content':''}, renderFactorySlot('sidebar.files.navigator',{useTabInfo,page:true,onOpen},{fallback:null})) : null))
    }
    function install(form, workspaces, sessions, selectPanel) {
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
      function detach() {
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
        const brand = rail.querySelector('button[class*="_brand"]')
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
        for (const row of area.querySelectorAll('[data-row-key]')) {
          const key = row.dataset.rowKey, id = key.slice(key.indexOf(':')+1)
          const isProject = key.startsWith('workspace:')
          if (!isProject && !key.startsWith('session:')) continue
          const kind = isProject ? kinds.get(key) : locationOf(directory(snapshot,id)) || parents.get(id)
          if (row.dataset.fgKind !== kind) {
            if (kind) row.dataset.fgKind = kind; else delete row.dataset.fgKind
          }
          const visible = !kind || filter === 'all' || filter === kind
          row.toggleAttribute('data-fg-skip', !visible && !isProject)
          const group = row.closest('[class*="_groupSection"]')
          if (group) sections.set(group, visible || sections.get(group) || false)
          else if (isProject) row.toggleAttribute('data-fg-skip', !visible)
        }
        for (const [group, visible] of sections) group.toggleAttribute('data-fg-skip', !visible && ![...sections].some(([other, show]) => show && group.contains(other)))
        const empty = ![...area.querySelectorAll('[data-row-key][data-fg-kind]')].some(row => row.dataset.fgKind === filter)
        area.toggleAttribute('data-fg-empty', filter !== 'all' && empty)
      }
      function queue() { if (!pending) pending = requestAnimationFrame(scan) }
      const mount = '[data-sidebar-scrollport],.fg-stack,.fg-settings,button[class*="_brand"]'
      const observer = new MutationObserver(records => {
        if (records.some(rec => rec.attributeName === 'data-sidebar-scrollport' || rec.target?.matches?.('button[class*="_brand"]') || rec.target.closest?.('[data-sidebar-scrollport]') || (rail && (!rail.isConnected || !nav.isConnected || !foot.isConnected)) || [...rec.addedNodes,...rec.removedNodes].some(n => n.nodeType === 1 && (n.matches(mount) || n.querySelector(mount))))) queue()
      })
      observer.observe(document.body, { childList:true, subtree:true, attributes:true, attributeFilter:['data-sidebar-scrollport','data-row-key','aria-label'] })
      let lightFrame, point
      function clear() {
        resetTile()
        if (previous?.classList.contains('fg-beam')) previous.style.removeProperty('transform')
        previous?.removeAttribute('data-fg-poster')
        previous?.style.removeProperty('--tilt'); previous?.style.removeProperty('--mx'); previous?.style.removeProperty('--my'); previous = null
      }
      function shine() {
        lightFrame = 0
        // Move the two pre-painted layers together. Measure only when entering a different button.
        if (beam && (nav.parentElement?.contains(point.target) || foot.contains(point.target))) {
          if (previous !== beam) clear()
          placeTile(point.target.closest('.fg-pins button,.fg-more'))
          beam.style.transform = `translate3d(0,calc(${Math.round(point.clientY)}px - var(--dock-y) - 68px),0)`
          previous = beam; return
        }
        const el = point.target.closest?.('[data-composer-card],.fg-switches,[data-sidebar-right-guide] button,[data-fg-rail] button,.fg-dock button,[class*="_composerHero"]')
        if (previous !== el) clear()
        if (!el) return
        const r = el.getBoundingClientRect()
        // The poster is ::before, so its pointer target is the entire hero stack.
        // Ignore the stack’s margins and controls; never propagate pointer coordinates to the card.
        if (el.matches('[class*="_composerHero"]')) {
          if (el !== point.target) return clear()
          const poster = getComputedStyle(el, '::before')
          const x = point.clientX-r.left-r.width/2, y = point.clientY-r.top
          const width = parseFloat(poster.width)
          if (poster.display === 'none' || !(Math.abs(x) <= width/2 && y >= 0 && y <= parseFloat(poster.height))) return clear()
          el.toggleAttribute('data-fg-poster',true)
          el.style.setProperty('--tilt', (x/width*7).toFixed(1)+'deg')
          previous = el; return
        }
        el.style.setProperty('--mx', Math.round(point.clientX-r.left)+'px')
        el.style.setProperty('--my', Math.round(point.clientY-r.top)+'px')
        previous = el
      }
      function move(e) {
        if (reduced.matches || e.pointerType === 'touch') return
        point = e; if (!lightFrame) lightFrame = requestAnimationFrame(shine)
      }
      function brandClick(e) {
        const logo = e.target.closest?.('button[class*="_brand"]')
        if (!logo || !logo.closest?.('[data-fg-rail]')) return
        // Intercept the native new-session click in capture phase.
        e.preventDefault(); e.stopImmediatePropagation(); hide()
        if (activePanelId) selectPanel(null)
      }
      document.addEventListener('click',brandClick,true)
      document.addEventListener('pointermove',move,{passive:true})
      document.addEventListener('pointerleave',clear)
      const off = [form.subscribe(paint),workspaces.subscribe(queue),sessions.subscribe(queue)]
      paint(); queue()
      return () => {
        off.forEach(stop => stop()); sizes.disconnect(); observer.disconnect()
        cancelAnimationFrame(pending); cancelAnimationFrame(lightFrame)
        document.removeEventListener('click',brandClick,true)
        document.removeEventListener('pointermove',move); document.removeEventListener('pointerleave',clear)
        clear(); detach()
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
        ctx.effect(() => install(form,ctx.get('workspaces').list,ctx.get('sessions').list,id => ctx.layout.selectPanel(id)), 'FORM surfaces')
        const add = (name, options, component) => ctx.slots.inject(name, () => ctx.slots.register({ name, ...options },component))
        const source = railSource(ctx)
        add('conversation.input.dock',{id:'form.mini.tabs',order:100},MiniTabs)
        add('shell.overlay',{id:'form.rail',order:10,inject:() => ({source})},Dock)
        add('sidebar.session.action',{id:'form.controls',order:90,inject:() => ({hooks:{form},update:form.update})},Controls)
        add('sidebar.footer.action',{id:'form.settings',order:90,inject:() => ({open:() => shortcuts.registry.invoke('settings.open',{region:'page',modal:null,target:null})})},Settings)
        add('sidebar.right.tab.guide.actions',{id:'form.guide.visibility',order:-10},GuideChoices)
        add('sidebar.right.tab.guide.entry',{key:'@deepseek-ai/dsh-client-ui-sidebar-files'},Workbench)
      },
    }
  },
})
