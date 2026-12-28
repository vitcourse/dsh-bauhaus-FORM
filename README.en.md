# FORM · DeepSeek Harness theme

[简体中文](./README.md) · **English**

An independent theme plugin, `dsh-form-glass`, developed in the [vitcourse/dsh-bauhaus-FORM](https://github.com/vitcourse/dsh-bauhaus-FORM) repository. It uses React slots, native panels and local vector art. It does not depend on another theme and makes no network requests.

> Since 1.0.0 this repository ships **FORM** in place of the earlier `0.1.0-bauhaus.1` experiment. The plugin ID remains `form-glass` and preferences stay under `dsh.form.glass.v1`.

## Preview

![Dark violet — floating dock and local / SSH workspaces](./assets/form-night.png)

Light green | Gray orange
--- | ---
![Light background with green accents](./assets/form-day.png) | ![Gray background with orange accents](./assets/form-gray.png)

**File delivery and tasks** · Square edges carry through to the file icons, action buttons and progress label.

![Word and PDF file cards above the expanded task list](./assets/form-cards.png)

*Screenshots are cropped and use sample names and content for privacy.*

## Highlights

- **Bauhaus geometry and frosted glass.** Blocks, rules and a geometric wordmark meet translucent frosted surfaces, fine grain, bevel highlights and a pointer-following sheen. The FORM wordmark follows the accent, with inverted color where it crosses a rectangular boundary.
- **Logo returns to the current session.** Clicking the top-left logo while a panel such as Plugins is open returns to the current session without creating a new one; clicking it while already in a session does nothing.
- **Independent value and hue.** Three value keys choose light porcelain, silver mist or ink black. Three hue keys choose emerald, iris or citrus: nine palettes in total. Porcelain and mist use the host's light scheme; ink uses the dark scheme.
- **Local and SSH make distinct.** Filter workspaces by All / Local / SSH; press the active choice again to show everything. Workspaces carry a Local or SSH badge and remote sessions use a diagonal arrow. Filtering never changes connections or session directories.
- **Independent floating rail.** Collapsing the workspace leaves the rail available. Use its top arrow to tuck it away and click the translucent tab midway down the left edge to bring it back.
- **Pinned plugins.** Open More (grid with a plus) and use the switches to pin icons. Click a name to launch even an unpinned panel. Click the active rail icon again to return to the conversation. Esc or an outside click dismisses the picker. Visibility and pin choices are saved locally under `dsh.form.glass.rail.v1` without disabling any plugin.
- **Workbench.** The right Start pane shows time, date and the native file navigator; its path bar opens the full files pane. Local and SSH file access are preserved.
- **Tactile feedback.** Buttons and cards press, lift and draw accent-colored edges; reduced-motion and reduced-transparency preferences are respected. Status presentation remains accessible: diamond for unread completion, triangle for attention, cross for error, spinner for activity.
- **Typography.** Local Noto Sans SC for Chinese, Segoe UI for Latin body text, Bahnschrift for display and numerals, Cascadia Mono for code. Missing fonts fall back locally; nothing is downloaded.
- **Ink-black + iris easter egg.** Only on a blank New Session home with ink black and the iris hue, the FORM! print steps aside for Protocolo Sombra: the same charcoal background as the conversation, with a soft iris glow, a flickering `INFORMATION IS POWER` title, the Sombra skull turning in place as per-frame ASCII ink classes, and the `Iniciando Protocolo Sombra v2.3` status line. Entering plays one of two "hacked" glitches at random — top and bottom halves sliding in opposite directions, or three bands with the middle sliding against the outer two — with two pulses of cyan and rose channel separation over full-bleed purple noise, settling after about 0.75 s. Other hues, values and active sessions draw nothing and start no timers; reduced motion is respected.

## Install

```sh
dsh plugin --profile desktop add github:vitcourse/dsh-bauhaus-FORM
```

Or clone and install the local directory:

```sh
git clone https://github.com/vitcourse/dsh-bauhaus-FORM.git
dsh plugin --profile desktop add file:./dsh-bauhaus-FORM
```

Enable **FORM** and disable other full themes such as `dsh-retro-skeuomorphic` so their styles do not overlap. Disabling the bundle restores the host appearance.

## Build and test

`client.js` is generated from `src/`. No dependencies are needed:

```sh
node build.mjs
node --check client.js
node test.mjs
```

## Scope and privacy

Client-side theme only. No Host service, network request, telemetry or credential is added. Preferences live in browser localStorage; conversation data and files are not modified.

## License

[MIT](./LICENSE)
