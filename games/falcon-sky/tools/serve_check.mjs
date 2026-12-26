// 實際開 npm run dev 與 npm run preview，各用無頭 Chrome 載入並飛幾秒，然後關掉自己開的伺服器。 python ../_shared/heavy.py -- node tools/serve_check.mjs
import { spawn, spawnSync } from 'node:child_process'
const wait = ms => new Promise(r => setTimeout(r, ms))
for (const [name, a] of [['dev', ['--port', '5303', '--strictPort']], ['preview', ['preview', '--port', '5313', '--strictPort']]]) {
  const s = spawn(process.execPath, ['node_modules/vite/bin/vite.js', ...a], { stdio: ['ignore', 'pipe', 'pipe'] }), url = `http://localhost:${a[a.indexOf('--port') + 1]}/`; let ok = false
  for (let i = 0; i < 40 && !ok; i++) { await wait(500); ok = await fetch(url).then(r => r.ok, () => false) }
  if (ok) { const r = spawnSync(process.execPath, ['tools/shot.mjs', `--url=${url}`, `_${name}::g.start(0); await wait(3000); return [g.sim.phase, g.sim.t > 1, g.stats().calls, performance.getEntriesByType('resource').length]`], { encoding: 'utf8' }); console.log(`== ${name}\n` + r.stdout.split('\n').filter(l => !/X4122|Program Info/.test(l)).join('\n')) } else console.log(`== ${name} 沒有啟動`)
  s.kill()
}
