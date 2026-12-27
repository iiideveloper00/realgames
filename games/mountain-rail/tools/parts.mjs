// 每格畫了什麼：node tools/parts.mjs <dist 夾> <輸出夾> [只跑這些場景,逗號隔開]
// 手機畫面大小，把火車放到固定地點，拍一張照、列出每一類東西的繪製次數與三角形（含陰影）。改前改後用同一套地點對照
import puppeteer from 'puppeteer-core'
import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { mkdirSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'
const dir = process.argv[2] ?? 'dist', out = process.argv[3] ?? 'shots/parts', only = process.argv[4]?.split(','); mkdirSync(out, { recursive: true })
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.m4a': 'audio/mp4', '.wasm': 'application/wasm', '.ktx2': 'application/octet-stream', '.json': 'application/json' }
const srv = http.createServer(async (q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; try { const b = await readFile(join(dir, u)); r.writeHead(200, { 'content-type': T[extname(u)] ?? 'application/octet-stream' }); r.end(b) } catch { r.writeHead(404); r.end() } }); await new Promise(f => srv.listen(0, f))
const go = (i, until, step = 0) => `G.go(${i},${step});G.run(700,${JSON.stringify(until)})`, job = (id, mood, look, until) => `G.job('${id}','${mood}',0,'${look}');G.run(700,${JSON.stringify(until)})`
const S = {
  a_start: go(0, 'g.T>1.5'), b_cow: go(0, 'g.sim.s>236'), c_bend: go(0, 'g.sim.s>470'), d_town: go(0, 'g.sim.s>760'), e_flat: go(0, 'g.sim.s>1120'),
  f_fog: go(1, 'g.sim.s>1720'), g_loop: go(1, 'g.sim.s>2790'), h_storm: go(2, 'g.T>1.5'), i_tres: go(2, 'g.i>=2&&g.sim.s>1760'), j_dusk: go(3, 'g.sim.s>330'),
  k_snow: job('climb', '', 'snow', 'g.sim.s>2050'), l_sakura: job('flat', '', 'sakura', 'g.sim.s>640'), m_night: job('night', '', '', 'g.sim.s>2900'), n_peak: job('peak', '', '', 'g.sim.s>2600'),
}
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 120000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] })
const p = await b.newPage(); await p.setViewport({ width: 915, height: 412, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, isLandscape: true }); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (['error', 'warn', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 300)) })
await p.goto(`http://localhost:${srv.address().port}/?uncap=1`); await p.waitForFunction('window.__game?.hotMs', { timeout: 60000 }).catch(e => { console.log('開不起來', errs.slice(0, 8)); process.exit(1) })
await p.evaluate(() => {
  const G = __game, w = G.w, g = G.g; g.auto = true; g.save.stars = { m1: 3, m2: 3, m3: 3, m4: 3 }; g.save.seen = ['cord', 'reg', 'brk', 'coal', 'water', 'sand', 'rev', 'hand']; w.auto = false; const kind = o => {
    if (o === w.ter.mesh || o.parent === w.ter.group) return '地形'; let i = w.veg.near.indexOf(o); if (i >= 0 || w.veg.shade?.includes(o)) return '近樹'; if (o === w.veg.imp) return '遠樹'; if (w.veg.under.includes(o)) return '草叢'
    for (let q = o; q; q = q.parent) { if (q === w.veg.group) return '植物其他'; if (q === w.tr.group) return '軌道站房/' + (o.isInstancedMesh ? '枕木' : o.name || '?'); if (q === w.town?.group) return '小鎮/' + o.name; if (q === w.train.g) return '我的車'; if (q === w.opp.g) return '會車'; if (q === w.puffs.mesh) return '煙' } if (o.isSkinnedMesh) return '人和動物/' + (o.name || '?'); return '其他/' + (o.name || o.material?.type || o.type)
  }
  const R = w.gl, f = R.renderBufferDirect; window.__P = null; R.renderBufferDirect = function (cam, scene, geo, mat, o, grp) { const P = window.__P; if (P) { const n0 = R.info.render.triangles, c0 = R.info.render.calls; f.call(R, cam, scene, geo, mat, o, grp); const k = (scene === null ? '影:' : '') + kind(o), q = P[k] ??= [0, 0]; q[0] += R.info.render.calls - c0; q[1] += R.info.render.triangles - n0 } else f.call(R, cam, scene, geo, mat, o, grp) }
})
const res = {}; for (const [n, js] of Object.entries(S)) {
  if (only && !only.includes(n)) continue
  const r = await p.evaluate(js => { const G = __game, g = G.g, w = G.w; new Function('G', js)(G); g.fast = true; for (let i = 0; i < 60; i++) { g.tick(1 / 60) } g.fast = false; return [g.st, Math.round(g.sim.s)] }, js); await new Promise(q => setTimeout(q, 700))
  const q = await p.evaluate(() => { const G = __game, g = G.g, w = G.w; g.fast = true; const L = []; for (let i = 0; i < 4; i++) { window.__P = {}; w.render(1 / 60); L.push(window.__P); window.__P = null } const s = L.map(P => Object.values(P).reduce((a, q) => [a[0] + q[0], a[1] + q[1]], [0, 0])); return { P: L[s.reduce((a, q, i) => q[1] > s[a][1] ? i : a, 0)], s } })
  await p.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 86 }); await p.evaluate(() => { __game.g.fast = false }); res[n] = q
  console.log(`\n== ${n} ${r} 四格：${q.s.map(x => x[0] + '次/' + (x[1] / 1e4).toFixed(1) + '萬').join(' ')}`); const g = {}; for (const [k, v] of Object.entries(q.P)) { const a = k.split('/')[0]; (g[a] ??= [0, 0, []]); g[a][0] += v[0]; g[a][1] += v[1]; if (k.includes('/')) g[a][2].push(k.split('/')[1] + v[0] + '·' + (v[1] / 1e3).toFixed(1) + 'k') } for (const [k, v] of Object.entries(g).sort((a, b) => b[1][1] - a[1][1])) console.log('  ', k, v[0], (v[1] / 1e4).toFixed(2) + '萬', v[2].join(' '))
}
writeFileSync(`${out}/parts.json`, JSON.stringify(res)); console.log('錯誤', [...new Set(errs)].slice(0, 6).join('\n') || '無'); await b.close(); srv.close()
