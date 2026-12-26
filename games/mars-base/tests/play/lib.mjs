export const boot = async (p, wait, id, q) => { if (q !== undefined) await p.evaluateOnNewDocument(q => localStorage.setItem('mars-base.q', String(q)), q); await p.waitForFunction('window.__game', { timeout: 60000 }); await wait(1200); if (id !== undefined) { await p.evaluate(id => window.__game.jump(id), id); await wait(700) } }
export const st = p => p.evaluate(() => { const s = window.__game.state(); return JSON.stringify([s.step, s.mode, s.hour, s.pos, 'o2', +s.sim.suitO2.toFixed(2), 'bat', +s.sim.battery.toFixed(1), 'rover', s.rover, s.storm, s.dead]) })
/** 自動駕駛：朝目前標記開車或走路，直到條件成立 */
export const pilot = (p, cond, sec = 60, speed = 1) => p.evaluate(async (cond, sec, speed) => {
  const g = __game.g, I = g.hud.input, ok = new Function('g', 'return ' + cond), t0 = performance.now(); let back = 0, stuck = 0, log = [], lp = null, ws = 0, side = 0, sd = 1; g.speedup = speed
  while (performance.now() - t0 < sec * 1000) {
    await new Promise(r => requestAnimationFrame(r)); if (ok(g)) break
    if (g.cineQ) { I.jx = I.jy = 0; continue }
    const m = g.cable ? g.hubNear : g.step.at?.(g); if (!m) { I.jx = 0; I.jy = g.mode === 'drive' ? .4 : 0; continue }
    if (g.mode === 'drive') { const r = g.rover, p = r.root.absolutePosition, f = r.fwd, a = Math.atan2(m.x - p.x, m.z - p.z) - Math.atan2(f.x, f.z), e = Math.atan2(Math.sin(a), Math.cos(a)); I.jx = Math.max(-1, Math.min(1, e * 2.2)); I.jy = Math.abs(e) > 1.2 ? .45 : Math.abs(r.speed) > 9.5 ? .2 : 1; if (Math.abs(r.speed) < .4) stuck++; else stuck = 0; if (stuck > 150) back = 90; if (back > 0) { back--; stuck = 0; I.jy = -1; I.jx = -I.jx } if (r.flipped > 1) { log.push('flip'); r.right() } }
    else if (g.mode === 'walk') { const p = g.hero.pos, d = Math.hypot(m.x - p.x, m.z - p.z); g.yaw = Math.atan2(m.x - p.x, m.z - p.z); const mv = lp ? Math.hypot(p.x - lp[0], p.z - lp[1]) : 1; lp = [p.x, p.z]; ws = d > 1.2 && mv < .008 ? ws + 1 : Math.max(0, ws - .2); if (ws > 25) { side = 110; ws = 0; sd = -sd } I.jx = side > 0 ? sd : 0; I.jy = side > 0 ? .1 : d > 1.1 ? 1 : 0; I.run = d > 4; side-- }
  }
  I.jx = I.jy = 0; I.run = false; g.speedup = 1; return [ok(g), ((performance.now() - t0) / 1000).toFixed(1), log.length]
}, cond, sec, speed)
export const hold = async (p, wait, ms) => { await p.keyboard.down('KeyE'); await wait(ms); await p.keyboard.up('KeyE') }
