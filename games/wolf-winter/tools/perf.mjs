// 只量第一階段就有的場景：OLD=1；換一份建置：DIST=路徑；每景秒數：SEC=3
// 負載量測（正式版）：node tools/perf.mjs load|slow|long [low,mid,high] [輸出.json]
import { lab } from './lib.mjs'; import fs from 'node:fs'
const mode = process.argv[2] || 'load', tiers = (process.argv[3] || 'high,mid,low').split(','), out = process.argv[4]
const only = process.env.ONLY; const SC = [['標題', null], ['一・找回同伴', [0, 2, 'rivals', 3]], ['二・追鹿', [1, 0, 'drive', 3.5]], ['二・圍困', [1, 0, 'bay', .3]], ['二・圍食', [1, 0, 'feast', 0]], ['三・冰河', [2, 1, 'ice', 9]], ['三・極光', [2, 1, 'home', 0]], ['四・對峙灰熊', [3, 0, 'fight', 9]], ['四・擠著取暖', [3, 1, 'wait', 10]]]
const EXTRA = !process.env.OLD && fs.existsSync('tools/perf-extra.json') ? JSON.parse(fs.readFileSync('tools/perf-extra.json', 'utf8')) : []
if (only) for (const l of [SC, EXTRA]) for (let i = l.length; i--;) if (!l[i][0].includes(only)) l.splice(i, 1)
/** 頁內取樣：每幀記錄負載與 CPU 時間；毛皮覆蓋＝各動物投影面積×殼層數（以螢幕面積為 1） */
const SAMPLE = `async (sec) => { const g = __game.g, V = g.player.pos.constructor, r = { calls: 0, tris: 0, fur: 0, n: 0, cpu: [], gap: [] }; const f0 = g.frame.bind(g); const own = Object.prototype.hasOwnProperty.call(g, 'frame'); let last = 0
  g.frame = (t) => { const a = performance.now(); f0(t); r.cpu.push(performance.now() - a); if (last) r.gap.push(a - last); last = a; const i = g.stage.r.info.render; r.calls = Math.max(r.calls, i.calls); r.tris = Math.max(r.tris, i.triangles); let f = 0; const c = g.stage.cam, H = 2 * Math.tan(c.fov * Math.PI / 360); for (const q of g.all()) { if (q.gone || !q.a.visible) continue; const m = q.a.lods.find((l) => l.visible); if (!m) continue; const n = m.geometry.instanceCount || 1, h = q.a.sp.height * q.rig.scale, d = Math.max(.6, q.pos.distanceTo(c.position)); const hh = Math.min(1.3, h / (d * H)), ww = Math.min(1, h * 1.5 / (d * H * c.aspect)); f += Math.min(1, hh) * ww * .62 * n } r.fur = Math.max(r.fur, f); r.n++ }
  await new Promise((k) => setTimeout(k, sec * 1000)); if (own) g.frame = f0; else delete g.frame
  const p = (a, q) => { a = a.slice().sort((x, y) => x - y); return a.length ? +a[Math.min(a.length - 1, Math.floor(a.length * q))].toFixed(1) : 0 }; const s = g.stats(); return { calls: r.calls, tris: +(r.tris / 1e4).toFixed(1), fur: +r.fur.toFixed(1), tex: s.texMB, cpu50: p(r.cpu, .5), cpu95: p(r.cpu, .95), cpuMax: p(r.cpu, 1), fps: r.gap.length ? +(1000 / (r.gap.reduce((x, y) => x + y, 0) / r.gap.length)).toFixed(0) : 0, gapMax: p(r.gap, 1), tier: s.tier, step: (g.mission || {}).step, prog: s.programs } }`
const GO = (a) => a[0] === 'den' ? __game.den(a[1]) : a[0] === 'trip' ? __game.untilTrip(...a.slice(1)) : __game.until(...a)
const L = await lab(); const res = {}
if (mode === 'load' || mode === 'slow') await L.pool(mode === 'slow' ? 1 : 3, tiers.map((tier) => async () => {
  const pg = await L.open({ tier }); const cdp = await pg.context().newCDPSession(pg); const rows = (res[tier] = {})
  for (const [name, a] of [...SC, ...EXTRA]) { if (a) { await pg.evaluate(GO, a); await pg.evaluate('__game.g.onDebug && 0') }
    await pg.waitForTimeout(500); if (mode === 'slow') await cdp.send('Emulation.setCPUThrottlingRate', { rate: 5 }); rows[name] = await pg.evaluate(`(${SAMPLE})(${+process.env.SEC || (mode === 'slow' ? 4 : 2.5)})`); if (mode === 'slow') await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }) }
  await pg.context().close() }))
else if (mode === 'long') { // 反覆進出各章，看記憶體與 GPU 資源是否一直長大
  const pg = await L.open({ tier: tiers[0] }); const cdp = await pg.context().newCDPSession(pg); await cdp.send('HeapProfiler.enable'); const rows = []; const rounds = +(process.argv[5] || 6); const list = SC.slice(1).concat(EXTRA)
  for (let k = 0; k < rounds; k++) { for (const [, a] of list) { await pg.evaluate(GO, a); await pg.waitForTimeout(250) } await cdp.send('HeapProfiler.collectGarbage'); rows.push(await pg.evaluate(`(() => { const s = __game.stats(); return { heap: +(performance.memory.usedJSHeapSize / 1048576).toFixed(1), geos: s.geos, tex: s.textures, prog: s.programs, nodes: document.getElementsByTagName('*').length, scene: (() => { let n = 0; __game.g.stage.scene.traverse(() => n++); return n })() } })()`)) }
  res.long = rows }
if (mode !== 'long') for (const t of tiers) { console.log(`\n[${t}]  呼叫 三角(萬) 毛皮層(螢幕倍) 貼圖MB CPU中/95/最大ms fps 最長間隔ms`); for (const [n, r] of Object.entries(res[t] || {})) console.log(n.padEnd(8, '　'), r.calls, r.tris, r.fur, r.tex, `${r.cpu50}/${r.cpu95}/${r.cpuMax}`, r.fps, r.gapMax, r.step || '', r.prog) } else console.table(res.long)
if (out) fs.writeFileSync(out, JSON.stringify(res, null, 1)); await L.done()
