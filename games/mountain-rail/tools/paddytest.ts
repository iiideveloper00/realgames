// node --experimental-transform-types tools/paddytest.ts：田格數量、離鐵路遠近、小鎮房址數、樹有沒有種到軌道上
import { buildHeightfield } from '../src/heightfield.ts'
import { paddyGrid, townSites } from '../src/land.ts'
import { field, plant } from '../src/plant.ts'
import { A } from '../src/route.ts'
const hf = buildHeightfield(), S = townSites(hf), d = paddyGrid(hf, S), at = field(d), c = [0, 0, 0, 0, 0]; d.forEach(t => c[t]++); let near = 0
for (let s = 0; s < 1700; s += 10) { const o = A.pos(s, { x: 0, y: 0, z: 0 }); let hit = false; for (let a = 0; a < 12 && !hit; a++) for (const r of [20, 35, 50]) if (at(o.x + Math.cos(a / 2) * r, o.z + Math.sin(a / 2) * r).t) hit = true; near += +hit }
console.log('田', c.slice(1).reduce((a, b) => a + b), '種類', c.slice(1).join('/'), '沿線看得到', near, '/170', '房址', [0, 1, 2, 3, 4, 5].map(i => S.filter(q => q.st === i).length).join('/'))
const t0 = performance.now(), P = plant(hf, S, d), n = Array(10).fill(0); let bad = 0; for (let o = 0; o < P.t.d.length; o += 7) { n[P.t.d[o + 5]]++; if (hf.trackDist(P.t.d[o], P.t.d[o + 2]) < 7.4) bad++ }
console.log('樹', P.t.d.length / 7, n.join('/'), '草', P.u.d.length / 7, '太靠近軌道', bad, '｜', (performance.now() - t0).toFixed(0), 'ms')
