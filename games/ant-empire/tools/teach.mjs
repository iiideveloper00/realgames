// 操作教學的實測：清掉存檔從首頁開始，用真的觸控。
// 用法：node tools/teach.mjs <dist夾> <輸出夾> [idle|follow|wrong] [章,關] [秒數] [拍照秒數,逗號分開]
//   idle   ：按下播放之後完全不碰
//   follow ：只照畫面上的手指做（讀手勢圖層的位置與方向，送出真的觸控），推著走的時候往標記的方向修正
import fs from 'node:fs'; import { lab, sleep } from './lab.mjs'
const [dir = 'dist-test', out = 'artifacts/tmp/teach', mode = 'follow', lvl = '', secs = '62', at = '3,10,20,40,60'] = process.argv.slice(2), T = at.split(',').map(Number), END = +secs; fs.mkdirSync(out, { recursive: true })
const L = await lab({ dir, dpr: 1.5 }), { pg, cdp } = L, [ch, i] = lvl ? lvl.split(',').map(Number) : [0, 0]
const need = lvl ? { v: 2, mission: ch ? 4 : i, ch2: ch > 1 ? 3 : ch ? i : 0, ch3: ch > 1 ? i : 0, delivered: 9, food: 20, total: 40 } : null
await pg.evaluateOnNewDocument((s) => { if (sessionStorage.t) return; sessionStorage.t = 1; localStorage.clear(); if (s) localStorage.setItem('ant-empire-save', JSON.stringify(s)) }, need)
await pg.goto(L.url); await pg.waitForFunction(() => window.__game?.g.ready, { timeout: 60000 }); await sleep(700)
const pts = new Map(); const send = async (type, l) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: l })
const down = async (id, x, y) => { pts.set(id, { id, x, y }); await send('touchStart', [...pts.values()]) }, move = async (id, x, y) => { if (!pts.has(id)) return; pts.set(id, { id, x, y }); await send('touchMove', [...pts.values()]) }, up = async (id) => { if (!pts.has(id)) return; pts.delete(id); await send('touchEnd', [...pts.values()]) }
const tap = async (x, y, ms = 60) => { await down(9, x, y); await sleep(ms); await up(9) }
if (lvl) await pg.evaluate((c, k) => { window.__game.play(c, k) }, ch, i); else { const b = await pg.evaluate(() => { const r = document.querySelector('.title .go').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }); await tap(...b) }
await pg.waitForFunction(() => window.__game.g.mode === 'play', { timeout: 30000 }); const t0 = Date.now(), log = [], shots = []; let last = '', seen = new Set()
const read = () => pg.evaluate(() => {
  const g = window.__game.g, q = (s) => document.querySelector(s), R = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)] }, on = (e) => e && e.classList.contains('on') && !e.classList.contains('yay'), gl = q('.gl'), gr = q('.gr'), gk = q('.gk'), u = q('.uih'), mk = q('.mark'), s = 0
  return { mode: g.mode, step: g.step, op: g.coach.op, gest: g.coach.gest, auto: g.coach.auto, wrong: g.coach.wrong, lit: g.coach.lit, done: g.doneT, enc: g.encore, dead: g.player.dead, carry: !!g.player.carry, grip: !!g.player.grip, held: g.player.held, tips: g.save.tips.filter((t) => t.startsWith('k:')).map((t) => t.slice(2)), dist: g.goalAt ? Math.round(g.goalAt.distanceTo(g.player.b.c)) : -1,
    gl: on(gl) ? { c: R(gl), x: +gl.style.getPropertyValue('--x'), y: +gl.style.getPropertyValue('--y'), k: gl.className.includes('g-dodge') ? 'dodge' : 'stick', auto: gl.className.includes('auto') } : null, gr: on(gr) ? { c: gr.className, dn: gr.classList.contains('dn') } : null, gk: on(gk) ? +gk.style.getPropertyValue('--x') : 0, ui: on(u) ? { c: R(u), k: u.className } : null, mark: mk && getComputedStyle(mk).opacity > 0.3 ? R(mk) : null,
    btn: Object.fromEntries(['bite', 'phero', 'rally', 'drop'].map((k) => [k, R(q('.btn.' + k))])) }
})
let push = null, holdB = false, phero = false, lastTap = 0, rest = 0, steer = 0
const stick = async (x, y, c) => { if (!pts.has(1)) { await down(1, c[0], c[1]); push = c } await move(1, push[0] + x * 52, push[1] + y * 52) }
const follow = async (s) => {
  const now = Date.now(); if (s.mode !== 'play') { for (const k of [...pts.keys()]) await up(k); push = null; holdB = phero = false; if (s.ui && now - lastTap > 900) { lastTap = now; await tap(...s.ui.c) } return }
  if (s.gk) { if (now - lastTap > 700) { lastTap = now; if (pts.has(1)) { await up(1); push = null } const x0 = 915 * 0.64 - s.gk * 80; await down(3, x0, 175); for (let k = 1; k <= 8; k++) { await move(3, x0 + s.gk * 20 * k, 175); await sleep(22) } await up(3) } return }
  if (s.gl && !s.gl.auto) { if (s.gl.k === 'dodge') { const d = Math.floor(now / 1600) % 2 ? 1 : -1; await stick(d, 0, s.gl.c) } else { await stick(s.gl.x, s.gl.y, s.gl.c); steer = now } rest = now }
  else if (pts.has(1) && !s.gr?.c.includes('g-bite') && s.mark && !s.grip) { const dx = s.mark[0] - 457, dy = s.mark[1] - 250, l = Math.hypot(dx, dy) || 1; if (now - steer > 260 && !s.held) { steer = now; await stick(Math.abs(dx) < 40 && dy < 0 ? 0 : dx / l, Math.abs(dx) < 40 && dy < 0 ? -1 : Math.min(0.3, dy / l), push) } }
  else if (pts.has(1) && now - rest > 1500) { await up(1); push = null }
  const r = s.gr?.c ?? '', at = r.includes('r-phero') ? 'phero' : r.includes('r-rally') ? 'rally' : r.includes('r-drop') ? 'drop' : 'bite', P = s.btn[at]
  if (r.includes('r-phero')) { if (!phero) { await down(2, ...P); phero = true } } else if (phero && !(s.gl || s.op === 'phero')) { await up(2); phero = false }
  else if (r.includes('g-hold')) { if (!holdB) { await down(2, ...P); holdB = true } } else if (r.includes('g-release')) { if (holdB) { await up(2); holdB = false } } else if (holdB && !['milk', 'fly', 'dig'].includes(s.op)) { await up(2); holdB = false }
  else if (r.includes('g-beat')) { if (s.gr.dn && now - lastTap > 300) { lastTap = now; await tap(...P, 40) } } else if (r.includes('g-tap')) { await tap(...P, 40) } else if (r.includes('g-bite') && now - lastTap > 700) { lastTap = now; if (pts.has(1)) { await up(1); push = null } await tap(...P) }
  if (s.ui && now - lastTap > 900) { lastTap = now; await tap(...s.ui.c) }
}
while ((Date.now() - t0) / 1000 < END) {
  const s = await read(), t = (Date.now() - t0) / 1000, key = [s.mode, s.step, s.op, s.gest, s.auto ? 'auto' : '', s.carry ? 'carry' : '', s.grip ? 'grip' : ''].join(' '); if (key !== last) { last = key; log.push(`${t.toFixed(1)}s ${key} 距離${s.dist}${s.mark ? '' : ' 沒標記'}`) } for (const k of s.tips) if (!seen.has(k)) { seen.add(k); log.push(`${t.toFixed(1)}s ★學會 ${k}`) }
  if (T.length && t >= T[0]) { const n = T.shift(), f = `${out}/${mode}_${lvl.replace(',', '-') || 'new'}_${String(n).padStart(3, '0')}.jpg`; await pg.screenshot({ path: f, type: 'jpeg', quality: 86 }); shots.push(f); log.push(`${t.toFixed(1)}s 拍照 ${n}`) }
  if (mode === 'follow') await follow(s); if (['result', 'title'].includes(s.mode) && mode === 'follow' && !T.length) break; await sleep(mode === 'follow' ? 20 : 120)
}
console.log(log.join('\n')); console.log('錯誤', L.errs.length, L.errs.slice(0, 4).join(' | ')); fs.writeFileSync(`${out}/${mode}_${lvl.replace(',', '-') || 'new'}.txt`, log.join('\n')); await L.close()
