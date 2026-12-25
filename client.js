// Generated with node build.mjs — edit src/ instead.
window.__ModuleLoader__.load({
  id: 'dsh-form-glass',
  factory(require) {
    const R = require('react'), h = R.createElement
    const css = "/* Prefer local static cuts when Windows exposes duplicate variable and static families. */\n@font-face { font-family:\"FORM SC\"; src:local(\"NotoSansSC-Regular\"); font-weight:400; font-display:swap; }\n@font-face { font-family:\"FORM SC\"; src:local(\"NotoSansSC-Medium\"),local(\"Noto Sans SC Medium\"); font-weight:500; font-display:swap; }\n@font-face { font-family:\"FORM SC\"; src:local(\"NotoSansSC-Bold\"),local(\"Noto Sans SC Bold\"); font-weight:600 900; font-display:swap; }\n/* FORM — independent color axes. Keep state/error and syntax colors native. */\n/* Geometry: use small corners on surfaces, leave 50% circles intact. */\nhtml[data-form-glass], html[data-form-glass] body {\n  --dsw-radius-xs:2px!important; --dsw-radius-sm:2px!important; --dsw-radius-md:3px!important;\n  --dsw-radius-lg:3px!important; --dsw-radius-xl:3px!important; --dsw-radius-panel:3px!important;\n  --dsw-radius-full:3px!important; --dsh-windows-content-radius:3px!important;\n  --dsl-guide-entry-radius:3px; --dsl-terminal-radius:3px; --dsl-search-radius:3px; --dsl-web-radius:3px;\n}\nhtml[data-form-glass] {\n  --paper:#141619; --case:#1b1d20; --tile:#24272a; --raised:#313538; --text:#f6f5f1; --sub:#cbcdce; --soft:#a5aaaf;\n  --rim:#f5faff22; --lit:#ffffff1c; --frost:#262a2cdc; --depth:#0006; --wash:#ffffff08; --ssh:#ffad76;\n  --drop:inset 0 1px var(--lit),0 2px 5px -3px var(--depth);\n  --tint:color-mix(in srgb,var(--fg-a) 14%,transparent); --edge:color-mix(in srgb,var(--fg-a) 40%,var(--rim));\n  --reflex:radial-gradient(125px circle at var(--mx,-150px) var(--my,-150px),color-mix(in srgb,var(--gem) 18%,transparent),transparent 99%);\n  --glass:linear-gradient(125deg,var(--wash),transparent 70%),var(--frost);\n  --ease:180ms cubic-bezier(.22,.75,.24,1);\n  --fg-body:\"Segoe UI\", \"FORM SC\", \"Noto Sans SC\", \"Microsoft YaHei UI\", sans-serif; --fg-display:Bahnschrift, \"FORM SC\", \"Noto Sans SC\", \"Microsoft YaHei UI\", sans-serif; --mono:\"Cascadia Mono\", Consolas, \"FORM SC\", \"Noto Sans SC\", monospace;\n}\nhtml[data-form-glass=mist] {\n  --paper:#d6d7d6; --case:#bcbebf; --tile:#eff0ee; --raised:#fcfcfb; --text:#121316; --sub:#292b2d; --soft:#44474a;\n  --rim:#12141638; --lit:#ffffff90; --frost:#e8e9e8ed; --depth:#181a1b38; --wash:#ffffff1a; --ssh:#732b05;\n}\nhtml[data-form-glass=light] {\n  --paper:#faf9f5; --case:#efeee9; --tile:#fff; --raised:#f4f3ef; --text:#161719; --sub:#383b3c; --soft:#5a5c60;\n  --rim:#14151827; --lit:white; --frost:#ffffffce; --depth:#14151526; --wash:#ffffff45; --ssh:#953509;\n}\nhtml[data-form-glass] body {\n  --dsw-alias-bg-base:var(--paper)!important; --dsw-alias-bg-layer-1:var(--case)!important; --dsw-alias-bg-layer-2:var(--tile)!important; --dsw-alias-bg-layer-3:var(--raised)!important;\n  --dsw-alias-label-primary:var(--text)!important; --dsw-alias-label-secondary:var(--sub)!important; --dsw-alias-label-tertiary:var(--soft)!important; --dsw-alias-label-caption:var(--soft)!important;\n  --dsw-alias-label-dimmed:var(--soft)!important; --dsw-alias-label-primary-bluish:var(--text)!important;\n  --dsw-alias-state-business-primary:var(--fg-a)!important; --dsw-alias-state-business-tertiary:var(--tint)!important; --dsw-alias-brand-primary:var(--fg-a)!important; --dsw-alias-brand-text:var(--fg-a)!important; --dsw-alias-link:var(--fg-a)!important;\n  --dsw-alias-button-info-fill:var(--ink)!important; --dsw-alias-button-info-hover:color-mix(in srgb,var(--ink) 80%,black)!important;\n  --dsw-alias-button-elevated-fill:var(--tile)!important; --dsw-alias-interactive-bg-hover:color-mix(in srgb,var(--text) 8%,transparent)!important; --dsw-alias-interactive-bg-active:var(--tint)!important; --dsw-alias-interactive-bg-hover-accent:var(--tint)!important;\n  --dsw-alias-border-l1:var(--rim)!important; --dsw-alias-border-l2:var(--rim)!important; --dsw-alias-border-l3:var(--rim)!important; --dsw-alias-border-selected:var(--fg-a)!important;\n  --dsw-specific-sidebar-fill:var(--case)!important; --dsw-specific-sidebar-nav-item-active:var(--tint)!important; --dsw-specific-sidebar-nav-item-active-accent:var(--tint)!important;\n  --dsw-specific-bubble:color-mix(in srgb,var(--fg-a) 11%,var(--tile))!important; --dsw-specific-input-major:var(--tile)!important; --dsw-specific-menu:var(--tile)!important; --dsw-specific-selector:var(--wash)!important;\n  --dsw-alias-markdown-code-block:var(--case)!important; --dsw-alias-markdown-code-block-banner:var(--tile)!important; --dsw-alias-markdown-inline-code:var(--tint)!important;\n  --dsw-font-family:var(--fg-body); --dsh-font-family-text:var(--fg-body); --ds-font-family-code:var(--mono); --dsh-font-family-code:var(--mono); --dsw-font-markdown-code-font-family:var(--mono); font-family:var(--fg-body);\n}\n/* Custom properties that use pointer coordinates must resolve on the lit element. */\n:is(.fg-stack button,[data-fg-rail] button,.fg-switches,[data-sidebar-right-guide] button,[data-composer-card]) {\n  --reflex:radial-gradient(110px circle at var(--mx,-150px) var(--my,-150px),color-mix(in srgb,var(--gem) 19%,transparent),transparent);\n}\n:is(.fg-controls,.fg-files) button,.fg-settings { border:0; padding:0; margin:0; color:inherit; font:inherit; background:none; cursor:pointer; }\n:is(.fg-controls,.fg-files,.fg-stack,[data-sidebar-right-guide]) button,.fg-settings,[data-row-key],[data-composer-card] button { transition:color var(--ease),background-color var(--ease),box-shadow var(--ease),transform var(--ease),border-color var(--ease); }\n:is(.fg-controls,.fg-files,.fg-stack,[data-sidebar-right-guide]) button:focus-visible,.fg-settings:focus-visible { outline:2px solid var(--fg-a)!important; outline-offset:1px; }\n[data-form-glass] ::selection { background:color-mix(in srgb,var(--fg-a) 30%,transparent); }\n/* Structural surfaces */\n:is([class$=\"_frame\"],[class*=\"_frame \"]):has(> :is([class$=\"_centerCol\"],[class*=\"_centerCol \"])) { background:var(--case)!important; }\n:is([class$=\"_sidebarCol\"],[class*=\"_sidebarCol \"]):has([data-fg-rail]) { background:var(--case)!important; }\n:is([class$=\"_centerCol\"],[class*=\"_centerCol \"]):has(:is([class$=\"_mainPanel\"],[class*=\"_mainPanel \"])) { border-radius:0!important; box-shadow:0 0 0 1px var(--rim); }\n[data-fg-rail] { background:none!important; --dsh-sidebar-row-padding:8px; font-family:var(--fg-body); }\n[data-fg-rail] :is([class$=\"_logoRow\"],[class*=\"_logoRow \"]) { height:38px!important; margin:0!important; padding:0!important; }\n[data-fg-rail] :is([class$=\"_brand\"],[class*=\"_brand \"]) { height:100%; padding:0 3px!important; }\n[data-fg-rail] :is([class$=\"_brandIdentity\"],[class*=\"_brandIdentity \"]) { gap:7px; color:var(--text); transform:scale(.86)!important; transform-origin:left center; }\n[data-fg-rail] :is([class$=\"_brandName\"],[class*=\"_brandName \"]) { font-size:15px; }\n[data-fg-rail] :is([class$=\"_brandMark\"],[class*=\"_brandMark \"]) { width:18px; height:18px; position:relative; background:var(--gem); transition:transform 320ms; }\n\n[data-fg-rail] :is([class$=\"_brandMark\"],[class*=\"_brandMark \"]) > * { opacity:0!important; position:relative; z-index:1; }\n[data-fg-rail] :is([class$=\"_brand\"],[class*=\"_brand \"]):hover :is([class$=\"_brandMark\"],[class*=\"_brandMark \"]) { transform:rotate(45deg); }\n[data-fg-rail] :is([class$=\"_newSessionRow\"],[class*=\"_newSessionRow \"]) { margin:6px 1px 0!important; }\n[data-fg-rail] [data-slot=\"sidebar.session.action\"] { display:contents!important; }\n.fg-controls { width:100%; min-width:0; display:flex; flex-direction:column; gap:9px; }\n.fg-controls :is([class$=\"_newSession\"],[class*=\"_newSession \"]) { flex:none; width:100%; display:flex; height:35px; align-items:center; justify-content:center; color:var(--fg-on-gem,#111317); background:var(--reflex),var(--gem); box-shadow:inset 0 -2px #0002; border-radius:3px; font-weight:650; }\n.fg-controls :is([class$=\"_newSession\"],[class*=\"_newSession \"]):hover { transform:translateY(-1px); background:color-mix(in srgb,var(--gem) 87%,var(--fg-hover-mix,white)); box-shadow:0 3px 0 #1113; }\n.fg-controls :is([class$=\"_newSessionLabelMask\"],[class*=\"_newSessionLabelMask \"]) { text-align:center; }\n.fg-switches,.fg-switches>div,.fg-scopes { display:flex; align-items:center; gap:2px; }\n.fg-switches,.fg-scopes { padding:3px; border:1px solid var(--rim); border-radius:3px; }\n.fg-switches { gap:6px; background:var(--reflex),var(--glass); box-shadow:var(--drop); }\n.fg-switches>div { flex:1; min-width:0; }\n.fg-switches::before { content:\"\"; width:1px; height:16px; order:1; background:var(--rim); }\n.fg-switches>div:last-child { order:2; }\n.fg-controls button[data-sw] { display:flex; justify-content:center; align-items:center; gap:4px; border-radius:2px; height:24px; flex:1; min-width:0; color:var(--sub); font-size:11px; white-space:nowrap; }\n.fg-switches i { width:12px; height:12px; background:var(--sw); box-shadow:inset 0 0 0 1px #0002; transition:transform var(--ease); }\n.fg-switches button:hover i { transform:scale(1.24); }\n.fg-switches button[aria-pressed=true] i { outline:1px solid var(--fg-a); outline-offset:2px; }\n.fg-controls button[data-sw]:hover { background:var(--wash); color:var(--text); transform:translateY(-1px); }\n.fg-switches>div:first-child button[aria-pressed=true] { color:var(--fg-a); background:var(--paper); box-shadow:inset 0 1px 3px #0002,0 1px var(--rim); }\n.fg-scopes { padding:0; border:none; border-bottom:1px solid var(--rim); border-radius:0; gap:0; }\n.fg-scopes button[aria-pressed=true] { color:var(--fg-a); font-weight:700; box-shadow:0 2px currentColor; border-radius:0; }\n.fg-scopes [data-sw=ssh][aria-pressed=true] { color:var(--ssh); }\n[data-fg-rail] :is([class$=\"_scrollRegion\"],[class*=\"_scrollRegion \"]) { margin-top:3px; }\n[data-fg-rail] :is([class$=\"_scrollFade\"],[class*=\"_scrollFade \"]) { display:none; }\n[data-fg-rail] [data-sidebar-scrollport] { grid-template-rows:0 0 0 max-content!important; }\n[data-fg-rail] [data-sidebar-workspace-header] { padding-inline-start:4px; }\n[data-fg-rail] :is([class$=\"_sectionLabel\"],[class*=\"_sectionLabel \"]) { color:var(--soft); font-size:12px; letter-spacing:.08em; }\n[data-fg-rail] [data-row-key] { border-radius:2px; }\n[data-fg-rail] [data-row-key]:hover { background-color:var(--dsw-alias-interactive-bg-hover); }\n[data-fg-rail] [data-row-key^=\"workspace:\"] { font-weight:600; color:var(--text); }\n[data-fg-kind=local] { --kind:var(--fg-a); --badge:\"本地\"; }\n[data-fg-kind=ssh] { --kind:var(--ssh); --badge:\"SSH\"; }\n[data-row-key] :is([class$=\"_folder\"],[class*=\"_folder \"]) { color:var(--kind); }\n[data-row-key] :is([class$=\"_projectText\"],[class*=\"_projectText \"]) { display:flex; flex-direction:row; align-items:center; gap:6px; min-width:0; }\n[data-row-key][data-fg-kind] :is([class$=\"_projectText\"],[class*=\"_projectText \"])::after { content:var(--badge); color:var(--kind); background:color-mix(in srgb,var(--kind) 9%,transparent); border:1px solid color-mix(in srgb,var(--kind) 24%,transparent); padding:0 4px; font:600 9px/14px var(--fg-body); letter-spacing:.04em; border-radius:2px; flex:none; }\n[data-row-key^=\"session:\"] { font-size:13px; color:var(--sub); }\n[data-row-key^=\"session:\"]:is([class$=\"_selected\"],[class*=\"_selected \"]) { background:var(--tile)!important; box-shadow:inset 3px 0 var(--kind,var(--fg-a)); color:var(--text); }\n[data-fg-rail] [data-dsh-remote-mark] > span[aria-hidden=true] { display:block; width:11px!important; height:11px!important; background:var(--ssh)!important; box-shadow:none!important; border-radius:0!important; mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%3E%3Cpath%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.65%22%20d%3D%22M3%2013%2012.4%203.6M4%203.5h8.5V12%22%2F%3E%3C%2Fsvg%3E\") center / contain no-repeat; transition:transform var(--ease); }\n[data-fg-skip] { display:none!important; }\n[data-fg-empty] [data-sidebar-list-area]::before { content:\"未找到匹配项 · 点击全部恢复\"; display:block; color:var(--soft); font-size:11px; padding:12px 6px; }\n/* FORM dock: outside the sidebar track. The native account and footer actions\n   stay in their own slot, aligned with the measured base of the glass. */\nhtml[data-form-glass] { --fg-gutter:63px; --fg-travel:190ms cubic-bezier(.2,.82,.24,1); }\nhtml[data-fg-dock=in] { --fg-gutter:14px; }\n[data-fg-rail] nav:is([class$=\"_panelList\"],[class*=\"_panelList \"]) { display:none!important; }\n[data-fg-rail]:not(:is([class$=\"_collapsed\"],[class*=\"_collapsed \"])) { padding:9px 9px 6px var(--fg-gutter)!important; }\n/* A collapsed workspace has no reserved strip. Mirror the turn rail, not its content. */\nhtml[data-form-glass] :is([class$=\"_slot\"],[class*=\"_slot \"]):has(> :is([class$=\"_frame\"],[class*=\"_frame \"]) > :is([class$=\"_scroller\"],[class*=\"_scroller \"]) > :is([class$=\"_marks\"],[class*=\"_marks \"])) { margin-left:auto; left:auto; right:0; }\nhtml[data-form-glass] :is([class$=\"_slot\"],[class*=\"_slot \"]) > :is([class$=\"_frame\"],[class*=\"_frame \"]):has(> :is([class$=\"_scroller\"],[class*=\"_scroller \"]) > :is([class$=\"_marks\"],[class*=\"_marks \"])) { left:auto; right:14px; }\nhtml[data-form-glass] :is([class$=\"_marks\"],[class*=\"_marks \"]) > :is([class$=\"_mark\"],[class*=\"_mark \"])[data-index]::before { left:auto; right:0; transform-origin:right center; }\nhtml[data-form-glass] :is([class$=\"_marks\"],[class*=\"_marks \"]) > :is([class$=\"_mark\"],[class*=\"_mark \"])[data-index]:focus-visible::after { left:auto; right:0; }\nhtml[data-form-glass] :is([class$=\"_frame\"],[class*=\"_frame \"]):has(> :is([class$=\"_scroller\"],[class*=\"_scroller \"]) > :is([class$=\"_marks\"],[class*=\"_marks \"])) > :is([class$=\"_preview\"],[class*=\"_preview \"]) { left:auto; right:calc(100% + 10px); }\n.fg-dock,[data-fg-rail]>:is([class$=\"_footArea\"],[class*=\"_footArea \"]) { --offset:var(--dsh-windows-titlebar-height,0px); --mid:calc((100vh + var(--offset)) / 2); --foot:var(--fg-foot-h,82px); --head:var(--fg-stack-h,300px); --dock-y:calc(var(--mid) - (var(--foot) + var(--head)) / 2 - 7px); font-family:var(--fg-body); -webkit-app-region:no-drag; }\n.fg-dock { position:fixed; top:var(--mid); left:0; width:0; height:0; color:var(--text); pointer-events:none; }\n.fg-dock button { margin:0; padding:0; border:none; background:none; font:inherit; color:inherit; cursor:pointer; display:flex; justify-content:center; align-items:center; transition:transform var(--ease),background-color var(--ease),color var(--ease),box-shadow var(--ease); }\n.fg-dock button:focus-visible { outline:2px solid var(--fg-a); outline-offset:-2px; }\n.fg-dock button:not(:disabled):active { transform:scale(.92)!important; }\n.fg-housing,[data-fg-rail]>:is([class$=\"_footArea\"],[class*=\"_footArea \"]) { position:fixed; box-sizing:border-box; left:10px; width:44px; pointer-events:auto; transition:transform var(--fg-travel),opacity 140ms,visibility 0s; }\n.fg-housing { top:var(--dock-y); padding:6px 0 calc(var(--foot) + 6px); border-radius:3px; border:1px solid var(--fg-rim); backdrop-filter:blur(16px) saturate(1.45); box-shadow:var(--fg-bevel),0 9px 24px -10px var(--depth); background:var(--fg-grain),linear-gradient(110deg,var(--fg-gleam),transparent 25%,transparent 75%,var(--wash)),radial-gradient(ellipse 145% 27% at 0 2%,var(--fg-pool),transparent),radial-gradient(ellipse 130% 21% at 97% 100%,var(--fg-ice),transparent),var(--fg-milk); }\n.fg-light-mask { contain:strict; position:absolute; inset:0; border-radius:inherit; overflow:clip; pointer-events:none; }\n.fg-hot-tile { position:absolute; left:50%; top:0; margin-left:-17px; width:34px; height:34px; border-radius:3px; background:linear-gradient(130deg,var(--tint),transparent),var(--tile); box-shadow:var(--drop); transform:translateY(-140%); will-change:transform; }\n.fg-stack button > * { pointer-events:none; }\n.fg-beam { display:block; height:136px; background:radial-gradient(58px 68px at center,color-mix(in srgb,var(--gem) 35%,transparent),transparent); transform:translateY(-100%); will-change:transform; }\n.fg-stack { position:relative; }\n.fg-housing:hover { border-color:var(--edge); }\n.fg-stack,.fg-pins { display:flex; flex-direction:column; align-items:center; gap:4px; }\n.fg-pins { width:100%; max-height:calc(100vh - var(--offset) - var(--foot) - 112px); overflow:auto; scrollbar-width:none; overscroll-behavior:contain; padding-block:2px; }\n.fg-pins:empty { display:none; }\n.fg-stack button,[data-fg-rail] :is([class$=\"_footArea\"],[class*=\"_footArea \"]) button { padding:0!important; margin:0; border:0!important; width:34px!important; height:34px!important; min-height:0; flex:none; display:flex; align-items:center; justify-content:center; cursor:pointer; background:transparent; color:var(--sub); border-radius:3px; }\n.fg-stack button.fg-fold { width:26px!important; height:17px!important; border-radius:3px; background:color-mix(in srgb,var(--text) 6%,transparent); color:var(--soft); box-shadow:inset 0 1px 2px #0001,0 1px var(--lit); }\n.fg-fold svg { transition:translate var(--ease); } .fg-fold:hover svg { translate:-2px 0; }\n.fg-glyph { position:relative; display:grid; place-items:center; flex:none; }\n.fg-glyph svg { flex:none; }\n@media (prefers-reduced-motion:no-preference) { .fg-pins button { animation:fg-pin-enter 190ms ease-out; } }\n@keyframes fg-pin-enter { from { opacity:0; scale:.75; } }\n/* Snap the hit surface to the pointer; only the glass light follows continuously. */\n.fg-dock .fg-stack button,[data-fg-rail] :is([class$=\"_footArea\"],[class*=\"_footArea \"]) button { transition:none!important; }\n.fg-pins button { position:relative; }\n.fg-pins button::after { content:\"\"; position:absolute; inset:-2px 0; }\n@media (max-height:660px) { .fg-pins button::after { inset:0 0 -1px; } }\n@media (prefers-reduced-motion:reduce) { .fg-stack button:hover { background:var(--tile); color:var(--fg-a); } }\n.fg-stack button:is([aria-current=page],[aria-expanded=true]),[data-fg-rail] :is([class$=\"_footArea\"],[class*=\"_footArea \"]) button:hover { color:var(--fg-a); background:linear-gradient(130deg,var(--tint),transparent),var(--tile); box-shadow:var(--drop); }\n.fg-stack button.fg-fold:hover { color:var(--fg-a); background:var(--tint); }\n.fg-stack button[aria-current=page] { background:var(--gem); color:var(--fg-on-gem,#182127); box-shadow:var(--drop); }\n[data-fg-rail]>:is([class$=\"_footArea\"],[class*=\"_footArea \"]) { display:flex!important; flex-direction:column; align-items:center; gap:3px; top:calc(var(--dock-y) + 7px + var(--head)); padding:8px 0 0; margin:0; animation:none!important; z-index:21; }\n[data-fg-rail] :is([class$=\"_footArea\"],[class*=\"_footArea \"]) :is(:is([class$=\"_label\"],[class*=\"_label \"]),:is([class$=\"_triggerRow\"],[class*=\"_triggerRow \"])>:nth-child(n+2)) { display:none!important; }\n[data-fg-rail] :is([class$=\"_footArea\"],[class*=\"_footArea \"])::before { content:\"\"; height:1px; width:20px; background:var(--rim); margin:0 auto 3px; }\n[data-fg-rail] :is(:is([class$=\"_settingsArea\"],[class*=\"_settingsArea \"]),:is([class$=\"_footerActions\"],[class*=\"_footerActions \"]),:is([class$=\"_triggerRow\"],[class*=\"_triggerRow \"]),[data-slot=\"sidebar.footer.action\"]) { width:100%; display:flex; flex-direction:column; align-items:center; padding:0; }\n/* Native compact account rows change margins on collapse. Keep dock geometry independent. */\n[data-fg-rail] > :is([class$=\"_footArea\"],[class*=\"_footArea \"]) :is([class$=\"_settingsArea\"],[class*=\"_settingsArea \"]) :is([class$=\"_triggerRow\"],[class*=\"_triggerRow \"]) { margin:4px 0!important; padding:0!important; display:flex; align-items:center; justify-content:center; }\n[data-fg-rail] > :is([class$=\"_footArea\"],[class*=\"_footArea \"]) :is([class$=\"_settingsArea\"],[class*=\"_settingsArea \"]) :is([class$=\"_triggerRow\"],[class*=\"_triggerRow \"]) > :first-child { margin:0!important; }\n[data-fg-rail] :is([class$=\"_footArea\"],[class*=\"_footArea \"]) :is([class$=\"_avatar\"],[class*=\"_avatar \"]) { width:21px; height:21px; box-shadow:0 0 0 1px var(--lit); overflow:hidden; }\n[data-fg-dock=in] :is(.fg-housing,[data-fg-rail]>:is([class$=\"_footArea\"],[class*=\"_footArea \"])) { transform:translate3d(-64px,0,0); opacity:0; visibility:hidden; pointer-events:none; transition:transform var(--fg-travel),opacity 155ms,visibility 0s 190ms; }\n/* The 7px glass lip has a larger hit area, but only at the middle of the edge. */\n.fg-dock .fg-edge { position:absolute; left:0; top:-36px; width:17px; height:72px; visibility:hidden; opacity:0; pointer-events:none; transition:opacity var(--ease),visibility 0s 180ms; }\n[data-fg-dock=in] .fg-edge { visibility:visible; opacity:1; pointer-events:auto; transition:opacity 180ms 90ms; }\n.fg-edge::before { content:\"\"; position:absolute; inset:5px 10px 5px -2px; border:1px solid var(--fg-rim); border-radius:0 3px 3px 0; background:var(--fg-grain),linear-gradient(90deg,var(--tint),var(--fg-milk)); backdrop-filter:blur(14px); box-shadow:var(--fg-bevel),0 2px 7px -4px var(--depth); transition:inset var(--ease),border-color var(--ease); }\n.fg-edge::after { content:\"\"; width:2px; height:21px; position:absolute; left:1px; background:var(--fg-a); opacity:.54; transition:opacity var(--ease); }\n.fg-edge svg { position:relative; color:var(--fg-a); rotate:180deg; opacity:0; transition:opacity var(--ease); }\n.fg-edge:is(:hover,:focus-visible)::before { inset:0 0 0 -2px; border-color:var(--edge); }\n.fg-edge:is(:hover,:focus-visible)::after { opacity:0; } .fg-edge:is(:hover,:focus-visible) svg { opacity:1; }\n.fg-picker { box-sizing:border-box; pointer-events:auto; position:absolute; left:65px; top:0; transform:translateY(-50%); width:min(266px,100vw - 76px); max-height:calc(100vh - var(--offset) - 26px); display:flex; flex-direction:column; background:var(--fg-grain),linear-gradient(130deg,var(--fg-pool),transparent 40%),var(--frost); border:1px solid var(--fg-rim); border-radius:3px; backdrop-filter:blur(30px) saturate(1.5); box-shadow:var(--fg-bevel),0 12px 30px -6px var(--depth); font-size:13px; }\n.fg-picker header,.fg-picker footer,.fg-choice { display:flex; align-items:center; gap:8px; }\n.fg-picker header { padding:10px 10px 9px 14px; border-bottom:1px solid var(--rim); }\n.fg-picker header strong { font:600 14px var(--fg-display); }\n.fg-picker header span { font:12px var(--mono); color:var(--fg-a); }\n.fg-picker header button { width:24px; height:24px; border-radius:3px; margin-left:auto; }\n.fg-picker footer { padding:9px 12px; border-top:1px solid var(--rim); color:var(--soft); font-size:11px; justify-content:space-between; }\n.fg-picker footer button { white-space:nowrap; color:var(--fg-a); padding:4px; }\n.fg-picker footer button:disabled { opacity:.65; cursor:default; }\n.fg-choices { overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; padding:5px; }\n.fg-choice { padding-inline:9px 6px; border-radius:3px; }\n.fg-choice:is(:hover,:focus-within),.fg-picker header button:hover,.fg-picker footer button:enabled:hover { background:var(--tint); }\n.fg-choice .fg-launch { gap:10px; min-width:0; justify-content:flex-start; flex:1; height:35px; }\n.fg-launch span:last-child { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }\n.fg-launch:hover { color:var(--fg-a); }\n.fg-choice .fg-pin { height:34px; width:38px; }\n/* Flush square thumb: 36×20 host switch, 30×16 pin switch. */\nhtml[data-form-glass] :is([class$=\"_switch\"],[class*=\"_switch \"])[role=switch], .fg-pin i {\n  --track-h:20px; --track-w:36px; display:block; position:relative; box-sizing:border-box;\n  width:var(--track-w); height:var(--track-h); padding:0; border:0; border-radius:0!important;\n  background:color-mix(in srgb,var(--sub) 40%,transparent); transition:background-color var(--ease);\n}\nhtml[data-form-glass] .fg-pin i { --track-h:16px; --track-w:30px; }\nhtml[data-form-glass] :is([class$=\"_switch\"],[class*=\"_switch \"])[role=switch] > :is([class$=\"_thumb\"],[class*=\"_thumb \"]), .fg-pin i::after {\n  content:\"\"; display:block; position:absolute; inset:0 auto auto 0; width:var(--track-h); height:var(--track-h);\n  border-radius:0; background:var(--tile); box-shadow:inset 0 0 0 1px var(--rim); transform:none;\n  transition:transform 120ms ease;\n}\nhtml[data-form-glass] :is([class$=\"_switch\"],[class*=\"_switch \"])[aria-checked=true], .fg-pin[aria-checked=true] i { background:var(--fg-a); }\nhtml[data-form-glass] :is([class$=\"_switch\"],[class*=\"_switch \"])[aria-checked=true] > :is([class$=\"_thumb\"],[class*=\"_thumb \"]), .fg-pin[aria-checked=true] i::after { transform:translateX(calc(var(--track-w) - var(--track-h))); }\n@media (prefers-reduced-motion:no-preference) { .fg-picker { animation:fg-in .18s ease-out; } }\n@keyframes fg-in { from { opacity:0; translate:-6px 0; } }\n@media (prefers-reduced-motion:reduce) { .fg-dock *,.fg-dock ::before,.fg-dock ::after,[data-fg-rail],[data-fg-rail]>:is([class$=\"_footArea\"],[class*=\"_footArea \"]),:is([class$=\"_centerCol\"],[class*=\"_centerCol \"]) { transition:none!important; } }\n/* Conversation canvas */\n[data-phase]:has([data-conversation-content]) { background:var(--paper)!important; }\n[data-phase] :is([class$=\"_header\"],[class*=\"_header \"]):has(:is([class$=\"_titleRow\"],[class*=\"_titleRow \"])) { background:var(--paper); border-bottom-color:var(--rim); }\n[data-phase] :is([class$=\"_titleCluster\"],[class*=\"_titleCluster \"])::before { content:\"\"; flex:none; width:4px; height:15px; background:var(--fg-a); margin-right:3px; }\n[data-phase] :is([class$=\"_tabActive\"],[class*=\"_tabActive \"]) { color:var(--fg-a); }\n[data-conversation-content] :is([class$=\"_userStack\"],[class*=\"_userStack \"]) :is([class$=\"_bubble\"],[class*=\"_bubble \"]) { border:1px solid var(--rim); border-radius:3px 3px 0 3px!important; background:var(--dsw-specific-bubble); }\n[data-conversation-content] pre { border-radius:3px; }\n[data-conversation-content] a:hover { text-decoration:underline; text-underline-offset:3px; }\n/* Task tray: use the host’s disclosure and scrolling list, including its status labels. */\n/* Keep the delivered file, icon well and split action controls square. */\nhtml[data-form-glass] body [data-presented-files-row] > *,\n[data-presented-files-row] :is(:is([class$=\"_fileIcon\"],[class*=\"_fileIcon \"]),:is([class$=\"_cardPreview\"],[class*=\"_cardPreview \"]),:is([class$=\"_actions\"],[class*=\"_actions \"]),:is([class$=\"_actions\"],[class*=\"_actions \"]) *),\nhtml[data-form-glass] body [data-testid=\"todo-panel\"], [data-testid=\"todo-panel\"] :is(:is([class$=\"_progress\"],[class*=\"_progress \"]),button[aria-expanded]) { border-radius:0 !important; }\n[data-testid=\"todo-panel\"] {\n  border:1px solid var(--fg-rim); font-family:var(--fg-body); color:var(--text);\n  background:var(--fg-grain),linear-gradient(114deg,var(--fg-gleam),transparent 32%),radial-gradient(ellipse 38% 165% at 106% 0%,var(--fg-pool),transparent),var(--fg-milk);\n  box-shadow:var(--fg-bevel),0 6px 16px -10px var(--depth); backdrop-filter:blur(24px) saturate(1.45);\n}\n[data-testid=\"todo-panel\"] :is([class$=\"_body\"],[class*=\"_body \"]) { padding:0; gap:0; }\n[data-testid=\"todo-panel\"] button[aria-expanded] { font:inherit; padding:6px 12px; gap:9px; }\n[data-testid=\"todo-panel\"] button[aria-expanded]:hover { background:var(--wash); }\n[data-testid=\"todo-panel\"] button[aria-expanded]:focus-visible { outline:2px solid var(--fg-a); outline-offset:-3px; }\n[data-testid=\"todo-panel\"] :is(:is([class$=\"_lead\"],[class*=\"_lead \"]),:is([class$=\"_chevron\"],[class*=\"_chevron \"])) { color:var(--fg-a); }\n[data-testid=\"todo-panel\"] :is([class$=\"_title\"],[class*=\"_title \"]) { font:600 13px/24px var(--fg-display); letter-spacing:.04em; }\n[data-testid=\"todo-panel\"] :is([class$=\"_progress\"],[class*=\"_progress \"]) { flex:0 1 auto; color:var(--fg-a); font:500 12px/20px var(--fg-display); padding:0 7px; background:var(--tint); }\n[data-testid=\"todo-panel\"] :is([class$=\"_chevron\"],[class*=\"_chevron \"]) { margin-left:auto; }\n[data-testid=\"todo-panel\"] ul { padding:4px 0 6px; gap:0; border-top:1px solid var(--rim); max-height:min(180px,21vh); }\n[data-testid=\"todo-panel\"] li[data-status] { padding:3px 12px; flex:none; gap:9px; color:var(--sub); }\n[data-testid=\"todo-panel\"] li[data-status]:hover { background:var(--wash); color:var(--text); }\n[data-testid=\"todo-panel\"] li[data-status=in_progress] { background:var(--tint); box-shadow:inset 3px 0 var(--fg-a); color:var(--text); font-weight:500; }\n[data-testid=\"todo-panel\"] [data-state=ongoing] { color:var(--fg-a); }\n[data-testid=\"todo-panel\"] :is([data-status=pending],[data-status=completed]) :is([class$=\"_glyph\"],[class*=\"_glyph \"]) > * { display:none; }\n[data-testid=\"todo-panel\"] [data-status=pending] :is([class$=\"_glyph\"],[class*=\"_glyph \"])::before { content:\"\"; width:9px; height:9px; border:1px solid var(--soft); border-radius:0; }\n[data-testid=\"todo-panel\"] [data-status=completed] :is([class$=\"_glyph\"],[class*=\"_glyph \"])::before { content:\"\"; width:9px; height:5px; border:solid var(--fg-a); border-width:0 0 2px 2px; transform:translateY(-1px) rotate(-45deg); }\n@media (prefers-reduced-motion:no-preference) {\n  [data-testid=\"todo-panel\"] :is(button,li,:is([class$=\"_chevron\"],[class*=\"_chevron \"])) { transition:background-color var(--ease),transform var(--ease); }\n  [data-testid=\"todo-panel\"] button:hover :is([class$=\"_chevron\"],[class*=\"_chevron \"]) { transform:scale(1.18); }\n  [data-testid=\"todo-panel\"] button:active :is([class$=\"_chevron\"],[class*=\"_chevron \"]) { transform:scale(.92); }\n}\n\n/* The Codex image caption asks for 100% flex-basis. In a column this consumes\n   the draft’s height, not the row width. Keep the native editor as the scrollport. */\n[data-composer-card] .codexDraftMedia { flex:none; min-width:0; max-height:64px; overflow-y:auto; padding:1px 14px; margin-bottom:-6px; color:var(--sub); }\n[data-composer-card] .codexDraftMedia > span:not([data-skipped=true]) b { color:var(--fg-a); }\n[data-composer-card]:has(:is([class$=\"_imageItem\"],[class*=\"_imageItem \"]),.codexDraftMedia) > [data-input-scroll] { flex:none; min-height:calc(2lh + 8px); }\n[data-composer-card] :is([class$=\"_rail\"],[class*=\"_rail \"]):has(> :is([class$=\"_root\"],[class*=\"_root \"]) :is([class$=\"_imageItem\"],[class*=\"_imageItem \"])) { flex:none; padding-inline:14px; }\n[data-composer-card] :is([class$=\"_item\"],[class*=\"_item \"]):has(> :is([class$=\"_imageItem\"],[class*=\"_imageItem \"])), [data-composer-card] :is([class$=\"_imageItem\"],[class*=\"_imageItem \"]), [data-composer-card] :is([class$=\"_imageItem\"],[class*=\"_imageItem \"]) :is([class$=\"_thumbnail\"],[class*=\"_thumbnail \"]) { height:52px; width:52px; }\n[data-composer-card] :is([class$=\"_imageItem\"],[class*=\"_imageItem \"]) :is([class$=\"_thumbnail\"],[class*=\"_thumbnail \"]) { border-radius:3px; border-color:var(--rim); }\n[data-composer-card] :is([class$=\"_imageItem\"],[class*=\"_imageItem \"]) :is([class$=\"_thumbnail\"],[class*=\"_thumbnail \"]):not(:disabled):hover { transform:none; border-color:var(--fg-a); }\n\n/* A time-based glint confined to the glass, independent of poster coordinates. */\n@property --fg-stream { syntax:\"<percentage>\"; inherits:false; initial-value:-36%; }\n@keyframes fg-stream { to { --fg-stream:136%; } }\n@media (prefers-reduced-motion:no-preference) {\n  [data-content-phase=hero] [data-fg-poster]:hover [data-composer-card] {\n    --reflex:radial-gradient(ellipse 25% 155% at var(--fg-stream) 110%,var(--fg-pool),transparent),linear-gradient(115deg,transparent calc(var(--fg-stream) - 18%),var(--fg-gleam) var(--fg-stream),transparent calc(var(--fg-stream) + 13%));\n    animation:fg-stream 3.4s linear infinite;\n  }\n}\n\n[data-composer-seat] [data-composer-card] { --mx:-150px; --my:-150px; border:1px solid var(--fg-rim); border-radius:3px; background:var(--reflex),var(--fg-grain),linear-gradient(117deg,var(--fg-gleam),transparent 24%,#fff0 51%,var(--wash) 68%,transparent 82%),radial-gradient(ellipse 42% 185% at 100% 125%,var(--fg-pool),transparent),radial-gradient(ellipse 39% 140% at 4% -25%,var(--fg-ice),transparent),var(--fg-milk); backdrop-filter:blur(31px) saturate(1.65); box-shadow:var(--fg-bevel),0 14px 32px -14px var(--depth); transition:border-color var(--ease),box-shadow var(--ease); }\n[data-composer-seat] [data-composer-card]::before { content:\"\"; position:absolute; width:38px; height:3px; top:-2px; left:16px; background:var(--fg-a); transform-origin:left; transition:transform 320ms; pointer-events:none; }\n[data-composer-seat] [data-composer-card]:hover { border-color:var(--edge); }\n[data-composer-seat] [data-composer-card]:focus-within { border-color:var(--edge); box-shadow:var(--fg-bevel),0 0 0 2px var(--tint),0 13px 34px -14px var(--depth); }\n[data-composer-card]:focus-within::before { transform:scaleX(1.7); }\n[data-composer-card] :is([class$=\"_primary\"],[class*=\"_primary \"]):not(:disabled) { background:var(--gem); color:var(--fg-on-gem,#171e24); box-shadow:inset 0 1px #fffa,0 4px 11px var(--tint); }\n[data-composer-card] button:not(:disabled):hover { transform:translateY(-1px); }\n[data-composer-card] :is([class$=\"_add\"],[class*=\"_add \"]) { background:var(--wash); box-shadow:inset 0 0 0 1px var(--rim); }\n[data-content-phase=hero] :is([class$=\"_composerHero\"],[class*=\"_composerHero \"]) { position:relative; }\n[data-content-phase=hero] :is([class$=\"_composerHero\"],[class*=\"_composerHero \"])::before { content:\"\"; display:block; width:min(93%,856px,108vh); aspect-ratio:960/300; flex:none; margin:0 auto clamp(8px,2.4vh,26px); background:var(--poster) center/contain no-repeat; transition:transform .5s cubic-bezier(.2,.7,.22,1); }\n[data-content-phase=hero] :is([class$=\"_composerHero\"],[class*=\"_composerHero \"])[data-fg-poster]:hover::before { transform:perspective(940px) rotateY(var(--tilt,0deg)) translateY(-4px); }\n[data-content-phase=hero] :is([class$=\"_headline\"],[class*=\"_headline \"]) { font-size:20px; line-height:26px; font-weight:600; letter-spacing:.025em; }\n[data-content-phase=hero] :is([class$=\"_fishHitbox\"],[class*=\"_fishHitbox \"]) { color:var(--fg-a); }\n[data-content-phase=hero] :is([class$=\"_heroWorkspaceRow\"],[class*=\"_heroWorkspaceRow \"]) { margin-top:10px; }\n/* Right-hand workbench */\n[data-rightbar-col] { border-left:none!important; background:var(--case); }\n[data-sidebar-right-guide] { display:grid!important; grid-template-columns:repeat(auto-fit,minmax(min(60px,100%),1fr)); grid-template-rows:auto; grid-auto-flow:row; grid-auto-rows:max-content; align-items:stretch!important; align-content:start; gap:7px!important; padding:12px!important; background:var(--case); container-type:inline-size; }\n[data-sidebar-right-guide]:has(.fg-files) { grid-template-columns:repeat(var(--fg-cols,3),minmax(0,1fr)); grid-template-rows:auto repeat(var(--fg-rows,2),54px) minmax(170px,1fr); gap:8px!important; min-height:0; }\n[data-sidebar-right-guide]::after,[data-sidebar-right-guide]>:is([class$=\"_hero\"],[class*=\"_hero \"]) { display:none!important; }\n[data-sidebar-right-guide] :is([class$=\"_entryCell\"],[class*=\"_entryCell \"]):has(.fg-files),[data-sidebar-right-guide] :is([class$=\"_entryCell\"],[class*=\"_entryCell \"]):has(.fg-files) :is([data-slot],[data-slot-item]) { display:contents; }\n[data-sidebar-right-guide] :is(:is([class$=\"_entryCell\"],[class*=\"_entryCell \"]),:is([class$=\"_moreAnchor\"],[class*=\"_moreAnchor \"])) { flex:1 1 56px; width:auto; min-width:0; }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) { min-height:0; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; padding:7px 1px; background:var(--reflex),var(--glass); border:1px solid var(--rim); border-radius:3px; box-shadow:inset 0 1px var(--lit); color:var(--sub); }\n[data-sidebar-right-guide] :is([class$=\"_entryDescription\"],[class*=\"_entryDescription \"]),[data-sidebar-right-guide] button:is([class$=\"_entry\"],[class*=\"_entry \"])>:nth-child(n+3),[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_shortcut\"],[class*=\"_shortcut \"]),[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_description\"],[class*=\"_description \"]) { display:none; }\n[data-sidebar-right-guide] :is([class$=\"_entryTitle\"],[class*=\"_entryTitle \"]) { font-size:11px; color:inherit; }\n[data-sidebar-right-guide] :is([class$=\"_entryIcon\"],[class*=\"_entryIcon \"]) { color:var(--fg-a); width:19px; height:19px; }\n[data-sidebar-right-guide] :is([class$=\"_entryIcon\"],[class*=\"_entryIcon \"]) svg { width:17px; height:17px; }\n[data-sidebar-right-guide] button:is([class$=\"_entry\"],[class*=\"_entry \"]):hover,.fg-path:hover { border-color:var(--edge); color:var(--fg-a); transform:translateY(-2px); }\n.fg-dial { grid-column:1/-1; order:-1; display:flex; align-items:baseline; justify-content:space-between; gap:6px; color:var(--text); border-bottom:1px solid var(--rim); padding:0 1px 10px; min-width:0; }\n.fg-dial strong { font:600 29px/1 var(--fg-display); font-variant-numeric:tabular-nums; letter-spacing:-.035em; }\n.fg-dial span { font-size:11px; color:var(--sub); white-space:nowrap; }\n@container (width < 173px) { .fg-dial { align-items:center; } .fg-dial strong { font-size:21px; } .fg-dial span { font-size:10px; } }\n@container (width < 139px) { .fg-dial { flex-direction:column; } }\n.fg-files { grid-column:1/-1; flex:1 0 100%; order:5; min-height:0; min-width:0; display:flex; flex-direction:column; border:1px solid var(--rim); border-radius:3px; background:var(--glass); box-shadow:var(--drop); overflow:hidden; box-sizing:border-box; }\n.fg-files .fg-path { display:flex; align-items:center; gap:8px; height:40px; flex:none; border-bottom:1px solid var(--rim); padding:0 10px; font-size:13px; font-weight:600; color:var(--text); background:var(--reflex),var(--wash); }\n.fg-path span { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; flex:1; text-align:left; }\n.fg-path b { display:flex; align-items:center; gap:4px; font-size:10px; color:var(--kind); }\n.fg-tree { position:relative; display:flex; flex:1; min-height:0; overflow:hidden; isolation:isolate; }\n.fg-tree [data-files-navigator] { width:100%; border-left:none; background:transparent; }\n[data-files-body] { --dsw-alias-interactive-bg-hover:var(--tint); }\n[data-files-body] [data-files-path] svg { color:var(--fg-a); }\n[data-form-glass] :is([role=menu],[role=listbox]) { border-radius:3px; }\n:is(.fg-controls,.fg-files,.fg-stack,[data-sidebar-right-guide],[data-composer-card]) button:not(:disabled):active,.fg-settings:active { transform:scale(.95)!important; }\n@media (max-height:660px) { [data-content-phase=hero] :is([class$=\"_composerHero\"],[class*=\"_composerHero \"])::before { width:min(90%,96vh); } .fg-pins { gap:1px; } }\n@media (max-height:470px) { [data-content-phase=hero] :is([class$=\"_composerHero\"],[class*=\"_composerHero \"])::before { display:none; } }\n@media (prefers-reduced-motion:reduce) { :is(.fg-controls,.fg-dial,.fg-files,[data-fg-rail],[data-sidebar-right-guide],[data-composer-card],:is([class$=\"_composerHero\"],[class*=\"_composerHero \"])) :is(*),:is([class$=\"_composerHero\"],[class*=\"_composerHero \"])::before,[data-composer-card]::before { transition:none!important; } }\n[data-sidebar-right-guide] :is([class$=\"_entryText\"],[class*=\"_entryText \"]),[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_text\"],[class*=\"_text \"]) { flex:none; }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_title\"],[class*=\"_title \"]) { font-size:11px; color:var(--sub); }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_icon\"],[class*=\"_icon \"]) { width:19px; height:19px; }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_icon\"],[class*=\"_icon \"]) svg { width:17px; height:17px; }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_titleRow\"],[class*=\"_titleRow \"]) { gap:0; }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_menu\"],[class*=\"_menu \"]) { position:absolute; top:-23px; left:calc(50% + 14px); }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is([class$=\"_main\"],[class*=\"_main \"]) { background:none!important; }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]):has(:is([class$=\"_main\"],[class*=\"_main \"])):hover { border-color:var(--edge); transform:translateY(-2px); }\n[data-fg-rail] :is([class$=\"_brandMark\"],[class*=\"_brandMark \"]) svg { visibility:hidden!important; }\n[data-fg-rail] :is([class$=\"_projectRow\"],[class*=\"_projectRow \"]) :is([class$=\"_title\"],[class*=\"_title \"]) { font-weight:600; font-size:13px; }\n[data-fg-rail] :is([class$=\"_sessionRow\"],[class*=\"_sessionRow \"]) :is([class$=\"_title\"],[class*=\"_title \"]) { font-size:13px; }\n[data-fg-rail] :is([class$=\"_projectRow\"],[class*=\"_projectRow \"]) { height:34px; }\n[data-fg-rail] :is([class$=\"_sessionRow\"],[class*=\"_sessionRow \"]):hover :is([class$=\"_title\"],[class*=\"_title \"]) { color:var(--text); }\n[data-fg-rail] :is([class$=\"_sessionRow\"],[class*=\"_sessionRow \"]) :is([class$=\"_time\"],[class*=\"_time \"]) { color:var(--soft); font-family:var(--mono); }\n.fg-tooltip { z-index:9999; pointer-events:none; position:fixed; transform:translateY(-50%); padding:6px 11px; max-width:230px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; border:1px solid var(--edge); box-shadow:var(--fg-bevel),0 4px 16px -5px var(--depth); background:var(--fg-grain),var(--fg-milk); color:var(--text); background-color:var(--frost); border-radius:3px; font:500 12px/1.5 var(--fg-body); }\n@media(prefers-reduced-motion:no-preference) { .fg-tooltip:not([hidden]) { animation:fg-pop .14s ease-out both; } }\n@keyframes fg-pop { from { opacity:0; transform:translate(-5px,-50%); } }\n.fg-controls { container-type:inline-size; }\n@container (width < 175px) { .fg-scopes button svg { display:none; } .fg-switches { gap:2px; } .fg-switches i { width:10px; height:10px; } }\n@container (width < 140px) { .fg-switches { flex-wrap:wrap; } .fg-switches>div { flex:1 1 100%; } .fg-switches::before { display:none; } }\n@media(prefers-reduced-motion:reduce) { [data-content-phase=hero] :is([class$=\"_composerHero\"],[class*=\"_composerHero \"])[data-fg-poster]:hover::before { transform:none; } }\n[data-composer-card] :is(:is([class$=\"_add\"],[class*=\"_add \"]),:is([class$=\"_primary\"],[class*=\"_primary \"]),:is([class$=\"_select\"],[class*=\"_select \"])),[data-composer-card] :is([class$=\"_cardWorkspaceTrigger\"],[class*=\"_cardWorkspaceTrigger \"])::after,[data-content-phase=hero] :is([class$=\"_previewBadge\"],[class*=\"_previewBadge \"]) { border-radius:3px; }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]) :is(:is([class$=\"_entryIcon\"],[class*=\"_entryIcon \"]),:is([class$=\"_icon\"],[class*=\"_icon \"])) { filter:grayscale(1) contrast(1.3); transition:filter var(--ease); }\n[data-sidebar-right-guide] :is([class$=\"_entry\"],[class*=\"_entry \"]):hover :is(:is([class$=\"_entryIcon\"],[class*=\"_entryIcon \"]),:is([class$=\"_icon\"],[class*=\"_icon \"])) { filter:none; }\n[data-form-glass=mist] body { --dsw-specific-bubble:color-mix(in srgb,var(--fg-a) 6%,#f6f6f5)!important; }\n[data-composer-card] :is([class$=\"_trailing\"],[class*=\"_trailing \"]) { --dsw-radius-sm:3px; --dsw-radius-full:3px; }\n[data-composer-card] :is([class$=\"_trailing\"],[class*=\"_trailing \"]) :is(:is([class$=\"_trigger\"],[class*=\"_trigger \"]),button[aria-haspopup]) { border-radius:3px; }\n/* UI / reading text, geometric display, and monospaced technical text. */\n[data-conversation-content], [data-conversation-content] :is([class$=\"_bubble\"],[class*=\"_bubble \"]), [data-composer-card], [data-composer-card] textarea, [data-fg-rail] :is([class$=\"_sessionRow\"],[class*=\"_sessionRow \"]), [data-sidebar-right-guide] { font-family:var(--fg-body); }\n[data-phase] :is([class$=\"_titleCluster\"],[class*=\"_titleCluster \"]), [data-content-phase=hero] :is([class$=\"_headline\"],[class*=\"_headline \"]), [data-fg-rail] :is([class$=\"_projectText\"],[class*=\"_projectText \"]), .fg-controls :is([class$=\"_newSession\"],[class*=\"_newSession \"]), .fg-dial span, .fg-path, [data-conversation-content] :is(h1,h2,h3,h4) { font-family:var(--fg-display); }\n[data-fg-rail] :is([class$=\"_projectRow\"],[class*=\"_projectRow \"]) :is([class$=\"_title\"],[class*=\"_title \"]), [data-phase] :is([class$=\"_titleCluster\"],[class*=\"_titleCluster \"]) :is([class$=\"_title\"],[class*=\"_title \"]) { font-weight:600; font-family:var(--fg-display); }\n[data-conversation-content] :is(pre,code,kbd,samp), [data-fg-rail] :is([class$=\"_time\"],[class*=\"_time \"]) { font-family:var(--mono); }\n[data-fg-rail] :is([class$=\"_sessionRow\"],[class*=\"_sessionRow \"]) :is([class$=\"_title\"],[class*=\"_title \"]) { font-weight:400; }\n[data-row-key][data-fg-kind] :is([class$=\"_projectText\"],[class*=\"_projectText \"])::after { font-family:var(--fg-display); padding-top:1px; }\n/* Keep status semantics + accessible text. Restyle only the leading marks. */\n[data-fg-rail] :is([class$=\"_slot\"],[class*=\"_slot \"]) :is([class$=\"_dot\"],[class*=\"_dot \"])[data-state] { display:inline-grid; place-items:center; box-shadow:none!important; background:none!important; border:0!important; opacity:1; }\n[data-fg-rail] :is([class$=\"_slot\"],[class*=\"_slot \"]) :is([class$=\"_dot\"],[class*=\"_dot \"])[data-state]::after { content:\"\"; inset:auto; position:static; width:6px; height:6px; background:currentColor; border:0; border-radius:0; box-shadow:none!important; }\n[data-fg-rail] :is([class$=\"_slot\"],[class*=\"_slot \"]) :is([class$=\"_dot\"],[class*=\"_dot \"])[data-state=done]::after { color:var(--kind,var(--fg-a)); transform:rotate(45deg); }\n[data-fg-rail] :is([class$=\"_slot\"],[class*=\"_slot \"]) :is([class$=\"_dot\"],[class*=\"_dot \"])[data-state=warning]::after { width:10px; height:9px; clip-path:polygon(50% 0,100% 100%,0 100%); }\n[data-fg-rail] :is([class$=\"_slot\"],[class*=\"_slot \"]) :is([class$=\"_dot\"],[class*=\"_dot \"])[data-state=error]::after { width:10px; height:10px; background:linear-gradient(45deg,transparent 40%,currentColor 41% 59%,transparent 60%),linear-gradient(-45deg,transparent 40%,currentColor 41% 59%,transparent 60%); }\n[data-fg-rail] :is([class$=\"_slot\"],[class*=\"_slot \"]) :is([class$=\"_spinner\"],[class*=\"_spinner \"])[data-state=ongoing] { color:var(--kind,var(--fg-a)); transform:scale(.86); }\n/* Frost: translucent body, opposing light pools, fixed micrograin and bevel. */\nhtml[data-form-glass] {\n  --fg-milk:#333b4694; --fg-rim:#e0eeff45; --fg-gleam:#ffffff18; --fg-ice:#acd7ff29; --fg-top:#ffffff45; --fg-wall:#ffffff13;\n  --fg-pool:color-mix(in srgb,var(--gem) 24%,transparent);\n  --fg-grain:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22150%22%20height%3D%22150%22%3E%3Cfilter%20id%3D%22n%22%20color-interpolation-filters%3D%22sRGB%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.81%22%20numOctaves%3D%223%22%20stitchTiles%3D%22stitch%22%2F%3E%3CfeColorMatrix%20type%3D%22saturate%22%20values%3D%220%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23n)%22%20opacity%3D%22.12%22%2F%3E%3C%2Fsvg%3E\") 0 0 / 116px 116px repeat;\n  --fg-bevel:inset 0 1px 0 var(--fg-top),inset 1px 0 0 var(--fg-wall),inset -1px 0 0 var(--fg-wall),inset 0 -1px 0 #0001,inset 0 0 18px var(--fg-wall),0 1px 3px #0001;\n}\nhtml[data-form-glass]:is([data-form-glass=light],[data-form-glass=mist]) {\n  --fg-milk:#ffffff88; --fg-rim:#52677740; --fg-gleam:#ffffff99; --fg-ice:#a2c5ed57; --fg-top:white; --fg-wall:#ffffff80; --fg-pool:color-mix(in srgb,var(--gem) 26%,transparent);\n}\nhtml[data-form-glass=mist] { --fg-milk:#fafbfc85; --fg-gleam:#ffffff60; --fg-ice:#abc2db40; }\n/* Keep the light glass neutral without washing out the dock or poster. */\nhtml:is([data-form-glass=light],[data-form-glass=mist]) :is([data-composer-card],[data-testid=\"todo-panel\"]) {\n  --fg-pool:color-mix(in srgb,var(--gem) 11%,transparent); --fg-ice:#a2c5ed24;\n  --reflex:radial-gradient(110px circle at var(--mx,-150px) var(--my,-150px),color-mix(in srgb,var(--gem) 8%,transparent),transparent);\n}\nhtml[data-form-glass=mist] :is([data-composer-card],[data-testid=\"todo-panel\"]) {\n  --fg-pool:color-mix(in srgb,var(--gem) 9%,transparent); --fg-ice:#abc2db1c;\n}\n@media (prefers-reduced-transparency:reduce) { html[data-form-glass] :is([data-composer-card],[data-testid=\"todo-panel\"]) { --fg-pool:transparent; --fg-ice:transparent; --reflex:none; } }\n@media (prefers-reduced-transparency:reduce) { html[data-form-glass] body { --fg-milk:var(--tile); --fg-pool:transparent; --fg-ice:transparent; --fg-grain:none; } }\n[data-fg-rail] [data-row-key]:hover [data-dsh-remote-mark] > span[aria-hidden=true] { transform:translate(1px,-1px); }\n@media (forced-colors:active) { [data-fg-rail] [data-dsh-remote-mark] > span[aria-hidden=true] { forced-color-adjust:none; background:CanvasText!important; } }\n[data-composer-card] { --dsw-alias-label-tertiary:var(--sub); }\n[data-composer-card] textarea::placeholder { color:var(--sub); opacity:.88; }\n\n/* Fixed radii outside the host token system: navigation, controls and overlays. */\nhtml[data-form-glass] :is(\n  button[style*=\"border-radius: 8px\"],:is([class$=\"_tabs\"],[class*=\"_tabs \"]),:is([class$=\"_tab\"],[class*=\"_tab \"]),:is([class$=\"_chip\"],[class*=\"_chip \"]),:is([class$=\"_tag\"],[class*=\"_tag \"]),:is([class$=\"_pill\"],[class*=\"_pill \"]),:is([class$=\"_switch\"],[class*=\"_switch \"]),:is([class$=\"_versionHint\"],[class*=\"_versionHint \"]),:is([class$=\"_previewBadge\"],[class*=\"_previewBadge \"]),:is([class$=\"_badge\"],[class*=\"_badge \"]),\n  :is([class$=\"_subjectChip\"],[class*=\"_subjectChip \"]),:is([class$=\"_skeletonChip\"],[class*=\"_skeletonChip \"]),:is([class$=\"_stateChip\"],[class*=\"_stateChip \"]),:is([class$=\"_activityTag\"],[class*=\"_activityTag \"]),:is([class$=\"_labelMore\"],[class*=\"_labelMore \"]),:is([class$=\"_navCount\"],[class*=\"_navCount \"]),\n  :is([class$=\"_keyBadge\"],[class*=\"_keyBadge \"]),:is([class$=\"_unbound\"],[class*=\"_unbound \"]),:is([class$=\"_preferences\"],[class*=\"_preferences \"]) select,:is([class$=\"_sourceChoice\"],[class*=\"_sourceChoice \"]) select,:is([class$=\"_versionPicker\"],[class*=\"_versionPicker \"]) select,\n  :is([class$=\"_card\"],[class*=\"_card \"]),:is([class$=\"_dialog\"],[class*=\"_dialog \"]),:is([class$=\"_panel\"],[class*=\"_panel \"]),:is([class$=\"_menu\"],[class*=\"_menu \"]),:is([class$=\"_popover\"],[class*=\"_popover \"]),:is([class$=\"_settingsCard\"],[class*=\"_settingsCard \"]),:is([class$=\"_preparation\"],[class*=\"_preparation \"]),:is([class$=\"_setupEstimate\"],[class*=\"_setupEstimate \"]),\n  :is([class$=\"_searchField\"],[class*=\"_searchField \"]),:is([class$=\"_recorder\"],[class*=\"_recorder \"]),:is([class$=\"_actionButton\"],[class*=\"_actionButton \"]),:is([class$=\"_panelButton\"],[class*=\"_panelButton \"]),:is([class$=\"_inspectButton\"],[class*=\"_inspectButton \"]),:is([class$=\"_tile\"],[class*=\"_tile \"]),:is([class$=\"_output\"],[class*=\"_output \"]),\n  :is([class$=\"_headMore\"],[class*=\"_headMore \"]),:is([class$=\"_sponsorLogo\"],[class*=\"_sponsorLogo \"]),:is([class$=\"_sponsorPopItem\"],[class*=\"_sponsorPopItem \"]),:is([class$=\"_sponsorPopLogo\"],[class*=\"_sponsorPopLogo \"]),:is([class$=\"_aiHelp\"],[class*=\"_aiHelp \"]),:is([class$=\"_recentArrow\"],[class*=\"_recentArrow \"]),\n  :is([class$=\"_descOpen\"],[class*=\"_descOpen \"]),:is([class$=\"_recentAv\"],[class*=\"_recentAv \"]),:is([class$=\"_hostRequirement\"],[class*=\"_hostRequirement \"]),:is([class$=\"_mark\"],[class*=\"_mark \"]),.codexImageThumb,.codexComposerQuotaBar,\n  .timeline-card-task,.timeline-tab-count,.timeline-block,.timeline-progress,.timeline-return-now,\n  [role=tab],[role=switch],[role=tablist],[data-dockkit-tab],\n  .rounded-lg,.rounded-xl,.rounded-2xl,.rounded-3xl,.rounded-md\n) { border-radius:3px!important; }\n\n/* Context statistics: keep donut charts, dots and circular indicators native. */\nhtml[data-form-glass] :is(\n  .lc-agent-bar,.lc-inspector,.lc-card,.lc-sl-row,.lc-tstrip-bar,.lc-tip,.lc-stacked,.lc-occupied-box,.lc-chip,.lc-gran,\n  .lc-gran-btn,.lc-br-pick,.lc-ms-flag,.lc-ms-count,.lc-detail-metric,.lc-brief-row,.lc-brief-tag,\n  .lc-brief-chip,.lc-brief-chip-tag,.lc-skel-bar,.lc-kinds,.lc-agents-chip,.lc-agent-card,.lc-agents-badge\n) { border-radius:3px!important; }\n\n/* FORM · compact plan strip. Keep host hit targets and segment widths. */\nhtml[data-form-glass] .timeline-dock-bar {\n  border:1px solid var(--rim); border-radius:3px; box-shadow:var(--drop),inset 3px 0 var(--fg-a);\n  font:13px/20px var(--fg-body); color:var(--text); padding-inline-start:14px;\n}\nhtml[data-form-glass] .timeline-dock-bar::before { background:linear-gradient(105deg,var(--tint),transparent 38%),var(--glass); backdrop-filter:blur(22px) saturate(145%); }\nhtml[data-form-glass] .timeline-dock-bar:is(:hover,:focus-within) { border-color:var(--edge); }\nhtml[data-form-glass] .timeline-dock-title { font:600 13px/20px var(--fg-display); max-width:min(40%,30ch); }\nhtml[data-form-glass] .timeline-dock-percent { font:600 12px/20px var(--mono); color:var(--fg-a); }\nhtml[data-form-glass] .timeline-dock-action { border-radius:2px; color:var(--sub); }\nhtml[data-form-glass] .timeline-dock-action:hover { color:var(--fg-a); background:var(--tint); }\nhtml[data-form-glass] .timeline-dock .timeline-progress { height:6px; background:var(--rim); border:0; border-radius:1px!important; }\nhtml[data-form-glass] .timeline-dock .timeline-progress:is([data-status=done],[data-status=active]):not([data-segmented])>span,\nhtml[data-form-glass] .timeline-dock .timeline-progress>[data-part=done] { background:var(--fg-a); }\nhtml[data-form-glass] .timeline-dock .timeline-progress>[data-part=active] { background:repeating-linear-gradient(120deg,var(--fg-a) 0 4px,color-mix(in srgb,var(--fg-a) 55%,var(--tile)) 4px 7px); }\nhtml[data-form-glass] .timeline-dock .timeline-progress>[data-part=pending] { background:transparent; }\n\n/* Native More Tools portal, separate from the left floating dock. */\nhtml[data-form-glass] [data-sidebar-right-guide] [data-fg-excluded] { display:none!important; }\nhtml[data-form-glass] :is([class$=\"_moreMenu\"],[class*=\"_moreMenu \"]):has(.fg-guide-options) { background:var(--glass); backdrop-filter:blur(28px) saturate(145%); border:1px solid var(--rim); border-radius:3px; max-height:min(70vh,520px); overflow:auto; }\n.fg-guide-options { width:min(224px,100vw - 52px); padding:4px 0 6px; margin-bottom:4px; border-bottom:1px solid var(--rim); }\n.fg-guide-options strong { display:block; padding:5px 10px 7px; font:600 12px/18px var(--fg-display); color:var(--sub); }\n.fg-guide-options .fg-pin { display:flex; width:100%; align-items:center; justify-content:space-between; gap:12px; border:0; border-radius:3px; padding:8px 10px; background:none; color:var(--text); font:13px/18px var(--fg-body); cursor:pointer; }\n.fg-guide-options .fg-pin span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.fg-guide-options .fg-pin i { flex:none; }\n.fg-guide-options .fg-pin:is(:hover,:focus-visible) { background:var(--tint); }\n.fg-guide-options .fg-pin:focus-visible { outline:1px solid var(--fg-a); outline-offset:-1px; }\n\n/* Composer minimizers, scoped to the current input seat. */\nhtml[data-form-glass] [data-composer-seat] [data-fg-minimized],\n.fg-mini-tabs:not(:has(button:not([hidden]))),.fg-mini-tabs button[hidden] { display:none!important; }\n.fg-mini-tabs {\n  box-sizing:border-box; display:flex; justify-content:flex-end; gap:4px; flex-wrap:wrap;\n  width:calc(100% - 2 * var(--dsh-composer-side-clearance,16px)); max-width:var(--dsh-composer-card-max-width,100%);\n  margin:0 auto -6px; padding-inline-end:8px; position:relative; z-index:2;\n}\n.fg-mini-tab,.fg-minimize { cursor:pointer; color:var(--fg-a); border:0; background:none; font:600 12px/1 var(--fg-display); }\n.fg-mini-tab {\n  display:flex; align-items:center; gap:7px; height:24px; padding:0 9px; white-space:nowrap; font-variant-numeric:tabular-nums;\n  background:linear-gradient(var(--tint),var(--tint)),var(--glass); border:1px solid var(--edge); border-bottom:0; border-radius:3px 3px 0 0;\n}\n.fg-mini-tab::after { content:''; width:5px; height:5px; border-left:1.5px solid; border-top:1.5px solid; transform:translateY(1px) rotate(45deg); }\n.fg-minimize { flex:none; width:25px; height:25px; padding:0; font:18px/23px var(--mono); color:var(--sub); border-radius:2px; }\n.timeline-dock-bar .fg-minimize { order:0; margin-inline-start:-6px; }\n[data-testid=\"todo-panel\"]:has(>.fg-minimize) { position:relative; }\n[data-testid=\"todo-panel\"]:has(>.fg-minimize) button[aria-expanded] { padding-inline-end:38px; }\n[data-testid=\"todo-panel\"]>.fg-minimize { position:absolute; top:5px; right:6px; }\n.fg-minimize:hover,.fg-mini-tab:hover { color:var(--fg-a); background-color:var(--tint); box-shadow:inset 0 0 0 1px var(--edge); }\n:is(.fg-minimize,.fg-mini-tab):focus-visible { outline:2px solid var(--fg-a); outline-offset:-2px; }\n\n/* Theme completion locally, keeping native warning/error tokens intact. */\nhtml[data-form-glass] :is(.dsh-timeline,.timeline-task-card) {\n  --dsw-alias-state-success-primary:var(--fg-a); --dsw-alias-state-success-tertiary:var(--tint);\n  --dsw-alias-state-business-primary:var(--fg-a);\n}\nhtml[data-form-glass] .dsh-timeline [data-status=done] { --timeline-status:var(--fg-a); }\nhtml[data-form-glass] .dsh-timeline .timeline-progress>[data-part=done] { background:var(--fg-a); }\nhtml[data-form-glass] .dsh-timeline .timeline-progress>[data-part=active] { background:repeating-linear-gradient(120deg,var(--fg-a) 0 4px,color-mix(in srgb,var(--fg-a) 55%,var(--tile)) 4px 7px); }\n", poster = "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"960\" height=\"300\" viewBox=\"0 0 960 300\">\n  <defs>\n    <clipPath id=\"block\"><path d=\"M110 114H831V278H110Z\"/></clipPath>\n    <g id=\"type\" fill-rule=\"evenodd\">\n      <path d=\"M29 241V49H173V97H83V127H166V173H83V241Z\"/>\n      <path d=\"M439 241V49H536C585 49 609 76 609 113Q609 155 574 172L625 241H558L515 181H493V241ZM493 94V139H530A22.5 22.5 0 0 0 530 94Z\"/>\n      <path d=\"M638 241V49H694L748 136L802 49H858V241H805V134L748 222L691 134V241Z\"/>\n    </g>\n    <pattern id=\"lines\" width=\"9\" height=\"8\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(32)\"><path d=\"M0 0H4V8H0Z\" fill=\"FRONT\"/></pattern>\n  </defs>\n  <use xlink:href=\"#type\" fill=\"FRONT\"/>\n  <g clip-path=\"url(#block)\">\n    <path fill=\"FRONT\" d=\"M0 0H960V300H0Z\"/>\n    <use xlink:href=\"#type\" fill=\"REVERSE\"/>\n  </g>\n  <circle cx=\"302\" cy=\"139\" r=\"91\" fill=\"none\" stroke=\"GEM\" stroke-width=\"65\"/>\n  <path d=\"M178.5 139A123.5 123.5 0 0 1 302 15.5V139Z\" fill=\"SECOND\"/>\n  <path d=\"M881 49H942L881 144Z\" fill=\"url(#lines)\"/>\n  <circle cx=\"911\" cy=\"210\" r=\"31\" fill=\"GEM\"/>\n</svg>"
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
