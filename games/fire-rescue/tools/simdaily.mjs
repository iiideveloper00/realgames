// 大量驗證每日出勤與臨時出勤：node tools/simdaily.mjs <起始日> <天數>　或　node tools/simdaily.mjs call:<編號> <件數>
import { call, daily, shiftDay } from '../src/daily.ts'
const { play } = await import('./sim.mjs'), { run } = await import('./simtower.mjs'), { run: runC } = await import('./simcrash.mjs'), log = console.log; console.log = () => {}; globalThis.__max = 420; globalThis.__slow = 0.55; let [k = '2026-12-25', n = 10] = process.argv.slice(2), ok = 0, bad = []; const C = k.startsWith('call:') ? +k.slice(5) : -1
for (let i = 0; i < +n; i++) { const key = C >= 0 ? 'call-' + (C + i) : k, d = C >= 0 ? call(C + i) : daily(k); let r
  if(d.cushion || d.harbor){
    const {playHarbor}=await import('./harbor.mjs')
    const q=playHarbor(d)
    r={...q,maxHeat:q.G.res?.heat,water:q.G.sim.water}
    q.G.dispose()
  }else if (d.ridge) {
    const {playRidge}=await import('./ridge.mjs')
    const q=playRidge(d,'follow',{})
    r={...q,maxHeat:q.G.res?.heat,water:q.G.sim.s.water}
    q.G.dispose()
  } else if (d.boom) {
    const {playBoom}=await import('./boom.mjs')
    const q=playBoom(d)
    r={...q,maxHeat:q.G.res?.heat,water:q.G.sim.s.water}
    q.G.dispose()
  } else if (d.crash) { r = runC(d.crash.seed, 'good', { slow: 0.6, m: d }); r = { ...r, maxHeat: r.heat } } else if (d.tower) { r = run(d.tower.seed, 'good', { slow: 0.6, m: d }); r = { ...r, maxHeat: r.heat } } else r = await play(d); if (r.ok) ok++; else bad.push(key); log(key, d.kind.padEnd(5), d.cond.padEnd(8), d.evac ? 'E' : d.fire ? 'F' : 'R', r.ok ? 'OK ' : 'NG ' + (r.why ?? 'time'), `t${r.t}/${d.par} stars${r.stars} air${r.minAir ?? '-'} heat${r.maxHeat} T${r.maxT ?? '-'} L${r.water} ${r.real ?? 0}s`); if (C < 0) k = shiftDay(k, 1) }
log('OK', ok, '/', n, bad.join(' ')); process.exit(0)
