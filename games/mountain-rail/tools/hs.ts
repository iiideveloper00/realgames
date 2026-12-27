/** 雪山線：地形和路線的關係，存成 hs.bin／tr.json 給 hs.py 畫山影圖。node --experimental-transform-types tools/hs.ts <資料夾> */
import { DS as p, C, STATIONS, PATHS } from '../src/route.ts'
import { buildHeightfield } from '../src/heightfield.ts'
import { townSites } from '../src/land.ts'
import { writeFileSync } from 'node:fs'
const out = process.argv[2], t = Date.now(), hf = buildHeightfield(); console.log('ms', Date.now() - t, 'len', p.len, 'C', C.len, 'stops', STATIONS.slice(6).map(q => q.name + ' y' + p.y[q.stop].toFixed(1) + ' g' + Math.max(...p.g.subarray(q.a, q.b).map(Math.abs)).toFixed(4) + ' k' + Math.max(...p.k.subarray(q.a, q.b).map(Math.abs)).toFixed(4)).join(' | '))
console.log('minR', p.structs.map(q => q.name + ' ' + (1 / Math.max(1e-5, ...p.k.subarray(q.a, q.b).map(Math.abs))).toFixed(0)).join(' '), 'sites', STATIONS.map((q, i) => q.name + townSites(hf).filter(s => s.st === i).length).join(' '))
const W = 340, H = 420, X0 = -260, Z0 = -5010, S = 6, d = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) d[j * W + i] = hf.height(X0 + i * S, Z0 + j * S)
writeFileSync(out + '/hs.bin', Buffer.from(d.buffer)); const T: number[][] = []; for (const q of [C, p]) for (let s = 0; s < q.n; s += 6) T.push([q === p ? 1 : 0, s, q.x[s], q.z[s], q.y[s], hf.height(q.x[s], q.z[s])]); writeFileSync(out + '/tr.json', JSON.stringify(T))
let o = ''; for (let s = 400; s < p.n; s += 60) { const th = p.th[s], f = (e: number) => (hf.height(p.x[s] + Math.cos(th) * e, p.z[s] + Math.sin(th) * e) - p.y[s]).toFixed(0); o += `${s} y${p.y[s].toFixed(0)}: ${f(-120)} ${f(-40)} ${f(-14)} [${f(0)}] ${f(14)} ${f(40)} ${f(120)}\n` } console.log(o)
