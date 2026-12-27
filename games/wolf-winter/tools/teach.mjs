// 每一章、每一種出獵的每個步驟都停下來 6 秒不碰：要有一隻手教現在該做什麼；要走路的時候要有目標標記。DIST=資料夾 node tools/teach.mjs
import { lab } from './lib.mjs'
const L = await lab(), W = [0, 1, 2, 3, 'hare', 'elk', 'musk', 'gorge', 'patrol', 'cub', 'floe', 'sow', 'stand'], only = process.argv[2]?.split(','), out = {}; let bad = 0, sum = 0
await L.pool(5, W.filter((w) => !only || only.includes(String(w))).map((w) => async () => {
  const P = await L.open({ w: 740, h: 360, dpr: 1, tier: 'low', save: { m: 9, done: true, den: true } })
  out[w] = await P.evaluate(async (w) => {
    const g = __game.g, I = g.input, rows = [], seen = {}, nap = (ms) => new Promise((r) => setTimeout(r, ms)); try { g.noRender = true; await __game.bot(); if (typeof w === 'number') await g.begin(w, 0); else await __game.trip(w, 7) } catch (e) { return [['開不了 ' + e.message]] }
    const m0 = g.mission; if (!m0) return []; const adv = (n) => { for (let i = 0; i < n; i++) g.step(1 / 30); if (g.cineFn) { g.cineT += n / 30; if (g.cineT >= g.cineDur) { const e = g.cineEnd; g.cineFn = null; g.cineEnd = null; g.hud.cine(false); e?.() } } }
    for (let T = 0; T < 420 && g.mission === m0 && g.state === 'play'; T += .5) {
      adv(15); if (T % 5 === 0 || /feast|down|safe|rest|call|bloom|won|home/.test(g.mission?.step || '')) await nap(5); const M = g.mission; if (M !== m0 || g.state !== 'play') break
      if (!g.inCine && M.st > 1 && !seen[M.step]) { const s = M.step, f = g.onDebug; seen[s] = 1; g.onDebug = null; I.mag = 0; I.scent = false; let t = 0; while (t < 6.4 && g.mission === M && M.step === s && g.state === 'play' && !g.inCine) { adv(1); t += 1 / 30 } if (g.state !== 'play') break; if (g.mission === M && !g.inCine && t >= 6.3) { g.hud.cueT = 0; g.ui(); const h = document.querySelector('.hand').className.match(/h-(\w+)/)?.[1] || ''; rows.push([s, h, +(document.querySelector('.mk').style.opacity || 0), M.lead() ? Math.round(Math.hypot(M.lead().x - g.player.pos.x, M.lead().z - g.player.pos.z)) : -1, !g.hud.hushed && !M.rest]) } g.onDebug = f }
    } return rows }, w); await P.context().close()
}))
for (const w of W) if (out[w]) { console.log(String(w).padEnd(7), out[w].map(([s, h, m, d, todo]) => { sum++; const no = (!h && todo) || (/move/.test(h) && !m && d > 8); if (no) bad++; return `${no ? '✗' : ''}${s}:${h || (todo ? '沒有手' : '（看）')}${m ? '◆' : ''}${d >= 0 ? d : ''}` }).join('  ')) }
console.log(`停下來的步驟 ${sum} 個，不知道該做什麼的 ${bad} 個`); await L.done()
