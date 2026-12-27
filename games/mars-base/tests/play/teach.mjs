// 操作教學：什麼都不做不會有進度、手指一直在；只照手指和標記做，就能從頭玩下去。TOUCH=1 W=915 H=412 D=1.5 [UNTIL=drill] [ONLY=idle,bot,valve,land,pause,portal,map]
export default async ({ p, shot, wait, log }) => {
  const c = await p.createCDPSession(), W = p.viewport().width, H = p.viewport().height, bad = [], ok = (n, v, d = '') => { log(v ? '過' : '沒過', n, d); if (!v) bad.push(n) }, only = (process.env.ONLY ?? 'idle,bot,valve,drill,land,pause,portal,map').split(',')
  const F = new Map(), T = t => c.send('Input.dispatchTouchEvent', { type: t, touchPoints: [...F].map(([id, q]) => ({ id, x: q[0], y: q[1], radiusX: 8, radiusY: 8 })) }), down = async (i, x, y) => { F.set(i, [x, y]); await T('touchStart') }, move = async (i, x, y) => { F.set(i, [x, y]); await T('touchMove') }, up = async i => { const q = F.get(i); if (!q) return; F.delete(i); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: F.size ? [{ id: i, x: q[0], y: q[1] }] : [] }) } /* touchEnd 的名單是「放開哪幾根」 */, tap = async (x, y, ms = 90) => { await down(2, x, y); await wait(ms); await up(2) }
  const G = e => p.evaluate(new Function('const g = window.__game.g; return ' + e)), ready = () => p.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 }), J = async (id, ms = 900) => { await p.evaluate(id => { __game.jump(id); const g = __game.g; for (let i = 0; i < 3; i++) { g.busy = 0; g.skip() } }, id); await wait(ms) }
  /** 玩家看得到的東西：手（位置、姿勢、方向）、標記、大按鈕 */
  const see = () => p.evaluate(() => {
    const e = document.querySelector('#gest .g'), vis = e && getComputedStyle(e).visibility !== 'hidden', r = vis ? e.getBoundingClientRect() : null, m = document.querySelector('#mk'), mr = m.getBoundingClientRect(), q = i => { const b = document.querySelector(i), r = b?.getBoundingClientRect(); return r && r.width > 4 && getComputedStyle(b).visibility !== 'hidden' ? [r.x + r.width / 2, r.y + r.height / 2] : null }, j = document.querySelector('#joy').getBoundingClientRect(), k = document.querySelector('#gest').dataset.k, g = __game.g
    return { hand: vis ? { k, pose: e.dataset.pose, d: [e.style.getPropertyValue('--dx'), e.style.getPropertyValue('--dy')].map(parseFloat) } : null, d: e ? [e.style.getPropertyValue('--dx'), e.style.getPropertyValue('--dy')].map(parseFloat) : [0, -48], way: document.querySelector('#joy').classList.contains('way') ? k : '', mk: getComputedStyle(m).opacity > .2 && getComputedStyle(m).visibility !== 'hidden' ? { x: mr.x, y: mr.y, edge: m.classList.contains('edge'), dir: parseFloat(m.style.getPropertyValue('--dir')) } : null, ba: q('#ba'), calm: document.querySelector('#ba').classList.contains('calm'), bj: q('#bj'), base: q('#base'), skip: q('#skip'), joy: [j.x + j.width / 2, j.y + j.height / 2], step: g.step.id, mode: g.mode, mini: !!g.mini, cine: g.mode === 'cine', held: g.hud.input.actHeld }
  })
  const fresh = async () => { await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'domcontentloaded' }); await ready(); await wait(900); await shot('t_title'); await tap(W * .1286, H * .864) }
  await ready(); await wait(600)
  if (only.includes('idle')) {
    await fresh(); const t0 = Date.now(); let i = 0; const seen = []; for (const s of [3, 10, 20, 40, 60]) { while (Date.now() - t0 < s * 1000) await wait(120); const v = await see(); seen.push([s, v.step, v.hand?.k, v.hand?.pose, !!v.mk]); await shot('t_idle' + s); i++ }
    log(JSON.stringify(seen)); const v = await see(); ok('放著不動 60 秒，遊戲沒有替你做', v.step === 'look', v.step); ok('10 秒以後每張圖都有手指示範', seen.slice(1).every(x => x[2])); ok('沒有任何一項被當成學會', !(await G('Object.keys(g.S.flags).some(k => k.startsWith("k_"))')))
    // 往反方向推：不算學會
    const q = await see(); await down(1, ...q.joy); await move(1, q.joy[0] - q.hand.d[0], q.joy[1] - q.hand.d[1]); await wait(2600); ok('推錯方向不算學會', !(await G('g.knows("walk")'))); await wait(3500); const b = await see(); ok('推錯方向，手指還在', b.way === 'move', JSON.stringify(b.hand)); await shot('t_wrong'); await up(1)
  }
  if (only.includes('bot')) {
    await fresh(); const until = process.env.UNTIL ?? 'drill', T0 = Date.now(), at = []; const marks = [3, 10, 20, 40, 60, 90, 120, 160]; let last = '', stick = false, hold = false, n = 0, tl = 0, okU = false; const long = +(process.env.SEC ?? 420) * 1000
    while (Date.now() - T0 < long) {
      const v = await see(), t = Date.now(); if (marks.length && t - T0 > marks[0] * 1000) await shot('t_follow' + marks.shift()); if (v.step !== last) { at.push([v.step, Math.round((t - T0) / 1000)]); log(v.step, Math.round((t - T0) / 1000) + 's'); last = v.step; if (process.env.SHOTS) await shot('t_' + v.step); if (v.step === until) { okU = true; break } }
      const h = v.hand, relS = async () => { if (stick) { await up(1); stick = false } }, relH = async () => { if (hold) { await up(2); hold = false } }
      if (v.cine) { await relS(); await relH(); if (v.skip && t - tl > 1500) { tl = t; await tap(...v.skip) } await wait(120); continue }
      const btn = h && { hold: v.ba, jump: v.bj, pwr: v.base }[h.k]
      if (h && btn) {
        if (h.pose === 'tap') { await relH(); if (t - tl > 700) { tl = t; if (h.k !== 'jump') await relS(); await tap(...btn) } }
        else if (h.pose === 'press' || h.pose === 'down') { if (h.k !== 'hold' || !v.mini) await relS(); if (!hold) { await down(2, ...btn); hold = true } }
        else await relH()
      } else if (h && h.k === 'look') { await relS(); await relH(); const x = W * .55, y = H * .45; await down(3, x, y); for (let i = 1; i <= 8; i++) { await move(3, x + h.d[0] * i / 8, y + h.d[1] * i / 8); await wait(24) } await up(3) }
      else if (v.mini && !v.way && !(h?.k === 'move')) { /* 沒有手就保持 */ if (!h && hold && await G('!!g.mini?.pad')) await relH(); await wait(60) }
      else {
        if (!v.mini) await relH(); let d = null; if (v.way === 'move') { d = v.d } else if (v.mk) { d = v.mk.edge ? [Math.cos(v.mk.dir) * 50, -18] : [Math.max(-45, Math.min(45, (v.mk.x - W / 2) / W * 110)), -46] }
        if (d) { if (!stick) { await down(1, ...v.joy); stick = true } await move(1, v.joy[0] + d[0], v.joy[1] + d[1]) } else await relS()
        if (!h && v.ba && !v.calm && t - tl > 1400 && !v.mini) { tl = t; await tap(...v.ba, 60) }   // 學會之後：看到大按鈕亮著就按
      }
      if (++n % 400 === 0) await shot('t_bot' + n); await wait(70)
    }
    await up(1); await up(2); await shot('t_botend'); ok(`只照手指做，玩得到 ${until}`, okU, JSON.stringify(at)); log('位置', await G('JSON.stringify([g.S.flags.wp, g.mode, g.rover.root.absolutePosition.asArray().map(v => +v.toFixed(0)), +g.t.toFixed(0)])')); log('學會：' + await G('Object.keys(g.S.flags).filter(k => k.startsWith("k_")).join()'))
  }
  if (only.includes('valve')) {
    await J('valve', 700); await G('(Object.keys(g.S.flags).filter(k => k.startsWith("k_")).forEach(k => delete g.S.flags[k]), g.view("oxy").spots?.length, 0)'); const o = await G('(() => { const s = g.step.spots(g)[0]; s.run(); return !!g.mini })()'); await wait(400); ok('進到轉盤', o)
    const poses = new Set(); let v0 = await G('g.mini.v'), p1 = 0; for (let i = 0; i < 40; i++) { const s = await see(); if (s.hand) poses.add(s.hand.pose); p1 = Math.max(p1, await G('g.mini.p')); if (i === 6) await shot('t_valve_dn'); if (s.hand?.pose === 'up' && !poses.has('S')) { poses.add('S'); await shot('t_valve_up') } await wait(100) }
    ok('還沒碰之前，示範按住和放開', poses.has('down') && poses.has('up'), [...poses].join()); ok('示範時真正的進度沒有動', p1 < .01, p1)
    const B = (await see()).ba; await down(2, ...B); let rel = 0, mx = 0, dn = false; for (let i = 0; i < 90; i++) { const s = await see(); if (s.hand?.pose === 'release') rel++; const q = await G('g.mini ? g.mini.p : 9'); if (q === 9) dn = true; else mx = Math.max(mx, q); if (i === 28) await shot('t_valve_over'); await wait(100) } await up(2)
    ok('一直按著不放，修不好', !dn, `最高 ${mx.toFixed(2)}`); ok('轉過頭時，手指教放開', rel > 3, rel); ok('一直按著不算學會', !(await G('g.knows("valve")')))
    const t = Date.now(); let h = false; while (Date.now() - t < 40000 && await G('!!g.mini')) { const s = await see(), w = s.hand?.pose; if (w === 'press' || w === 'down') { if (!h) { await down(2, ...s.ba); h = true } } else if (w === 'release' || w === 'up') { if (h) { await up(2); h = false } } await wait(50) } if (h) await up(2); ok('照手指按、放，就修好了', await G('g.knows("valve")'), ((Date.now() - t) / 1000).toFixed(1) + ' 秒')
  }
  if (only.includes('drill')) {
    // 冰的旁邊開太快：先教踩煞車，停了才教下車
    await J('radar', 700); await G('(g.mode === "drive" || g.enter(), delete g.S.flags.k_brake, delete g.S.flags.k_exit, 0)'); await wait(1500); const s0 = await see(); ok('找冰時畫面上有標記', !!s0.mk, JSON.stringify(s0.mk)); await shot('t_radar')
    await J('drill', 700); await G('(g.mode === "drive" || g.enter(), g.rover.throttle = 0, 0)'); await wait(700); const s1 = await see(); ok('停好了，教按下車', s1.hand?.k === 'hold' && s1.hand.pose === 'tap', JSON.stringify(s1.hand)); await shot('t_exit')
  }
  if (only.includes('land')) {
    await J('land', 1200); for (let i = 0; i < 60 && !(await G('!!g.mini')); i++) await wait(200); await G('(delete g.S.flags.k_land, 0)'); const ps = async (ms, act) => { const s = new Set(), t = Date.now(); while (Date.now() - t < ms && await G('!!g.mini')) { const v = await see(); if (v.hand) s.add(v.hand.k + ':' + v.hand.pose); if (act) await act(v); await wait(80) } return [...s] }
    for (let k = 0; k < 2; k++) { const a = await ps(2500); await shot('t_land' + k); ok(`第 ${k + 1} 次降落有教`, a.length > 0, a.join()); const t = Date.now(); while (Date.now() - t < 40000 && await G('g.mini && !g.mini.res && g.mini.t > 1')) await wait(200); await wait(400); for (let i = 0; i < 60 && !(await G('!!g.mini && !g.mini.res && g.mini.t < 1')); i++) { const v = await see(); if (v.ba && i % 5 === 4) await tap(...v.ba); await wait(200) } }
    let h = false, st = false, n = 0; const r = await ps(60000, async v => { if (process.env.TRACE && n++ % 4 === 0) log(await G('JSON.stringify([+g.mini.t.toFixed(1), "高" + (g.mini.pos.y - g.mini.gy).toFixed(0), "速" + (-g.mini.vel.y).toFixed(1), "油" + g.mini.fuel.toFixed(2), g.mini.tip, g.mini.burn, g.hud.input.actHeld, g.hud.input.jumpHeld, +g.hud.input.mx.toFixed(1), +g.hud.input.my.toFixed(1)])'), JSON.stringify([v.hand, v.way, h, st])); if (v.hand?.pose === 'press') { if (!h && v.ba) { await down(2, ...v.ba); h = true } } else if (v.hand?.pose === 'release') { if (h) { await up(2); h = false } } if (!v.way && st) { await up(1); st = false } if (v.way === 'move') { if (h) { await up(2); h = false } const d = v.hand?.d ?? [0, -48]; if (!st) { await down(1, ...v.joy); st = true } await move(1, v.joy[0] + d[0], v.joy[1] + d[1]) } }); if (h) await up(2); if (st) await up(1); ok('照手指做，降落成功', await G('g.knows("land")'), r.join()); await shot('t_landok')
  }
  if (only.includes('pause')) {
    await J('board', 700); await G('(["walk","board","drive","tap"].forEach(k => g.S.flags["k_" + k] = 1), g.still = 0, 0)'); await wait(600); ok('學會之後，手指不再吵', !(await see()).hand); await wait(5600); ok('停住五秒，手指又出來', !!(await see()).hand, JSON.stringify((await see()).hand))
    await G('(g.still = 0, 0)'); await p.click('#bp'); await wait(500); await shot('t_pause'); const q = await p.evaluate(() => { const r = document.querySelector('#pq')?.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2, r.width, r.height] }); ok('暫停頁有「？」', !!q && Math.min(q[2], q[3]) >= 48, JSON.stringify(q)); if (q) { await tap(q[0], q[1]); await wait(700) } ok('按「？」馬上回到遊戲、示範重播', !(await G('g.paused')) && !!(await see()).hand); await shot('t_again')
    await p.click('#bp'); await wait(400); const x = await p.evaluate(() => { const r = document.querySelector('#ph')?.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2] }); if (x) { await tap(...x, 80); await wait(350); await shot('t_hold') } ok('長按鈕點太短，會示範按住', await p.evaluate(() => !!document.querySelector('.hb .how'))); await G('(g.back(), 0)'); await wait(300)
  }
  if (only.includes('portal')) {
    await J('board', 500); const f = v => p.evaluate(v => { const g = __game.g; g.portal(v); return [g.paused, !!document.querySelector('.hb'), g.t] }, v); let a = await f(true); await wait(500); const t1 = await G('g.t'); ok('外層暫停：停住、不跳選單', a[0] && !a[1] && t1 - a[2] < .05, JSON.stringify([a, t1])); a = await f(false); await wait(300); ok('外層恢復：直接接著玩', !a[0] && !a[1] && await G('g.t') > t1)
    await p.click('#bp'); await wait(300); await f(true); a = await f(false); ok('玩家自己按的暫停，外層不會幫他恢復', a[0] && a[1], JSON.stringify(a)); await G('(g.back(), 0)')
    // 真的放進框架裡、從外層送訊息
    const u = new URL(p.url()); await p.goto(u.origin + '/voice/index.json'); await p.evaluate(src => { document.body.innerHTML = ''; const f = document.createElement('iframe'); f.src = src; f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0'; document.body.append(f) }, u.pathname + u.search); await wait(3000); const fr = p.frames().find(x => x !== p.mainFrame()); await fr.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 }); await wait(500); await tap(W * .1286, H * .864); await wait(2500); const send = v => p.evaluate(v => document.querySelector('iframe').contentWindow.postMessage({ type: 'portal-pause', paused: v }, location.origin), v), st = () => fr.evaluate(() => [__game.g.paused, !!document.querySelector('.hb'), __game.g.t, __game.g.mode])
    await send(true); await wait(200); const x0 = await st(); await wait(700); const x1 = await st(); ok('框架裡：開場過場也停住', x0[0] && !x0[1] && x1[2] - x0[2] < .05, JSON.stringify([x0, x1])); await send(false); await wait(500); const x2 = await st(); ok('框架裡：恢復', !x2[0] && x2[2] > x1[2], JSON.stringify(x2))
  }
  if (only.includes('map') && !only.includes('portal')) {
    await J('drive', 700); await G('(g.mode === "drive" || g.enter(), delete g.S.flags.k_map, g.openMap(), 0)'); await wait(900); await shot('t_map1'); ok('第一次開地圖，示範拖', await p.evaluate(() => document.querySelectorAll('.mh').length === 1)); await wait(6000); ok('地圖不會自己關掉', await p.evaluate(() => !!document.querySelector('.mapw'))); await down(1, W * .4, H * .5); for (let i = 1; i <= 10; i++) { await move(1, W * .4 + i * 14, H * .5); await wait(20) } await up(1); await wait(200); ok('拖過之後，示範兩指張開', await p.evaluate(() => document.querySelectorAll('.mh').length === 2)); await shot('t_map2')
    await down(1, W * .45, H * .5); await down(2, W * .55, H * .5); for (let i = 1; i <= 10; i++) { await move(1, W * .45 - i * 10, H * .5); await move(2, W * .55 + i * 10, H * .5); await wait(20) } await up(1); await up(2); await wait(200); ok('都做過，示範收掉', await p.evaluate(() => !document.querySelector('.mh')) && await G('g.knows("map")'))
  }
  if (bad.length) throw Error('沒過：' + bad.join('、'))
}
