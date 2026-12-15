/**
 * Client half of dsh-retro-bauhaus.
 *
 * A planar Bauhaus interpretation of the original theme: primary geometry,
 * strict rules, flat colour and modern sans-serif typography. Sage green and
 * velvet violet remain the two accent families across light / mist / dark.
 * The useful functional pieces — pinned rail, Local / SSH scope, remembered
 * appearance and geometric-pattern switch — remain independent of the visuals.
 */
window.__ModuleLoader__.load({
  id: 'dsh-retro-bauhaus',
  factory(require) {
    const React = require('react')
    const SOURCE = 'dsh-retro-bauhaus'
    const LOCALE_NS = 'retroBauhaus'
    const SCOPE_STORAGE_KEY = 'dsh-retro-bauhaus.workspace-scope'
    const ACCENT_STORAGE_KEY = 'dsh-retro-bauhaus.accent'
    const SCHEME_STORAGE_KEY = 'dsh-retro-bauhaus.scheme'
    const GRID_LIGHT_STORAGE_KEY = 'dsh-retro-bauhaus.grid-light'

    const LOCALE_ZH = {
      'scope.label': '工作区范围',
      'scope.local': '本地',
      'scope.remote': '远程 SSH',
      'settings.label': '设置',
      'accent.label': '配色',
      'accent.sage': '鼠尾草绿',
      'accent.violet': '天鹅绒紫',
      'accent.toSage': '切换到鼠尾草绿',
      'accent.toViolet': '切换到天鹅绒紫',
      'appearance.label': '外观',
      'scheme.light': '浅色',
      'scheme.mist': '灰色',
      'scheme.dark': '深色',
      'scheme.toLight': '切换到浅色',
      'scheme.toMist': '切换到灰色',
      'scheme.toDark': '切换到深色',
      'light.label': '几何底纹',
      'light.on': '几何底纹已开启，点击关闭',
      'light.off': '几何底纹已关闭，点击开启',
    }
    const LOCALE_EN = {
      'scope.label': 'Workspace scope',
      'scope.local': 'Local',
      'scope.remote': 'Remote SSH',
      'settings.label': 'Settings',
      'accent.label': 'Accent',
      'accent.sage': 'Sage green',
      'accent.violet': 'Velvet violet',
      'accent.toSage': 'Switch to Sage green',
      'accent.toViolet': 'Switch to Velvet violet',
      'appearance.label': 'Appearance',
      'scheme.light': 'Light',
      'scheme.mist': 'Grey',
      'scheme.dark': 'Dark',
      'scheme.toLight': 'Switch to Light',
      'scheme.toMist': 'Switch to Grey',
      'scheme.toDark': 'Switch to Dark',
      'light.label': 'Geometric pattern',
      'light.on': 'Geometric pattern is on, click to turn it off',
      'light.off': 'Main canvas glow is off, click to turn it on',
    }
    const EMPTY_WORKSPACES = []

    /**
     * Persisted Local / Remote scope. `all` is the safe first-run state so an
     * update never hides a workspace the user has not discovered the switcher
     * for; clicking the active icon returns to it, clicking the other filters.
     */
    function createScopeStore() {
      let scope = 'all'
      try {
        const saved = window.localStorage.getItem(SCOPE_STORAGE_KEY)
        if (saved === 'local' || saved === 'remote') scope = saved
      } catch { /* private mode / storage disabled */ }
      const listeners = new Set()
      return {
        getSnapshot: () => scope,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set: (next) => {
          if (next === scope) return
          scope = next
          try { window.localStorage.setItem(SCOPE_STORAGE_KEY, scope) } catch { /* ignore */ }
          for (const listener of [...listeners]) listener()
        },
      }
    }

    /**
     * Persisted switch for the Bauhaus geometric canvas pattern.
     */
    function createGridLightStore() {
      let enabled = true
      try {
        const saved = window.localStorage.getItem(GRID_LIGHT_STORAGE_KEY)
        if (saved === 'off') enabled = false
      } catch { /* private mode / storage disabled */ }
      const listeners = new Set()
      return {
        getSnapshot: () => enabled,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set: (next) => {
          if (next === enabled) return
          enabled = next
          try { window.localStorage.setItem(GRID_LIGHT_STORAGE_KEY, enabled ? 'on' : 'off') } catch { /* ignore */ }
          for (const listener of [...listeners]) listener()
        },
      }
    }

    /** Persisted accent choice. Sage is the default and an invalid saved value
     * can never strand the UI in an unknown palette. */
    function createAccentStore() {
      let accent = 'sage'
      try {
        const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY)
        if (saved === 'sage' || saved === 'violet') accent = saved
      } catch { /* private mode / storage disabled */ }
      const listeners = new Set()
      return {
        getSnapshot: () => accent,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set: (next) => {
          if ((next !== 'sage' && next !== 'violet') || next === accent) return
          accent = next
          try { window.localStorage.setItem(ACCENT_STORAGE_KEY, accent) } catch { /* ignore */ }
          for (const listener of [...listeners]) listener()
        },
      }
    }

    /**
     * Reactive view of the appearance, in three stops: light -> mist -> dark.
     *
     * The host itself only knows light and dark, so `mist` is a plugin-side
     * layer: it keeps the host on light (every host token then resolves to its
     * light ramp) while this plugin repaints the neutral ramp in grey, keyed off
     * `html[data-bauhaus-scheme='mist']`. That keeps one source of truth for
     * "what the host thinks" and lets the grey ramp ride the same token code
     * paths as light instead of duplicating 146 tokens.
     */
    const SCHEME_ORDER = ['light', 'mist', 'dark']

    function createColorSchemeStore(theme) {
      const hostScheme = () => (theme.getTheme().active.colorScheme === 'dark' ? 'dark' : 'light')
      // Mist is remembered here because the host cannot report it back: the host
      // stays on light, so it would answer "light" after a reload. Persisting the
      // third stop is what lets it survive one.
      let scheme = hostScheme()
      try {
        const saved = window.localStorage.getItem(SCHEME_STORAGE_KEY)
        if (saved === 'light' || saved === 'mist' || saved === 'dark') scheme = saved
      } catch { /* private mode / storage disabled */ }
      const listeners = new Set()
      const publish = () => {
        for (const listener of [...listeners]) listener()
      }
      const remember = () => {
        try { window.localStorage.setItem(SCHEME_STORAGE_KEY, scheme) } catch { /* ignore */ }
      }
      const resolve = () => (scheme === 'mist' ? 'light' : scheme)
      return {
        getSnapshot: () => scheme,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        /** Bring the HOST to the scheme this plugin wants. Called once at mount,
         * so a remembered mist (or dark) is restored after a reload. */
        apply: () => {
          const wanted = resolve()
          if (hostScheme() !== wanted) theme.setTheme(wanted)
        },
        /** Re-read the host after a Settings or shortcut change. Mist survives a
         * host event that still points at light: the host never left light. */
        sync: () => {
          const next = hostScheme()
          if (next === 'dark') {
            if (scheme === 'dark') return
            scheme = 'dark'
          } else {
            if (scheme === 'light' || scheme === 'mist') return
            scheme = 'light'
          }
          remember()
          publish()
        },
        toggle: () => {
          // light -> mist -> dark -> light
          scheme = SCHEME_ORDER[(SCHEME_ORDER.indexOf(scheme) + 1) % SCHEME_ORDER.length]
          remember()
          // Mist needs the host on light so every light token resolves.
          const wanted = resolve()
          if (hostScheme() !== wanted) theme.setTheme(wanted)
          publish()
        },
      }
    }

    /** SSH workspaces are dsh-remote mirrors; their path lives under remote-workspaces. */
    function isRemotePath(path) {
      return typeof path === 'string'
        && (/^dshremote:\/\//i.test(path) || /[\\/]remote-workspaces[\\/]/i.test(path))
    }

    function isRemoteWorkspace(workspace) {
      return isRemotePath(workspace?.path)
    }

    /**
     * CSS for the workspace column.
     *
     * Two layers share one stylesheet:
     *
     * 1. **Always on — side cleanup.** A Session is classified by its OWN
     *    `cwd`, not by the Workspace it is filed under: dsh-remote rebinds a
     *    local Workspace's Session to an SSH mirror (and the reverse), so a
     *    local group can still list SSH conversations. Such a row is hidden
     *    from a group of the other side, whichever scope is active.
     * 2. **Scope filter.** While Local / Remote SSH is active, groups and rows
     *    of the other side are hidden too.
     *
     * The group section is the element carrying the compiled `groupSection`
     * class whose direct non-div child holds the workspace row (the row itself
     * sits one wrapper inside the section, so a plain child combinator would
     * never match). Session rows are keyed by their own stable data attribute.
     *
     * @param scope - `local`, `remote`, or anything else for no scope filter.
     * @param items - Workspace rows from the Workspace Controller snapshot.
     * @param sessions - Session summaries keyed by id, each with an optional cwd.
     * @returns the stylesheet text for the workspace column.
     */
    function buildScopeCss(scope, items, sessions) {
      const remoteScope = scope === 'remote'
      const filtered = scope === 'local' || remoteScope
      const rules = []
      const byId = sessions ?? {}
      const hideGroup = (key) => {
        // Match the section that OWNS this row, never an ancestor section that
        // merely contains a nested group's row.
        rules.push(`div[class*='groupSection']:has(> :not(div) > [data-row-key="${key}"]) { display: none !important; }`)
        rules.push(`[data-row-key="${key}"] { display: none !important; }`)
      }
      for (const item of Array.isArray(items) ? items : []) {
        const groupRemote = isRemoteWorkspace(item)
        const key = `workspace:${item.workspaceId}`
        if (filtered && groupRemote !== remoteScope) hideGroup(key)
        // Side cleanup: a Session whose own cwd sits on the other side never
        // renders in this group, whichever scope is active.
        for (const sessionId of item.sessionIds ?? []) {
          const summary = byId[sessionId]
          if (summary === undefined || summary === null) continue
          const rowRemote = isRemotePath(summary.cwd)
          const sideMismatch = rowRemote !== groupRemote
          const outOfScope = filtered && rowRemote !== remoteScope
          if (sideMismatch || outOfScope) {
            rules.push(`[data-row-key="session:${sessionId}"] { display: none !important; }`)
          }
        }
      }
      // The ungrouped bucket belongs to the local side.
      if (filtered && remoteScope) hideGroup('workspace:')
      // Rows with no accounting was already covered above; a session outside
      // every group still obeys the scope rule through its own cwd.
      for (const [sessionId, summary] of Object.entries(byId)) {
        if (summary === undefined || summary === null) continue
        if (!filtered) continue
        if (isRemotePath(summary.cwd) === remoteScope) continue
        rules.push(`[data-row-key="session:${sessionId}"] { display: none !important; }`)
      }
      return rules.join('\n')
    }

    function MonitorGlyph() {
      return React.createElement('svg', {
        viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true,
      },
      React.createElement('rect', { x: 1.75, y: 2.25, width: 12.5, height: 8.5, rx: 1.6 }),
      React.createElement('path', { d: 'M8 10.75v3.05M5.45 13.8h5.1' }))
    }

    function ServerGlyph() {
      return React.createElement('svg', {
        viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true,
      },
      React.createElement('rect', { x: 2, y: 2.25, width: 12, height: 4.5, rx: 1.2 }),
      React.createElement('rect', { x: 2, y: 9.25, width: 12, height: 4.5, rx: 1.2 }),
      React.createElement('circle', { cx: 4.35, cy: 4.5, r: 0.7, fill: 'currentColor', stroke: 'none' }),
      React.createElement('circle', { cx: 4.35, cy: 11.5, r: 0.7, fill: 'currentColor', stroke: 'none' }))
    }

    function ScopeButton({ active, label, onClick, children }) {
      return React.createElement('button', {
        type: 'button',
        className: 'qbh-scope-button',
        'data-active': active ? 'true' : undefined,
        'aria-pressed': active,
        title: label,
        'aria-label': label,
        onClick,
      }, children)
    }

    function SunGlyph() {
      return React.createElement('svg', {
        viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true,
      },
      React.createElement('circle', { cx: 8, cy: 8, r: 2.6 }),
      React.createElement('path', { d: 'M8 1.4v1.5M8 13.1v1.5M1.4 8h1.5M13.1 8h1.5M3.3 3.3l1.1 1.1M11.6 11.6l1.1 1.1M12.7 3.3l-1.1 1.1M4.4 11.6l-1.1 1.1' }))
    }

    function MoonGlyph() {
      return React.createElement('svg', {
        viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true,
      }, React.createElement('path', { d: 'M12.8 10.1A5.5 5.5 0 0 1 5.9 3.2 5.5 5.5 0 1 0 12.8 10.1Z' }))
    }

    /** A cloud: the grey ("mist") scheme's own mark, distinct from sun and moon. */
    function CloudGlyph() {
      return React.createElement('svg', {
        viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true,
      },
      React.createElement('path', { d: 'M4.6 12.4h6.9a2.5 2.5 0 0 0 .35-4.98 3.7 3.7 0 0 0-7.05-.6A2.8 2.8 0 0 0 4.6 12.4Z' }))
    }

    /** One action button for the current accent, and one for the target scheme. */
    function AccentButton({ accent, label, onClick }) {
      return React.createElement('button', {
        type: 'button',
        className: 'qbh-accent-button',
        title: label,
        'aria-label': label,
        onClick,
      }, React.createElement('span', {
        className: 'qbh-accent-swatch',
        'data-accent': accent,
        'aria-hidden': true,
      }))
    }

    function SchemeButton({ scheme, label, onClick }) {
      const Glyph = scheme === 'dark' ? MoonGlyph : scheme === 'mist' ? CloudGlyph : SunGlyph
      return React.createElement('button', {
        type: 'button',
        className: 'qbh-accent-button qbh-scheme-button',
        'data-scheme': scheme,
        title: label,
        'aria-label': label,
        onClick,
      }, React.createElement(Glyph))
    }

    /** A target mark: the geometric pattern, filled when enabled. */
    function LightGlyph() {
      return React.createElement('svg', {
        viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round',
        'aria-hidden': true,
      },
      React.createElement('circle', { cx: 8, cy: 8, r: 2.4, fill: 'currentColor', stroke: 'none' }),
      React.createElement('circle', { cx: 8, cy: 8, r: 5.6 }))
    }

    function LightButton({ enabled, label, onClick }) {
      return React.createElement('button', {
        type: 'button',
        className: 'qbh-accent-button qbh-light-button',
        'data-light': enabled ? 'on' : 'off',
        'aria-pressed': String(enabled),
        title: label,
        'aria-label': label,
        onClick,
      }, React.createElement(LightGlyph))
    }

    /** A cog: a thick hub ring with eight short radial teeth. */
    function SettingsGlyph() {
      const teeth = []
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI / 4) * i
        const inner = 4.55
        const outer = 6.6
        teeth.push(React.createElement('line', {
          key: `tooth-${i}`,
          x1: 8 + Math.cos(angle) * inner,
          y1: 8 + Math.sin(angle) * inner,
          x2: 8 + Math.cos(angle) * outer,
          y2: 8 + Math.sin(angle) * outer,
          strokeWidth: 2.1,
        }))
      }
      return React.createElement('svg', {
        viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true,
      },
      React.createElement('circle', { cx: 8, cy: 8, r: 3.55 }),
      ...teeth)
    }

    /**
     * Settings tile on the floating rail, beside the account avatar. The host's
     * account plugin already occupies `settings.launcher`, so this action calls
     * the host's `settings.open` command and stays mounted in the collapsed rail.
     */
    function RailSettingsAction({ openSettings, t }) {
      return React.createElement('button', {
        type: 'button',
        className: 'qbh-rail-action',
        'aria-label': t('settings.label'),
        title: t('settings.label'),
        onClick: openSettings,
      }, React.createElement(SettingsGlyph))
    }

    /**
     * HOC occupant of `sidebar.session.action`: keeps the host New Session
     * button and appends the scope row under it. Hidden in the 56px rail,
     * where the host stacks this slot's controls vertically.
     */
    function WorkspaceScopeRow({ wide, children, useScope, useWorkspaceList, setScope, useAccent, setAccent, useScheme, toggleScheme, useGridLight, setGridLight, t }) {
      const scope = useScope(value => value)
      const accent = useAccent(value => value)
      const scheme = useScheme(value => value)
      const gridLight = useGridLight(value => value)
      const items = useWorkspaceList(snapshot => snapshot?.items ?? EMPTY_WORKSPACES)
      if (!wide) return children
      const localCount = items.filter(item => !isRemoteWorkspace(item)).length
      const remoteCount = items.filter(item => isRemoteWorkspace(item)).length
      const toggle = (next) => { setScope(scope === next ? 'all' : next) }
      return React.createElement(React.Fragment, null,
        children,
        React.createElement('div', { className: 'qbh-scope-row' },
          React.createElement('div', {
            className: 'qbh-scope-group',
            role: 'group',
            'aria-label': t('scope.label'),
          },
          React.createElement(ScopeButton, {
            active: scope === 'local',
            label: `${t('scope.local')} (${localCount})`,
            onClick: () => { toggle('local') },
          }, React.createElement(MonitorGlyph)),
          React.createElement(ScopeButton, {
            active: scope === 'remote',
            label: `${t('scope.remote')} (${remoteCount})`,
            onClick: () => { toggle('remote') },
          }, React.createElement(ServerGlyph))),
          React.createElement('span', { className: 'qbh-tool-divider', 'aria-hidden': true }),
          React.createElement('div', {
            className: 'qbh-accent-group',
            role: 'group',
            'aria-label': t('appearance.label'),
          },
          React.createElement(AccentButton, {
            accent,
            label: t(accent === 'sage' ? 'accent.toViolet' : 'accent.toSage'),
            onClick: () => { setAccent(accent === 'sage' ? 'violet' : 'sage') },
          }),
          React.createElement(SchemeButton, {
            scheme,
            label: t(scheme === 'dark' ? 'scheme.toLight' : scheme === 'light' ? 'scheme.toMist' : 'scheme.toDark'),
            onClick: toggleScheme,
          }),
          React.createElement(LightButton, {
            enabled: gridLight,
            label: t(gridLight ? 'light.on' : 'light.off'),
            onClick: () => { setGridLight(!gridLight) },
          }))))
    }

    /** Mist: neutral concrete-grey surfaces and graphite ink. */
    const MIST_NEUTRALS = {
      '--dsw-static-neutral-00': '#e6e5dd',
      '--dsw-static-neutral-100': '#d8d8d0',
      '--dsw-static-neutral-1000': '#000000',
      '--dsw-static-neutral-150': '#cecec6',
      '--dsw-static-neutral-200': '#c6c7be',
      '--dsw-static-neutral-250': '#bcbdb4',
      '--dsw-static-neutral-300': '#afb0a7',
      '--dsw-static-neutral-400': '#747770',
      '--dsw-static-neutral-50': '#dedfd6',
      '--dsw-static-neutral-500': '#565852',
      '--dsw-static-neutral-550': '#404246',
      '--dsw-static-neutral-600': '#333435',
      '--dsw-static-neutral-700': '#212121',
      '--dsw-static-neutral-800': '#141414',
      '--dsw-static-neutral-850': '#0f0f10',
      '--dsw-static-neutral-900': '#050505',
      '--dsw-static-neutral-bluish-00': '#dedfd6',
      '--dsw-static-neutral-bluish-100': '#c8c9c0',
      '--dsw-static-neutral-bluish-1000': '#050608',
      '--dsw-static-neutral-bluish-150': '#c5c6bd',
      '--dsw-static-neutral-bluish-200': '#bdbeb5',
      '--dsw-static-neutral-bluish-300': '#abada4',
      '--dsw-static-neutral-bluish-310': '#a1a39a',
      '--dsw-static-neutral-bluish-400': '#73776e',
      '--dsw-static-neutral-bluish-50': '#d5d6cd',
      '--dsw-static-neutral-bluish-500': '#5e6359',
      '--dsw-static-neutral-bluish-55': '#cecfc6',
      '--dsw-static-neutral-bluish-60': '#cbccc3',
      '--dsw-static-neutral-bluish-600': '#4e544a',
      '--dsw-static-neutral-bluish-700': '#3b4137',
      '--dsw-static-neutral-bluish-75': '#cfd0c7',
      '--dsw-static-neutral-bluish-750': '#2c302e',
      '--dsw-static-neutral-bluish-800': '#202421',
      '--dsw-static-neutral-bluish-850': '#161617',
      '--dsw-static-neutral-bluish-875': '#101011',
      '--dsw-static-neutral-bluish-90': '#c3c4be',
      '--dsw-static-neutral-bluish-900': '#0c0c0c',
      '--dsw-static-neutral-bluish-950': '#080809',
    }

    /** The host requires { light, dark } for every override value and rejects a
     * bare string, so the grey ramp is wrapped in mode pairs. Mist only runs
     * while the host is on light, but both modes get the same grey so the layer
     * can never flash white if the host is briefly dark mid-transition. */
    const MIST_TOKENS = Object.fromEntries(
      Object.entries(MIST_NEUTRALS).map(([name, value]) => [name, { light: value, dark: value }]),
    )

    /**
     * Token layer, one `{ light, dark }` pair each. Neutral light values repeat
     * the stock white / pale-grey palette; LIGHT_ACCENTS supplies the active
     * theme-bearing light values, while the dark values carry the dark design.
     */
    const TOKENS = {
      '--dsw-alias-bg-base': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#191b1a' },
      '--dsw-alias-bg-skeleton': { light: 'rgba(0, 0, 0, 0.04)', dark: 'rgb(255 255 255 / 6%)' },
      '--dsw-alias-bg-document-preview': { light: 'var(--dsw-static-neutral-bluish-100)', dark: '#161817' },
      '--dsw-alias-label-document-preview': { light: 'var(--dsw-static-neutral-bluish-700)', dark: '#c9d0ca' },
      '--dsw-alias-bg-document-selection': {
        light: 'color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent)',
        dark: 'color-mix(in srgb, #4d9c61 40%, transparent)',
      },
      '--dsw-alias-bg-layer-1': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#1e211f' },
      '--dsw-alias-bg-layer-2': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#242624' },
      '--dsw-alias-bg-layer-3': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#2a2d2b' },
      '--dsw-alias-bg-overlay': { light: 'var(--dsw-static-neutral-bluish-150)', dark: '#242624' },
      '--dsw-alias-bg-mask-drop': { light: 'rgba(255, 255, 255, 0.7)', dark: 'rgba(24, 28, 25, 0.7)' },
      '--dsw-alias-bg-mask-photo': { light: 'rgba(0, 0, 0, 0.88)', dark: 'rgba(0, 0, 0, 0.88)' },
      '--dsw-alias-bg-module-platform': { light: 'var(--dsw-static-neutral-bluish-60)', dark: '#242624' },
      '--dsw-alias-bg-multi-select': { light: 'var(--dsw-static-neutral-bluish-60)', dark: '#242624' },
      '--dsw-alias-bg-mask-1': { light: 'rgba(0, 0, 0, 0.24)', dark: 'rgba(0, 0, 0, 0.5)' },
      '--dsw-alias-bg-mask-2': { light: 'rgba(0, 0, 0, 0.12)', dark: 'rgba(0, 0, 0, 0.2)' },
      '--dsw-alias-bg-mask-3': { light: 'rgba(0, 0, 0, 0.48)', dark: 'rgba(0, 0, 0, 0.48)' },
      '--dsw-alias-card-fill': { light: 'var(--dsw-static-neutral-50)', dark: '#1e211f' },
      '--dsw-alias-card-fill-hover': { light: 'var(--dsw-static-neutral-100)', dark: '#252927' },
      '--dsw-alias-card-tile-fill': {
        light: 'color-mix(in srgb, var(--dsw-static-neutral-00) 50%, transparent)',
        dark: 'rgb(255 255 255 / 5%)',
      },
      '--dsw-alias-hovercard-bg': { light: 'var(--dsw-static-neutral-bluish-850)', dark: 'rgb(36 38 36 / 99%)' },
      '--dsw-alias-hovercard-label-primary': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#f0f2f0' },
      '--dsw-alias-hovercard-label-secondary': { light: 'var(--dsw-static-neutral-bluish-300)', dark: '#c2c8c3' },
      '--dsw-alias-hovercard-label-tertiary': { light: 'var(--dsw-static-neutral-bluish-400)', dark: '#9aa29c' },
      '--dsw-alias-hovercard-state-done': { light: 'var(--dsw-static-violet-400)', dark: '#7ec391' },
      '--dsw-alias-hovercard-state-error': { light: 'var(--dsw-static-red-400)', dark: '#e06a6a' },
      '--dsw-alias-border-inverted2': { light: 'rgba(0, 0, 0, 0)', dark: 'rgba(255, 255, 255, 0.08)' },
      '--dsw-alias-border-inverted': { light: 'rgba(0, 0, 0, 0)', dark: 'rgba(255, 255, 255, 0.06)' },
      '--dsw-alias-border-l1': { light: 'rgba(0, 0, 0, 0.04)', dark: 'rgb(255 255 255 / 5%)' },
      '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(0, 0, 0, 0.1)', dark: 'rgb(128 158 139 / 10%)' },
      '--dsw-alias-border-l2': { light: 'rgba(0, 0, 0, 0.1)', dark: 'rgb(128 158 139 / 15%)' },
      '--dsw-alias-border-l3': { light: 'rgba(0, 0, 0, 0.12)', dark: 'rgb(128 158 139 / 22%)' },
      '--dsw-alias-border-l4': { light: 'rgba(0, 0, 0, 0.16)', dark: 'rgb(128 158 139 / 28%)' },
      '--dsw-alias-border-selected': { light: 'var(--dsw-static-neutral-bluish-400)', dark: '#4d9c61' },
      '--dsw-alias-brand-primary': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: '#4d9c61' },
      '--dsw-alias-brand-primary-invert': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: '#101411' },
      '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: 'rgb(65, 118, 230)', dark: '#4d9c61' },
      '--dsw-alias-brand-text': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: '#eef2ef' },
      '--dsw-alias-button-contrast-fill': { light: 'var(--dsw-static-neutral-bluish-700)', dark: '#e7ece8' },
      '--dsw-alias-button-elevated-fill': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#2a2e2b' },
      '--dsw-alias-button-floating-fill': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#1e211f' },
      '--dsw-alias-button-floating-hover': { light: 'var(--dsw-static-neutral-bluish-75)', dark: '#262a27' },
      '--dsw-alias-button-ghost-active-border': { light: 'var(--dsw-static-neutral-bluish-500)', dark: 'rgb(77 156 97 / 55%)' },
      '--dsw-alias-button-ghost-active-fill': { light: 'var(--dsw-static-neutral-bluish-100)', dark: 'rgb(77 156 97 / 14%)' },
      '--dsw-alias-button-ghost-active-hover': { light: 'var(--dsw-static-neutral-bluish-150)', dark: 'rgb(77 156 97 / 20%)' },
      '--dsw-alias-button-info-fill': { light: 'var(--dsw-static-deepseek-500)', dark: '#4d9c61' },
      '--dsw-alias-button-info-hover': { light: 'var(--dsw-static-deepseek-400)', dark: '#5caf70' },
      '--dsw-alias-button-primary-dimmed': { light: 'var(--dsw-static-neutral-bluish-100)', dark: '#2d4335' },
      '--dsw-alias-button-primary-fill': { light: 'var(--dsw-alias-brand-primary)', dark: '#4d9c61' },
      '--dsw-alias-button-primary-hover': { light: 'var(--dsw-static-neutral-bluish-750)', dark: '#5caf70' },
      '--dsw-alias-button-tool-bar-fill': { light: 'rgba(84, 85, 87, 0.5)', dark: 'rgb(255 255 255 / 5%)' },
      '--dsw-alias-button-tool-bar-fill-invisible': { light: 'rgba(31, 31, 31, 0.36)', dark: 'rgb(0 0 0 / 18%)' },
      '--dsw-alias-button-tool-bar-hover': { light: 'rgba(84, 85, 87, 0.6)', dark: 'rgb(255 255 255 / 9%)' },
      '--dsw-alias-chart-messages': { light: 'var(--dsw-static-blue-450)', dark: '#6fbd86' },
      '--dsw-alias-chart-system': { light: 'var(--dsw-static-neutral-bluish-400)', dark: '#8b948e' },
      '--dsw-alias-chart-tools': { light: 'var(--dsw-static-violet-400)', dark: '#5fae9a' },
      '--dsw-alias-code-diff-added': { light: 'var(--dsw-static-green-500-a08)', dark: 'rgb(77 156 97 / 14%)' },
      '--dsw-alias-code-diff-deleted': { light: 'var(--dsw-static-red-600-a08)', dark: 'rgb(224 106 106 / 12%)' },
      '--dsw-alias-file-diff-added-bg': { light: 'rgb(230, 244, 231)', dark: '#1f3124' },
      '--dsw-alias-file-diff-added-gutter': { light: 'rgb(237, 247, 237)', dark: '#17251b' },
      '--dsw-alias-file-diff-added-marker': { light: 'rgb(1, 162, 65)', dark: '#4fbf78' },
      '--dsw-alias-file-diff-deleted-bg': { light: 'rgb(252, 230, 226)', dark: '#3a2320' },
      '--dsw-alias-file-diff-deleted-gutter': { light: 'rgb(253, 236, 233)', dark: '#291816' },
      '--dsw-alias-file-diff-deleted-marker': { light: 'rgb(186, 39, 35)', dark: '#e06a6a' },
      '--dsw-alias-illustration-background': { light: 'var(--dsw-static-neutral-bluish-55)', dark: '#1e211f' },
      '--dsw-alias-illustration-backing': { light: 'var(--dsw-static-neutral-bluish-310)', dark: '#2a2d2b' },
      '--dsw-alias-illustration-detail': { light: 'var(--dsw-static-neutral-bluish-310)', dark: '#5b665f' },
      '--dsw-alias-illustration-inset': { light: 'var(--dsw-alias-illustration-surface)', dark: '#2a2d2b' },
      '--dsw-alias-illustration-shadow': { light: 'var(--dsw-alias-illustration-surface)', dark: '#1e211f' },
      '--dsw-alias-illustration-surface': { light: 'var(--dsw-static-neutral-bluish-90)', dark: '#333834' },
      '--dsw-alias-interactive-bg-active': { light: 'rgba(38, 49, 72, 0.1)', dark: 'rgb(255 255 255 / 8%)' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(38, 49, 72, 0.06)', dark: 'rgb(255 255 255 / 5%)' },
      '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(38, 49, 72, 0.14)', dark: 'rgb(77 156 97 / 18%)' },
      '--dsw-alias-interactive-bg-hover-danger': { light: 'rgba(236, 19, 19, 0.05)', dark: 'rgb(224 106 106 / 14%)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: 'var(--dsw-static-neutral-bluish-75)', dark: '#262a27' },
      '--dsw-alias-json-tree-hover': { light: 'rgb(60 64 67 / 4%)', dark: 'rgb(232 234 237 / 5%)' },
      '--dsw-alias-json-tree-icon': { light: '#5f6368', dark: '#9aa0a6' },
      '--dsw-alias-json-tree-keyword': { light: '#1c00cf', dark: '#99c8ff' },
      '--dsw-alias-json-tree-number': { light: '#1c00cf', dark: '#99c8ff' },
      '--dsw-alias-json-tree-property': { light: '#881391', dark: '#5db0d7' },
      '--dsw-alias-json-tree-punctuation': { light: '#202124', dark: '#e8eaed' },
      '--dsw-alias-json-tree-string': { light: '#c41a16', dark: '#f28b82' },
      '--dsw-alias-label-caption': { light: 'var(--dsw-static-neutral-bluish-400)', dark: '#87918a' },
      '--dsw-alias-label-deep-diving': {
        light: 'color-mix(in srgb, var(--dsw-static-deepseek-500) 70%, var(--dsw-static-blue-950))',
        dark: 'color-mix(in srgb, #6fbd86 55%, #aab2ac)',
      },
      '--dsw-alias-label-deep-diving-shimmer': {
        light: 'color-mix(in srgb, var(--dsw-static-deepseek-500) 30%, var(--dsw-static-blue-950))',
        dark: 'color-mix(in srgb, #8fd3a4 55%, #6fbd86)',
      },
      '--dsw-alias-label-dimmed': { light: 'var(--dsw-static-neutral-bluish-200)', dark: '#5c665f' },
      '--dsw-alias-label-on-color': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#ffffff' },
      '--dsw-alias-label-primary': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: '#e9eeea' },
      '--dsw-alias-label-primary-bluish': { light: 'var(--dsw-static-blue-900)', dark: '#e9eeea' },
      '--dsw-alias-label-primary-dimmed': { light: 'var(--dsw-static-neutral-bluish-950)', dark: '#d4dbd6' },
      '--dsw-alias-label-primary-foreground': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#121613' },
      '--dsw-alias-label-primary-inverted': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#161a17' },
      '--dsw-alias-label-secondary': { light: 'var(--dsw-static-neutral-bluish-700)', dark: '#aab4ac' },
      '--dsw-alias-label-shimmer': {
        light: 'color-mix(in srgb, var(--dsw-static-neutral-1000) 30%, transparent)',
        dark: 'color-mix(in srgb, var(--dsw-static-neutral-00) 35%, transparent)',
      },
      '--dsw-alias-label-tertiary': { light: 'var(--dsw-static-neutral-bluish-600)', dark: '#8b958e' },
      '--dsw-alias-link': { light: 'var(--dsw-static-deepseek-500)', dark: '#7ec391' },
      '--dsw-alias-markdown-citation': { light: 'var(--dsw-static-neutral-bluish-100)', dark: '#2a2e2b' },
      '--dsw-alias-markdown-code-block': { light: 'var(--dsw-static-neutral-bluish-50)', dark: '#151817' },
      '--dsw-alias-markdown-code-block-banner': { light: 'var(--dsw-static-neutral-bluish-50)', dark: '#1b1e1c' },
      '--dsw-alias-markdown-code-segment-selected': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#242826' },
      '--dsw-alias-markdown-code-segment-unselected': { light: 'var(--dsw-static-neutral-bluish-75)', dark: '#151817' },
      '--dsw-alias-markdown-inline-code': { light: 'var(--dsw-static-neutral-50)', dark: 'rgb(111 189 134 / 12%)' },
      '--dsw-alias-markdown-placeholder': { light: 'var(--dsw-static-neutral-bluish-60)', dark: '#1e211f' },
      '--dsw-alias-markdown-tag': { light: 'var(--dsw-static-neutral-bluish-75)', dark: '#242826' },
      '--dsw-alias-menu-icon': { light: 'var(--dsw-static-neutral-bluish-800)', dark: '#d0d8d2' },
      '--dsw-alias-scrollbar-bg-l1': { light: 'var(--dsw-static-neutral-200)', dark: 'rgb(79 91 83 / 55%)' },
      '--dsw-alias-scrollbar-bg-l2': { light: 'var(--dsw-static-neutral-200)', dark: 'rgb(95 108 99 / 65%)' },
      '--dsw-alias-scrollbar-hover-l1': { light: 'var(--dsw-static-neutral-300)', dark: 'rgb(102 117 107 / 70%)' },
      '--dsw-alias-scrollbar-hover-l2': { light: 'var(--dsw-static-neutral-300)', dark: 'rgb(122 138 127 / 80%)' },
      '--dsw-alias-state-business-primary': { light: 'var(--dsw-static-deepseek-500)', dark: '#6fbd86' },
      '--dsw-alias-state-business-tertiary': { light: 'var(--dsw-static-deepseek-100)', dark: '#2d4335' },
      '--dsw-alias-state-done-primary': { light: 'var(--dsw-static-violet-600)', dark: '#7ec391' },
      '--dsw-alias-state-error-primary': { light: 'var(--dsw-static-red-600)', dark: '#e06a6a' },
      '--dsw-alias-state-error-secondary': { light: 'var(--dsw-static-red-400)', dark: '#ef8f8f' },
      '--dsw-alias-state-idle-primary': { light: 'var(--dsw-static-neutral-300)', dark: '#6e7a72' },
      '--dsw-alias-state-success-primary': { light: 'var(--dsw-static-green-500)', dark: '#6fbd86' },
      '--dsw-alias-state-success-secondary': { light: 'var(--dsw-static-green-400)', dark: '#58a56e' },
      '--dsw-alias-state-success-tertiary': { light: 'var(--dsw-static-green-100)', dark: '#2e4c3a' },
      '--dsw-alias-state-warn-label': { light: 'var(--dsw-static-amber-600)', dark: '#c9a15c' },
      '--dsw-alias-state-warn-primary': { light: 'var(--dsw-static-amber-500)', dark: '#d6a85a' },
      '--dsw-alias-state-warn-secondary': { light: 'var(--dsw-static-amber-400)', dark: '#e2bd7a' },
      '--dsw-alias-state-warn-tertiary': { light: 'var(--dsw-static-amber-100)', dark: '#3a2f1e' },
      '--dsw-alias-switch-thumb': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#d8dfd9' },
      '--dsw-alias-toast-action': { light: 'var(--dsw-static-deepseek-400)', dark: '#8fd3a4' },
      '--dsw-alias-toast-bg': { light: 'var(--dsw-static-neutral-bluish-800)', dark: 'rgb(42 46 43 / 98%)' },
      '--dsw-alias-toast-label': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#eef2ef' },
      '--dsw-alias-tooltip-bg': { light: 'var(--dsw-static-neutral-bluish-850)', dark: 'rgb(42 46 43 / 98%)' },
      '--dsw-alias-tooltip-key-bg': {
        light: 'color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)',
        dark: 'color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 15%)',
      },
      '--dsw-alias-tooltip-label': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#ffffff' },
      '--dsw-alias-trajectory-accent': { light: 'var(--dsw-static-blue-500)', dark: '#6fbd86' },
      '--dsw-alias-turn-trigger-bg': { light: 'var(--dsw-alias-markdown-code-block)', dark: '#151817' },
      '--dsw-alias-turn-trigger-bg-hover': { light: 'var(--dsw-alias-interactive-bg-hover)', dark: '#232725' },
      /* The user's message bubble rides the same surface as the composer card.
         Two reasons: the host's stock light bubble is a near-white blue
         (`--dsw-static-deepseek-50`) that is NOT part of the neutral ramp, so the
         grey appearance stop could not reach it and it stayed white on grey; and
         matching the input card keeps "what I typed" and "what I am typing" on
         one material. The highlight tier is the bubble's own hover state. */
      '--dsw-specific-bubble': { light: 'var(--dsw-specific-input-major)', dark: '#26302a' },
      '--dsw-specific-bubble-highlight': {
        light: 'color-mix(in srgb, var(--dsw-specific-input-major) 88%, var(--dsw-static-neutral-bluish-200))',
        dark: '#2f3b33',
      },
      '--dsw-specific-file-upload-track': { light: 'rgba(0, 0, 0, 0.08)', dark: 'rgb(0 0 0 / 20%)' },
      '--dsw-specific-guide-hero': { light: 'var(--dsw-static-neutral-200)', dark: '#4d9c61' },
      '--dsw-specific-input-major': { light: 'var(--dsw-static-neutral-bluish-00)', dark: '#212422' },
      '--dsw-specific-login-input': { light: 'var(--dsw-static-neutral-bluish-50)', dark: '#171a18' },
      '--dsw-specific-menu': { light: 'var(--dsw-menu-surface-fill)', dark: 'rgb(33 36 34 / 97%)' },
      '--dsw-specific-selector': { light: 'var(--dsw-static-neutral-bluish-60)', dark: '#242624' },
      '--dsw-specific-sidebar-fill': { light: 'var(--dsw-static-neutral-bluish-50)', dark: '#242624' },
      '--dsw-specific-sidebar-nav-item-active': { light: 'var(--dsw-static-neutral-bluish-100)', dark: 'rgb(77 156 97 / 13%)' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: 'var(--dsw-static-deepseek-100)', dark: 'rgb(77 156 97 / 18%)' },
      '--dsw-specific-sidebar-right-flash': { light: 'var(--dsw-alias-brand-primary-new-colorprimary-new-color)', dark: '#8fd3a4' },
      '--dsw-specific-tip': { light: 'var(--dsw-static-neutral-bluish-60)', dark: '#242624' },
      '--dsw-menu-surface-fill': { light: 'rgba(252, 253, 254, 0.7)', dark: 'rgb(33 36 34 / 78%)' },
      '--dsw-alias-menu-group-header-fill': { light: 'rgba(248, 249, 250, 0.94)', dark: 'rgb(33 36 34 / 96%)' },
    }

    /** Light schemes keep the host's white / very-light-grey neutral surfaces.
     * Only theme-bearing tokens change. Both maps intentionally have identical
     * keys so switching accent can never leave a stray green or violet value. */
    const LIGHT_ACCENTS = {
      sage: {
        '--dsw-alias-bg-document-selection': 'color-mix(in srgb, #4d9c61 30%, transparent)',
        '--dsw-alias-border-selected': '#4d9c61',
        '--dsw-alias-brand-primary': '#3d8050',
        '--dsw-alias-brand-primary-invert': '#ffffff',
        '--dsw-alias-brand-primary-new-colorprimary-new-color': '#3d8050',
        '--dsw-alias-button-ghost-active-border': 'rgb(63 133 82 / 45%)',
        '--dsw-alias-button-ghost-active-fill': 'rgb(63 133 82 / 10%)',
        '--dsw-alias-button-ghost-active-hover': 'rgb(63 133 82 / 15%)',
        '--dsw-alias-button-info-fill': '#3d8050',
        '--dsw-alias-button-info-hover': '#357446',
        '--dsw-alias-button-primary-dimmed': '#e2efe6',
        '--dsw-alias-button-primary-hover': '#357446',
        '--dsw-alias-chart-messages': '#4d9c61',
        '--dsw-alias-chart-tools': '#4f927c',
        '--dsw-alias-code-diff-added': 'rgb(77 156 97 / 10%)',
        '--dsw-alias-file-diff-added-bg': 'rgb(230 244 231)',
        '--dsw-alias-file-diff-added-gutter': 'rgb(237 247 237)',
        '--dsw-alias-file-diff-added-marker': '#358448',
        '--dsw-alias-hovercard-state-done': '#3d8050',
        '--dsw-alias-interactive-bg-hover-accent': 'rgb(77 156 97 / 12%)',
        '--dsw-alias-label-deep-diving': 'color-mix(in srgb, #3d8050 70%, #68736b)',
        '--dsw-alias-label-deep-diving-shimmer': 'color-mix(in srgb, #4d9c61 45%, #68736b)',
        '--dsw-alias-link': '#357446',
        '--dsw-alias-markdown-inline-code': 'rgb(77 156 97 / 10%)',
        '--dsw-alias-state-business-primary': '#3d8050',
        '--dsw-alias-state-business-tertiary': '#e2efe6',
        '--dsw-alias-state-done-primary': '#3d8050',
        '--dsw-alias-state-success-primary': '#3d8050',
        '--dsw-alias-state-success-secondary': '#4d9c61',
        '--dsw-alias-state-success-tertiary': '#e2efe6',
        '--dsw-alias-toast-action': '#357446',
        '--dsw-alias-trajectory-accent': '#4d9c61',
        '--dsw-specific-bubble': 'var(--dsw-specific-input-major)',
        '--dsw-specific-bubble-highlight': 'color-mix(in srgb, var(--dsw-specific-input-major) 88%, #cbd0d9)',
        '--dsw-specific-guide-hero': '#4d9c61',
        '--dsw-specific-sidebar-nav-item-active': 'rgb(77 156 97 / 10%)',
        '--dsw-specific-sidebar-nav-item-active-accent': 'rgb(77 156 97 / 14%)',
        '--dsw-specific-sidebar-right-flash': '#4d9c61',
      },
      violet: {
        '--dsw-alias-bg-document-selection': 'color-mix(in srgb, #96789f 28%, transparent)',
        '--dsw-alias-border-selected': '#8f7296',
        '--dsw-alias-brand-primary': '#715173',
        '--dsw-alias-brand-primary-invert': '#ffffff',
        '--dsw-alias-brand-primary-new-colorprimary-new-color': '#715173',
        '--dsw-alias-button-ghost-active-border': 'rgb(113 81 115 / 42%)',
        '--dsw-alias-button-ghost-active-fill': 'rgb(113 81 115 / 10%)',
        '--dsw-alias-button-ghost-active-hover': 'rgb(113 81 115 / 15%)',
        '--dsw-alias-button-info-fill': '#715173',
        '--dsw-alias-button-info-hover': '#5f4362',
        '--dsw-alias-button-primary-dimmed': '#eee8f1',
        '--dsw-alias-button-primary-hover': '#5f4362',
        '--dsw-alias-chart-messages': '#96789f',
        '--dsw-alias-chart-tools': '#866d91',
        '--dsw-alias-code-diff-added': 'rgb(150 120 159 / 10%)',
        '--dsw-alias-file-diff-added-bg': 'rgb(242 236 245)',
        '--dsw-alias-file-diff-added-gutter': 'rgb(247 243 249)',
        '--dsw-alias-file-diff-added-marker': '#86658e',
        '--dsw-alias-hovercard-state-done': '#715173',
        '--dsw-alias-interactive-bg-hover-accent': 'rgb(150 120 159 / 12%)',
        '--dsw-alias-label-deep-diving': 'color-mix(in srgb, #715173 70%, #756a78)',
        '--dsw-alias-label-deep-diving-shimmer': 'color-mix(in srgb, #96789f 45%, #756a78)',
        '--dsw-alias-link': '#654668',
        '--dsw-alias-markdown-inline-code': 'rgb(150 120 159 / 10%)',
        '--dsw-alias-state-business-primary': '#715173',
        '--dsw-alias-state-business-tertiary': '#eee8f1',
        '--dsw-alias-state-done-primary': '#715173',
        '--dsw-alias-state-success-primary': '#715173',
        '--dsw-alias-state-success-secondary': '#96789f',
        '--dsw-alias-state-success-tertiary': '#eee8f1',
        '--dsw-alias-toast-action': '#654668',
        '--dsw-alias-trajectory-accent': '#96789f',
        '--dsw-specific-bubble': 'var(--dsw-specific-input-major)',
        '--dsw-specific-bubble-highlight': 'color-mix(in srgb, var(--dsw-specific-input-major) 88%, #cbd0d9)',
        '--dsw-specific-guide-hero': '#96789f',
        '--dsw-specific-sidebar-nav-item-active': 'rgb(150 120 159 / 10%)',
        '--dsw-specific-sidebar-nav-item-active-accent': 'rgb(150 120 159 / 14%)',
        '--dsw-specific-sidebar-right-flash': '#96789f',
      },
    }
    const SAGE_TOKENS = Object.fromEntries(Object.entries(TOKENS).map(([name, modes]) => [
      name, { light: LIGHT_ACCENTS.sage[name] ?? modes.light, dark: modes.dark },
    ]))

    /** Velvet-violet counterpart: preserve the sage theme's neutral charcoal
     * canvas, grey text, menus and scrollbars. Only chromatic green accents and
     * visibly green surfaces are replaced, using muted grey-violet values.
     * Neutral light values stay stock; LIGHT_ACCENTS supplies violet's matching
     * light accents without changing that neutral hierarchy. */
    const VIOLET_REPLACEMENTS = {
      '#2d4335': '#3a273f', '#1f3124': '#342839', '#17251b': '#251b29',
      '#2e4c3a': '#3a273f', '#26302a': '#2d2731', '#2f3b33': '#382f3d',
      '#4d9c61': '#96789f', '#5caf70': '#a88bb1', '#6fbd86': '#b39bbd',
      '#7ec391': '#cbb8d9', '#8fd3a4': '#d6c6de', '#4fbf78': '#b39bbd',
      '#5fae9a': '#a58caf',
      'rgb(77 156 97': 'rgb(150 120 159', 'rgb(111 189 134': 'rgb(179 155 189',
      'rgb(128 158 139': 'rgb(117 96 123',
    }
    const VIOLET_TOKENS = Object.fromEntries(Object.entries(TOKENS).map(([name, modes]) => {
      let dark = modes.dark
      for (const [from, to] of Object.entries(VIOLET_REPLACEMENTS)) dark = dark.split(from).join(to)
      return [name, { light: LIGHT_ACCENTS.violet[name] ?? modes.light, dark }]
    }))

    /* The complete Bauhaus sheet replaces the inherited skeuomorphic layer. */
    const STYLES = `
/* BAUHAUS — form follows function. Geometry, ink and the two chosen accents. */
html body {
  --dsw-font-family: "Bahnschrift", "DIN Alternate", "Century Gothic", "Noto Sans SC", "Microsoft YaHei", sans-serif !important;
  font-family: "Bahnschrift", "DIN Alternate", "Century Gothic", "Noto Sans SC", "Microsoft YaHei", sans-serif !important;
  --dsw-radius-xs: 0; --dsw-radius-sm: 0; --dsw-radius-md: 0;
  --dsw-radius-lg: 0; --dsw-radius-xl: 0; --dsw-radius-panel: 0;
  --bh-paper: #f2f1eb; --bh-ink: #171915; --bh-muted: #656a62;
  --bh-panel: #e8e8df; --bh-line: #20231d; --bh-soft-line: #c5c8bc;
  --bh-accent: #427a52; --bh-accent-ink: #ffffff; --bh-accent-soft: #d7e1d5;
  --bh-decoration: #7f9e84; --bh-inverse: #171a16;
  --bh-key-well: #d8d8cf; --bh-key: #bcbdb3; --bh-key-hover: #a6a79d;
  --bh-grid: #b6b9b0;
}
html body[data-ds-dark-theme] {
  --bh-paper: #171a16; --bh-ink: #e9ece2; --bh-muted: #a4ad9e;
  --bh-panel: #22271f; --bh-line: #d2d8c9; --bh-soft-line: #465041;
  --bh-accent: #6fbd86; --bh-accent-ink: #102116; --bh-accent-soft: #293d2e;
  --bh-decoration: #8db497; --bh-inverse: #edf0e6;
  --bh-key-well: #262b23; --bh-key: #414839; --bh-key-hover: #535b4c;
  --bh-grid: #3c423a;
  color-scheme: dark;
}
html[data-bauhaus-accent='violet'] body { --bh-accent: #75567c; --bh-accent-ink: #fff; --bh-accent-soft: #e4dbe6; --bh-decoration: #9b7da2; }
html[data-bauhaus-accent='violet'] body[data-ds-dark-theme] { --bh-accent: #b39bbd; --bh-accent-ink: #241b27; --bh-accent-soft: #3b2f40; --bh-decoration: #c5afd0; }
html[data-bauhaus-scheme='mist'] body { --bh-paper: #d4d3ca; --bh-panel: #e3e2d9; --bh-ink: #23251f; --bh-muted: #666b61; --bh-line: #30352b; --bh-soft-line: #afb3a7; }
html[data-bauhaus-scheme='mist'] body { --bh-key-well: #c4c4ba; --bh-key: #a6a79d; --bh-key-hover: #909188; }
html body {
  --bh-outline: #555b53;
  --bh-guide-key: #d0d1c8;
  --bh-guide-key-hover: #b9bcb2;
}
html body[data-ds-dark-theme] { --bh-outline: #6c7468; --bh-guide-key: #555d50; --bh-guide-key-hover: #69715f; }
html[data-bauhaus-scheme='mist'] body { --bh-outline: #5d6259; --bh-guide-key: #b9bbb1; --bh-guide-key-hover: #a2a59a; }
html body {
  --bh-grid-image:
    linear-gradient(90deg, transparent 14px, var(--bh-grid) 14px 15px, transparent 15px),
    linear-gradient(0deg, transparent 14px, var(--bh-grid) 14px 15px, transparent 15px);
}
html body { --bh-rail-height: 145px; --bh-rail-half: 72.5px; }
div[class*='_root']:has(> div [data-sidebar-toggle]):has(nav[class*='_panelList'] > :nth-child(2)) { --bh-rail-height: 184px; --bh-rail-half: 92px; }
div[class*='_root']:has(> div [data-sidebar-toggle]):has(nav[class*='_panelList'] > :nth-child(3)) { --bh-rail-height: 223px; --bh-rail-half: 111.5px; }
div[class*='_root']:has(> div [data-sidebar-toggle]):has(nav[class*='_panelList'] > :nth-child(4)) { --bh-rail-height: 262px; --bh-rail-half: 131px; }
div[class*='_root']:has(> div [data-sidebar-toggle]):has(nav[class*='_panelList'] > :nth-child(5)) { --bh-rail-height: 301px; --bh-rail-half: 150.5px; }
div[class*='_root']:has(> div [data-sidebar-toggle]):has(nav[class*='_panelList'] > :nth-child(6)) { --bh-rail-height: 340px; --bh-rail-half: 170px; }
div[class*='_root']:has(> div [data-sidebar-toggle]):has(nav[class*='_panelList'] > :nth-child(7)) { --bh-rail-height: 379px; --bh-rail-half: 189.5px; }
div[class*='_root']:has(> div [data-sidebar-toggle]):has(nav[class*='_panelList'] > :nth-child(8)) { --bh-rail-height: 418px; --bh-rail-half: 209px; }
html[data-bauhaus-scheme='light'] { background: #c9cbbf; }
html[data-bauhaus-scheme='dark'] { background: #0c0f0c; }
html[data-bauhaus-scheme='mist'] { background: #aeb1a5; }
html body { background: var(--bh-paper); color: var(--bh-ink); }
html body {
  --dsw-alias-bg-base: var(--bh-paper) !important;
  --dsw-alias-bg-layer-1: var(--bh-paper) !important;
  --dsw-alias-bg-layer-2: var(--bh-panel) !important;
  --dsw-alias-bg-layer-3: var(--bh-panel) !important;
  --dsw-alias-label-primary: var(--bh-ink) !important;
  --dsw-alias-label-secondary: var(--bh-muted) !important;
  --dsw-alias-label-tertiary: var(--bh-muted) !important;
  --dsw-alias-border-l1: var(--bh-soft-line) !important;
  --dsw-alias-border-l2: var(--bh-line) !important;
  --dsw-specific-input-major: var(--bh-panel) !important;
  --dsw-specific-sidebar-fill: var(--bh-panel) !important;
  --dsw-specific-bubble: var(--bh-panel) !important;
  --dsw-specific-menu: var(--bh-panel) !important;
  --dsw-menu-surface-fill: var(--bh-panel) !important;
}
::selection { background: var(--bh-accent) !important; color: var(--bh-accent-ink) !important; }
button, input, textarea, [class*='card'], [class*='Card'], [class*='panel'], [class*='Panel'] { border-radius: 0 !important; }
button { font-family: inherit; }
button:focus-visible, input:focus-visible, textarea:focus-visible, [tabindex]:focus-visible { outline: 3px solid var(--bh-accent) !important; outline-offset: 2px; }

/* A strict column, a ruled edge and a primary-color structural stroke. */
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) > div[class*='_scrollRegion'] { container-type: normal !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) > div[class*='_scrollRegion'] > div[class*='_scrollArea'] {
  container-type: normal !important;
  grid-template-rows: 8px max-content 2px minmax(0, 1fr);
  overflow: visible !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) > div[class*='_scrollRegion'] > div[class*='_scrollArea'] > div[class*='_regionArea'] { container-type: size; }
div[class*='_centerCol'] { border-left: 3px solid var(--bh-accent) !important; box-shadow: none !important; }
/* The Windows titlebar gives the content column a 16px top-left corner.
   Square it so the main plane meets the sidebar at a true right angle. */
html[data-windows-titlebar] div[class*='_centerCol'] { border-radius: 0 !important; corner-shape: square; }
html[data-windows-titlebar] { --dsh-windows-content-radius: 0; }
div[class*='_root']:has(> div [data-sidebar-toggle]) { background: var(--bh-panel); border-right: 1px solid var(--bh-soft-line); }
div[class*='_root']:has(> div [data-sidebar-toggle])::before {
  content: ''; position: fixed; left: 12px; top: 50%; width: 48px;
  height: var(--bh-rail-height); transform: translateY(-50%); z-index: 39;
  background: var(--bh-panel); border: 2px solid var(--bh-line);
  box-shadow: 5px 5px 0 var(--bh-accent); pointer-events: none;
}
div[class*='_root']:has(> div [data-sidebar-toggle])::after { display: none; }
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) { padding-left: 76px !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] {
  position: fixed !important; display: flex !important; z-index: 40;
  box-sizing: border-box; flex-direction: column; align-items: center;
  gap: 3px !important; margin: 0 !important; padding: 0; border: 0;
  background: transparent !important; box-shadow: none !important;
  backdrop-filter: none !important; animation: none !important;
  left: 16px !important; width: 40px !important; top: calc(50vh - var(--bh-rail-half) + 8px) !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelEntry'],
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_moreAnchor'] {
  width: 36px !important; position: relative; display: flex !important; flex: none;
  align-items: center; justify-content: center; margin: 0; border-inline: 0;
  opacity: 1 !important; visibility: visible !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelRow'] {
  width: 36px; height: 36px; min-height: 36px; flex: none;
  justify-content: center; margin: 0; padding: 0;
  border: 1px solid transparent !important; border-inline: 0;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelGlyph'] {
  display: inline-flex !important; flex: 0 0 16px !important; width: 16px !important; height: 16px !important;
  align-items: center; justify-content: center; color: inherit;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelGlyph'] svg { display: block; width: 16px !important; height: 16px !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelEntryActive'] [class*='_panelRow'],
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelRow'][aria-current='page'] { background: var(--bh-accent) !important; color: var(--bh-accent-ink) !important; border-color: var(--bh-line) !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelEntry']:hover [class*='_panelRow'] { background: var(--bh-accent-soft) !important; color: var(--bh-ink) !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelTrailing'] { display: none !important; }
/* The unpin button is absolutely positioned over the row. In a 36px rail it
   covers the glyph, so every click landed on "unpin" instead of the panel. */
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelUnpin'] { display: none !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelRow'] { opacity: 1 !important; visibility: visible !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] [class*='_panelTitle'] { display: none !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) nav[class*='_panelList'] [class*='_panelTitle'] {
  display: block !important; position: absolute; left: calc(100% + 14px); top: 50%;
  z-index: 60; width: max-content; max-width: 220px; padding: 6px 9px;
  transform: translateY(-50%); border: 1px solid var(--bh-line);
  background: var(--bh-panel); color: var(--bh-ink); box-shadow: 3px 3px 0 var(--bh-accent);
  font-size: 12px; line-height: 18px; white-space: nowrap; overflow: hidden;
  text-overflow: ellipsis; opacity: 0; visibility: hidden; pointer-events: none;
}
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) nav[class*='_panelList'] [class*='_panelEntry']:hover [class*='_panelTitle'],
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) nav[class*='_panelList'] [class*='_moreAnchor']:hover [class*='_panelTitle'],
div[class*='_root']:has(> div [data-sidebar-toggle]):not([class*='_collapsed']) nav[class*='_panelList'] [class*='_panelEntry']:focus-within [class*='_panelTitle'] { opacity: 1; visibility: visible; }
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] {
  position: fixed !important; display: flex !important; z-index: 40;
  left: 16px !important; width: 40px !important; top: calc(50% + var(--bh-rail-half) - 8px) !important;
  bottom: auto; transform: translateY(-100%); flex-direction: column; align-items: center;
  gap: 0; margin: 0; padding: 7px 0 0; border: 0; background: transparent !important;
  box-shadow: none !important; backdrop-filter: none !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea']::before { width: 32px; background: var(--bh-ink); height: 2px; }
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_settingsArea'],
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_triggerRow'] {
  width: 36px !important; margin: 0 auto !important; padding: 0 !important;
  display: flex !important; flex-direction: column !important;
  align-items: center !important; justify-content: center !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_triggerRow'] > :nth-child(n + 2) { display: none !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [data-inset='true'] {
  display: flex !important; width: 100% !important; box-sizing: border-box !important;
  height: 36px !important; min-height: 36px !important; margin: 0 !important; padding: 0 !important;
  align-items: center !important; justify-content: center !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] button {
  box-sizing: border-box !important; width: 36px !important; min-width: 36px !important;
  height: 36px !important; min-height: 36px !important; margin: 0 !important; padding: 0 !important;
  align-items: center !important; justify-content: center !important; border: 0 !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_avatar'] {
  display: inline-flex !important; align-items: center !important; justify-content: center !important;
  width: 20px !important; height: 20px !important; margin: 0 !important;
  border-radius: 50% !important; background: transparent !important;
  box-shadow: none !important; flex: none !important; overflow: hidden !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_avatar'] img {
  width: 20px !important; height: 20px !important; object-fit: cover !important; border-radius: 50% !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_label'] { display: none !important; }
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_footerActions'] {
  width: 36px; margin: 0 auto; padding: 0; display: flex; flex-direction: column; align-items: center; gap: 0;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] [class*='_footerActions'] > div[data-slot='sidebar.footer.action'] { display: contents; }
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] button[class*='_trigger'] {
  box-sizing: border-box !important; width: 36px !important; min-width: 36px !important;
  height: 36px !important; min-height: 36px !important; margin: 0 auto !important; padding: 0 !important;
  gap: 0 !important; align-items: center !important; justify-content: center !important;
  background: transparent !important; border: 0 !important; box-shadow: none !important;
}
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] button:hover { background: var(--bh-accent-soft); color: var(--bh-ink); }
div[class*='_root']:has(> div [data-sidebar-toggle]) > div[class*='_footArea'] { opacity: 1 !important; animation: none !important; }
.qbh-rail-action {
  display: flex; align-items: center; justify-content: center;
  width: 36px; height: 36px; padding: 0; border: 1px solid transparent;
  background: transparent; color: var(--bh-muted); cursor: pointer;
}
.qbh-rail-action svg { width: 16px; height: 16px; }
.qbh-rail-action:hover { border-color: var(--bh-line); background: var(--bh-accent) !important; color: var(--bh-accent-ink) !important; }

/* Toolbar. The New Session row keeps its host geometry — the earlier blanket
   reset broke the row's own layout — and the switch row below it becomes one
   flat, evenly divided strip instead of loose floating buttons. */
[class*='newSessionRow']:has(span[class*='newSessionLabel']) {
  margin: 0 8px 2px !important;
  flex-wrap: wrap !important;
  row-gap: 2px !important;
}
[class*='newSessionRow'] > [data-slot='sidebar.session.action'] { display: contents !important; }
[class*='newSessionRow']:has(span[class*='newSessionLabel']) button[class*='newSession'] {
  height: 34px !important; padding: 6px 8px !important; justify-content: flex-start !important;
  border: 0 !important; background: transparent !important;
  color: var(--bh-ink) !important; font-size: 13.5px !important; font-weight: 500 !important;
}
[class*='newSessionRow']:has(span[class*='newSessionLabel']) span[class*='newSessionContent'] {
  justify-content: flex-start !important; gap: 8px !important;
}
[class*='newSessionRow']:has(span[class*='newSessionLabel']) span[class*='newSessionContent'] > svg { display: none !important; }
[class*='newSessionRow']:has(span[class*='newSessionLabel']) span[class*='newSessionContent']::before {
  content: ''; flex: none; width: 13px; height: 13px;
  background:
    linear-gradient(currentColor, currentColor) center / 13px 2px no-repeat,
    linear-gradient(currentColor, currentColor) center / 2px 13px no-repeat;
}
[class*='newSessionRow']:has(span[class*='newSessionLabel']) span[class*='newSessionShortcut'] { display: none !important; }
@media (hover: hover) {
  [class*='newSessionRow']:has(span[class*='newSessionLabel']) button[class*='newSession']:hover { background: var(--bh-accent-soft) !important; }
}

/* Switch strip: two plain bands, no frame inside a frame. The upper band
   (workspace scope) carries the theme colour, the lower band (accent /
   appearance / pattern) is neutral grey. Every control stretches to the full
   band height and shares the band's width equally, so no button can sit
   higher or lower than its neighbours. */
.qbh-scope-row {
  flex: 0 0 100%;
  display: flex; flex-direction: column; gap: 0;
  margin: 2px 0 0; padding: 0;
  box-sizing: border-box;
  width: 100%;
}
.qbh-scope-group, .qbh-accent-group {
  display: flex; align-items: stretch; gap: 0;
  margin: 0; padding: 0;
}
.qbh-scope-group { background: var(--bh-accent); }
.qbh-accent-group { background: var(--bh-key); }
.qbh-scope-button, .qbh-accent-button {
  display: inline-flex; align-items: center; justify-content: center;
  flex: 1 1 0; min-width: 0; height: 26px; margin: 0; padding: 0;
  border: 0; background: transparent; cursor: pointer;
}
.qbh-scope-button { color: var(--bh-accent-ink); }
.qbh-accent-button { color: var(--bh-ink); }
.qbh-scope-button svg, .qbh-accent-button svg { display: block; flex: none; }
@media (hover: hover) {
  .qbh-scope-button:hover { background: rgb(0 0 0 / 14%); }
  .qbh-accent-button:hover { background: var(--bh-key-hover); }
}
.qbh-scope-button[data-active='true'] { background: rgb(0 0 0 / 26%); }
.qbh-light-button[data-light='off'] { color: var(--bh-muted); }
.qbh-light-button[data-light='off'] circle:first-child { fill: none !important; }
.qbh-scope-button:focus-visible, .qbh-accent-button:focus-visible {
  outline: 2px solid var(--bh-ink); outline-offset: -2px;
}
.qbh-tool-divider { display: none; }
.qbh-accent-swatch { width: 12px; height: 12px; flex: none; background: var(--bh-accent); border: 1px solid var(--bh-line); }
.qbh-accent-swatch[data-accent='violet'] { background: #96789f; }

/* Start page: square / diagonal planes over a quiet grid. The former accent
   circle is removed; the diagonal plane takes that circle's accent colour. */
body [data-phase='hero'] {
  background-color: var(--bh-paper);
  background-image:
    linear-gradient(135deg, transparent 0 72%, var(--bh-accent) 72% 100%),
    linear-gradient(90deg, transparent 0 calc(50% - .5px), var(--bh-grid) calc(50% - .5px) calc(50% + .5px), transparent calc(50% + .5px)),
    linear-gradient(0deg, transparent 0 calc(50% - .5px), var(--bh-grid) calc(50% - .5px) calc(50% + .5px), transparent calc(50% + .5px));
  background-size: 100% 100%, 80px 80px, 80px 80px;
}
html[data-bauhaus-pattern='off'] body [data-phase='hero'] { background-image: none !important; }
body [data-sidebar-right-guide] {
  background-color: var(--bh-paper);
  background-image: none !important;
}
html[data-bauhaus-pattern='off'] body [data-sidebar-right-guide] { background-image: none !important; }
body [data-sidebar-right-guide] > * { position: relative; z-index: 1; }
/* Start-page doors: the same keycap language as the tab chips — a grey cap
   with the rail's offset shadow, darker on hover rather than filled. */
body [data-sidebar-right-guide] [data-sidebar-right-guide-entry],
body [data-sidebar-right-guide] button[class*='_entry'] {
  border: 0 !important; border-radius: 0 !important;
  background: var(--bh-guide-key) !important; color: var(--bh-ink) !important;
  box-shadow: 2px 2px 0 var(--bh-accent) !important;
}
/* dsh-remote publishes a second card with the same title as the host's local
   Files card. Keep the local one and hide only the duplicate remote guide row;
   the remote explorer tab itself remains available elsewhere. */
body [data-sidebar-right-guide] [data-sidebar-right-guide-entry='dsh-remote/explorer'] { display: none !important; }
@media (hover: hover) {
  body [data-sidebar-right-guide] [data-sidebar-right-guide-entry]:hover,
  body [data-sidebar-right-guide] button[class*='_entry']:hover { background: var(--bh-guide-key-hover) !important; color: var(--bh-ink) !important; }
}
body [data-sidebar-right-guide] [data-sidebar-right-guide-entry]::before,
body [data-sidebar-right-guide] button[class*='_entry']::before { display: none !important; }
body [data-sidebar-right-guide] svg { color: var(--bh-accent) !important; }
.qbh-scope-button svg, .qbh-accent-button svg, .qbh-light-button svg, .qbh-rail-action svg { stroke-linecap: square; stroke-linejoin: miter; }
div[class*='_root']:has(> div [data-sidebar-toggle]) nav[class*='_panelList'] svg { stroke-linecap: square; stroke-linejoin: miter; }

/* Conversation, composer and files: flat planes separated by rules. */
/* Plugin enable switches: the host draws a pill track with a round thumb,
   which is the one capsule left in the interface. Square both so the control
   matches the rest; the slide and the on/off fills are unchanged. */
button[role='switch'] { border-radius: 0 !important; corner-shape: square; }
button[role='switch'] > span { border-radius: 0 !important; corner-shape: square; }
/* Right-pane tab strip: every chip becomes a keycap carrying the rail's offset
   shadow, and a darker cap on hover. The active chip keeps the accent fill so
   it still reads as selected.

   The chips scroll inside a box that clips vertically, so the 2px shadow below
   them was cut off while the add / split controls — siblings outside that box —
   kept theirs. That is what made some keys look higher than others. The box now
   reserves the shadow's 2px and gives it straight back, so every key in the
   strip sits on one baseline and all of them measure the same 28px. */
[data-dockkit-strip-tabs] { padding-bottom: 3px; margin-bottom: -3px; }
[data-dockkit-tab], [data-dockkit-add-tab], [data-dockkit-split-button] {
  border-radius: 0 !important;
  box-sizing: border-box; align-self: center;
  height: 28px; min-height: 28px; line-height: 1;
  background: var(--bh-key) !important; color: var(--bh-ink) !important;
  box-shadow: 2px 2px 0 var(--bh-accent) !important;
}
[data-dockkit-tab]:not([data-dockkit-tab-quiet]) { min-width: 0 !important; padding-top: 0; padding-bottom: 0; }
[data-dockkit-add-tab], [data-dockkit-split-button] { width: 28px; min-width: 28px; padding: 0; justify-content: center; }
[data-dockkit-tab-quiet] { background: transparent !important; box-shadow: none !important; cursor: default !important; }
@media (hover: hover) {
  [data-dockkit-tab]:not([data-dockkit-tab-quiet]):hover,
  [data-dockkit-add-tab]:hover, [data-dockkit-split-button]:not(:disabled):hover { background: var(--bh-key-hover) !important; }
}
[data-dockkit-tab][aria-selected='true'] { background: var(--bh-accent) !important; color: var(--bh-accent-ink) !important; }
[data-dockkit-split-button]:disabled { opacity: .45; box-shadow: none !important; }
[data-dockkit-strip] [data-dockkit-caret] { box-shadow: none !important; background: transparent !important; }
body [data-conversation-content][data-content-phase='active'],
body [data-files-page],
body [data-sidebar-right-tab]:has([data-rw-explorer-toolbar]) {
  background-color: var(--bh-paper) !important;
  background-image: var(--bh-grid-image) !important;
  background-size: 15px 15px;
}
/* The host's input seat is an opaque 36px gradient above the transcript, so a
   grid painted only on the root disappears in that band. Put the same neutral
   grid on the seat's own layer, then lay the host's fade above it. The task
   panel carries its own copy for the same reason. Neither raises content or
   captures pointer events. */
body [data-conversation-content][data-content-phase='active'] [data-composer-seat] {
  background-color: var(--bh-paper);
  background-image: linear-gradient(180deg, transparent 0, var(--bh-paper) 36px), var(--bh-grid-image);
  background-size: 100% 100%, 15px 15px;
  border-top: 1px solid var(--bh-soft-line);
}
html[data-bauhaus-pattern='off'] body :is([data-conversation-content][data-content-phase='active'], [data-files-page], [data-sidebar-right-tab]:has([data-rw-explorer-toolbar])) { background-image: none !important; }
html[data-bauhaus-pattern='off'] body [data-composer-seat] { background-image: linear-gradient(180deg, transparent 0, var(--bh-paper) 36px) !important; }
body [data-message-bubble] { border: 1px solid var(--bh-soft-line) !important; background: var(--bh-panel) !important; box-shadow: none !important; }
[class*='composer'] [class*='card'], [class*='Composer'] [class*='card'], div[class*='_card']:has(> [data-composer-overlay]) {
  border: 1px solid var(--bh-outline) !important;
  background: var(--bh-panel) !important;
  box-shadow: 3px 3px 0 var(--bh-accent) !important;
}
/* The send control loses its circular plate. Its arrow / retry triangle takes
   the former plate's semantic fill directly, so the action keeps the host's
   status colour without another shape around it. */
div[class*='_card']:has(> [data-composer-overlay]) button[class*='_primary'] {
  border-radius: 0 !important;
  background: transparent !important;
  color: var(--dsw-alias-button-info-fill) !important;
}
@media (hover: hover) {
  div[class*='_card']:has(> [data-composer-overlay]) button[class*='_primary']:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dsw-alias-button-info-fill) 12%, transparent) !important;
  }
}
div[class*='_card']:has(> [data-composer-overlay]) button[class*='_primary'] svg { fill: currentColor; }
[data-testid='todo-panel'] { background-color: var(--bh-panel) !important; background-image: var(--bh-grid-image) !important; background-size: 15px 15px; border: 2px solid var(--bh-line) !important; border-left: 8px solid var(--bh-accent) !important; box-shadow: none !important; backdrop-filter: none !important; }
html[data-bauhaus-pattern='off'] body [data-testid='todo-panel'] { background-image: none !important; }
[data-testid='todo-panel'] [class*='header'] { border-bottom: 1px solid var(--bh-soft-line); }
[data-testid='todo-panel'] [class*='title'] { font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
[data-files-navigator] { background: var(--bh-panel) !important; border-right: 1px solid var(--bh-soft-line); }
/* Row markers. Local rows paint a slim accent bar; dsh-remote instead mounts
   an 8px coloured dot in the same cell, so it kept the dot and the two sides
   read differently. Reshape the remote dot into the same bar, in the same
   ink, so every row carries one marker language. The warning / error states
   keep their own colours — an actionable row must never read as finished. */
[data-row-key^='session:'] > span:first-child > span[data-state] {
  width: 4px !important; height: 16px !important; border-radius: 0 !important;
  background: var(--bh-accent) !important;
}
[data-row-key^='session:'] > span:first-child > span[data-state]::after { content: none !important; }
[data-row-key^='session:'] > span:first-child > span[data-state][data-state='warning'] { background: #c99436 !important; }
[data-row-key^='session:'] > span:first-child > span[data-state][data-state='error'] { background: #d25555 !important; }
[data-row-key^='session:'] > span:first-child > svg[data-state='ongoing'] { color: var(--bh-accent) !important; }
[data-row-key^='session:'] [data-dsh-remote-mark] { display: inline-flex !important; align-items: center !important; justify-content: center !important; }
[data-row-key^='session:'] [data-dsh-remote-mark] > span[aria-hidden='true'] {
  width: 4px !important; height: 16px !important; border-radius: 0 !important;
  box-shadow: none !important; background: var(--bh-accent) !important;
}
[data-row-key^='session:']:hover { background: var(--bh-accent-soft) !important; }
[class*='newSessionRow']:has(span[class*='newSessionLabel']) { border: 1px solid var(--bh-outline) !important; background: var(--bh-accent) !important; color: var(--bh-accent-ink) !important; }
[class*='newSessionRow']:has(span[class*='newSessionLabel']) button[class*='newSession'] { color: inherit !important; }
[class*='newSessionRow']:has(span[class*='newSessionLabel']) span[class*='newSessionContent']::before { border-color: currentColor !important; }
body [data-sidebar-right-tab]:has([data-sidebar-terminal]) .xterm-viewport,
body [data-sidebar-right-tab]:has([data-sidebar-terminal]) .xterm-scrollable-element { background-color: var(--bh-inverse) !important; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
`;
    const scopeStore = createScopeStore()
    const accentStore = createAccentStore()
    const gridLightStore = createGridLightStore()

    return {
      inject: ['theme', 'slots', 'workspaces', 'sessions', 'locale', 'shortcuts'],
      apply(ctx) {
        const workspaces = ctx.get('workspaces')
        const sessions = ctx.get('sessions')
        const shortcuts = ctx.get('shortcuts')
        const schemeStore = createColorSchemeStore(ctx.theme)
        ctx.on('theme/change', () => { schemeStore.sync() })

        /** Open the host Settings panel through its own command, not a copy. */
        const openSettings = () => {
          const registry = shortcuts?.registry
          if (typeof registry?.invoke === 'function') {
            registry.invoke('settings.open', { region: 'page', modal: null, target: null })
          }
        }

        ctx.effect(() => ctx.locale.register(LOCALE_NS, {
          zh: LOCALE_ZH,
          en: LOCALE_EN,
        }), 'bauhaus: locale')

        ctx.effect(() => {
          let disposeTokens = () => {}
          const updateAccent = () => {
            const accent = accentStore.getSnapshot()
            document.documentElement.setAttribute('data-bauhaus-accent', accent)
            document.documentElement.dataset.bauhausPattern = gridLightStore.getSnapshot() ? "on" : "off"
            // The host composes inline token variables; later override layers
            // replace the same source cleanly, so no !important CSS battle.
            disposeTokens = ctx.theme.overrideTokens(SOURCE, accent === 'violet' ? VIOLET_TOKENS : SAGE_TOKENS)
          }
          // The appearance mode drives two things: the grey "mist" ramp is a
          // plugin-side override of the host's static neutral scale, and the
          // attribute lets the sheet pick the right shadows and veil colours.
          let disposeMist = () => {}
          const updateScheme = () => {
            const scheme = schemeStore.getSnapshot()
            const root = document.documentElement
            root.setAttribute('data-bauhaus-scheme', scheme)
            disposeMist()
            // Light already resolves to the host's white ramp; mist replaces that
            // ramp with grey. Redefining the scale itself means every alias token,
            // including ones this theme never lists, follows along.
            disposeMist = scheme === 'mist'
              ? ctx.theme.overrideTokens(`${SOURCE}:mist`, MIST_TOKENS)
              : () => {}
          }
          updateAccent()
          updateScheme()
          // A remembered mist / dark has to be pushed into the host on mount.
          schemeStore.apply()
          const disposePattern = gridLightStore.subscribe(() => {
            document.documentElement.dataset.bauhausPattern = gridLightStore.getSnapshot() ? "on" : "off"
          })
          const disposeAccent = accentStore.subscribe(updateAccent)
          const disposeScheme = schemeStore.subscribe(updateScheme)
          const style = document.createElement('style')
          style.setAttribute('data-dsh-theme', 'retro-bauhaus')
          style.textContent = STYLES
          document.head.append(style)
          return () => {
            disposeAccent()
            disposeScheme()
            style.remove()
            disposeMist()
            disposeTokens()
            document.documentElement.removeAttribute('data-bauhaus-accent')
            document.documentElement.removeAttribute('data-bauhaus-scheme')
          }
        }, 'bauhaus: palette and canvas')

        // The scope filter lives outside React: it must keep hiding rows while
        // the sidebar is collapsed and the scope row is unmounted. A remembered
        // scope with nothing left in it falls back to showing everything, so a
        // stale choice can never leave the tree looking empty. Both the
        // Workspace rows and the Session summaries feed it, because a Session's
        // own cwd decides which side it belongs to.
        ctx.effect(() => {
          const style = document.createElement('style')
          style.setAttribute('data-dsh-retro-scope', '')
          document.head.append(style)
          const update = () => {
            const items = workspaces.list.getSnapshot()?.items ?? EMPTY_WORKSPACES
            const byId = sessions.list.getSnapshot()?.byId ?? {}
            const scope = scopeStore.getSnapshot()
            const anyInScope = items.some(item => isRemoteWorkspace(item) === (scope === 'remote'))
              || Object.values(byId).some(summary => isRemotePath(summary?.cwd) === (scope === 'remote'))
            if (scope !== 'all' && !anyInScope) {
              scopeStore.set('all')
              return
            }
            style.textContent = buildScopeCss(scope, items, byId)
          }
          update()
          const disposeScope = scopeStore.subscribe(update)
          const disposeWorkspaces = workspaces.list.subscribe(update)
          const disposeSessions = sessions.list.subscribe(update)
          return () => {
            disposeScope()
            disposeWorkspaces()
            disposeSessions()
            style.remove()
          }
        }, 'bauhaus: workspace scope filter')

        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action',
          id: 'retro-bauhaus.scope',
          order: 100,
          locale: LOCALE_NS,
          inject: () => ({
            hooks: { scope: scopeStore, workspaceList: workspaces.list, accent: accentStore, scheme: schemeStore, gridLight: gridLightStore },
            setScope: scopeStore.set,
            setAccent: accentStore.set,
            toggleScheme: schemeStore.toggle,
            setGridLight: gridLightStore.set,
          }),
        }, WorkspaceScopeRow))

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'retro-bauhaus.rail-settings',
          order: 100,
          locale: LOCALE_NS,
          inject: () => ({ openSettings }),
        }, RailSettingsAction))
      },
    }
  },
})
