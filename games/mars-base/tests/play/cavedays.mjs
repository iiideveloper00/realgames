// 往後每個「地底測繪」日：從隧道中間走向五個掃描點，走得到、站得住、按鈕是掃描。FROM=第幾個洞穴日開始 N=看幾天。TOUCH=1
import { boot } from './lib.mjs'
export default async ({ p, wait, log, shot }) => {
  await boot(p, wait, 'free', 1); await p.evaluate(() => { __game.g.gov.auto = false; __game.g.snapshot(true) }); let bad = 0; const F = +(process.env.FROM ?? 0), N = +(process.env.N ?? 12)
  const L = await p.evaluate(([F, N]) => { const g = __game.g, o = []; for (let n = 0; n < 400 && o.length < F + N; n++) { const d = g.today(n); if (d.type === 'cave') o.push(d) } return o.slice(F) }, [F, N]); log('洞穴日', L.length)
  for (const d of L) { const r = await p.evaluate(async d => {
      const g = __game.g, W = ms => new Promise(r => setTimeout(r, ms)), o = []; g.startDay(d); for (let i = 0; i < 100 && (!g.run || !g.cave.on || g.frozen || g.mode !== 'walk'); i++) await W(100); const R = g.run, C = g.cave, I = g.hud.input
      for (const q of R.ps) { g.hero.teleport(C.spot(C.uOf(q), 0, .2), 0); await W(350); const b = performance.now(), dist = () => Math.hypot(g.hero.pos.x - q.x, g.hero.pos.z - q.z); let on = 0
        while (performance.now() - b < 3500 && dist() > 1.5) { g.yaw = Math.atan2(q.x - g.hero.pos.x, q.z - g.hero.pos.z); I.jy = 1; await W(30) } I.jy = 0; await W(700); on = g.cur?.id ?? ''; o.push([on, +dist().toFixed(2)]); R.got++ }
      g.endDay(); await W(400); return o }, d); const x = r.some(([id]) => !id.startsWith('tg')); if (x) bad++; log(d.key, d.cond, x ? '沒過' : '過', JSON.stringify(r)); if (x) await shot('cavebad') }
  log('有掃不到的日子', bad)
}
