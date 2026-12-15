# DSH Bauhaus

**English** · [简体中文](./README.zh.md)

An independent Bauhaus fork of `dsh-retro-skeuomorphic`. The original remains unchanged; this theme has its own plugin ID, settings keys and version.

## Visual language

- **Primary forms**: squares and diagonals compose the start page.
- **Rules and grids**: hairline separators, structural strokes and flat planes replace glass, parchment, brushed metal and pointer glow.
- **Type and shape**: modern sans-serif typography and square corners.
- **Two accents**: Sage green and Velvet violet, remembered between sessions.
- **Three appearances**: light, grey and dark.
- **Kept behaviours**: persistent floating rail, Local / SSH workspace scope and a geometric-pattern switch.

## Screenshots

![Interface preview 1](./docs/screenshots/01-light-home.png)

![Interface preview 2](./docs/screenshots/02-dark-conversation.png)

![Interface preview 3](./docs/screenshots/03-dark-start-panel.png)

## Install locally

```sh
dsh plugin --profile desktop add "file:C:\Users\24123\Documents\deepseek-harness\default-workspace\dsh-retro-bauhaus"
```

Enable **DSH Bauhaus**, and disable the original `dsh-retro-skeuomorphic` so the two themes do not compete.

The row below New Session switches workspace scope, green / violet accent, light / grey / dark appearance and geometric pattern. Disabling the bundle restores host defaults.

## Files

- `client.js` — palette tokens, geometric styles and rail interactions.
- `cordis.patch.yml` — independent `retro-bauhaus` plugin row.
- `locale/*.json` — Plugin Manager metadata.
- `assets`, `docs` — graphics and interface screenshots.

## License

MIT; upstream authorship and license are retained.
