// 任務卡、修車廠卡片的取景。tools/cards.mjs 會照這份把實景小圖存到 public/cards/；也可以貼進主控台預覽：await card('m1')
(() => {
  const G = __game, g = G.g, w = g.w, W = ms => new Promise(r => setTimeout(r, ms)); let on = null
  const css = document.createElement('style'); css.textContent = '#ui,#poster{display:none!important}'; document.head.append(css)
  const v0 = w.view.bind(w); w.view = (...a) => { if (on) { const m = w.train.cars[on.c ?? 0].m, V = w.look.constructor; w.override = { p: new V(...on.p).applyMatrix4(m), t: new V(...on.t).applyMatrix4(m), fov: on.f ?? 40 }; w.snap = true } v0(...a); if (on) { w.cam.fov = on.f ?? 40; w.cam.updateProjectionMatrix() } }
  const M = {
    m1: { m: 0, s: 420, p: [-5.2, 1.7, -11], t: [.2, 1.9, -1], f: 38 }, m2: { m: 1, s: 2560, p: [5.4, 2.4, -11], t: [0, 2.3, 0], f: 40 },
    m3: { m: 2, u: "g.sim.path.structs.some(q=>q.kind==='trestle'&&g.sim.s>q.a+20&&g.sim.s<q.b-10)", p: [-6, 1.6, -14], t: [0, 2.2, 0], f: 38 }, m4: { m: 3, s: 340, p: [5.5, 2.2, -11], t: [-.4, 2.6, 0], f: 38 },
  }, U = { loco: [[-7.4, 2.3, -7.2], [0, 1.45, .2], 34], coach: [[-7, 2.6, -8.5], [0, 1.5, -.6], 34, 2], boiler: [[-3.3, 2.1, -2.6], [0, 1.5, -.7], 38], brake: [[-2.6, .95, -1.9], [-.5, .52, -.45], 38], sand: [[-1.7, 2.75, -2.9], [0, 2.22, -1.62], 34], view: [[-6.6, 2.6, -8.2], [0, 1.5, -.4], 36, 2], diesel: [[-7, 2.4, -7.4], [0, 1.4, 0], 34] }
  /* 每日景色：班次表每一列右邊那張寬圖 */ const L = { sakura: ['flat', 700, [6.2, 2.0, -11.5], [0, 2.3, 1], 40], maple: ['flat', 1010, [-6.4, 2.0, -11.5], [0, 2.3, 1], 40], snow: ['flat', 1180, [6.2, 2.0, -11.5], [0, 2.2, 1], 40], sea: ['peak', 2700, [-5.5, 6.2, 12], [5, 1.2, -8], 50], stars: ['night', 0, [-6.4, 1.3, -11], [0, 3.9, 1], 48], snownight: ['night', 0, [6.4, 2.0, -11], [0, 2.4, 1], 40] }
  window.cardOff = () => { on = null; w.override = null; w.fov = w.cam.fov = 44; w.cam.updateProjectionMatrix() }
  window.card = async (id, o = {}) => {
    on = null; w.override = null; g.save.stars = { m1: 3, m2: 3, m3: 3, m4: 3 }; if (L[id.slice(2)]) { const c = L[id.slice(2)]; Object.assign(g.save.up, { loco: 2, coach: 2, diesel: 0 }); g.auto = true; G.job(c[0], '', 0, id.slice(2)); await W(300); G.run(1200, o.s ? 'g.clk>' + o.s : c[1] ? 'g.sim.s*g.sim.facing>' + c[1] : 'g.clk>34'); on = { p: o.p ?? c[2], t: o.t ?? c[3], f: o.f ?? c[4] } } else if (M[id]) { const c = { ...M[id], ...o }; Object.assign(g.save.up, { loco: 2, coach: 2, diesel: 0 }); g.auto = true; G.go(c.m); G.run(1200, c.u ?? 'g.sim.s*g.sim.facing>' + c.s); on = c } else { const c = U[id]; Object.assign(g.save.up, { loco: 3, coach: 3, boiler: 0, brake: 0, sand: 0, view: 1, diesel: 1 }); g.save.cash = 0; g.save.pax = []; g.view = null; g.hour = 17; g.title(); g.sel = id; g.shop(); g.save.up[id] = 3; g.paint?.(); g.glowT = 99; on = { p: c[0], t: c[1], f: c[2], c: c[3] ?? 0, ...o } } await W(o.wait ?? 1800); return id + ' ' + g.st + ' s=' + g.sim.s.toFixed(0)
  }
})()
