// 自動駕駛整關實測：node tools/play.mjs [--dpr=1] 名稱=頁面程式 …；每項印結果、步驟時間與錯誤（不畫畫面，只跑模擬）
import { lab } from './lab.mjs'
const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, list = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const L = await lab({ dpr: 1, dir: process.env.DIR ?? 'dist-test' }), { pg } = L; await L.boot()
await pg.evaluate((w, s) => { g.newGame(); g.setQuality('low'); G.ui.hide(); G.manual(true); P.mute(true); g.save.workers = w; g.save.soldiers = s; g.colony.reset(w, s) }, +arg('w', 16), +arg('s', 2))
for (const x of list) { const i = x.indexOf('='), n = x.slice(0, i), js = x.slice(i + 1), t = Date.now(); try { const r = await pg.evaluate(`(async()=>{ P.log.length=0; const r = await (async()=>{ ${js} })(); return { r, log: P.log.slice(-14), mode: g.mode } })()`); console.log(`■ ${n} ${((Date.now() - t) / 1000).toFixed(0)}s ${JSON.stringify(r.r)}\n  ${r.log.join(' | ')} → ${r.mode}`) } catch (e) { console.log(`■ ${n} 失敗`, String(e).slice(0, 700)) } if (arg('shot', '')) { await pg.evaluate(() => { P.mute(false); P.frame() }); await new Promise((r) => setTimeout(r, 500)); await pg.screenshot({ path: `artifacts/tmp/p_${n}.jpg`, type: 'jpeg', quality: 80 }); await pg.evaluate(() => P.mute(true)) } }
if (L.errs.length) console.log('錯誤', [...new Set(L.errs)].slice(0, 6)); await L.close(); process.exit(0)
