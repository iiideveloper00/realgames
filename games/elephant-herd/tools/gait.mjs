// 步態檢查：站立腳滑動、騰空、蹲多低、腳離原位多遠
import fs from 'node:fs'; import { load, done } from './load.mjs'
const { Elephant } = await load('/src/ele/elephant.ts'), { skelOf } = await load('/src/ele/asset.ts')
const skel = (n) => { const b = fs.readFileSync(`public/ele/${n}.bin`), l = b.readUInt32LE(0); return skelOf(JSON.parse(b.subarray(4, 4 + l).toString())) }
let bad = 0
for (const [n, S, v, w = 0] of [['adult', 1, 0.6], ['adult', 1, 1.4], ['adult', 1, 3.5], ['adult', 1, 1.2, 0.4], ['juv', .66, 1.2], ['juv', .66, 3], ['calf', .34, .4], ['calf', .34, .9], ['calf', .34, 1.9], ['calf', .34, .8, 1]]) {
  const e = new Elephant(skel(n), S, () => 0); e.place(0, 0, 0); let slip = 0, air = 0, kn = 0, off = 0, N = 0, last = null, tipLow = 9, ex = [0, 0]; const h = e.H * S
  for (let i = 0; i < 600; i++) { e.yaw += w / 60; e.x += Math.sin(e.yaw) * v / 60; e.z += Math.cos(e.yaw) * v / 60; e.update(1 / 60); if (i < 180) continue; N++
    const L = e.legs; if (!L.some((l) => l.down)) air++; kn = Math.max(kn, e.kneel); const T = [0, 0, 0]; e.tip(T); tipLow = Math.min(tipLow, T[1])
    if (last) L.forEach((l, k) => { if (l.down && last[k][2]) slip = Math.max(slip, Math.hypot(l.x - last[k][0], l.z - last[k][1])) }); last = L.map((l) => [l.x, l.z, l.down])
    for (const l of L) if (l.down) { const s = Math.sin(e.yaw), c = Math.cos(e.yaw), f = (l.x - e.x) * s + (l.z - e.z) * c - l.home[2] * S; off = Math.max(off, Math.abs(f) / h); ex[0] = Math.min(ex[0], f / h); ex[1] = Math.max(ex[1], f / h) } }
  const ok = slip < 0.002 && air === 0 && kn < 0.16; bad += !ok; console.log(`${n} ${v} m/s 轉${w}: 滑步 ${(slip * 1000).toFixed(1)}mm 騰空 ${air} 蹲 ${kn.toFixed(3)} 腳前後 ${ex.map((x) => x.toFixed(2))} 步頻 ${(1 / ((1 / 60))).toFixed(0)} 鼻尖最低 ${tipLow.toFixed(3)} ${ok ? '過' : '沒過'}`)
}
await done(); process.exit(bad ? 1 : 0)
