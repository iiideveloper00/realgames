import { buildSync } from 'esbuild'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
const file=fileURLToPath(new URL('../dist-test/game'+(process.env.LV||'').replaceAll(',','')+'.cjs',import.meta.url))
buildSync({entryPoints:['src/sim/game.ts'],bundle:true,platform:'node',outfile:file})
export default createRequire(import.meta.url)(file)
