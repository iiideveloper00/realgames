// 邊角情況的真觸控測試：斷線、壞圖、演到一半離開、兩根手指、暫停、轉向。node tools/touch3.mjs <dist>
import puppeteer from 'puppeteer-core'
import { readFileSync, existsSync } from 'node:fs'
import { extname, join } from 'node:path'
const dir = process.argv[2] ?? 'dist', only = process.argv[3], M = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.wasm': 'application/wasm', '.json': 'application/json', '.m4a': 'audio/mp4' }, W = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 90000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=user-gesture-required'] }), kill = setTimeout(() => { console.log('逾時'); b.process()?.kill(); process.exit(3) }, 170e3)
let bad = 0; const errs = [], ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? '通過' : '失敗', n, typeof x === 'string' ? x : JSON.stringify(x)) }
/** net(路徑) 回傳 'x'＝斷線、404＝沒有這個檔、Buffer＝換成這個內容 */
const page = async (fin, net = () => 0, wait = '__game.full', resume = null) => {
  const c = await b.createBrowserContext(), p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true }); await p.setRequestInterception(true)
  p.on('request', (r) => { const u = new URL(r.url()); if (/^(data|blob):/.test(u.protocol)) return r.continue(); const f = join(dir, decodeURIComponent(u.pathname)), n = net(u.pathname); if (n === 'x') return r.abort('internetdisconnected'); if (n === 404) return r.respond({ status: 404, body: '' }); r.respond({ status: 200, contentType: M[extname(f)] ?? 'application/octet-stream', body: n || (existsSync(f) ? readFileSync(f) : '') }) })
  await p.evaluateOnNewDocument((n, rs) => { if (n < 0) return; const fin = {}; for (let i = 0; i < n; i++) fin[i] = 2; localStorage.getItem('deep-sea-1') || localStorage.setItem('deep-sea-1', JSON.stringify({ v: 1, done: Math.min(3, n), ...(rs ? { rs } : {}), fin, tut: true, pts: 900, ups: { hull: 2, battery: 1, lamp: 1, thruster: 1 }, seen: { turtle: 2, manta: 1 }, lab: { sonar: 3, scan: 3, film: 3, cam: 3 }, log: {}, days: 2 })) }, fin, resume)
  await p.goto('http://game.local/index.html'); await p.waitForFunction('window.__game&&' + wait, { timeout: 90e3 }); await W(300); return p
}
const G = (p, f, ...a) => p.evaluate(f, ...a), at = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, sel), T = async (p, sel) => { const q = await at(p, sel); if (q) await p.touchscreen.tap(...q) }, till = (p, f, ms = 20e3) => p.waitForFunction(f, { timeout: ms }).then(() => true, () => false)
const cases = {
  斷線: async () => { let off = true; const p = await page(5, (u) => (off && u === '/tex/ice.ktx2' ? 'x' : 0), '__game.ready'); await W(1500); await G(p, () => { __game.sel = 5; __game.dive(5) }); await G(p, () => { __game.pend < 0 || __game.hud.title(() => __game.dive(5), () => {}) }); await G(p, () => __game.dive(5)); await G(p, () => __game.hud.busy(true)); await W(5000); const a = await G(p, () => [__game.mode, document.querySelector('.go')?.textContent, __game.pend]); ok('斷線時按了出發：按鈕寫「連線中」，不是一直轉圈', a[0] !== 'dive' && a[1] === '連線中', a); off = false; ok('連上之後自己出發', await till(p, "__game.mode==='dive'&&__game.mission===5", 9000)) },
  壞檔: async () => { const p = await page(9, (u) => (u === '/tex/chimney.ktx2' ? 404 : u === '/tex/rust.ktx2' ? Buffer.from('not a texture') : 0), '__game.ready'); await G(p, () => __game.dive(2)); ok('貼圖檔不見了：試幾次就照常開始', await till(p, "__game.mode==='dive'&&__game.mission===2", 25e3)); await G(p, () => { __game.pause(false); __game.dock(0) }); ok('其他海域也都準備得完', await till(p, '__game.full', 40e3)) },
  壞盤子: async () => { const p = await page(8, (u) => (/dish_/.test(u) ? Buffer.from('壞掉的圖') : 0)); await G(p, () => { window.__fin = 0; __game.go(8); __game.dv.mend(1, () => { __fin++ }) }); await W(900); await G(p, () => __game.dv.mend(2, () => { __fin++ })); await W(900); const r = await G(p, () => [__fin, __game.dv.pz.on, __game.paused, __game.s.dish.length]); ok('盤子的圖壞了：直接算拼好', r[0] === 2 && !r[1] && !r[2] && r[3] === 2, r); await G(p, () => __game.back()); ok('返回鍵還能用', await G(p, () => __game.paused)) },
  收尾: async () => { const trench = async () => {
      const p = await page(2, undefined, undefined, {m:2,ck:''})
      await G(p, () => __game.begin())
      await p.waitForFunction("__game.mode==='dive' && __game.mission===2")
      return p
    }
    const p = await trench(); await G(p, () => { __game.win() }); await W(1200); const a = await G(p, () => [__game.mode, __game.s.fin[2] ?? 0]); await G(p, () => __game.back()); await till(p, '__game.s.fin[2]>0'); const c = await G(p, () => [__game.mode, __game.s.fin[2] ?? 0, JSON.parse(localStorage.getItem('deep-sea-1')).fin[2] ?? 0]); ok('測試強制收尾後按返回：星星只記在試玩頁', a[0] === 'end' && !a[1] && c[0] === 'done' && c[1] > 0 && c[2] === 0, [a, c])
    const q = await trench(); await G(q, () => { __game.win(); Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) }); ok('強制收尾後切到別的程式：只結算試玩進度', await G(q, () => __game.s.fin[2] > 0 && !JSON.parse(localStorage.getItem('deep-sea-1')).fin[2])) },
  接續: async () => {
    const p = await page(9, undefined, undefined, {m:9,ck:'tow'})
    await T(p, '.title .go')
    await p.waitForFunction("__game.mode==='dive'")
    await p.waitForFunction("JSON.parse(localStorage.getItem('deep-sea-1')).runId")
    const id = await G(p, () => JSON.parse(localStorage.getItem('deep-sea-1')).runId)
    ok('出發寫入新識別碼', !!id)
    await Promise.all([p.waitForNavigation({waitUntil:'domcontentloaded', timeout:40000}), G(p, () => {
      const canvas=document.querySelector('#c'), ext=canvas.getContext('webgl2').getExtension('WEBGL_lose_context')
      if (!ext) throw Error('無法模擬 context loss')
      canvas.addEventListener('webglcontextlost', e => {
        e.preventDefault()
        sessionStorage.setItem('lost','yes')
        setTimeout(()=>ext.restoreContext(),300)
      },{once:true})
      ext.loseContext()
    })])
    await p.waitForFunction("window.__game && __game.ready && __game.mode==='title'",{timeout:40000})
    ok('確實發生 context loss 且重新載入首頁',await G(p,()=>sessionStorage.getItem('lost')==='yes' && performance.getEntriesByType('navigation')[0].type==='reload'))
    await T(p, '.title .go')
    await p.waitForFunction("__game.mode==='dive'",{timeout:30000})
    await p.waitForFunction(prev=>JSON.parse(localStorage.getItem('deep-sea-1')).runId!==prev,{},id)
    const state=await G(p,()=>{
      const g=__game,c=g.dv.c2,t=c.cur.T.P[0],s=g.sub.pos
      return [g.mission,g.s.ck,c.tow,c.cur.ph,g.step,Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z)]
    })
    ok('新一趟從巨影拖行接續', state[0]===9 && state[1]==='tow' && state[2] && state[3]==='tow' && state[4]===1 && state[5]<15,state)
    await T(p,'.tr button:last-child')
    await p.waitForSelector('.ps .hold')
    const finger=await p.touchscreen.touchStart(...await at(p,'.ps .hold'))
    await W(750); await finger.end()
    ok('回到船上就不再接續',await till(p,"__game.mode==='dock' && JSON.parse(localStorage.getItem('deep-sea-1')).rs===null"))
  },
  暫停: async () => { const p = await page(6); await G(p, () => { __game.go(0) }); await till(p, "__game.mode==='dive'&&!__game.fall"); await p.touchscreen.tap(600, 200); await W(600); const run = await G(p, () => __game.snd.c.state); await G(p, () => __game.pause(true)); await W(600); await G(p, () => { window.__n = 0; const r = __game.r, o = r.render.bind(r); r.render = (...a) => { __n++; o(...a) } }); await p.touchscreen.tap(880, 40).catch(() => 0); await G(p, () => __game.pause(true)); await till(p, '__game.still===0', 4000); await G(p, () => { __n = 0 }); await W(700)
    ok('暫停時不再重畫', await G(p, () => __n) === 0, await G(p, () => __n) + ' 次'); const st = await G(p, () => { __game.pause(true); return __game.snd.c.state }); await W(300); const s2 = await G(p, () => __game.snd.c.state); ok('暫停頁點一下，機器聲不會跑出來', run === 'running' && s2 === 'suspended', [run, st, s2])
    const sl = await at(p, '.sls input'); if (sl) { await p.touchscreen.tap(sl[0] + 30, sl[1]); await W(250) } const s3 = await G(p, () => __game.snd.c.state); await W(1900); const s4 = await G(p, () => __game.snd.c.state); ok('拉音量時聽得到，放開後又安靜', s3 === 'running' && s4 === 'suspended', [s3, s4])
    await G(p, () => { __n = 0 }); await p.setViewport({ width: 800, height: 360, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true }); await W(500); ok('暫停時轉向：畫面有跟著重畫', await G(p, () => __n > 0 && __game.r.domElement.width >= 1100), await G(p, () => [__n, __game.r.domElement.width]))
    await T(p, '.go'); await W(500); ok('按繼續：畫面和聲音都回來', await G(p, () => !__game.paused && __game.snd.c.state === 'running')); await G(p, () => __game.chart(true)); await W(300); const c0 = await G(p, () => document.querySelector('.mapv canvas').width); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true }); await W(400); const c1 = await G(p, () => document.querySelector('.mapv canvas').width); ok('海圖開著時轉向：圖跟著重排', c1 !== c0, [c0, c1]) },
  手指: async () => { const p = await page(6); await G(p, () => { __game.s.fin = { 0: 1 }; __game.s.tut = true; __game.go(0) }); await till(p, "__game.mode==='dive'&&!__game.fall"); const L = await at(p, '.lever'), S = await G(p, () => { const r = __game.hud.btn.scan.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }), t = p.touchscreen
    const a = await t.touchStart(L[0], L[1] - 50), c = await t.touchStart(L[0], L[1] + 50); await W(150); const v1 = await G(p, () => __game.inp.lever); await c.end(); await W(100); await a.move(L[0], L[1] + 40); await W(150); const v2 = await G(p, () => __game.inp.lever); await a.end(); await W(100); ok('壓載桿：第二根手指碰到不影響第一根', v1 > .4 && v2 < -.3, [v1, v2].map((x) => +x.toFixed(2)))
    const d = await t.touchStart(L[0], L[1] - 50); await W(100); await G(p, () => { __game.pause(true); __game.pause(false) }); await d.end(); await G(p, () => __game.inp.setLever(0)); const e = await t.touchStart(L[0], L[1] - 50); await W(150); const v3 = await G(p, () => __game.inp.lever); await e.end(); ok('拉著桿子時暫停再繼續：桿子還能用', v3 > .4, +v3.toFixed(2))
    const f = await t.touchStart(S[0] - 6, S[1]), g = await t.touchStart(S[0] + 6, S[1]); await W(120); await g.end(); await W(120); const h1 = await G(p, () => __game.inp.held.has('scan')); await f.end(); await W(120); const h2 = await G(p, () => __game.inp.held.has('scan')); ok('兩根手指按同一顆：最後一根離開才放開', h1 && !h2, [h1, h2]) },
  肋骨: async () => { const p = await page(8); await G(p, () => __game.go(7, 'bone')); await till(p, "__game.mode==='dive'"); await W(600); await G(p, () => { const q = __game.ship.position; __game.tp(q.x + 6, -2, q.z - 4) }); await W(1200); const a = await G(p, () => [__game.mode, __game.step]); ok('沒穿過肋骨就上船：不算過關', a[0] === 'dive', a); await G(p, () => { const U = __game.dv.c2.cur.U, v = U.at(90, __game.sub.pos.clone()); __game.tp(v.x, v.y, v.z) }); await W(900); ok('半路切進上升流：也不算', await G(p, () => !__game.dv.c2.cur.inside)); await G(p, () => { const U = __game.dv.c2.cur.U, v = U.at(14, __game.sub.pos.clone()); __game.tp(v.x, v.y, v.z) }); const i = await till(p, '__game.dv.c2.cur.inside', 15e3); await G(p, () => { const q = __game.ship.position; __game.tp(q.x + 6, -2, q.z - 4) }); await W(900); ok('穿過之後上船：過關', i && await G(p, () => __game.mode === 'done'), [i, await G(p, () => __game.mode)]) },
  座艙: async () => { const p = await page(6); await G(p, () => { window.__up = 0; for (const n of ['texImage2D', 'texSubImage2D']) { const o = WebGL2RenderingContext.prototype[n]; WebGL2RenderingContext.prototype[n] = function (...a) { const s = a.at(-1); if (s?.width && s.getContext) { __up += s.width * s.height * 4 } return o.apply(this, a) } } __game.view = 1; __game.go(1) }); await till(p, "__game.mode==='dive'&&!__game.fall"); await W(1500); const m = async () => { await G(p, () => { __up = 0; window.__f = __game.r.info.render.frame }); await W(4000); return G(p, () => Math.round(__up / Math.max(1, __game.r.info.render.frame - __f) * (__game.post ? 1 : 1) / 1024)) }; const a = await m(); const s = await p.touchscreen.touchStart(170, 300); await s.move(170, 240); const c = await m(); await p.screenshot({ path: 'shots/touch2/cockpit.jpg', type: 'jpeg', quality: 88 }); await s.end(); ok('座艙儀表：每格上傳不到 64 KB', a < 64 && c < 64, `停著 ${a}、開著 ${c} KB`) }
}
const run = Object.entries(cases).filter(([k]) => !only || only.split(',').includes(k)); for (let i = 0; i < run.length; i += 3) await Promise.all(run.slice(i, i + 3).map(([k, f]) => f().catch((e) => { bad++; console.log('失敗', k, e.message.slice(0, 200)) })))
const e = [...new Set(errs)]; ok('沒有沒接住的錯誤', !e.length, e.slice(0, 5).join(' | ')); console.log(bad ? `== ${bad} 項失敗` : '== 全部通過'); clearTimeout(kill); await Promise.race([b.close(), W(3000)]); process.exit(bad ? 1 : 0)
