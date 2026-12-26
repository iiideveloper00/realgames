// 小孩亂玩：跟複測腳本同一套手法——左手一直推搖桿、邊推邊晃，右手每一秒多按一下「畫面右邊看得到的最大顆按鈕」，全部走指標事件，按不到的就是按不到。
// 另外「完全不碰」45 秒看遊戲會不會自己帶一段。DIST=資料夾 node tools/kid.mjs [只跑哪幾項，逗號分隔]
import { lab } from './lib.mjs'
import { fileURLToPath } from 'node:url'
export const KID = `Element.prototype.setPointerCapture = function () {}
window.go = async (what) => { const g = __game.g; g.hud.closePanel(); g.onDebug = null; g.input.fake = false; g.input.reset(); if (typeof what === 'number') await g.begin(what, 0); else await __game.trip(what, 7) }
window.watch = () => { const g = __game.g, t0 = Date.now(), w = { good: [], cues: [], t: () => +((Date.now() - t0) / 1000).toFixed(1) }, P = g.sound.play, C = g.hud.cue, O = g.hud.pop; const hit = () => { if (!w.good.length || w.t() - w.good.at(-1) > 1) w.good.push(w.t()) }; g.sound.play = function (n, ...a) { if (n === 'chime') hit(); return P.call(this, n, ...a) }; g.hud.cue = function (i, ok) { if (ok) hit(); w.cues.push(w.t() + i + (ok ? '✓' : '')); return C.call(this, i, ok) }; g.hud.pop = function (t) { w.cues.push(w.t() + t); return O.call(this, t) }; w.end = () => { g.sound.play = P; g.hud.cue = C; g.hud.pop = O }; return w }
window.wander = async (what, sec, k) => {
  await go(what); const g = __game.g, W = innerWidth, H = innerHeight, cx = W * .16, cy = H * .72, cv = document.getElementById('c'), nap = (ms) => new Promise((r) => setTimeout(r, ms)), hits = {}, steps = []
  const fire = (el, type, id, x, y) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'touch', isPrimary: id === 1, buttons: type === 'pointerup' ? 0 : 1, clientX: x, clientY: y }))
  const big = () => { let b = null, s = 0; for (const e of document.querySelectorAll('button')) { const r = e.getBoundingClientRect(); if (r.width < 4 || r.x < W * .55 || r.y < H * .35) continue; let o = 1; for (let q = e; q; q = q.parentElement) { const c = getComputedStyle(q); if (c.display === 'none' || c.visibility === 'hidden') o = 0; o *= +c.opacity } if (o < .15) continue; const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); if (!(top && (top === e || e.contains(top)))) continue; if (r.width * r.height > s) { s = r.width * r.height; b = e } } return b }
  const w = watch(), px = g.player.pos, at = { x: px.x, z: px.z }; let i = 0, last = '', far = 0, mark = 0, coax = 0; fire(cv, 'pointerdown', 1, cx, cy)
  while (w.t() < sec) {
    const a = (i + k * 7) * .35; fire(cv, 'pointermove', 1, cx + Math.sin(a) * 34, cy - 30 - Math.cos(a * .6) * 18)
    if (i % 9 === 4) { const b = big(), r = b ? b.getBoundingClientRect() : { x: W * .88, y: H * .78, width: 0, height: 0 }, x = r.x + r.width / 2, y = r.y + r.height / 2, el = b || cv, n = b ? b.dataset.act || b.className : '空'; hits[n] = (hits[n] || 0) + 1; fire(el, 'pointerdown', 2, x, y); await nap(i % 27 === 4 ? 900 : 110); fire(el, 'pointerup', 2, x, y); if (b) b.click() }
    const s = g.state === 'play' ? g.mission && g.mission.step : g.state; if (s !== last) { steps.push(w.t().toFixed(0) + 's ' + s); last = s } if (!mark && getComputedStyle(document.querySelector('.mk')).opacity > .5) mark = w.t(); coax = Math.max(coax, g.coax || 0); far = Math.max(far, Math.hypot(px.x - at.x, px.z - at.z)); await nap(140); i++
  }
  fire(cv, 'pointerup', 1, cx, cy); w.end(); return { what, mode: 'wander', T: sec, state: g.state, good: w.good, cues: w.cues, hits, mark, coax, far: Math.round(far), steps }
}
window.idle = async (what, sec) => {
  await go(what); const g = __game.g, q = g, px = g.player.pos, at = { x: px.x, z: px.z }, steps = []; g.noRender = true; g.input.fake = true; let T = 0, last = '', coax = 0, good = []; const P = g.sound.play; g.sound.play = function (n, ...a) { if (n === 'chime') good.push(+T.toFixed(1)); return P.call(this, n, ...a) }
  while (T < sec && g.state === 'play') { if (q.cineFn) { q.cineT += .3; if (q.cineT >= q.cineDur) { const e = q.cineEnd; q.cineFn = null; q.cineEnd = null; g.hud.cine(false); e && e() } } else T += 1 / 30; g.step(1 / 30); coax = Math.max(coax, g.coax || 0); const s = g.mission && g.mission.step; if (s !== last) { steps.push(T.toFixed(0) + 's ' + s); last = s } if (Math.floor(T * 30) % 90 === 0) await new Promise((k) => setTimeout(k, 0)) }
  g.sound.play = P; g.noRender = false; g.input.fake = false; g.input.reset(); return { what, mode: 'idle', T: +T.toFixed(0), state: g.state, good, cues: [], hits: {}, mark: 0, coax, far: Math.round(Math.hypot(px.x - at.x, px.z - at.z)), steps }
}`
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const L = await lab(), V1 = { v: 1, m: 4, cp: 0, done: true, hunts: 3, tier: 'low', music: 0, fx: 0 }, rows = [], name = (w) => typeof w === 'number' ? '第' + (w + 1) + '章' : w, only = process.argv[2]?.split(',').map((k) => /^\d$/.test(k) ? +k : k), all = only || [0, 1, 2, 3, 'hare', 'elk', 'patrol', 'musk', 'gorge']
  await L.pool(4, [...all.flatMap((w) => (w === 0 ? [0, 1, 2, 3] : [0, 1]).map((k) => async () => { const pg = await L.open({ save: V1, dpr: 1, w: 844, h: 390 }); await pg.evaluate(KID); rows.push(await pg.evaluate(([w, k]) => wander(w, 34, k), [w, k])); if (w === 0 && k === 0) await pg.screenshot({ path: 'shots/k-kid.png' }); await pg.context().close() })), async () => { const pg = await L.open({ save: V1, dpr: 1 }); await pg.evaluate(KID); for (const w of all) rows.push(await pg.evaluate((w) => idle(w, 45), w)); await pg.context().close() }])
  let bad = 0; for (const r of rows.sort((a, b) => a.mode.localeCompare(b.mode) || String(a.what).localeCompare(String(b.what)))) { if (r.mode === 'wander' && !r.good.length) bad++; console.log(`${name(r.what)} ${r.mode === 'idle' ? '不碰' : '亂玩'} ${r.T}s ${r.state} 成功${r.good.length}次${r.good.length ? '（' + r.good.join('、') + 's）' : ''} 標記${r.mark || '-'}s 提示到第${r.coax}段 最遠${r.far}m 按了${JSON.stringify(r.hits)}｜${r.steps.join(' ')}｜${r.cues.join(' ')}`) }
  console.log(`亂玩沒有任何一次成功：${bad} 場`); await L.done()
}
