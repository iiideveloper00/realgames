// 換關時誰一直沒準備好：照順序切關，每次列出 isReady 不過的網格和原因，並量換關時間。node tools/unready.mjs [關,關…]（DIST=）
import { open, wait } from './lib.mjs'; const L = (process.argv[2] ?? '1,24,25,9,26,1,25,9,1').split(',').map(Number), g = await open({ w: 915, h: 412, dpr: 1 }), S = (f, ...a) => g.p.evaluate(f, ...a); await wait(1200);
const c = await g.p.createCDPSession(); if (process.env.CPU) await c.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU }); let bad = 0;
for (const m of L) {
  const r = await S(async m => { const t = performance.now(); await __game.goto(m); const ms = Math.round(performance.now() - t), sc = __game.scene, out = []; for (const m of sc.meshes) { if (m.name === 'pdome' || m._thinInstanceDataStorage?.matrixData && !m.thinInstanceCount /* 沒有實例的不問，問了反而會編錯 */ || !m.material || !(m.getTotalVertices?.() > 0) || m.isReady(true)) continue; const mt = m.material; out.push([m.name, mt.name, 'en' + m.isEnabled(), 'fz' + mt.isFrozen, 'inst' + m.thinInstanceCount, 'tex:' + mt.getActiveTextures().filter(t => !t.isReadyOrNotBlocking()).map(t => t.name || t.constructor.name), 'mat' + m.subMeshes.every(s => mt.isReadyForSubMesh(m, s, m.hasThinInstances)), 'eff' + m.subMeshes.map(s => s.effect && [s.effect.isReady(), s.effect.getCompilationError?.()?.slice(0, 160)])].join(' ')); } return { ms, n: out.length, out: out.slice(0, 5) }; }, m);
  if (r.ms > 2000 || r.n) bad++; console.log(m, r.ms + 'ms', '沒好', r.n, r.out.join('\n     ')); await wait(300);
}
console.log([...new Set(g.errs)].slice(0, 3).join('\n') || '沒有錯誤'); await g.close(); process.exitCode = bad ? 1 : 0;
