// 趕赴路段的不開瀏覽器模擬：會閃會鳴笛的自動駕駛、只會往前開、狂按喇叭。看時間、碰撞、早到幾秒。
// node tools/simdrive.mjs            → 任務二、三與接下來 14 天的每日路段
import './sim.mjs'
const THREE = await import('three'), { Drive } = await import('../src/game/drive.ts'), { MISSIONS } = await import('../src/missions.ts'), { daily, shiftDay } = await import('../src/daily.ts'), { TIERS } = await import('../src/quality.ts')
const noop = () => {}, stub = () => new Proxy({}, { get: (t, k) => t[k] ?? noop }), fx = { fl: { extra: [], update: noop }, pt: { begin: noop, put: noop, end: noop } }, pl = { render: noop }
export function run(o, how, kind = o.kind ?? 'pump') {
  const d = new Drive(pl, TIERS[0], fx, o, kind), inp = { mx: 0, my: 0 }, a = stub(), dt = 1 / 30; let hornAt = -9, minV = 99
  while (!d.end && d.t < 200) {
    inp.mx = 0; inp.my = 0
    if (how === 'good') {
      // 兩條順向車道，看前方哪條比較空；路口先鳴笛
      const free = (z) => { let m = 90; for (const c of d.cars) { if (c.cross) { const s = c.x - d.x; if (s > 0 && s < 40 && Math.abs(c.z - z) < 6 && c.tv > 0) m = Math.min(m, s); continue } const s = c.x - d.x; if (s > -7 && s < 90 && (Math.abs(c.z - z) < 2.5 || Math.abs(c.tz - z) < 2.3)) m = Math.min(m, c.dir > 0 ? s + 8 : s * 0.4) } for (const w of d.wk) { const s = w.x - d.x; if (!w.hit && s > -13 && s < 90 && Math.abs(w.z - z) < 2.7) m = Math.min(m, s - 12) } return m }
      const L = [1.9, 5.2, -1.9].map((z, i) => [z, free(z) + (Math.abs(z - d.z) < 0.9 ? 12 : 0) - (i === 2 ? 30 : 0)]).sort((p, q) => q[1] - p[1]), T = L[0][0]
      inp.mx = Math.max(-1, Math.min(1, (T - d.z) * 0.8 - d.vz * 0.1)); if (free(d.z) < 10) inp.my = 1
      const ahead = d.cars.some((c) => !c.cross && c.dir > 0 && c.x > d.x && c.x - d.x < 55 && !c.yielded) || d.warn; if (ahead && d.t - hornAt > 1.1) { d.horn(a); hornAt = d.t }
    } else if (how === 'spam') { if (d.t - hornAt > 0.8) { d.horn(a); hornAt = d.t } }
    d.update(dt, inp, a); if (d.t > 5 && !d.done) minV = Math.min(minV, d.v)
  }
  return d.end ? { early: +(d.end.par - d.end.time).toFixed(1), time: +d.end.time.toFixed(1), hits: d.end.hits, honks: d.end.honks, yields: d.end.yields, minV: +minV.toFixed(1) } : { fail: true, x: d.x | 0 }
}
if (process.argv[1]?.endsWith('simdrive.mjs')) { const L = [['M2', MISSIONS[1].drive], ['M3', MISSIONS[2].drive], ['雲梯車', { ...MISSIONS[3].drive, kind: 'ladder' }], ['救助車', { ...MISSIONS[4].drive, kind: 'rescue' }]]; let k = process.argv[2] ?? '2026-12-25'; for (let i = 0; i < 14; i++) { const q = daily(k); L.push([k, { ...q.drive, kind: q.tower ? 'ladder' : q.crash ? 'rescue' : 'pump' }]); k = shiftDay(k, 1) } for (const [n, o] of L) console.log(n, o.kind ?? 'pump', `len ${o.len} rain ${o.rain}`, ...['good', 'spam', 'none'].map((h) => { const r = run(o, h); return `| ${h} early ${r.early} hits ${r.hits} minV ${r.minV}` })); process.exit(0) }
