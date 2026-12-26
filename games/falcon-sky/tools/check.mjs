// 一次排隊內：建開發版、跑幾組截圖（最多兩個瀏覽器同時）。 python ../_shared/heavy.py -- node tools/check.mjs [-n] 組1參數... ++ 組2參數...
import { spawn, spawnSync } from 'node:child_process'
let a = process.argv.slice(2); if (a[0] === '-n') a.shift(); else { const r = spawnSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--logLevel', 'warn'], { env: { ...process.env, DEVB: '1' }, stdio: 'inherit' }); if (r.status) process.exit(1) }
const G = [[]]; for (const x of a) x === '++' ? G.push([]) : G.at(-1).push(x)
const run = g => new Promise(r => { let o = ''; const p = spawn(process.execPath, ['tools/shot.mjs', '--dist=dist-dev', ...g]); p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', () => { console.log(`== ${g.find(x => x.includes('::')) ?.split('::')[0] ?? g[0]}\n${o.split('\n').filter(l => !/X4122|Program Info Log/.test(l)).join('\n')}`); r() }) })
const work = async () => { while (G.length) await run(G.shift()) }; await Promise.all([work(), work()])
