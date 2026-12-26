// 把 art/cache/*.raw 壓成 public/dino/*.bin：量化＋兩層 LOD（共用頂點與貼圖）
import fs from 'node:fs'; import path from 'node:path'; import { MeshoptSimplifier as S, MeshoptEncoder as M } from 'meshoptimizer'
const R = path.resolve(import.meta.dirname, '..'); const C = R + '/art/cache', O = R + '/public/dino'
await S.ready; await M.ready
const want = process.argv.slice(2)
for (const f of fs.readdirSync(C).filter((f) => f.endsWith('.json'))) {
  const n = f.slice(0, -5); if (want.length && !want.includes(n)) continue
  const h = JSON.parse(fs.readFileSync(`${C}/${f}`)), b = fs.readFileSync(`${C}/${n}.raw`), ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.length), v = h.verts
  let o = 0; const take = (T, k) => { const a = new T(ab, o, k); o += k * T.BYTES_PER_ELEMENT; return a }
  let pos = take(Float32Array, v * 3), nor = take(Float32Array, v * 3), uv = take(Float32Array, v * 2), si = take(Uint8Array, v * 4), sw = take(Uint8Array, v * 4), idx = new Uint32Array(take(Uint32Array, h.tris * 3))
  const attrs = new Float32Array(v * 5); for (let i = 0; i < v; i++) { attrs.set(nor.subarray(i * 3, i * 3 + 3), i * 5); attrs.set(uv.subarray(i * 2, i * 2 + 2), i * 5 + 3) }
  const lod = (r, e) => S.simplifyWithAttributes(idx, pos, 3, attrs, 5, [.4, .4, .4, .2, .2], null, Math.floor(idx.length * r / 3) * 3, e, ['Prune'])[0]
  const lods = [idx, lod(.32, .02), lod(.09, .08)]
  const [remap, u] = M.reorderMesh(idx, true, false); // 先依 LOD0 重排
  for (const l of lods.slice(1)) for (let i = 0; i < l.length; i++) l[i] = remap[l[i]]
  const re = (a, k) => { const r = new a.constructor(u * k); for (let i = 0; i < v; i++) if (remap[i] !== 0xffffffff) for (let j = 0; j < k; j++) r[remap[i] * k + j] = a[i * k + j]; return r }
  pos = re(pos, 3); nor = re(nor, 3); uv = re(uv, 2); si = re(si, 4); sw = re(sw, 4)
  const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (let i = 0; i < u * 3; i++) { mn[i % 3] = Math.min(mn[i % 3], pos[i]); mx[i % 3] = Math.max(mx[i % 3], pos[i]) }
  const s = Math.max(...mx.map((a, i) => a - mn[i])), P = new Uint16Array(u * 4), N = new Int8Array(u * 4), U = new Uint16Array(u * 2)
  for (let i = 0; i < u; i++) { for (let k = 0; k < 3; k++) { P[i * 4 + k] = Math.round((pos[i * 3 + k] - mn[k]) / s * 65535); N[i * 4 + k] = Math.round(nor[i * 3 + k] * 127) } U[i * 2] = Math.round(uv[i * 2] * 65535); U[i * 2 + 1] = Math.round(uv[i * 2 + 1] * 65535) }
  const head = JSON.stringify({ ...h, verts: u, min: mn.map((x) => +x.toFixed(5)), scale: s, idx: lods.map((l) => l.length) }); const hb = Buffer.from(head + ' '.repeat((4 - (Buffer.byteLength(head) % 4)) % 4))
  const L = Buffer.alloc(4); L.writeUInt32LE(hb.length)
  const parts = [L, hb, P, N, U, si, sw, ...lods.map((l) => { const a = new Uint16Array(l.length + (l.length % 2)); a.set(l); return a })].map((a) => Buffer.isBuffer(a) ? a : Buffer.from(a.buffer, a.byteOffset, a.byteLength))
  fs.writeFileSync(`${O}/${n}.bin`, Buffer.concat(parts)); console.log(n, 'verts', u, 'tris', lods.map((l) => l.length / 3).join('/'), (Buffer.concat(parts).length / 1024 | 0) + 'KB')
}
