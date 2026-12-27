// 內建顯示晶片上，把一格畫面拆開量：每一種東西關掉後省多少毫秒。
//   python -X utf8 tools/igpu.py tools/gpu.mjs [dist 夾] [場景,場景…] [輸出名] [畫質檔]
import { chromium } from 'playwright-core'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process'
const root = path.resolve(process.argv[2] || 'dist'), want = (process.argv[3] || 'open,den,musk').split(','), name = process.argv[4] || 'gpu', tier = process.argv[5] || 'mid', quick = process.env.QUICK
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.bin': 'application/octet-stream', '.wasm': 'application/wasm' }
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)) }).listen(0)
const luid = execSync(`powershell -NoProfile -Command "(Get-ChildItem HKLM:/SOFTWARE/Microsoft/DirectX | Get-ItemProperty | ? { $_.Description -like 'Intel*' } | Sort LastSeen -Desc | Select -First 1).AdapterLuid"`).toString().trim()
const br = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--use-adapter-luid=0,' + luid, '--autoplay-policy=no-user-gesture-required', '--disable-frame-rate-limit', '--disable-gpu-vsync'] })
const pg = await (await br.newContext({ viewport: { width: 915, height: 412 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true })).newPage(); pg.on('pageerror', (e) => console.log('頁面錯誤', e.message)); pg.on('console', (m) => { if (m.type() === 'error') console.log(m.text().slice(0, 300)) })
await pg.addInitScript((t) => localStorage.setItem('wolf-winter.v2', JSON.stringify({ v: 2, tier: t })), tier); await pg.goto(`http://localhost:${srv.address().port}/?uncap=1`); await pg.waitForFunction('window.__game && __game.g.state === "title"', null, { timeout: 90000 }); await pg.waitForTimeout(1500)
console.log(await pg.evaluate(`(()=>{const gl=__game.g.stage.r.getContext(),d=gl.getExtension('WEBGL_debug_renderer_info');return gl.getParameter(d.UNMASKED_RENDERER_WEBGL)+' '+gl.drawingBufferWidth+'x'+gl.drawingBufferHeight+' '+__game.g.stage.tier})()`))
await pg.evaluate(() => {
  const G = window.__game, g = G.g, st = g.stage, gl = st.r.getContext(), px = new Uint8Array(4)
  /** 停住遊戲、連畫 n 格，等晶片全做完再看時間 */
  window.__ms = (n = 24, k = 3) => { const a = []; for (let q = 0; q < k; q++) { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const t = performance.now(); for (let i = 0; i < n; i++) { st.scene.children.forEach((o) => { if (o.onProbe) o.onProbe() }); st.r.info.reset(); st.sky.update(0, g.player.pos); st.r.render(st.scene, st.cam) } gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push((performance.now() - t) / n) } return Math.min(...a) }
  window.__parts = () => { const kids = st.scene.children.filter((o) => o.visible && !o.isLight); const nm = (o) => { if (o === st.terrain.mesh) return '雪地'; if (o === st.terrain.mountains) return '遠山'; if (o === st.sky.mesh) return '天空'; if (o === st.snow.mesh) return '飄雪'; if (o === st.puffs.mesh) return '煙霧'; if (st.forest.near.includes(o)) return '近樹'; if (st.forest.mid.includes(o)) return '中樹'; if (st.forest.far.includes(o)) return '遠樹'; if (st.forest.rockM.includes(o)) return '石頭'; if (o === st.forest.grass) return '草'; if (g.all().some((c) => c.a.group === o)) return '動物'; return '其他' }; const M = new Map(); for (const o of kids) { const k = nm(o); (M.get(k) || M.set(k, []).get(k)).push(o) } return M }
})
const SC = {
  open: async () => { await pg.evaluate('__game.g.begin(0,0,false)'); await pg.waitForTimeout(6500); await pg.evaluate('(()=>{const g=__game.g; g.cineSkip=true})()'); await pg.waitForTimeout(2500) },
  den: async () => { await pg.evaluate('(async()=>{const G=__game;G.S.den=true;G.S.m=4;await G.g.enterDen()})()'); await pg.waitForTimeout(2500) },
  musk: async () => { await pg.evaluate('(async()=>{const G=__game;G.S.den=true;G.S.m=4;await G.g.enterDen();await new Promise(r=>setTimeout(r,800));G.g.den.story();await new Promise(r=>setTimeout(r,2500))})()'); await pg.waitForTimeout(6500); await pg.evaluate('(()=>{const g=__game.g; g.cineSkip=true})()'); await pg.waitForTimeout(2500) },
  hunt: async () => { await pg.evaluate('__game.until(1,0,"drive",3.5)'); await pg.waitForTimeout(1200) },
  bear: async () => { await pg.evaluate('__game.until(3,0,"fight",9)'); await pg.waitForTimeout(1200) },
}
const all = {}
for (const s of want) {
  await SC[s](); await pg.screenshot({ path: `.phone/${name}_${s}.png` })
  const r = await pg.evaluate(async (quick) => {
    const g = window.__game.g, st = g.stage; g.hidden = true; await new Promise((r) => setTimeout(r, 120)); const o = {}, full = window.__ms(40, 4); o['全部'] = +full.toFixed(2); st.r.info.reset(); st.r.render(st.scene, st.cam); o['繪製'] = st.r.info.render.calls; o['三角萬'] = +(st.r.info.render.triangles / 1e4).toFixed(1); if (quick) { g.hidden = false; g.last = 0; return o }
    const M = window.__parts(); for (const [k, L] of M) { for (const m of L) m.visible = false; o['無' + k] = +(full - window.__ms()).toFixed(2); for (const m of L) m.visible = true }
    const sun = st.sky.sun; sun.castShadow = false; const ns = window.__ms(); st.r.render(st.scene, st.cam); o['不收影子也不畫影子'] = +(full - ns).toFixed(2); sun.castShadow = true; st.r.render(st.scene, st.cam)
    st.r.shadowMap.autoUpdate = false; o['影子不重畫'] = +(full - window.__ms()).toFixed(2); st.r.shadowMap.autoUpdate = true
    const env = st.scene.environment; st.scene.environment = null; st.r.render(st.scene, st.cam); o['無環境光貼圖'] = +(full - window.__ms()).toFixed(2); st.scene.environment = env; st.r.render(st.scene, st.cam)
    for (const o2 of st.scene.children) { if (!o2.isLight) { o2.userData.v = o2.visible; o2.visible = false } } o['空場景'] = +window.__ms().toFixed(2)
    for (const [k, L] of M) { for (const m of L) m.visible = true; o['只有' + k] = +window.__ms().toFixed(2); for (const m of L) m.visible = false }
    for (const o2 of st.scene.children) if (!o2.isLight) o2.visible = o2.userData.v; g.hidden = false; g.last = 0; return o
  }, quick); all[s] = r; console.log('==', s, JSON.stringify(r, null, quick ? 0 : 1).replace(/\n\s*/g, ' '))
}
fs.writeFileSync(`.phone/${name}.json`, JSON.stringify(all, null, 1)); await br.close(); srv.close()
