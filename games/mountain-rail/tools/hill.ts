import { buildHeightfield, FS, CS } from '../src/heightfield.ts'
import { A, B, C, SPUR, SPUR_AT } from '../src/route.ts'
import { writeFileSync } from 'node:fs'
const t = performance.now(), h = buildHeightfield(); console.log('ms', (performance.now() - t) | 0, h.nx, h.nz, h.cnx, h.cnz)
writeFileSync(process.argv[2] + '/f.bin', Buffer.from(h.f.buffer)); writeFileSync(process.argv[2] + '/c.bin', Buffer.from(h.c.buffer))
writeFileSync(process.argv[2] + '/h.json', JSON.stringify({ nx: h.nx, nz: h.nz, cnx: h.cnx, cnz: h.cnz, bx0: h.bx0, bz0: h.bz0, cx0: h.cx0, cz0: h.cz0 }))
// 路基檢查：軌道下的地形不可高於軌道；棧橋要有深度
for (const [n, p, a0] of [['A', A, 0], ['B', B, 0], ['C', C, 0], ['P', SPUR, SPUR_AT]] as any) { let bad = 0, w = 0, ws = 0; for (let s = a0; s < p.n; s++) { const q = p.inStruct(s); for (const o of [-1.6, 0, 1.6]) { const d = h.height(p.x[s] + Math.cos(p.th[s]) * o, p.z[s] + Math.sin(p.th[s]) * o) - p.y[s]; if (!q && d > -.35) { bad++; if (d > w) { w = d; ws = s } } } } console.log(n, 'intrude', bad, w.toFixed(2), '@', ws)
  for (const q of p.structs) { const o = []; for (let i = 0; i <= 10; i++) { const s = Math.round(q.a - 10 + (q.b - q.a + 20) * i / 10); o.push((h.height(p.x[s], p.z[s]) - p.y[s]).toFixed(0)) } console.log(' ', q.kind, q.a, o.join(' ')) } }
for (const [n, p] of [['A', A], ['C', C]] as any) { const o = []; for (let s = 100; s < p.n; s += 150) { const L = (d: number) => (h.height(p.x[s] + Math.cos(p.th[s]) * d, p.z[s] + Math.sin(p.th[s]) * d) - p.y[s]).toFixed(0); o.push(s + ':' + L(-60) + '/' + L(-25) + '|' + L(25) + '/' + L(60)) } console.log(n, o.join('  ')) }
