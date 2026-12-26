// 挑計時賽路線：掃一批種子，算每條路線的坡度和石頭，最好走的兩條加上現在這條，同時讓自動駕駛各跑一次（I_=第幾條，預設 2；SEEDS=1,2,3 就只跑這三條，不掃）
import { boot } from './lib.mjs'
import { race } from './racer.mjs'
const I = Number(process.env.I_ ?? 2)
const scan = p => p.evaluate(async i => {
  const g = __game.g, m = await import('/src/game/days.ts'), T = g.w.terrain, t = m.TRIALS[i], cur = t.seed, out = []; g.gov.auto = false; g.cineQ = null
  for (let k = 0; k < 36; k++) {
    t.seed = k ? 1000 + k * 377 : cur; g.startTrial(t); await new Promise(r => setTimeout(r, 330)); const L = [{ x: -20, z: -6 }, ...g.run.ps]; let mx = 0, rough = 0, rock = 0, len = 0, turn = 0
    for (let a = 1; a < L.length; a++) { const A = L[a - 1], B = L[a], d = Math.hypot(B.x - A.x, B.z - A.z); len += d; if (a > 1) { const Z = L[a - 2], q = Math.atan2(B.x - A.x, B.z - A.z) - Math.atan2(A.x - Z.x, A.z - Z.z); turn = Math.max(turn, Math.abs(Math.atan2(Math.sin(q), Math.cos(q)))) } let h0 = T.surface(A.x, A.z); for (let s = 2; s <= d; s += 2) { const x = A.x + (B.x - A.x) * s / d, z = A.z + (B.z - A.z) * s / d, h = T.surface(x, z), sl = Math.abs(h - h0) / 2; mx = Math.max(mx, sl); if (sl > .3) rough++; if (!g.w.rocks.free(x, z, 1.6)) rock++; h0 = h } }
    out.push({ seed: t.seed, len: Math.round(len), mx: +mx.toFixed(2), rough, rock, turn: +turn.toFixed(1), score: rough * 3 + rock + Math.max(0, mx - .4) * 30 + Math.max(0, turn - 1.9) * 6 }); g.endDay(); g.cineQ = null
  }
  t.seed = cur; return out
}, I)
const one = seed => async ({ p, wait, log }) => {
  await p.evaluate(async (i, seed) => { const g = __game.g, m = await import('/src/game/days.ts'); g.gov.auto = false; g.cineQ = null; m.TRIALS[i].seed = seed; g.startTrial(m.TRIALS[i]); setTimeout(() => { const r = g.rover, a = g.run.ps[0]; r.teleport(g.hero.pos.clone().set(-20, g.w.terrain.surface(-20, -6) + 1, -6), Math.atan2(a.x + 20, a.z + 6)); g.enter() }, 400) }, I, seed); await wait(1200)
  log(seed, '參考', JSON.stringify(await p.evaluate(() => __game.g.run.par)), JSON.stringify(await race(p, 'g.run.over', 215)))
}
export default async x => {
  const { p, b, wait, log } = x; await boot(p, wait, 'free', 1); const only = process.env.SEEDS?.split(',').map(k => ({ seed: Number(k), score: 0 })), S = only ?? await scan(p), cur = S[0]; S.sort((a, b) => a.score - b.score); log('現在', JSON.stringify(cur)); for (const s of S.slice(0, 5)) log('候選', JSON.stringify(s))
  await Promise.all([cur, ...S.filter(s => s !== cur).slice(0, 2)].map(async (s, k) => { let q = p; if (k) { q = await (await b.createBrowserContext()).newPage(); await q.setViewport({ width: 640, height: 300 }); await q.evaluateOnNewDocument(() => { window.WebSocket = class extends EventTarget { constructor() { super(); this.readyState = 0 } send() {} close() {} } }); await q.goto(p.url(), { waitUntil: 'domcontentloaded' }); await boot(q, wait, 'free', 1) } await one(s.seed)({ p: q, wait, log }) }))
}
