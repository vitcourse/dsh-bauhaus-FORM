import { readFile, writeFile } from 'node:fs/promises'
const source = file => readFile(new URL('./src/' + file, import.meta.url), 'utf8')
// Match an entire CSS-module suffix, not hashes or similarly named components.
const css = (await source('theme.css')).replace(/\.m-(\w+)/g, (_, k) => `:is([class$="_${k}"],[class*="_${k} "])`)
const art = (await source('print.svg')).trim()
// Protocolo Sombra home layer (night + iris purple): source + traced skull frames.
const frames = (await readFile(new URL('./src/skull-frames.json', import.meta.url), 'utf8')).trim()
const sombra = (await source('sombra.js')).replace('/*SKULLFRAMES*/{ cols: 0, rows: 0, fps: 6, frames: [] }', () => frames)
const code = (await source('main.js')).replace('/*THEME*/', () => JSON.stringify(css)).replace('/*PRINT*/', () => JSON.stringify(art)).replace('/*SOMBRA*/', () => sombra)
await writeFile(new URL('./client.js', import.meta.url), '// Generated with node build.mjs — edit src/ instead.\n'+code)
