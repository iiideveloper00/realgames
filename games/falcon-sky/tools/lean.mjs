// 給近看的鳥多做一份「精簡外形」：頂點共用，只多一段索引，接在原本的索引後面。影子和巢邊的兄弟姊妹用它，主角照舊。
// node tools/lean.mjs　make_mesh.mjs 做完會自己叫一次；重跑沒有副作用
import fs from 'node:fs'
import { MeshoptSimplifier as S } from 'three/examples/jsm/libs/meshopt_simplifier.module.js'
const T = [Int8Array, Uint8Array, Int16Array, Uint16Array, Float32Array, Uint32Array], KEEP = +(process.argv[2] ?? .34)
const half = h => { const s = h >> 15 ? -1 : 1, e = h >> 10 & 31, m = h & 1023; return e ? s * 2 ** (e - 15) * (1 + m / 1024) : s * 2 ** -14 * m / 1024 }
await S.ready
for (const f of ['mesh0', 'mesh1']) {
  const file = new URL(`../public/data/${f}.bin`, import.meta.url), B = fs.readFileSync(file), n = B.readUInt32LE(0), H = JSON.parse(B.subarray(4, 4 + n).toString()), body = new Uint8Array(B.subarray(4 + (n + 3 & ~3))).slice(), add = []; let off = body.length, hit = 0
  const view = r => new (r[0] === 6 ? Uint16Array : T[r[0]])(body.buffer, r[3], r[4])
  for (const k of ['bird_falcon_0', 'bird_juvenile_0']) {
    const h = H[k]; if (!h || h.n.length > 3) continue; const g = h.g.g, P = view(g.position), ps = g.position[1], N = P.length / ps, pos = new Float32Array(N * 3), U = view(g.uv), us = g.uv[1], X = view(g.index), idx = Uint32Array.from(X), at = new Float32Array(N * 2)
    for (let i = 0; i < N; i++) { for (let j = 0; j < 3; j++) pos[i * 3 + j] = g.position[0] === 6 ? half(P[i * ps + j]) : P[i * ps + j]; for (let j = 0; j < 2; j++) at[i * 2 + j] = g.uv[0] === 6 ? half(U[i * us + j]) : g.uv[2] ? U[i * us + j] / (g.uv[0] === 3 ? 65535 : 255) : U[i * us + j] }
    const [L, err] = S.simplifyWithAttributes(idx, pos, 3, at, 2, [.35, .35], null, Math.floor(idx.length * KEEP / 3) * 3, .02), out = new X.constructor(X.length + L.length); out.set(X); out.set(L, X.length)
    const u = new Uint8Array(out.buffer), pad = -u.length & 3; h.n = [...h.n.slice(0, 3), X.length]; g.index = [g.index[0], g.index[1], g.index[2], off, out.length]; add.push(u, new Uint8Array(pad)); off += u.length + pad; hit++
    console.log(`${k}：${X.length / 3} → ${L.length / 3} 個三角形，誤差 ${(err * 100).toFixed(2)}%`)
  }
  if (!hit) { console.log(f, '沒有要改的'); continue }
  const J = Buffer.from(JSON.stringify(H)), head = Buffer.alloc(4 + (J.length + 3 & ~3)); head.writeUInt32LE(J.length, 0); J.copy(head, 4); fs.writeFileSync(file, Buffer.concat([head, body, ...add])); console.log(f, (B.length / 1024 | 0) + ' → ' + (fs.statSync(file).size / 1024 | 0) + ' KB')
}
