window.__ModuleLoader__.load({
  id: 'dsh-form-glass',
  factory(require) {
    const R = require('react'), h = R.createElement
    const css = /*THEME*/, poster = /*PRINT*/
    const modes = ['light', 'mist', 'dark']
    const hues = ['green', 'purple', 'orange']
    // Foreground on porcelain, key color, poster counterpoint, foreground on silver.
    const palette = {
      green: ['#005a3c', '#3bd69f', '#ff592e', '#00482e'],
      purple: ['#562197', '#b89aff', '#ffc33b', '#4d178a'],
      orange: ['#922e00', '#ff783e', '#007dff', '#782200'],
    }
    const shapes = {
      light: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
      mist: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 3v18M8 5v14M5 8v8',
      dark: 'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z',
      local: 'M3 4h18v13H3zM8 21h8m-4-4v4',
      ssh: 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
      settings: 'M4 7h4m5 0h7M4 17h8m5 0h3M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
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
    function Settings({ wide, open }) {
      return wide ? h('button', {type:'button', className:'fg-settings', title:'设置', 'aria-label':'设置', onClick:open}, icon('settings',18)) : null
    }
    function Dial() {
      const ref = R.useRef(null)
      R.useLayoutEffect(() => {
        const guide = ref.current.closest('[data-sidebar-right-guide]')
        if (!guide) return
        function layout() {
          const count = guide.querySelectorAll('[data-sidebar-right-guide-entry]').length + (guide.querySelector('[class*="_moreAnchor"]') ? 1 : 0)
          const cols = Math.max(1, Math.min(count, Math.floor((guide.clientWidth-16)/84)))
          guide.style.setProperty('--fg-cols',cols)
          guide.style.setProperty('--fg-rows',Math.max(1, Math.ceil(count / cols)))
        }
        const ro = new ResizeObserver(layout), mo = new MutationObserver(layout)
        ro.observe(guide); mo.observe(guide,{childList:true}); layout()
        return () => { ro.disconnect(); mo.disconnect(); guide.style.removeProperty('--fg-cols'); guide.style.removeProperty('--fg-rows') }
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
    function install(form, workspaces, sessions) {
      const root = document.documentElement
      const style = document.createElement('style'), art = document.createElement('style')
      style.textContent = css
      document.head.append(style, art)
      let nav, foot, rail, pending, previous, modeKey, previousScope
      const reduced = matchMedia('(prefers-reduced-motion: reduce)')
      function paint() {
        const {mode, hue, scope} = form.getSnapshot()
        if (previousScope !== scope) { previousScope = scope; root.dataset.fgScope = scope; queue() }
        if (modeKey === mode+hue) return
        modeKey = mode+hue
        const [ink, gem, secondary, silverInk] = palette[hue], night = mode === 'dark'
        const print = poster.replaceAll('GEM',gem).replaceAll('SECOND',secondary).replaceAll('FRONT',night ? '#f6f3e9' : '#161719').replaceAll('REVERSE',night ? '#141619' : '#faf9f5')
        root.dataset.formGlass = mode
        art.textContent = `html[data-form-glass]{--fg-a:${night ? gem : mode === 'mist' ? silverInk : ink};--gem:${gem};--ink:${ink};${hue === 'orange' ? '--ssh:'+(night ? '#80e0de' : '#00484a')+';' : ''}--poster:url("data:image/svg+xml,${encodeURIComponent(print)}")}`
      }
      // Use actual heights, including added plugin actions; never move React nodes.
      const tip = document.createElement('div')
      tip.className = 'fg-tooltip'; tip.hidden = true; tip.setAttribute('aria-hidden','true'); document.body.append(tip)
      const hide = () => { tip.hidden = true }
      function describe(e) {
        const button = e.target.closest?.('button[aria-label]')
        if (!button || !nav?.contains(button) || e.pointerType === 'touch') return hide()
        if (e.relatedTarget?.nodeType && button.contains(e.relatedTarget)) return
        const bounds = button.getBoundingClientRect()
        tip.textContent = button.getAttribute('aria-label')
        tip.style.left = bounds.right+13+'px'; tip.style.top = bounds.top+bounds.height/2+'px'; tip.hidden = false
      }
      const events = [['pointerover',describe],['focusin',describe],['focusout',hide],['pointerdown',hide],['pointercancel',hide],['scroll',hide],['keydown',hide]]
      for (const [event,listener] of events) document.addEventListener(event,listener,true)
      function measure() {
        if (!rail) return
        const height = nav.offsetHeight + foot.offsetHeight + 18
        rail.style.setProperty('--rail-height',height+'px')
        rail.style.setProperty('--foot',foot.offsetHeight+'px')
      }
      const sizes = new ResizeObserver(measure)
      function detach() {
        hide()
        sizes.disconnect()
        if (!rail) return
        delete rail.dataset.fgRail
        rail.style.removeProperty('--fg-beam')
        rail.style.removeProperty('--rail-height'); rail.style.removeProperty('--foot')
        nav = foot = rail = null
      }
      function scan() {
        pending = 0
        const area = document.querySelector('[data-sidebar-scrollport]')
        const next = area?.querySelector('nav[class*="_panelList"]')
        const base = area?.closest('div[class*="_root"]:has([data-sidebar-toggle])')
        const footer = base?.querySelector(':scope > [class*="_footArea"]')
        if (nav !== next || footer !== foot) {
          detach()
          if (next && footer) {
            rail = base; nav = next; foot = footer; rail.dataset.fgRail = ''
            sizes.observe(nav); sizes.observe(foot); measure()
          }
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
          if (kind) row.dataset.fgKind = kind; else delete row.dataset.fgKind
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
      const observer = new MutationObserver(records => {
        if (records.some(rec => rec.attributeName === 'data-sidebar-scrollport' || rec.target.closest?.('[data-sidebar-scrollport]') || (rail && !rail.isConnected) || [...rec.addedNodes,...rec.removedNodes].some(n => n.nodeType === 1 && (n.matches('[data-sidebar-scrollport]') || n.querySelector('[data-sidebar-scrollport]'))))) queue()
      })
      observer.observe(document.body, { childList:true, subtree:true, attributes:true, attributeFilter:['data-sidebar-scrollport','data-row-key'] })
      let lightFrame, point
      function clear() {
        if (previous && rail && (nav?.contains(previous) || foot?.contains(previous))) rail.style.removeProperty('--fg-beam')
        previous?.style.removeProperty('--tilt'); previous?.style.removeProperty('--mx'); previous?.style.removeProperty('--my'); previous = null
      }
      function shine() {
        lightFrame = 0
        const el = point.target.closest?.('[data-composer-card],.fg-switches,[data-sidebar-right-guide] button,[data-fg-rail] button,[class*="_composerHero"]')
        if (previous !== el) clear()
        if (!el) return
        const r = el.getBoundingClientRect()
        if (rail && (nav?.contains(el) || foot?.contains(el))) rail.style.setProperty('--fg-beam', Math.round(point.clientY)+'px')
        if (el.className?.includes?.('_composerHero')) el.style.setProperty('--tilt', ((point.clientX-r.left)/r.width*7-3.5).toFixed(1)+'deg')
        el.style.setProperty('--mx', Math.round(point.clientX-r.left)+'px')
        el.style.setProperty('--my', Math.round(point.clientY-r.top)+'px')
        previous = el
      }
      function move(e) {
        if (reduced.matches || e.pointerType === 'touch') return
        point = e; if (!lightFrame) lightFrame = requestAnimationFrame(shine)
      }
      document.addEventListener('pointermove',move,{passive:true})
      document.addEventListener('pointerleave',clear)
      const off = [form.subscribe(paint),workspaces.subscribe(queue),sessions.subscribe(queue)]
      paint(); queue()
      return () => {
        off.forEach(stop => stop()); sizes.disconnect(); observer.disconnect()
        cancelAnimationFrame(pending); cancelAnimationFrame(lightFrame)
        document.removeEventListener('pointermove',move); document.removeEventListener('pointerleave',clear)
        clear(); detach()
        tip.remove(); for (const [event,listener] of events) document.removeEventListener(event,listener,true)
        for (const k of ['kind','skip','empty']) document.querySelectorAll(`[data-fg-${k}]`).forEach(n => n.removeAttribute('data-fg-'+k))
        style.remove(); art.remove(); delete root.dataset.formGlass; delete root.dataset.fgScope
      }
    }
    return {
      inject: ['theme','slots','sessions','workspaces','shortcuts'],
      apply(ctx) {
        const form = preferences(ctx.theme)
        const shortcuts = ctx.get('shortcuts')
        ctx.on('theme/change', () => form.sync())
        ctx.effect(() => install(form,ctx.get('workspaces').list,ctx.get('sessions').list), 'FORM surfaces')
        const add = (name, options, component) => ctx.slots.inject(name, () => ctx.slots.register({ name, ...options },component))
        add('sidebar.session.action',{id:'form.controls',order:90,inject:() => ({hooks:{form},update:form.update})},Controls)
        add('sidebar.footer.action',{id:'form.settings',order:90,inject:() => ({open:() => shortcuts.registry.invoke('settings.open',{region:'page',modal:null,target:null})})},Settings)
        add('sidebar.right.tab.guide.entry',{key:'@deepseek-ai/dsh-client-ui-sidebar-files'},Workbench)
      },
    }
  },
})
