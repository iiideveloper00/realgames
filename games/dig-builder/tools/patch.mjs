// 局部更新的地面網格要和整塊重算相同：真的挖一陣子、再一次大面積變動，等補完後逐塊比。node tools/patch.mjs（DIST=）
import { open } from './lib.mjs'; const g = await open({ w: 640, h: 360 }); let bad = 0;
const r = await g.p.evaluate(async () => {
  const A = __game, G = A.game; await A.goto(1); A.manual(true); const T = A.ter, s = T.soil, out = []; let part = 0, rows = 0; const real = T.buildChunk.bind(T); T.buildChunk = (c, k, R) => { if (R) { part++; rows = Math.max(rows, R[k * 4 + 3] - R[k * 4 + 1] + 1); } real(c, k, R); };
  const same = name => { let left = 0; for (; left < 400; left++) { T.update(1 / 60, G.cam.position, 50); if (!s.chunkDirty.some(v => v) && T.pend.every((v, i) => (i & 3) !== 3 || v < T.pend[i - 2])) break; } let y = 0, n = 0; T.chunks.forEach((c, k) => { const a = c.f.slice(), b = c.h.slice(); real(c, k, null); for (let v = 0; v < 65 * 65; v++) { y = Math.max(y, Math.abs(a[v * 7 + 1] - c.f[v * 7 + 1])); for (let e = 6; e < 9; e++) n = Math.max(n, Math.abs(b[v * 14 + e] - c.h[v * 14 + e]) / 32767); } }); out.push({ name, 補完格數: left, 高度差公尺: +y.toFixed(4), 法線差: +n.toFixed(4) }); };
  G.auto = (_, dt) => G.coach.drive(G.bot); for (let i = 0; i < 90; i++) { A.step(12, 1 / 30); if (i % 10 === 0) await new Promise(r => setTimeout(r)); } G.auto = null; same('挖一陣子');
  const h = s.h.slice(); for (let u = 1; u <= 10; u++) { T.morph(k => h[k] + Math.sin(k * .01) * .05 * u); T.update(1 / 60, G.cam.position, 50); } same('整片慢慢變'); s.touch(100, 90, 180, 170); same('一次大塊'); return { out, part, rows };
});
for (const q of r.out) { const ok = q.高度差公尺 < (q.name === '挖一陣子' ? .03 /* 一次不到 1.6 毫米的滑動不重畫，會累積一點 */ : .001) && q.法線差 < .06 && q.補完格數 < 200; if (!ok) bad++; console.log(ok ? 'PASS' : 'FAIL', '局部更新和整塊重算相同', JSON.stringify(q)); } console.log(r.part > 20 ? 'PASS' : 'FAIL', '有走到局部更新', r.part, '次，一次最多', r.rows, '列');
console.log([...new Set(g.errs)].slice(0, 4).join('\n') || '沒有錯誤'); await g.close(); process.exitCode = bad ? 1 : 0;
