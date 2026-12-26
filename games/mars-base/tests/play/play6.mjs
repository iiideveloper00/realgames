// 第六個任務：天窗坑 → 垂降 → 熔岩管 → 冰室 → 第二條繩子回地面
import { boot, hold } from './lib.mjs'
import { tools } from './play5.mjs'
export default async ({ p, shot, wait, log }) => {
  const K = p.keyboard, { mark, skip, ok } = tools(p, wait, log); await boot(p, wait, 'rope', 1); await p.evaluate(() => { const g = __game.g; g.gov.auto = false; g.cineQ = null; const q = g.cave.rope.position; g.hero.teleport(q.clone().addInPlaceFromFloats(3, .2, 1), -1.5) }); await wait(600); await hold(p, wait, 2000); await wait(700); await mark('絞盤'); for (let i = 0; i < 4 && !await p.evaluate(() => __game.g.cave.on); i++) { await hold(p, wait, 1500); await wait(1600) } await mark('下到洞裡')
  // 沿路自動往裡走；遇到裂口助跑跳，掉下去就爬上來
  const r = await p.evaluate(async () => {
    const g = __game.g, I = g.hud.input, C = g.cave, t0 = performance.now(), log = { jump: 0, fall: 0, climb: 0, tiles: 0 }; let lamp = 14, jt = 0, bt = 0, was = false; g.speedup = 1.6
    while (performance.now() - t0 < 85000 && C.on) {
      await new Promise(r => requestAnimationFrame(r)); const h = g.hero.pos, u = C.uOf(h), t = C.spot(Math.min(u + 5, 224), u > 218 ? -2 : 0); if (u > 219) break; g.yaw = Math.atan2(t.x - h.x, t.z - h.z); I.jx = 0; I.jy = 1; I.run = true
      const deep = C.ledge(h, g.hero.yaw); if (deep) { if (!was) log.fall++; was = true; if (g.hero.grounded && g.pickSpot()?.id === 'ledge') { I.act = true; I.actHeld = true; bt = 70 } } else was = false
      if (bt > 0) { bt--; if (bt === 0) { I.actHeld = false; log.climb++ } }
      const near = C.inGap(u + 1.0) && !C.inGap(u) && u < 165; if (near && g.hero.grounded && performance.now() - jt > 700) { jt = performance.now(); I.jump = true; log.jump++ }
      if (u > lamp && g.hero.grounded && !deep && !C.inGap(u) && g.S.cave.lights.length < 7) { lamp += 32; const n = g.S.cave.lights.length; I.act = true; await new Promise(r => setTimeout(r, 60)); log.lights = g.S.cave.lights.length; void n }
    }
    I.jx = I.jy = 0; I.run = false; g.speedup = 1; log.tiles = C.tiles.filter(t => t.fall > 0).length; log.u = +C.uOf(g.hero.pos).toFixed(1); log.sec = +((performance.now() - t0) / 1000).toFixed(1); return log
  }); log('走完熔岩管', JSON.stringify(r)); if (r.sec < 5 || r.u < 200) throw Error('沒有真的走完熔岩管'); await mark('冰室'); await shot('6a')
  await p.evaluate(() => { const g = __game.g, q = g.cave.spot(226, -3.2); g.hero.teleport(q.addInPlaceFromFloats(-.6, .1, -2.2), .2); g.yaw = .3; g.pitch = .1 }); await wait(700); log('分析點', await p.evaluate(() => __game.g.pickSpot()?.id)); await K.down('KeyE'); await wait(1500); await shot('6b'); await wait(1500); await K.up('KeyE'); await wait(700); await shot('6c'); await p.evaluate(() => document.querySelector('.card .go')?.click()); await mark('找到冰'); await wait(600)
  await p.evaluate(() => { const g = __game.g; g.hero.teleport(g.cave.spot(212.4, 2.4), 0); g.yaw = .2; g.pitch = -.15 }); await wait(700); await shot('6d'); log('繩子', await p.evaluate(() => __game.g.pickSpot()?.id)); await hold(p, wait, 1100); await wait(2200); await shot('6e'); await ok(); await wait(700); await mark('回地面'); await shot('6f')
  // 存檔：在洞裡存、重新讀，要還在洞裡，燈也在
  log('洞裡存讀', JSON.stringify(await p.evaluate(async () => { const g = __game.g; g.dive(g.cave.spot(60, 0), 0); const s = g.snapshot(true); g.restore(JSON.parse(localStorage.getItem('mars-base.v1'))); await new Promise(r => setTimeout(r, 500)); return { on: g.cave.on, u: +g.cave.uOf(g.hero.pos).toFixed(1), lights: g.S.cave.lights.length, y: +(g.hero.pos.y - g.cave.height(g.hero.pos.x, g.hero.pos.z)).toFixed(2), v: s.v } })))
  await K.press('KeyM'); await wait(300); log(await p.evaluate(() => document.querySelector('.veil') ? '地圖開了（不該開）' : '洞裡不能看地圖'))
}
