// 換關不漏：連續換 10 關、來回兩輪＋兩場狩獵＋回首頁，貼圖、幾何、著色器、場景物件數要回到同一水準。node tools/leak.mjs <網址>
import puppeteer from 'puppeteer-core'
const URL_ = process.argv[2] ?? 'http://localhost:5315/', nap = (t) => new Promise((r) => setTimeout(r, t))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--js-flags=--expose-gc'] }), p = await b.newPage(); await p.setViewport({ width: 844, height: 390, isMobile: true, hasTouch: true })
const err = []; p.on('pageerror', (e) => err.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') err.push(m.text()) })
await p.goto(URL_ + '?q=mid&manual=1', { waitUntil: 'domcontentloaded' }); await p.waitForFunction('window.__game?.ready', { timeout: 60000 })
const see = () => p.evaluate(() => { const g = __game.g; let n = 0; g.scene.traverse(() => n++); globalThis.gc?.(); return { 貼圖: g.r.info.memory.textures, 幾何: g.r.info.memory.geometries, 著色器: g.r.info.programs.length, 物件: n, JS記憶體MB: Math.round(performance.memory.usedJSHeapSize / 1048576) } })
const play = (s) => p.evaluate(async (s) => { for (let i = 0; i < 100 && document.body.classList.contains('busy'); i++) await new Promise((r) => setTimeout(r, 50)); await __game.run(s, 1 / 30) }, s)
const R = []; const N = await p.evaluate('__game.cps ?? 10')
for (let k = 0; k < 3; k++) { for (let c = 0; c < N; c++) { const t = await p.evaluate(async (c) => { const t = performance.now(); __game.jump(c); for (let i = 0; i < 200; i++) { await new Promise((r) => setTimeout(r, 10)); if (__game.g.playing && !document.body.classList.contains('busy')) break } return Math.round(performance.now() - t) }, c); await play(5); if (k === 1) console.log(`換到第 ${c} 關 ${t} ms`) } await p.evaluate(() => __game.home()); await nap(400); await play(1); const s = await see(); R.push(s); console.log(`第 ${k + 1} 輪（換 ${N} 關後回首頁）`, JSON.stringify(s)) }
const [, a, c] = R, same = ['貼圖', '幾何', '著色器', '物件'].every((k) => Math.abs(a[k] - c[k]) <= 2); console.log(same ? '通過' : '沒過', '第 2、3 輪同一水準'); // 每格配置多少記憶體：不回收、連跑 60 秒遊戲時間
await p.evaluate(() => __game.jump(6)); await play(3); const al = await p.evaluate(async () => { globalThis.gc?.(); const m = performance.memory.usedJSHeapSize; await __game.run(60, 1 / 60); return (performance.memory.usedJSHeapSize - m) / 1024 }); console.log(`第 6 關連跑 60 秒（3600 格），記憶體變化 ${(al / 1024).toFixed(1)} MB，平均每格 ${(al / 3600).toFixed(2)} KB`)
console.log('錯誤', err.length, err.slice(0, 3)); await b.close()
