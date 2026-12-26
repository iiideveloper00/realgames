// npz（未壓縮 npy）→ 減面 → public/mesh/<名>.bin：標頭 JSON ＋ int16 位置、int8 法線、uint8 顏色、(選)uint16 uv、uint16 索引
import { MeshoptSimplifier as S, MeshoptEncoder as E } from 'meshoptimizer'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { inflateRawSync } from 'node:zlib'
await S.ready; await E.ready; mkdirSync('public/mesh', { recursive: true })
function npz(p) { const b = readFileSync(p), o = {}; let e = b.length - 22; while (b.readUInt32LE(e) !== 0x06054b50) e--; let c = b.readUInt32LE(e + 16), n = b.readUInt16LE(e + 10)
  while (n--) { const m = b.readUInt16LE(c + 10), cs = b.readUInt32LE(c + 20), nl = b.readUInt16LE(c + 28), xl = b.readUInt16LE(c + 30), kl = b.readUInt16LE(c + 32), lo = b.readUInt32LE(c + 42), nm = b.toString('utf8', c + 46, c + 46 + nl); const d0 = lo + 30 + b.readUInt16LE(lo + 26) + b.readUInt16LE(lo + 28); let size = cs; if (size === 0xffffffff) size = Number(b.readBigUInt64LE(c + 46 + nl + 4 + 8)); let d = b.subarray(d0, d0 + size); if (m === 8) d = inflateRawSync(d); const hl = d.readUInt16LE(8), h = d.toString('latin1', 10, 10 + hl), T = h.includes('<u4') ? Uint32Array : Float32Array; const raw = d.subarray(10 + hl); o[nm.replace('.npy', '')] = new T(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)); c += 46 + nl + xl + kl }
  return o }
for (const a of process.argv.slice(2)) { const [name, tris] = a.split(':'), m = npz(`assets_src/mesh/${name}.npz`), nv = m.v.length / 3, W = m.uv ? 8 : 6, at = new Float32Array(nv * W)
  for (let i = 0; i < nv; i++) { at.set(m.n.subarray(i * 3, i * 3 + 3), i * W); if (m.c) at.set(m.c.subarray(i * 3, i * 3 + 3), i * W + 3); if (m.uv) at.set(m.uv.subarray(i * 2, i * 2 + 2), i * W + 6) }
  const [ix, err] = S.simplifyWithAttributes(m.f, m.v, 3, at, W, [.35, .35, .35, .6, .6, .6, ...(m.uv ? [1.5, 1.5] : [])], null, Math.min(m.f.length, +tris * 3), 0.05, ['LockBorder'].slice(0, m.uv ? 0 : 0))
  const [rm, cnt] = E.reorderMesh(ix, true, true); const id = ix; const out = new Uint32Array(cnt); for (let i = 0; i < nv; i++) if (rm[i] !== 0xffffffff) out[rm[i]] = i
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const i of out) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], m.v[i * 3 + k]); hi[k] = Math.max(hi[k], m.v[i * 3 + k]) }
  const s = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 65534, ce = lo.map((l, k) => (l + hi[k]) / 2), P = new Int16Array(cnt * 4), N = new Int8Array(cnt * 4), Cc = new Uint8Array(cnt * 4), U = new Uint16Array(cnt * 2)
  out.forEach((i, j) => { for (let k = 0; k < 3; k++) { P[j * 4 + k] = Math.round((m.v[i * 3 + k] - ce[k]) / s); N[j * 4 + k] = Math.round(m.n[i * 3 + k] * 127); Cc[j * 4 + k] = m.c ? Math.round(Math.sqrt(m.c[i * 3 + k]) * 255) : 255 } if (m.uv) { U[j * 2] = Math.round(m.uv[i * 2] * 65535); U[j * 2 + 1] = Math.round(m.uv[i * 2 + 1] * 65535) } })
  const H = Buffer.from(JSON.stringify({ n: cnt, i: id.length, s, c: ce, uv: !!m.uv }).padEnd(196)), I = new Uint16Array(id), hd = Buffer.alloc(4); hd.writeUInt32LE(H.length); const buf = Buffer.concat([hd, H, Buffer.from(P.buffer), Buffer.from(N.buffer), Buffer.from(Cc.buffer), ...(m.uv ? [Buffer.from(U.buffer)] : []), Buffer.from(I.buffer)])
  writeFileSync(`public/mesh/${name}.bin`, buf); console.log(name, 'verts', cnt, 'tris', id.length / 3, 'err', err.toFixed(4), (buf.length / 1024).toFixed(0) + 'KB') }
