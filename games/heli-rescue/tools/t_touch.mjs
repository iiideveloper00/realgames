// 第二階段介面觸控：每顆按鈕都用真的觸控點它的中心，並檢查大小、有沒有被蓋住、有沒有超出畫面
export default async ({ p, ev, wait, snap }) => {
  const R = [], ok = (n, v, x = '') => { R.push(!!v); if (!v) process.exitCode = 1; console.log((v ? 'OK   ' : 'FAIL ') + n + ' ' + x) }
  const at = (sel) => ev((s) => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = document.elementFromPoint(x, y); return { x, y, w: Math.round(r.width), h: Math.round(r.height), hit: !!t && (e === t || e.contains(t)), dis: !!e.disabled } }, sel)
  const tap = async (sel, name = sel, ms = 0) => { const r = await at(sel); if (!r || !r.hit) { ok('點 ' + name, false, JSON.stringify(r)); return false } if (ms) { const f = await p.touchscreen.touchStart(r.x, r.y); await wait(ms); await f.end() } else await p.touchscreen.tap(r.x, r.y); await wait(260); return true }
  const audit = async (n) => { const L = await ev(() => { const o = []; for (const e of document.querySelectorAll(document.querySelector('.menu.show') ? '.menu button' : document.querySelector('.chart.show') ? '.chart button' : '#b-act, .rb button, .wb button, #b-map')) { if (e.disabled || !e.offsetParent) continue; e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); const bad = []; if (r.width < 55.5 || r.height < 55.5) bad.push(`小 ${Math.round(r.width)}x${Math.round(r.height)}`); if (r.right > innerWidth + 1 || r.left < -1) bad.push('超出'); if (!t || !(e === t || e.contains(t))) bad.push('被蓋 ' + (t?.className || t?.tagName)); if (bad.length) o.push((e.dataset.a || e.id) + ':' + bad.join(',')) } return o }); ok('版面 ' + n, !L.length, L.slice(0, 6).join('；')) }
  await ev(() => { Object.assign(__save, { done: { m1: { stars: 3, best: 118 }, m2: { stars: 2, best: 200 }, m3: { stars: 2, best: 300 } }, money: 3000, saved: 9 }); __save.up.fuel = 0; __game.title() }); await wait(300); await audit('標題')
  ok('標題最多四顆按鈕', (await ev(() => document.querySelectorAll('.menu button').length)) <= 4)
  await tap('[data-a=map]'); await audit('選任務'); await snap('t_sea'); await tap('[data-a="m:1"]', '點圖上的任務'); await p.waitForFunction(() => __game.mode === 'play', { timeout: 20000 }); ok('點海圖就起飛', (await ev(() => __game.mission.id)) === 'm2'); await wait(400); await tap('#b-pause'); await tap('.menu [data-a=t]', '離開', 700); await p.waitForFunction(() => __game.mode === 'title', { timeout: 20000 }); await wait(300)
  await tap('[data-a=base]'); await wait(500); await audit('基地'); const m0 = await ev(() => __save.money); await tap('[data-a="u:fuel"]'); ok('買改裝', (await ev(() => __save.up.fuel)) === 1 && (await ev(() => __save.money)) < m0); const f = await ev(() => document.querySelector('.tile.big:not(:disabled)')?.dataset.a); if (f) { await tap(`[data-a="${f}"]`); await wait(1200); ok('蓋設施', await ev((k) => !!__save.fac[k], f.split(':')[1]), f); await snap('t_built') } else ok('有能蓋的設施', false); await tap('[data-a=back]')
  await tap('[data-a=set]'); await audit('設定'); await snap('t_set'); await tap('[data-a="as:1"]'); ok('難度可改', (await ev(() => __save.assist)) === 1); await tap('[data-a="as:0"]'); await tap('[data-a=back]')
  await tap('[data-a=go]', '起飛'); await p.waitForFunction(() => __game.mode === 'play', { timeout: 20000 }); await wait(700); ok('按一下就進今日出勤', await ev(() => __game.mission.kind === 'daily')); await audit('飛行中')
  await ev(() => { const g = __game; g.bucket(true); g.place(g.fl.pos.clone().set(-300, 45, 300), 0); g.winch.setOut(true, g.fl.pos); g.winch.water = 1 }); await wait(300); await audit('放水鈕'); await tap('#b-act'); ok('按放水會放水', await ev(() => __game.winch.dumping || __game.winch.water < 0.95)); await ev(() => __game.bucket(false))
  { const r = await at('#b-map'); await p.touchscreen.touchStart(r.x, r.y); await wait(650); await p.touchscreen.touchEnd(); await wait(250) } ok('海圖打開', await ev(() => __game.hud.mapOn)); const t1 = await ev(() => __game.time); await wait(500); ok('看圖時遊戲停住', (await ev(() => __game.time)) === t1); await audit('海圖'); await snap('map_all'); await tap('#b-near', '放大附近'); await snap('map_near'); await tap('#b-close', '回到駕駛艙'); await wait(300); ok('關掉後繼續飛', !(await ev(() => __game.hud.mapOn)) && (await ev(() => __game.time)) > t1)
  { // 左手拇指還按著搖桿，右手去按暫停、再按繼續
    const c = await p.createCDPSession(), V = p.viewport(), L = { x: V.width * 0.16, y: V.height * 0.72, id: 1 }, two = async (sel) => { const r = await at(sel); if (!r) return false; const q = { x: r.x, y: r.y, id: 2 }; await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [L, q] }); await wait(80); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [q] }); await wait(250); return true }
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [L] }); await wait(150); await two('#b-pause'); const a = await ev(() => __game.mode); await two('.menu [data-a=r]'); const b = await ev(() => __game.mode); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(200); ok('左手按著搖桿時，右手能暫停也能繼續', a === 'pause' && b === 'play', a + '→' + b); if (b !== 'play') await tap('.menu [data-a=r]') }
  await tap('#b-pause'); await audit('暫停'); await tap('.menu [data-a=o]', '暫停→設定'); await tap('[data-a=back]'); await tap('.menu [data-a=r]', '繼續'); ok('回到飛行', (await ev(() => __game.mode)) === 'play'); await tap('#b-pause'); await tap('.menu [data-a=t]', '短按離開'); ok('短按離開沒有作用', (await ev(() => __game.mode)) === 'pause'); await tap('.menu [data-a=s]', '短按重來'); ok('短按重來沒有作用', (await ev(() => __game.mode)) === 'pause'); await tap('.menu [data-a=t]', '按住離開', 700); await wait(900); ok('隨時可離開', (await ev(() => __game.mode)) === 'title')
  await wait(300); await tap('[data-a=map]'); await tap('[data-a=pat]', '自由巡邏'); await p.waitForFunction(() => __game.mode === 'play', { timeout: 20000 }); await wait(600); await tap('#b-pause'); await tap('.menu [data-a=t]', '離開巡邏', 700); await wait(600); ok('收工有結算', (await ev(() => __game.mode)) === 'result'); await audit('巡邏結算'); await snap('t_pat')
  // 直接以小框的畫面座標觸控，避免 at() 自動捲到目標，掩蓋不能捲的問題。
  const original = p.viewport(), size = async (width, height) => { await p.setViewport({ ...original, width, height }); await wait(300) }
  await size(288, 200)
  await ev(() => {
    const g = __game
    __save.done = Object.fromEntries(g.missions().map(m => [m.id, { stars: 3, best: 100 }]))
    __save.tips = { flown: 1 }; g.title(); g.hud.pick(g)
  })
  await wait(400)
  for (let n = 0; n < 8; n++) {
    const from = await ev(() => {
      const box = document.querySelector('.pins'), r = box.getBoundingClientRect()
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 1) return null
      const pin = [...box.querySelectorAll('button')].map(e => e.getBoundingClientRect())
        .find(p => p.top + 28 > r.top + 80 && p.top + 28 < r.bottom)
      if (!pin) throw Error('沒有可起滑的圖釘')
      return {x:pin.left+28,y:pin.top+28,scroll:box.scrollTop}
    })
    if (!from) break
    const touch = await p.touchscreen.touchStart(from.x,from.y)
    for (let i=1;i<=6;i++) { await touch.move(from.x,from.y-i*12); await wait(25) }
    await touch.end(); await wait(400)
    ok('由圖釘起滑',await ev(top=>document.querySelector('.pins').scrollTop>top,from.scroll))
  }
  const pin = await ev(() => {
    const box = document.querySelector('.pins'), b = box.getBoundingClientRect()
    if (box.scrollHeight <= box.clientHeight || getComputedStyle(box).overflowY !== 'auto') return null
    const e = box.querySelector('[data-a="m:12"]'), r = e.getBoundingClientRect()
    const x = r.left + r.width / 2, y = r.top + r.height / 2
    return box.scrollTop > 0 && r.top >= b.top && r.bottom <= b.bottom + 1 && r.left >= b.left && r.right <= b.right + 1 &&
      e.contains(document.elementFromPoint(x, y)) ? { x, y } : null
  })
  ok('288×200 捲到底可按第十三關', !!pin)
  if (pin) {
    await p.touchscreen.tap(pin.x, pin.y)
    await p.waitForFunction(() => __game.mode === 'play' && !document.getElementById('app').inert, { timeout: 45000 })
    ok('圖釘觸控進入燈號定位', await ev(() => __game.mission.id === 'm13'))
    await ev(async () => { const g = __game; await g.play(g.missions()[11]); g.op = 'map'; g.hud.les.prompt('map') })
    await tap('#b-map.tch', '示範查圖短按', 100)
    ok('短按不開圖', await ev(() => !__game.hud.mapOn))
    await tap('#b-map.tch', '示範查圖長按', 550)
    ok('長按超過 420ms 開圖', await ev(() => __game.hud.mapOn))
    await tap('#b-close')
    await size(450, 200)
    await ev(async () => {
      const g = __game
      await g.play(g.missions()[2],true)
      const p = g.chart.lkp.clone(); p.y = 45; g.place(p,0)
    })
    await p.waitForSelector('#b-light.tch')
    await tap('#b-light.tch')
    await ev(() => { const g = __game, p = g.victims[0].pos.clone(); p.z -= 130; p.y = 45; g.place(p,0) })
    await p.waitForSelector('#b-ir.tch')
    for(const width of [450,320,288]){
      await size(width,200)
      ok('搖桿與儀表避開熱像 '+width,await ev(()=>{
        const rect=s=>document.querySelector(s).getBoundingClientRect()
        const ir=rect('#b-ir'), alt=rect('#alt')
        return ir.width>=56 && ir.height>=56 && ir.bottom<=alt.top &&
          ['.ghost.l','.ghost.r'].every(s=>{const r=rect(s);return !document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')})
      }))
    }
    await size(320, 200)
    await tap('#b-ir.tch')
    await p.waitForSelector('.tm.look.show')
    await wait(150)
    const drag = await ev(() => {
      const box = document.querySelector('.tm.look')?.getBoundingClientRect()
      if (!box) return null
      const x = box.left + 64, y = box.top + 60
      for (let a = x - 70; a <= x + 70; a += 2) if (document.elementFromPoint(a, y)?.closest('button')) return null
      return { x, y, yaw:Math.atan2(__game.camT.x-__game.camP.x,__game.camT.z-__game.camP.z) }
    })
    ok('320×200 轉頭示範不跨過按鈕', !!drag)
    if (drag) {
      const touch = await p.touchscreen.touchStart(drag.x - 70, drag.y)
      await touch.move(drag.x + 70, drag.y)
      await p.waitForFunction(() => __game.hud.les.knows('look'),{timeout:3000})
      ok('鏡頭實際轉過門檻',await ev(yaw=>{
        const g=__game,a=Math.atan2(g.camT.x-g.camP.x,g.camT.z-g.camP.z)-yaw
        return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))>=.32
      },drag.yaw))
      ok('照示範拖曳鏡頭，沒有誤關熱像', await ev(() => __game.ir && __game.input.look.active))
      await touch.end()
    }
    await ev(async () => { const g = __game; await g.play(g.missions()[11]) })
    await size(358, 252)
    await ev(() => {
      const g = __game
      g.kit = 'double'; g.winch.setOut(true, g.fl.pos); g.winch.L = 18
      g.op = 'raise'; g.hud.les.prompt('raise')
    })
    await wait(100)
    const up = await at('#b-raise'), down = await at('#b-lower')
    ok('收放索兩鍵都能按', up?.hit && down?.hit)
    if (up?.hit && down?.hit) {
      const left = await p.touchscreen.touchStart(133, 197)
      const first = await p.touchscreen.touchStart(up.x, up.y)
      const second = await p.touchscreen.touchStart(down.x, down.y)
      await second.end()
      ok('左手仍握搖桿，第三指放開不搶走收索', await ev(() => !!__game.input.at('L') && __game.input.winch === -1))
      await first.end(); await left.end()
    }
  }
  await p.setViewport(original)
  console.log(`觸控 ${R.filter(Boolean).length}/${R.length}`)
}
