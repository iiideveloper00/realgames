// 節拍器：各種螢幕都落在 50–66 格、間隔平均；動態解析度：會收斂、不來回跳。
import test from 'node:test'
import assert from 'node:assert/strict'
import { AutoQuality, Pacer } from '../src/quality.ts'
const run = (hz: number, sec = 6, jit = 0.6, fps = 60) => { const p = new Pacer(); p.fps = fps; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, at: number[] = []; for (let i = 0; i < hz * sec; i++) { const t = (i * 1000) / hz + (r() - 0.5) * jit; if (p.tick(t)) at.push(t) } const d = at.slice(20).map((v, i, a) => (i ? v - a[i - 1] : 0)).slice(1); return { fps: (1000 * d.length) / d.reduce((a, b) => a + b, 0), max: Math.max(...d) } }
for (const hz of [59.94, 60, 60.6, 90, 100, 120, 144, 165, 240, 850]) test(`${hz} Hz 螢幕畫 50–66 格`, () => { const q = run(hz); assert.ok(q.fps >= 50 && q.fps <= 66, JSON.stringify(q)); assert.ok(q.max < 24.5, '最長間隔 ' + q.max) })
test('60 Hz 一格都不能少', () => { for (const hz of [59.94, 60, 60.3, 60.6]) { const q = run(hz, 20, 1.6); assert.ok(q.max < 20, hz + ' ' + q.max) } })
test('省電 30 格', () => { for (const hz of [60, 90, 120]) { const q = run(hz, 6, 0.6, 30); assert.ok(q.fps > 28 && q.fps < 33, hz + ' ' + JSON.stringify(q)) } })
/** 假手機：畫一格要 a+b×解析度²毫秒，等垂直同步 */
function phone(cost: (q: AutoQuality, t: number) => number, sec: number) { const L: [number, number, number, number][] = [], q: AutoQuality = new AutoQuality(1, true, () => L.push([t, q.scale, q.tier, q.half ? 30 : 60])); let t = 0; const V = 1 / 60; let late = 0, n = 0; while (t < sec) { const c = cost(q, t) / 1000, k = Math.max(q.fps === 30 ? 2 : 1, Math.ceil(c / V - 0.02)); t += k * V; q.frame(k * V, 5); if (t > sec * 0.5) { n++; if (k > (q.fps === 30 ? 2 : 1)) late++ } } return { q, L, late: late / n } }
test('夠快的手機維持全解析度', () => { const r = phone(() => 12, 60); assert.equal(r.L.length, 0) })
test('差一點的手機降解析度後穩定', () => { const r = phone((q) => 4 + 16 * q.res ** 2, 240); assert.ok(r.q.scale < 0.95 && r.q.scale > 0.7, String(r.q.scale)); assert.equal(r.q.half, false); assert.ok(r.late < 0.01, '掉格 ' + r.late); assert.ok(r.L.filter((x) => x[0] > 120).length < 8, JSON.stringify(r.L.filter((x) => x[0] > 120))) })
test('很慢的手機最後鎖 30，不在中間晃', () => { const r = phone((q) => 14 + 12 * q.res ** 2, 240); assert.equal(r.q.half, true); assert.ok(r.late < 0.02); assert.ok(r.L.filter((x) => x[0] > 60).length < 12, String(r.L.length)) })
test('愈玩愈熱：慢慢往下調，不會一直掉格', () => { const r = phone((q, t) => (3 + 11 * q.res ** 2) * (1 + Math.min(0.6, t / 600)), 900); assert.ok(r.late < 0.02, String(r.late)); assert.ok(r.q.scale < 0.95 || r.q.half) })
test('被別的程式搶過一陣子：換關時升回來；真的太慢就不再一直試', () => {
  const q = new AutoQuality(1, true, () => {}), V = 1 / 60, go = (sec: number, bad: (q: AutoQuality) => boolean) => { for (let t = 0; t < sec; ) { const k = bad(q) ? 3 : q.fps === 30 ? 2 : 1; t += k * V; q.frame(k * V, 15) } }
  go(20, () => true); assert.equal(q.tier, 0); q.relax(); assert.equal(q.tier, 0, '剛掉下來不升'); go(60, () => false); q.relax(); go(60, () => false); q.relax(); assert.equal(q.tier, 1); assert.equal(q.half, false)
  const r = new AutoQuality(1, true, () => {}); let up = 0; r.onChange = () => { if (r.tier === 1 && was === 0) up++; was = r.tier }; let was = 1; for (let i = 0; i < 40; i++) { for (let t = 0; t < 45; ) { const k = r.tier === 1 ? 3 : 1; t += k * V; r.frame(k * V, 5) } r.relax() } assert.ok(up <= 6, '試了 ' + up + ' 次') })
