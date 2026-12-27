export const boot = async (p, wait, id, q) => { if (q !== undefined) await p.evaluateOnNewDocument(q => localStorage.setItem('mars-base.q', String(q)), q); await p.waitForFunction('window.__game', { timeout: 60000 }); await wait(1200); if (id !== undefined) { await p.evaluate(id => window.__game.jump(id), id); await wait(700) } }
export const st = p => p.evaluate(() => { const s = window.__game.state(); return JSON.stringify([s.step, s.mode, s.hour, s.pos, 'o2', +s.sim.suitO2.toFixed(2), 'bat', +s.sim.battery.toFixed(1), 'rover', s.rover, s.storm, s.dead]) })
/** 自動駕駛：朝目前標記開車或走路，直到條件成立 */
export const pilot = (p, cond, sec = 60, speed = 1) => p.evaluate(async (cond, sec, speed) => {
  const g = __game.g, I = g.hud.input, ok = new Function('g', 'return ' + cond), t0 = performance.now(); let back = 0, stuck = 0, log = [], lp = null, ws = 0, side = 0, sd = 1; g.speedup = speed
  while (performance.now() - t0 < sec * 1000) {
    await new Promise(r => requestAnimationFrame(r)); if (ok(g)) break
    if (g.cineQ) { I.jx = I.jy = 0; continue }
    const m = (g.cable ? g.hubNear : g.step.at?.(g)) ?? window.__aim?.[g.step.id]; if (!m) { I.jx = 0; I.jy = g.mode === 'drive' ? .4 : 0; continue }
    if (g.mode === 'drive') { const r = g.rover, p = r.root.absolutePosition, f = r.fwd, a = Math.atan2(m.x - p.x, m.z - p.z) - Math.atan2(f.x, f.z), e = Math.atan2(Math.sin(a), Math.cos(a)); I.jx = Math.max(-1, Math.min(1, e * 2.2)); I.jy = Math.abs(e) > 1.2 ? .45 : Math.abs(r.speed) > 9.5 ? .2 : 1; if (Math.abs(r.speed) < .4) stuck++; else stuck = 0; if (stuck > 150) back = 90; if (back > 0) { back--; stuck = 0; I.jy = -1; I.jx = -I.jx } if (r.flipped > 1) { log.push('flip'); r.right() } }
    else if (g.mode === 'walk') { const p = g.hero.pos, d = Math.hypot(m.x - p.x, m.z - p.z); g.yaw = Math.atan2(m.x - p.x, m.z - p.z); const mv = lp ? Math.hypot(p.x - lp[0], p.z - lp[1]) : 1; lp = [p.x, p.z]; ws = d > 1.2 && mv < .008 ? ws + 1 : Math.max(0, ws - .2); if (ws > 25) { side = 110; ws = 0; sd = -sd } I.jx = side > 0 ? sd : 0; I.jy = side > 0 ? .1 : d > 1.1 ? 1 : 0; I.run = d > 4; side-- }
  }
  I.jx = I.jy = 0; I.run = false; g.speedup = 1; return [ok(g), ((performance.now() - t0) / 1000).toFixed(1), log.length]
}, cond, sec, speed)
export const hold = async (p, wait, ms) => { await p.keyboard.down('KeyE'); await wait(ms); await p.keyboard.up('KeyE') }
/** 觀星：照著提示把星座連完、延長、拉到地平線，全部用滑鼠當手指 */
export const gaze = async (p, wait, log, shot = async () => {}) => {
  const W = p.viewport().width, H = p.viewport().height
    const m = p.mouse; for (let round = 0; round < 40; round++) {
      const s = await p.evaluate(() => { const g = window.__game.g, o = g.mini; if (!o?.ph) return null; const at = d => { const q = { x: 0, y: 0 }; o.at(d, q); return [q.x, q.y] }, S = o.sky; if (o.ph === 'link') { const e = o.c.e.find(([a, b]) => !o.done.has(o.key(a, b))); return e ? { ph: 'link', a: at(S.dir(e[0]).clone()), b: at(S.dir(e[1]).clone()) } : { ph: 'wait' } } if (o.ph === 'ext') return { ph: 'ext', a: at(S.dir(o.c.ptr[1]).clone()), b: at(S.dir(o.c.to).clone()) }; if (o.ph === 'drop') { const d = S.dir(o.c.to).clone(); const V = d.clone(); V.set(Math.sin(o.az), .005, Math.cos(o.az)); return { ph: 'drop', a: at(d), b: at(V) } } return { ph: o.ph } })
      if (!s) { log('  觀星結束，回合', round); return } if (s.ph === 'spin') { await wait(1500); await shot('20spin'); await wait(1200); continue } if (!s.a) { await wait(500); continue }
      const f = v => [Math.max(4, Math.min(W - 4, v[0])), Math.max(4, Math.min(H - 4, v[1]))], a = f(s.a), b = f(s.b); if (process.env.PTS) log('  點', s.ph, [a, b].map(v => `[${(v[0] / W).toFixed(4)}, ${(v[1] / H).toFixed(4)}]`).join(' → ')); await m.move(...a); await m.down(); for (let i = 1; i <= 14; i++) { await m.move(a[0] + (b[0] - a[0]) * i / 14, a[1] + (b[1] - a[1]) * i / 14); await wait(28) } if (round === 2) await shot('18link'); if (s.ph === 'ext') await shot('19ext'); if (s.ph === 'drop') await shot('21drop'); await wait(120); await m.up(); await wait(s.ph === 'link' ? 60 : 300)
    } log('  !! 觀星沒做完', await p.evaluate(() => window.__game.g.mini?.ph))
}
/** 降落的自動駕駛：照高度控制下降速度，往降落場修正；落地太重會自己重來。回傳試了幾次 */
export const land = (p, sec = 90) => p.evaluate(async sec => {
  const g = __game.g, I = g.hud.input, t0 = performance.now(); let n = 0, old = null, res = null; const hit = c => performance.now() - t0 < sec * 1000 && c()
  while (hit(() => g.mini?.o?.pad)) { const m = g.mini; if (m !== old) { old = m; n++ } if (m.res) { res = { ok: m.res.ok, stars: m.res.stars, v: +m.res.v.toFixed(1), d: +m.res.d.toFixed(1), t: +m.res.t.toFixed(0) }; I.jumpHeld = false; I.jx = I.jy = 0 } else { const h = m.pos.y - m.gy, dx = m.o.pad[0] - m.pos.x, dz = m.o.pad[1] - m.pos.z; I.jumpHeld = -m.vel.y > 1.6 + h * .12; I.jx = Math.max(-1, Math.min(1, dx * .10 - m.vel.x * .45)); I.jy = Math.max(-1, Math.min(1, dz * .10 - m.vel.z * .45)) } await new Promise(r => requestAnimationFrame(r)) }
  I.jumpHeld = false; I.jx = I.jy = 0; return { n, res }
}, sec)
