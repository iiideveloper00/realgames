// 著色器有沒有全部先編好：真的按開工進場，再把場上每個東西（藏著的、還沒有實例的）逼出來畫一次，數多編了幾支。node tools/allshader.mjs [關卡,關卡]（DIST=）
import { open, wait } from './lib.mjs'; const L = (process.argv[2] ?? '1').split(',').map(Number); let bad = 0;
const hook = () => { const G = WebGL2RenderingContext.prototype, o = G.linkProgram; window.__n = 0; G.linkProgram = function (p) { window.__n++; return o.call(this, p); }; };
const seed = JSON.stringify({ v: 1, done: Math.max(0, Math.min(...L) - 1), stars: Array(24).fill(3), money: 500000, seen: [], q: 'auto' });
const g = await open({ w: 915, h: 412, dpr: 1.5, pre: async p => { await p.evaluateOnNewDocument(hook); await p.evaluateOnNewDocument(s => localStorage.setItem('dig-builder-1', s), seed); } }), S = (f, ...a) => g.p.evaluate(f, ...a);
await wait(1500); const r = await S(() => { const b = document.querySelector('.go').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); await g.p.touchscreen.tap(...r); for (let i = 0; i < 60 && await S(() => !['play', 'free'].includes(__game.game.state)); i++) await wait(200); await wait(1200);
for (const m of L) {
  if (await S(() => __game.game.mission) !== m) { await S(m => __game.goto(m), m); await wait(1200); }
  const q = await S(async () => { const A = __game, sc = A.scene, out = []; A.manual(true); const n0 = __n; for (const m of [...sc.meshes]) { if (!m.getTotalVertices?.() || !m.material) continue; const off = []; for (let q = m; q; q = q.parent) if (!q.isEnabled(false)) { q.setEnabled(true); off.push(q); } const none = !!m._thinInstanceDataStorage?.matrixData && !m.thinInstanceCount, a = m.alwaysSelectAsActiveMesh; if (!off.length && !none) continue; if (none) { m._markSubMeshesAsAttributesDirty(); m.thinInstanceCount = 1; } m.alwaysSelectAsActiveMesh = true; const b = __n; sc.render(); if (__n > b) out.push(m.name + '/' + m.material.name + ' +' + (__n - b)); m.alwaysSelectAsActiveMesh = a; if (none) m.thinInstanceCount = 0; for (const q of off) q.setEnabled(false); } const r = { n0, more: __n - n0, out }; A.manual(false); return r; });
  // 跑不動時會自己降一檔：降檔、降解析度也不能現編
  const t = await S(async () => { const A = __game, was = A.tier, n = __n, o = []; for (const k of ['mid', 'low', 'high', was]) { const b = __n; A.apply(k); for (let i = 0; i < 12; i++) await new Promise(r => requestAnimationFrame(r)); if (__n > b) o.push(k + ' +' + (__n - b)); } return { n: __n - n, o }; }); if (t.n) bad++; console.log(t.n ? 'FAIL' : 'PASS', '第', m, '關 換畫質檔多編', t.n, t.o.join('、'));
  if (q.more) bad++; console.log(q.more ? 'FAIL' : 'PASS', '第', m, '關 已編', q.n0, '還會多編', q.more, q.out.join('、'));
}
console.log([...new Set(g.errs)].filter(x => !/404/.test(x)).slice(0, 3).join('\n') || '沒有錯誤'); await g.close(); process.exitCode = bad ? 1 : 0;
