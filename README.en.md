# FORM · DeepSeek Harness theme

[简体中文](./README.md) · **English**

An independent theme plugin, `dsh-form-glass`, developed in [vitcourse/dsh-bauhaus-FORM](https://github.com/vitcourse/dsh-bauhaus-FORM). FORM reimagines DeepSeek Harness with Bauhaus geometry, original print art and frosted glass: nine palettes, a customizable floating rail, local / SSH workspace separation, and the night-iris-only Protocolo Sombra home layer. It uses React slots, native panels and local vector art, depends on no other theme and makes no external network requests.

> Since 1.0.0 this repository ships **FORM** in place of the earlier `0.1.0-bauhaus.1` experiment. The plugin ID remains `form-glass` and theme preferences stay under `dsh.form.glass.v1`.

## Preview

![Ink black + iris purple — Sombra home, floating rail and local / SSH workspaces](./assets/form-night.png)

**Protocolo Sombra on ink-black + iris.** Only on a blank New Session home with ink black and iris purple, the FORM! print steps aside for the Sombra skull: a theme-matched charcoal backdrop with a soft iris glow, a flickering `INFORMATION IS POWER` header, an ASCII ink-class skull turning frame by frame, and the `Protocolo Sombra` status line. Alongside it sit the floating rail, independent value and hue keys, All / Local / SSH filters, and Local / SSH badges.

![Protocolo Sombra entrance glitch — cyan and rose dispersion over purple noise](./assets/form-sombra.png)

**The entrance glitch.** On entry, one of two band shifts plays at random — top and bottom halves sliding apart, or three bands with the middle moving against the outer two — with two pulses of cyan and rose channel separation over full-bleed purple noise. Scanline gaps reveal the real theme underneath, settling after about 0.75 s. Other values, hues and active conversations mount no canvas and start no timers, and system reduced motion is respected.

![Nine-palette matrix: porcelain, silver mist, ink × emerald, iris, citrus](./assets/form-palettes.png)

**The nine-palette matrix.** Three value keys (light porcelain, silver mist, ink black) and three hue keys (emerald, iris, citrus) combine independently. The bottom-right ink-black + iris cell is Sombra's home; the other eight show the Bauhaus print home in their palettes.

Light porcelain × emerald | Silver mist × citrus
--- | ---
![Light green print home with workbench](./assets/form-day.png) | ![Silver mist orange print home with workbench](./assets/form-gray.png)

**Bauhaus print on light and mist.** Both light values use the host's light scheme, pairing porcelain or silver surfaces with blocks and an inverted wordmark. The right Start workbench shows clock, date and native file navigation for both local and SSH workspaces.

![Ink black + emerald — file delivery, tasks and compact stats](./assets/form-cards.png)

**File delivery, tasks and compact stats.** File and task cards use square edges; the task panel expands to a checklist or collapses to a tab. Compact composer stats keep key readings such as cache hit rate, with the native details dialog one click away. The context header tab carries a stats suffix, and the right Start pane keeps the local path badge and directory tree.

![Floating rail More menu with Glass and ordering controls](./assets/form-dock.png)

**Rail and glass personalization.** Collapsing the sidebar leaves the floating rail in its own left gutter without covering the conversation. More opens pin switches and drag / `Alt + ↑ / ↓` reordering. Glass & ordering adjusts opacity and grain strength; reset restores material and order without changing pinned items.

![Silver mist + iris — SSH workbench and remote file tree](./assets/form-ssh.png)

**Local and SSH separation with a remote file tree.** The header names the remote target while SSH workspaces carry their own badge and sessions a diagonal arrow. The right Start workbench loads the session's bound remote file tree, with lazy child folders, hierarchy guides, refresh and retry.

*All screenshots come from the plugin running live. Workspaces, conversations, files and remote directories are sample data; images are resized or cropped.*

## Highlights

- **Bauhaus geometry and frosted glass.** Blocks, rules and a geometric wordmark meet translucent frost, fine grain, bevel highlights and pointer-following sheen. The FORM wordmark follows the accent and inverts where it crosses a rectangular block.
- **Independent value and hue.** Porcelain and mist use the host's light scheme; ink uses dark. Nine combinations persist locally in `dsh.form.glass.v1` — never written to an account or synced across devices.
- **Protocolo Sombra home layer.** Skull frames are packed as 4-bit brightness levels on an integer device-pixel grid, sharing one purple family between steady and entrance states. Source and all 137 frames are inlined into `client.js` at build time — no external font or image fetches.
- **Clear local / SSH boundaries.** All / Local / SSH filtering only hides non-matching rows and never changes connections or directories; press the active filter again to reset. Workspaces carry badges, remote sessions a diagonal arrow, and host status (unread completion, attention, error, running) takes precedence over remote markers.
- **Model selection and reasoning effort.** The model page keeps the menu frame and adds a back arrow. Provider headers show counts and the current choice above indented model rows. Search reveals all matches. Expand the effort row in place, then drag the rectangular slider or click a label. Use `← / →` to preview, `Enter` to confirm and `Esc` to cancel. Picking a level or folding the slider leaves the menu open. To restore the stock controls, turn off “模型选择与思考强度” below Glass & ordering in the rail’s More menu.
- **Independent floating rail.** Tuck it into the screen edge with the top arrow and bring it back from the translucent edge handle. Click the active icon again to return to the conversation; Esc or an outside click closes menus. Tucked state, pins, order and material settings live under `dsh.form.glass.rail.v1` and never disable plugins.
- **Remote file tree and workbench.** The Start pane shows time, date and file navigation; its path bar opens the full files panel. On SSH sessions it reads the bound remote directory through `dsh-remote` rather than showing a local mirror, with a retryable error state when unavailable.
- **Timeline and task collapsing.** Completed timeline stages collapse into labels showing at most one decimal of percentage; click to re-open. Task cards and minimized panels use compact tags.
- **Logo returns to the current session.** Clicking the top-left logo while a panel such as Plugins is open returns to the current session without creating a new one; clicking it inside a session does nothing.
- **Tactile, accessible and local fonts.** Buttons and cards press, lift, catch light and draw accent edges, respecting reduced-motion and reduced-transparency settings. Chinese prefers local Noto Sans SC, Latin body text Segoe UI, display numerals Bahnschrift and code Cascadia Mono, with local fallbacks and nothing downloaded.

## Status and colours

- Local and SSH workspaces have distinct badges. Remote session markers come from `dsh-remote` and keep their original tooltips.
- Host status wins over remote marks: diamond for unread completion, triangle for attention, cross for error, spinner for running.
- Mode, hue, workspace scope and rail preferences stay in browser localStorage.

## Install

Install from GitHub (repository `dsh-bauhaus-FORM`, package `dsh-form-glass`):

```sh
dsh plugin --profile desktop add github:vitcourse/dsh-bauhaus-FORM
```

Or clone and install the local directory:

```sh
git clone https://github.com/vitcourse/dsh-bauhaus-FORM.git
dsh plugin --profile desktop add file:./dsh-bauhaus-FORM
```

Enable **FORM** and disable other full themes such as `dsh-retro-skeuomorphic` so their styles do not overlap. Disabling this plugin restores the host appearance. If the desktop profile references this directory as a local dependency, do not move the folder while using it.

## Build and test

No dependencies are needed. Source lives in `src/`; `client.js` is generated by the build script:

```sh
node build.mjs
node --check client.js
node test.mjs
node test-sombra.mjs
```

- `src/main.js`: plugin entry, theme state, slots and interactions.
- `src/theme.css`: styles, nine palette variables and component details.
- `src/print.svg`: original FORM print artwork.
- `src/sombra.js`: Protocolo Sombra home layer (skull frames, entrance bands and dispersion, status line).
- `src/skull-frames.json`: 137 traced skull brightness frames (92×36 grid, 4-bit packed).
- `build.mjs`: inlines CSS, SVG, Sombra source and skull frames into `client.js`.
- `test.mjs`: tests for palettes, persistence, rail ordering and material, tasks and timeline, SSH file tree and more.
- `test-sombra.mjs`: headless Sombra checks (visibility conditions, pixel grid, dispersion and bands, cleanup).

## Scope and privacy

- Client-side theme and view enhancements: colour tokens, styles, inline vector art, the home layer and sidebar / workbench presentation.
- Adds no Host service, telemetry or credentials and never modifies conversation data or file contents.
- Makes no external network requests. The SSH remote tree only queries the local Host API exposed by `dsh-remote` for hosts the user has already configured.

## License

[MIT](./LICENSE)
