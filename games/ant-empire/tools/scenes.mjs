// 測試共用的場景：在頁面裡執行，用自動駕駛把遊戲帶到指定狀況
export const SETUP = () => { g.newGame(); document.querySelectorAll('.panel.on').forEach((e) => e.classList.remove('on')); g.begin(); G.manual(true); P.mute(true)
  window.fight = (f, max = 40) => { const sp = g.spider; let k = 0; while (k++ < 60 * max && !f(sp)) { if (g.player.held > 0 || k % 20 === 0) P.press('bite'); P.steer(sp.c.x, sp.c.z, sp.c.distanceTo(g.player.b.c) > 25 ? 0.8 : 0); P.frame() } P.stop() }
  window.SC = {
    start: async () => { await G.play(0, 0); P.wait(0.6) },
    haul: async () => { await G.play(0, 2); g.colony.reset(16, 3); P.m3(); P.help('cookie', 9) },
    spider: async () => { await G.play(0, 3); g.colony.reset(18, 4); P.press('rally'); P.wait(2); P.to(P.at('berry'), 70, 60); window.fight((s) => s.latched.length > 5 && s.st === 'stalk' && s.t > 1) },
    sand: async () => { await G.play(0, 2); g.colony.reset(16, 2); P.wait(5); g.player.spawn(-172, 52, 0, 1); for (let i = 0; i < 40; i++) P.frame() },
    dew: async () => { await G.play(0, 0); P.to(P.at('seed'), 6, 40); P.press('bite'); P.wait(0.3); P.to(P.nest, 9, 60); P.wait(0.5); P.climb(9) },
    // 第二階段：滿編族群與廚房
    dayspider: async () => { await G.day('2026-12-28'); P.press('rally'); P.wait(3) },
    daydefend: async () => { await G.day('2027-01-15'); P.press('rally'); P.wait(2); P.guard?.(130) },
    dayheavy: async () => { await G.day('2026-12-30'); P.press('rally'); P.wait(1.5); P.press('rally'); P.wait(1); const b = g.food.items.find((i) => i.kind === 'berry'); P.to(() => b.c, b.def.r + 8, 60); P.bring(b.tag, 10) },
    full: async () => { await G.play(0, 2); g.save.total = 900; g.colony.out = 19; g.colony.reset(46, 10); P.press('rally'); P.wait(1); P.m3(); P.press('rally'); P.wait(1); P.help('cookie', 9) },
    moon: async () => { await G.free('yard'); g.engine.setSky('moon'); g.colony.reset(24, 4); P.press('rally'); P.wait(4); P.to(() => P.V(90, 0, -60), 8, 30) },
    kit: async () => { await G.play(1, 0); g.colony.reset(24, 4); P.wait(3) },
    bridge: async () => { await G.play(1, 0); g.colony.reset(30, 4); P.cross(10); P.press('rally'); P.wait(1) },
    robot: async () => { await G.play(1, 1); g.colony.reset(24, 4); P.to(() => P.V(128, 0, 180), 6, 20); P.press('rally'); while (g.robot.st === 'idle') P.frame(); g.player.spawn(150, 200, -0.9, 0.3); g.robot.lane && P.wait(9.4) },
    beetle: async () => { await G.play(1, 2); g.colony.reset(26, 5); P.press('rally'); P.wait(2); P.to(() => g.beetle.c, 90, 60); let k = 0; while (g.beetle.active && g.beetle.st !== 'flip' && k++ < 60 * 60) { const s = g.beetle, b = g.player.b.c, w = g.wallNear(b); if (s.st === 'charge') { P.steer(b.x - (b.z - s.c.z), b.z + (b.x - s.c.x)) } else if (w) { const d = Math.hypot(w.x - s.c.x, w.z - s.c.z) || 1; P.steer(w.x - ((w.x - s.c.x) / d) * 27, w.z - ((w.z - s.c.z) / d) * 27) } P.frame() } for (let i = 0; i < 100; i++) { P.steer(g.beetle.c.x, g.beetle.c.z, g.beetle.c.distanceTo(g.player.b.c) > 14 ? 1 : 0); if (i % 20 === 0) P.press('bite'); P.frame() } P.stop() },
    ...(window.__scenes ?? {}),
  }
  /** 原地轉一圈，記最高的繪製次數與三角形 */
  window.turn = () => { const p = g.player, f = p.camF.clone(); let calls = 0, tris = 0; for (let i = 0; i < 20; i++) { p.camF.copy(f).applyAxisAngle(p.b.n, (i / 20) * 6.2832); p.camP?.set?.(0, 0, 0); for (let k = 0; k < 3; k++) { p.moveCam(0.4) } g.world(0.0001, true); g.engine.post.render(g.engine.scene, g.engine.cam); const s = g.engine.stats(); calls = Math.max(calls, s.calls); tris = Math.max(tris, s.tris) } p.camF.copy(f); return { calls, tris, ...(({ texMB, bufMB, geometries, textures }) => ({ texMB, bufMB, geometries, textures }))(g.engine.stats()) } } }
