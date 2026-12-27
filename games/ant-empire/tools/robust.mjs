// 出狀況時也要能玩：圖檔讀不到、顯示晶片被收回、續玩時預載對的地圖、頭目一開場就看得見、牧場葉的高度與畫面一致。DIR=dist-test node tools/robust.mjs
import { lab, sleep } from './lab.mjs'
const L = await lab({ dpr: 1.6, dir: process.env.DIR ?? 'dist-test' }), { pg } = L, out = [], ck = (n, ok, d = '') => { out.push(ok); console.log(ok ? 'PASS' : 'FAIL', n, typeof d === 'string' ? d : JSON.stringify(d)) }, shot = (n) => pg.screenshot({ path: `artifacts/tmp/r_${n}.jpg`, type: 'jpeg', quality: 86 })
const play = () => pg.waitForFunction(() => g.mode === 'play' && g.engine.post.fade < 0.05, { timeout: 30000 })
// 1 一張縮圖、一張大圖讀不到
await pg.setRequestInterception(true); let cut = /tex\/s\/moss\.webp|tex\/rock\.ktx2/; const kill = (r) => (cut?.test(r.url()) ? r.abort() : r.continue()); pg.on('request', kill)
await L.boot(); await pg.evaluate(() => void G.play(0, 0)); await play(); await pg.waitForFunction(() => G.marks.some((m) => m[1] === '背景補完'), { timeout: 60000 }).catch(() => {}); ck('圖檔讀不到照樣能玩、背景補完', await pg.evaluate(() => G.marks.some((m) => m[1] === '背景補完'))); cut = null
L.errs.length = 0
// 2 草地版獵步行蟲
await pg.evaluate(async () => { let k = '2026-12-26'; for (let i = 0; i < 400; i++) { const d = new Date(2026, 11, 26 + i), s = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, D = G.makeDay(s); if (D.goal === 'beetle' && D.map === 'yard') { k = s; break } } window.K = k; await G.day(k) }); await play()
ck('草地的步行蟲一開場就看得見', await pg.evaluate(() => g.beetle.active && g.beetle.bt.ready && g.beetle.bt.mesh.visible), await pg.evaluate(() => window.K)); await sleep(600); await shot('beetle')
// 3 顯示晶片被收回再還來
await pg.evaluate(async () => { await G.play(0, 1); }); await play(); await sleep(900); await shot('ctx0')
await pg.evaluate(() => { window.X = g.engine.r.getContext().getExtension('WEBGL_lose_context'); X.loseContext() }); await sleep(500); const a = await pg.evaluate(() => [g.mode, g.clock]); await sleep(900); const b = await pg.evaluate(() => [g.mode, g.clock]); ck('晶片被收回：停在暫停頁、時間不走', a[0] === 'pause' && a[1] === b[1], [a, b])
await pg.evaluate(() => X.restoreContext()); await sleep(1800); await pg.evaluate(() => { G.ui.hide(); g.resume() }); await sleep(1500); await shot('ctx1'); const c = await pg.evaluate(() => [g.mode, g.clock]); ck('還回來：能接著玩', c[0] === 'play' && c[1] > b[1], c)
const E = L.errs.filter((e) => !/CONTEXT_LOST|Context Lost|Context Restored/i.test(e)); ck('過程沒有錯誤', !E.length, [...new Set(E)].slice(0, 4)); L.errs.length = 0
// 4 續玩：預載的就是那一局的地圖
await pg.evaluate(async () => { await G.play(1, 0); for (let i = 0; i < 4; i++) await new Promise((r) => setTimeout(r, 300)); g.pause(); g.persist() }); const url = pg.url(); await pg.goto('about:blank'); await pg.goto(url); await L.boot(false); const M = await pg.evaluate(async () => { const s = g.save; const m = document.querySelector('.title [data-a=go]'); const t = performance.now(); m.click(); while (g.mode !== 'play') await new Promise((r) => requestAnimationFrame(r)); return [g.run.ch, g.run.i, Math.round(performance.now() - t)] }); ck('續玩不必再換一次地圖', M[0] === 1 && M[2] < 400, M)
// 5 牧場葉：站的高度和畫出來的一樣
await pg.evaluate(async () => { await G.play(2, 1); g.pot.herd.wilt[0] = 0 }); await play(); const H = await pg.evaluate(() => { const R = g.engine.world.group; let leaf = null; R.traverse((o) => { if (/leaf/i.test(o.name)) leaf = o.name }); const p = g.herd.list[0].p; return [leaf, p.toArray().map((v) => +v.toFixed(1))] }); await pg.evaluate(() => { const p = g.herd.list[0].p; G.tp(p.x - 16, p.z + 6, 1, -0.3) }); await sleep(1500); await shot('leaf'); console.log('蚜蟲', JSON.stringify(H))
// 6 蟻巢標籤
await pg.evaluate(() => { g.toTitle(); g.enterNest() }); await sleep(2600); await shot('nest'); const W = await pg.evaluate(async () => { let n = 0; const o = new MutationObserver((l) => (n += l.length)); for (const e of document.querySelectorAll('.nestui .tag')) o.observe(e, { attributes: true }); await new Promise((r) => setTimeout(r, 2000)); return [n, document.querySelectorAll('.nestui .tag').length] }); ck('蟻巢鏡頭停住時標籤不再每格重寫', W[0] <= W[1] * 5, W)
await L.close(); process.exit(out.every(Boolean) ? 0 : 1)
