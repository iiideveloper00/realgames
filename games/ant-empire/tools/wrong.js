// 在頁面裡跑：故意亂做、只碰不做、放著不動，看教學會不會誤判「學會」、會不會再示範一次。
// 開發伺服器：await (await import('/tools/wrong.js')).wrong()
export async function wrong() {
  const G = window.__game, g = G.g, D = document, q = (s) => D.querySelector(s), out = [], VH = innerHeight, ok = (n, v, d = '') => out.push(`${v ? '○' : '✗'} ${n}${d ? '（' + d + '）' : ''}`)
  const run = (s) => { for (let k = 0; k < s * 60; k++) g.frame(1 / 60, 1 / 60) }, ev = (t, x, y, id, e) => (e ?? D.elementFromPoint(x, y) ?? g.hud.root).dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'touch', clientX: x, clientY: y }))
  const R = (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, btn = (k, sec = 0.05) => { const e = q('.btn.' + k), [x, y] = R(e); ev('pointerdown', x, y, 12, e); run(sec); ev('pointerup', x, y, 12, e); run(0.05) }, K = (k) => g.save.tips.includes('k:' + k), on = (c) => { const e = q('.' + c); return e.classList.contains('on') && !e.classList.contains('yay') }
  const fresh = async (ch, i, tips = [], s = {}) => { g.newGame(); Object.assign(g.save, { mission: ch ? 4 : i, ch2: ch > 1 ? 3 : ch ? i : 0, ch3: ch > 1 ? i : 0, delivered: 9 * +!!(ch || i), food: 30 }, s); g.save.tips = tips.map((t) => 'k:' + t); await G.play(ch, i); for (let k = 0; k < 400 && g.mode !== 'play'; k++) await new Promise((r) => setTimeout(r, 50)); G.manual(true) }, P = () => g.player.b.c.clone()
  const SX = 155, SY = VH - 126, push = (x, y, sec) => { ev('pointerdown', SX, SY, 11); ev('pointermove', SX + x * 52, SY + y * 52, 11); run(sec); ev('pointerup', SX + x * 52, SY + y * 52, 11) }, render = g.engine.render; g.engine.render = () => {}
  try {
    // 1 完全不碰
    await fresh(0, 0); let p0 = P(); run(2); const a = on('gl'), arrow = g.goalAt != null; let gone = 0; for (let k = 0; k < 58; k++) { run(1); if (!on('gl') && !on('gr') && !on('gk')) gone++ } ok('不碰 60 秒：手指一直在', a && gone === 0, `不見 ${gone} 秒`); ok('不碰 60 秒：沒有自己走、沒有自己撿', P().distanceTo(p0) < 3 && !g.player.carry && g.step === 0, `移動 ${P().distanceTo(p0).toFixed(1)}`); ok('一開始就有標記', arrow); ok('不碰：什麼都沒學會', !g.save.tips.some((t) => t.startsWith('k:')), g.save.tips.join())
    // 2 碰一下搖桿不拖
    for (let k = 0; k < 6; k++) { ev('pointerdown', SX, SY, 11); run(0.1); ev('pointerup', SX, SY, 11); run(0.3) } ok('只點搖桿不推：不算學會', !K('stick') && on('gl'))
    // 3 往反方向推
    const d = [g.coach.dx, g.coach.dy]; push(-d[0], -d[1], 3); run(0.5); ok('往反方向推 3 秒：不算學會、手指還在', !K('stick') && (on('gl') || on('gk')), `${g.coach.op} 錯 ${g.coach.wrong}`)
    // 4 亂按咬
    await fresh(0, 0); for (let k = 0; k < 8; k++) btn('bite'); ok('遠遠地亂按咬：不算學會', !K('bite'))
    // 5 走幾步停 5 秒
    await fresh(0, 1, ['stick', 'look', 'bite', 'home', 'leap']); g.food.items.filter((i) => !i.def.big && i.c.length() < 60).forEach((i) => (i.done = true)); run(0.3); push(g.coach.dx, g.coach.dy, 1.5); run(1); const quiet = !on('gl'); run(5); ok('學過了：走動時不擋，停 5 秒再示範', quiet && (on('gl') || on('gr') || on('gk')), `${g.coach.op} ${g.coach.gest}`)
    // 6 費洛蒙點一下就放
    await fresh(0, 2, ['stick', 'look', 'bite', 'home', 'leap', 'grip', 'call', 'beat', 'side', 'rally', 'fight']); g.step = 3; run(0.3); { const it = g.goalAt; if (it) G.tp?.(it.x + 6, it.z + 6) } run(1); btn('phero', 0.1); run(0.5); ok('費洛蒙點一下就放：不算學會', !K('phero'), `${g.coach.op} ${g.coach.gest}`); { const e = q('.btn.phero'), [x, y] = R(e); ev('pointerdown', x, y, 12, e); run(6); ev('pointerup', x, y, 12, e); run(0.2) } ok('按著費洛蒙不走：不算學會', !K('phero'))
    // 7 蚜蟲：太早放、按太久
    await fresh(2, 1, ['stick', 'look', 'bite', 'home', 'leap', 'grip', 'call', 'beat', 'side', 'rally', 'phero', 'fight', 'dodge', 'tap', 'bridge']); { const h = g.herd.near(P(), 400, (x) => x.milk >= 1 && x.pad >= 0); if (h) { g.player.b.c.set(h.p.x + 5, h.p.y + 1, h.p.z); run(0.5) } } const hadHold = on('gr'); btn('bite', 0.12); run(0.6); ok('蚜蟲：太早放不算學會', !K('milk'), `示範 ${hadHold} ${g.coach.op}`); run(1); btn('bite', 3.5); run(0.5); ok('蚜蟲：按太久不算學會', !K('milk'), `蜜 ${g.herd.honey}`)
    // 8 拍子按錯
    await fresh(2, 2, ['stick', 'look', 'bite', 'home', 'leap', 'grip', 'call', 'side', 'rally', 'phero', 'fight', 'dodge', 'tap', 'bridge', 'milk', 'move']); g.step = 1; for (let k = 0; k < 160 && !g.rhythm.on; k++) { const c = g.goalAt; if (c && k % 8 === 0) { const [x, z] = [c.x, c.z]; g.player.b.c.set(x, c.y + 3, z) } run(0.25) } const beatOn = g.rhythm.on; for (let k = 0; k < 8; k++) { for (let j = 0; j < 60 && g.rhythm.off < 0.8; j++) run(1 / 60); btn('bite'); run(0.4) } ok('拍子都按在錯的時候：不算學會', beatOn && !K('beat'), `拍子 ${beatOn} 連 ${g.rhythm.combo}`)
    // 9 飛行：一直按住不放、完全不按
    await fresh(2, 3, ['stick', 'look', 'bite', 'home', 'leap', 'grip', 'call', 'beat', 'side', 'rally', 'phero', 'fight', 'dodge', 'tap', 'bridge', 'milk', 'move']); { const { board } = await import('/src/world/pot.ts'); g.player.b.c.copy(board.b); run(0.5); const e = q('.btn.bite'), [x, y] = R(e); ev('pointerdown', x, y, 12, e); run(6); const fl = g.pot.flight; ok('一直按住：會示範放開', fl.st === 'fly' && (on('gr') || on('gl')), `${fl.st} ${g.coach.op} ${g.coach.gest}`); ev('pointerup', x, y, 12, e); run(6); ok('完全不按：會示範按住，也不會自己飛完', fl.st === 'fly' && (on('gr') || on('gl')), `${fl.st} ${g.coach.op} ${g.coach.gest} 光點 ${fl.got}`) }
    // 10 自由活動、每日任務也有標記和示範
    await G.free('yard'); for (let k = 0; k < 400 && g.mode !== 'play'; k++) await new Promise((r) => setTimeout(r, 50)); G.manual(true); run(7); ok('自由活動：有標記、停著會示範', !!g.goalAt && (on('gl') || on('gr') || on('gk')), `${g.coach.op} ${g.coach.gest}`)
    g.save.days = {}; await G.day('2026-12-28', 1); for (let k = 0; k < 400 && g.mode !== 'play'; k++) await new Promise((r) => setTimeout(r, 50)); G.manual(true); run(7); ok('每日任務：有標記、停著會示範', !!g.goalAt && (on('gl') || on('gr') || on('gk')), `${g.coach.op} ${g.coach.gest}`)
  } catch (e) { out.push('✗ 程式出錯 ' + (e.stack ?? e)) } g.engine.render = render; return out
}
