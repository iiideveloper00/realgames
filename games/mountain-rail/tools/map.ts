import { A, B, C, SPUR, STATIONS, S1, S2, DN, SPUR_AT, CLOUD_Y } from '../src/route.ts'
import { writeFileSync } from 'node:fs'
const P = [A, B, C, SPUR], L = 'ABCP'
P.forEach((p, i) => console.log(L[i], 'len', p.len, 'y', p.y[0].toFixed(1), '→', p.y[p.n - 1].toFixed(1), 'end', p.x[p.n - 1].toFixed(0), (-p.z[p.n - 1]).toFixed(0), 'minR', (1 / Math.max(...p.k.map(Math.abs))).toFixed(0), 'maxG', Math.max(...p.g).toFixed(3)))
console.log('S1', S1, 'S2', S2, 'SPUR_AT', SPUR_AT)
const samp: any[] = []; P.forEach((p, i) => { for (let s = i == 3 ? SPUR_AT : 0; s < p.n; s += 3) samp.push([i, s, p.x[s], p.y[s], p.z[s]]) })
const seen = new Set()
for (let a = 0; a < samp.length; a++) for (let b = a + 1; b < samp.length; b++) {
  const u = samp[a], v = samp[b]; if (u[0] === v[0] && Math.abs(u[1] - v[1]) < 60) continue
  const d = Math.hypot(u[2] - v[2], u[4] - v[4]); if (d < 14) { const dy = Math.abs(u[3] - v[3]), key = L[u[0]] + (u[1] / 90 | 0) + L[v[0]] + (v[1] / 90 | 0); if (!seen.has(key) && dy > 1.2) console.log('near', L[u[0]], u[1], L[v[0]], v[1], 'd', d.toFixed(1), 'dy', dy.toFixed(1)); seen.add(key) }
}
for (const s of STATIONS) { const p = [A, B, C][s.path]; let mk = 0, mg = 0; for (let i = s.a; i < s.b; i++) { mk = Math.max(mk, Math.abs(p.k[i])); mg = Math.max(mg, Math.abs(p.g[i])) } console.log(s.name, 'y', p.y[s.stop].toFixed(1), 'k', mk.toFixed(4), 'g', mg.toFixed(4)) }
for (const [n, p] of [['A', A], ['C', C]] as any) for (const q of p.structs) console.log(n, q.name ?? q.kind, 'y', p.y[q.a].toFixed(1), 'k', p.k[(q.a + q.b) >> 1].toFixed(4))
for (let s = 0; s < C.n; s++) if (C.y[s] > CLOUD_Y) { console.log('above clouds at C', s); break }
const pts = P.flatMap(p => [...p.x.map((x: number, i: number) => 0)].length ? [p] : []); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9
for (const s of samp) { x0 = Math.min(x0, s[2]); x1 = Math.max(x1, s[2]); z0 = Math.min(z0, s[4]); z1 = Math.max(z1, s[4]) } console.log('bounds', x0 | 0, x1 | 0, z0 | 0, z1 | 0)
writeFileSync(process.argv[2], JSON.stringify({ b: [x0, x1, z0, z1], paths: P.map((p, i) => { const o = []; for (let s = i == 3 ? SPUR_AT : 0; s < p.n; s += 4) o.push([p.x[s], p.z[s], p.y[s], s]); return o }), st: STATIONS.map(s => { const p = [A, B, C][s.path]; return [p.x[s.stop], p.z[s.stop], s.id] }), sx: P.flatMap((p, i) => i == 3 ? [] : p.structs.map(q => [q.kind, p.x[q.a], p.z[q.a], p.x[q.b], p.z[q.b]])) }))
