import { readFile, writeFile } from 'node:fs/promises'
const source = file => readFile(new URL('./src/' + file, import.meta.url), 'utf8')
// Match an entire CSS-module suffix, not hashes or similarly named components.
const css = (await source('theme.css')).replace(/\.m-(\w+)/g, (_, k) => `:is([class$="_${k}"],[class*="_${k} "])`)
const art = (await source('print.svg')).trim()
const code = (await source('main.js')).replace('/*THEME*/', () => JSON.stringify(css)).replace('/*PRINT*/', () => JSON.stringify(art))
await writeFile(new URL('./client.js', import.meta.url), '// Generated with node build.mjs — edit src/ instead.\n'+code)
