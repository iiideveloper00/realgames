// 烘焙貼圖：npx vite build -c vite.bake.config.ts 之後  node tools/bake.mjs [sky|tex|heli] [名稱...]
import { open } from './chrome.mjs'
import { writeFileSync } from 'node:fs'
const [kind = 'all', ...names] = process.argv.slice(2)
const { b, p, errors } = await open('dist-bake', 'bake.html', { touch: false, dpr: 1 })
await p.waitForFunction(() => window.bake, { timeout: 60000 })
const all = await p.evaluate(() => window.bake.names)
const jobs = []
if (kind !== 'tex' && kind !== 'heli') for (const n of names.length ? names : all.sky) jobs.push(['sky', n])
if (kind !== 'sky' && kind !== 'heli') for (const n of names.length ? names : all.tex) jobs.push(['tex', n])
if (kind === 'heli' || kind === 'all') jobs.push(['heli', ''])
for (const [k, n] of jobs) {
  const t = Date.now()
  try { const r = await p.evaluate((k, n) => window.bake[k](n), k, n)
    for (const f in r) { const d = Buffer.from(r[f], 'base64'); writeFileSync(new URL(`../public/tex/${f}.webp`, import.meta.url), d); console.log(f, Math.round(d.length / 1024) + ' KB', Date.now() - t + ' ms') }
  } catch (e) { console.log('FAIL', k, n, String(e.message).slice(0, 900)) }
}
console.log(errors.join('\n')); await b.close()
