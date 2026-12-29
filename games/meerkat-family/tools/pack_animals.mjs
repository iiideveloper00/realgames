// 減面成三級 LOD，量化後打包成 public/models/<name>.bin。 node tools/pack_animals.mjs wolf deer stag bear
import fs from 'fs'
import { MeshoptSimplifier as S } from 'meshoptimizer'
await S.ready
const LODS = { meerkat: [6200, 3300, 1100], kit: [3600, 1900, 800], wolf: [6400, 2900, 1000], pup: [4200, 2200, 800], deer: [5200, 2400, 900], stag: [6200, 3100, 1300], bear: [6800, 3200, 1000], hare: [2600, 1300, 480], musk: [4800, 2200, 800] }
for (const name of process.argv.slice(2)) {
  const meta = JSON.parse(fs.readFileSync(`art/raw/${name}.json`)); const buf = fs.readFileSync(`art/raw/${name}.raw`)
  const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length); const { nv, nt } = meta; let o = 0
  const f32 = (n) => { const a = new Float32Array(ab.slice(o, o + n * 4)); o += n * 4; return a }
  const pos = f32(nv * 3), nor = f32(nv * 3); const idx = new Uint32Array(ab.slice(o, o + nt * 12)); o += nt * 12
  const ji = new Uint8Array(ab.slice(o, o + nv * 4)); o += nv * 4; const jw = f32(nv * 4), pat = f32(nv * 4), flow = f32(nv * 4)
  const lock = new Uint8Array(ab.slice(o, o + nv))
  // 頭部加權：靠近頭骨的頂點位置誤差放大（把屬性裡塞入頭部座標）
  const hz = meta.joints.head[2] - .04, hy = meta.joints.head[1]
  const at = new Float32Array(nv * 10)
  for (let i = 0; i < nv; i++) {
    const head = pos[i * 3 + 2] > hz && pos[i * 3 + 1] > hy - meta.height * .2 ? 1 : 0
    at.set([nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], pat[i * 4], pat[i * 4 + 1], pat[i * 4 + 2], pat[i * 4 + 3] * 8,
      head * pos[i * 3] * 14, head * pos[i * 3 + 1] * 14, head * pos[i * 3 + 2] * 14], i * 10)
  }
  const chunks = []; const info = { ...meta, lods: [] }; delete info.nv; delete info.nt; let off = 0
  const push = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); const pad = (4 - b.length % 4) % 4; chunks.push(b, Buffer.alloc(pad)); const r = off; off += b.length + pad; return r }
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
  for (let i = 0; i < nv * 3; i++) { lo[i % 3] = Math.min(lo[i % 3], pos[i]); hi[i % 3] = Math.max(hi[i % 3], pos[i]) }
  info.lo = lo; info.hi = hi; let fmax = 0; for (let i = 3; i < nv * 4; i += 4) fmax = Math.max(fmax, pat[i]); info.fur = fmax
  for (const target of LODS[name]) {
    const aw = [.35, .35, .35, .25, .25, .25, .25, .5, .5, .5].map((w) => w * .6)
    // 眼、齒、爪、角是另外接上的小零件：近景完整保留，遠景交給減面
    const keep = target > 3000 ? idx.filter((_, i) => lock[idx[i - i % 3]]) : new Uint32Array(0), body = keep.length ? idx.filter((_, i) => !lock[idx[i - i % 3]]) : idx
    const [bx, err] = S.simplifyWithAttributes(body, pos, 3, at, 10, aw, null, Math.max(900, target * 3 - keep.length), 1, [])
    const ix = new Uint32Array(bx.length + keep.length); ix.set(bx); ix.set(keep, bx.length)
    const map = new Map(), order = []; const out = new Uint16Array(ix.length)
    for (let i = 0; i < ix.length; i++) { let k = map.get(ix[i]); if (k === undefined) { k = order.length; map.set(ix[i], k); order.push(ix[i]) } out[i] = k }
    const n = order.length, P = new Uint16Array(n * 4), N = new Int8Array(n * 4), J = new Uint8Array(n * 4), W = new Uint8Array(n * 4), A = new Uint8Array(n * 4), F = new Int8Array(n * 4)
    order.forEach((v, i) => {
      for (let k = 0; k < 3; k++) { P[i * 4 + k] = Math.round((pos[v * 3 + k] - lo[k]) / (hi[k] - lo[k]) * 65535); N[i * 4 + k] = Math.round(nor[v * 3 + k] * 127) }
      let s = 0; for (let k = 0; k < 4; k++) { J[i * 4 + k] = ji[v * 4 + k]; W[i * 4 + k] = Math.round(jw[v * 4 + k] * 255); s += W[i * 4 + k] } W[i * 4] += 255 - s
      for (let k = 0; k < 3; k++) A[i * 4 + k] = Math.round(Math.min(1, Math.max(0, pat[v * 4 + k])) * 255); A[i * 4 + 3] = Math.round(pat[v * 4 + 3] / fmax * 255)
      for (let k = 0; k < 4; k++) F[i * 4 + k] = Math.round(Math.max(-1, Math.min(1, flow[v * 4 + k])) * 127)
    })
    info.lods.push({ n, t: out.length / 3, pos: push(P), nor: push(N), ji: push(J), jw: push(W), pat: push(A), flow: push(F), idx: push(out) })
    console.log(name, target, '→', n, 'v', out.length / 3, 't err', err.toFixed(4))
  }
  let js = Buffer.from(JSON.stringify(info)); js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 32)])
  const head = Buffer.alloc(4); head.writeUInt32LE(js.length)
  fs.writeFileSync(`public/models/${name}.bin`, Buffer.concat([head, js, ...chunks])); console.log(name, (off / 1024).toFixed(0), 'KB')
}
