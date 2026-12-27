// 節奏器單獨測（不開瀏覽器）：假的螢幕更新率與格時間，看實際畫幾格、間隔平不平均、會不會來回跳
import { rolldown } from 'rolldown'
import { pathToFileURL } from 'node:url'
import { existsSync, mkdirSync } from 'node:fs'
globalThis.location = { search: '' }; let q = null; globalThis.requestAnimationFrame = (f) => ((q = f), 1); globalThis.cancelAnimationFrame = () => {}
const R = process.env.TREE ? process.env.TREE + '/src' : existsSync('.tmp/wip/src') ? '.tmp/wip/src' : 'src'; mkdirSync('.tmp/u', { recursive: true })
const b = await rolldown({ input: `./${R}/core/pace.ts` }); await b.write({ file: '.tmp/u/pace.mjs', format: 'esm' }); await b.close()
const { Pace } = await import(pathToFileURL('.tmp/u/pace.mjs').href + '?' + Date.now()); let bad = 0; const ok = (c, m) => { if (!c) bad++; console.log(c ? '通過' : '沒過', m) }
/** hz 螢幕更新率、cost(p) 這一格要多少毫秒、sec 跑幾秒 */
function run(hz, cost, sec, jit = 0, p = new Pace(), busy = () => 5) {
  const vs = 1000 / hz; let t = 1000, free = 0, k = 0; const out = [], log = []; let last = -1; const draw = (ts) => { out.push(ts); const c = cost(p, ts / 1000); free = ts + c; if (p.watch(busy(p, ts / 1000))) log.push([+((ts - 1000) / 1000).toFixed(1), +p.scale.toFixed(2), p.cut, p.fps]); p.timer.requestAnimationFrame(draw) }
  p.timer.requestAnimationFrame(draw); while (t < 1000 + sec * 1000) { k++; t = 1000 + k * vs; if (t < free) continue; const f = q; q = null; f?.(t + (Math.random() - 0.5) * jit) }
  const g = out.slice(1).map((x, i) => x - out[i]).slice(60); g.sort((a, b) => a - b); const tail = out.filter((x) => x > 1000 + (sec - 10) * 1000).length / 10; return { tail, fps: out.length / sec, min: g[0], max: g.at(-1), p5: g[(g.length * 0.05) | 0], p95: g[(g.length * 0.95) | 0], log, p }
}
for (const hz of [59.94, 60, 61, 72, 75, 90, 119.88, 120, 144, 165, 240, 500]) { const r = run(hz, () => 4, 20, 0.3); ok(r.fps > 54 && r.fps < 63 && r.p95 < (hz > 70 && hz < 80 ? 29 : 25), `螢幕 ${hz} Hz → 畫 ${r.fps.toFixed(1)} 格，間隔 ${r.p5.toFixed(1)}–${r.p95.toFixed(1)} 毫秒`) }
{ const p = new Pace(); p.eco = true; p.fps = 30; const r = run(120, () => 4, 20, 0.3, p); ok(Math.abs(r.fps - 30) < 1, `省電 120 Hz → ${r.fps.toFixed(1)} 格`) }
{ const r = run(60, () => 6, 300, 0.4); ok(!r.log.length, `一直很順：設定 5 分鐘不動（動了 ${r.log.length} 次）`) }
// 顯示晶片時間跟像素數走：20 毫秒要降到約 0.85 才進得了 16.7
{ const r = run(60, (p) => 4 + 16 * p.scale ** 2, 300, 0.4), late = r.log.filter((x) => x[0] > 60).length; ok(r.p.fps === 60 && r.p.scale < 0.95 && late <= 14, `稍微太重：停在 ${r.p.scale.toFixed(2)} 倍、${r.p.fps} 格；開頭 ${JSON.stringify(r.log.slice(0, 4))}，1 分鐘後又動 ${late} 次`) }
{ const r = run(60, () => 27, 200, 0.4, new Pace(), () => 22); ok(r.p.fps === 30 && r.tail > 28, `程式太慢（22 毫秒）：鎖 ${r.p.fps} 格，最後實畫 ${r.tail} 格，用了 ${r.log[r.log.length - 1]?.[0]} 秒，${JSON.stringify(r.log)}`) }
{ const r = run(60, (p, s) => (4 + 9 * p.scale ** 2) * (s < 180 ? 1 : 1.75), 700, 0.4), a = r.log.filter((x) => x[0] > 260).length; ok(a <= 12 && r.tail > r.p.fps * 0.93, `玩 3 分鐘後變燙（慢 1.75 倍）：停在 ${r.p.scale.toFixed(2)} 倍、實畫 ${r.tail} 格，穩定後 7 分鐘只動 ${a} 次`) }
{ const r = run(60, (p, s) => (s > 20 && s < 24 ? 26 : 6), 200, 0.4); ok(r.p.scale > 0.97 && r.p.fps === 60, `只卡 4 秒：之後回到 ${r.p.scale.toFixed(2)} 倍（${r.log.length} 次）`) }
console.log(bad ? `== ${bad} 項沒過` : '== 全部通過'); process.exit(bad ? 1 : 0)
