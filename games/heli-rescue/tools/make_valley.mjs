// 山谷地形：1024² 高度 → 減面網格 → public/land/valley.bin。 node tools/make_valley.mjs [三角形數]
import { readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
let mo; try { mo = await import('meshoptimizer') } catch { mo = await import(pathToFileURL(createRequire(import.meta.url).resolve(process.env.MESHOPT ?? 'meshoptimizer')).href) }
const { MeshoptSimplifier: S } = mo; await S.ready
const npy = (f) => { const b = readFileSync(f), n = b.readUInt16LE(8), h = b.subarray(10, 10 + n).toString(), sh = h.match(/\(([^)]*)\)/)[1].split(',').map(Number).filter(Boolean); return { d: new Float32Array(b.buffer.slice(b.byteOffset + 10 + n, b.byteOffset + b.length)), sh } }
const H = npy('.tmp/land/h.npy').d, M = npy('.tmp/land/mask.npy').d, meta = JSON.parse(readFileSync('.tmp/land/meta.json', 'utf8')), N = 1024, SIZE = meta.size, C = SIZE / N, want = +(process.argv[2] ?? 42000)
// 先每兩格取一點做底（岩棚附近保留原密度），再減面
const id = new Int32Array(N * N).fill(-1), P = [], at = (i, j) => { const k = j * N + i; if (id[k] < 0) { id[k] = P.length / 3; P.push((i + .5) * C - SIZE / 2, H[k], (j + .5) * C - SIZE / 2) } return id[k] }, I = []
for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1); if (Math.min(H[j * N + i], H[j * N + i + 1], H[(j + 1) * N + i], H[(j + 1) * N + i + 1]) > -99 && Math.max(H[j * N + i], H[j * N + i + 1], H[(j + 1) * N + i], H[(j + 1) * N + i + 1]) > -8.5) { if (Math.abs(H[j * N + i] - H[(j + 1) * N + i + 1]) < Math.abs(H[j * N + i + 1] - H[(j + 1) * N + i])) I.push(a, c, d, a, d, b); else I.push(a, c, b, b, c, d) } }
const pos = new Float32Array(P), idx = new Uint32Array(I), at4 = new Float32Array(pos.length / 3 * 4), lock = new Uint8Array(pos.length / 3)
for (let k = 0; k < N * N; k++) if (id[k] >= 0) for (let q = 0; q < 4; q++) at4[id[k] * 4 + q] = M[k * 4 + q]
// 離玩家遠的外側山坡可以更省：用權重把誤差放大在峽谷兩側
const far = (x, z) => Math.abs(x) > 330 || z < -560
const w = new Float32Array(pos.length); for (let i = 0; i < pos.length / 3; i++) { const x = pos[i * 3], z = pos[i * 3 + 2], k = far(x, z) ? .35 : 1; w[i * 3] = x; w[i * 3 + 1] = pos[i * 3 + 1] * k; w[i * 3 + 2] = z }
const [out, err] = S.simplifyWithAttributes(idx, w, 3, at4, 4, [.02, .02, .02, .02], lock, want * 3, .05, ['LockBorder'])
const [map, un] = S.compactMesh(out), n = un, V = new Uint16Array(n * 3), A = new Uint8Array(n * 4), Y0 = -20, YR = 400
for (let o = 0; o < pos.length / 3; o++) { const v = map[o]; if (v === 0xffffffff) continue; V[v * 3] = Math.round((pos[o * 3] / SIZE + .5) * 65535); V[v * 3 + 1] = Math.round(Math.min(1, Math.max(0, (pos[o * 3 + 1] - Y0) / YR)) * 65535); V[v * 3 + 2] = Math.round((pos[o * 3 + 2] / SIZE + .5) * 65535); for (let q = 0; q < 4; q++) A[v * 4 + q] = Math.round(Math.min(1, Math.max(0, at4[o * 4 + q])) * 255) }
const T = meta.trees, tr = new Int16Array(T.length * 5); T.forEach((t, i) => tr.set([t[0] * 10, t[1] * 10, t[2] * 10, t[3], t[4] * 100], i * 5)); delete meta.trees
const ix = n < 65536 ? new Uint16Array(out) : new Uint32Array(out), head = Buffer.from(JSON.stringify({ ...meta, n, tri: out.length / 3, wide: n >= 65536, y0: Y0, yr: YR, trees: T.length })), pad = (b) => Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4)]), B = (a) => pad(Buffer.from(a.buffer, a.byteOffset, a.byteLength)), L = Buffer.alloc(4), hp = pad(Buffer.concat([head, Buffer.alloc((4 - head.length % 4) % 4, 32)])); L.writeUInt32LE(hp.length)
mkdirSync('public/land', { recursive: true }); writeFileSync('public/land/valley.bin', Buffer.concat([L, hp, B(V), B(A), B(ix), B(tr)]))
console.log(`頂點 ${n} 三角 ${out.length / 3} 誤差 ${(err * SIZE).toFixed(2)} m 樹 ${T.length} 檔案 ${(statSync('public/land/valley.bin').size / 1024).toFixed(0)} KB`)
