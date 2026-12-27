// 離線烘焙（tools/make_mesh.mjs 開一個無頭瀏覽器，用 vite --mode bake 的版本跑整個遊戲）：把長出來的模型收集起來打包
import * as THREE from 'three'
import { rng } from '../core/math'
import { recorded, type Head } from '../core/baked'

/** 一簇絨羽：很多根從根部散開的細絲，四種長相 */
export function down() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d')!, r = rng(31); x.lineCap = 'round'
  for (let k = 0; k < 4; k++) {
    const ox = k * 128
    x.save(); x.beginPath(); x.rect(ox + 1, 0, 126, 256); x.clip()
    for (let i = 0; i < 150; i++) {
      const a = (r() - .5) * 1.15, L = 120 + r() * 125 * (1 - Math.abs(a) * .7), cv = (r() - .5) * 60, g = 205 + r() * 50 | 0; x.strokeStyle = `rgba(${g},${g},${g},${.45 + r() * .5})`; x.lineWidth = .9 + r() * 1.5
      x.beginPath(); x.moveTo(ox + 64 + (r() - .5) * 26, 252); x.quadraticCurveTo(ox + 64 + Math.sin(a) * L * .4, 252 - L * .55, ox + 64 + Math.sin(a) * L * .62 + cv * .4, 252 - L); x.stroke()
    }
    x.restore();
  }
  // 顏色一律填滿，避免縮小時暗邊；右上角留一塊全白不透明
  const d = x.getImageData(0, 0, 512, 256), a = d.data; for (let i = 0; i < a.length; i += 4) { const v = a[i + 3] ? a[i] : 235; a[i] = a[i + 1] = a[i + 2] = v } for (let y = 0; y < 14; y++) for (let q = 482; q < 512; q++) { const i = (y * 512 + q) * 4; a[i] = a[i + 1] = a[i + 2] = a[i + 3] = 255 }
  x.putImageData(d, 0, 0); return { width: 512, height: 256, data: a }
}
/** 蛋殼的細斑 */
export function egg() {
  const r = rng(8)
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')!; x.fillStyle = '#8f6246'; x.fillRect(0, 0, 256, 128); for (let i = 0; i < 2600; i++) { const y = r() * 128, a = r(), big = r() < .06; x.fillStyle = `rgba(${70 + a * 60 | 0},${26 + a * 26 | 0},${14 + a * 12 | 0},${.25 + r() * .5})`; x.beginPath(); x.ellipse(r() * 256, y, (big ? 3 + r() * 5 : .5 + r() * 1.5), (big ? 2 + r() * 3 : .5 + r()), r() * 3, 0, 7); x.fill(); }
  return { width: 256, height: 128, data: x.getImageData(0, 0, 256, 128).data }
}

const b64 = (u: Uint8Array) => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s) }
/** 只收 pick 說要的；頂點改用小格式：位置 16 位元、法線 8 位元，檔案和顯示記憶體都省一半以上 */
export function pack(pick: (k: string) => boolean) {
  const H: Head = {}, P: Uint8Array[] = []; let off = 0
  const put = (a: ArrayBufferView, type: number, size: number, norm: number): [number, number, number, number, number] => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength), o = off, pad = -u.length & 3; P.push(u.slice()); if (pad) P.push(new Uint8Array(pad)); off += u.length + pad; return [type, size, norm, o, (a as any).length] }
  const wide = (A: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, n: number, fill: number, f: (v: number) => number, C: any) => { const o = new C(A.count * n); for (let i = 0; i < A.count; i++) for (let j = 0; j < n; j++) o[i * n + j] = f(j < A.itemSize ? A.getComponent(i, j) : fill); return o }
  const half = (v: number) => THREE.DataUtils.toHalfFloat(v), cl = (v: number) => Math.max(-1, Math.min(1, v))
  for (const [k, r] of recorded()) {
    if (!pick(k)) continue; const h: Head[string] = H[k] = { g: {}, a: {}, n: r.num }
    for (const g in r.geo) {
      const G = r.geo[g], o: Record<string, [number, number, number, number, number]> = h.g[g] = {}
      for (const a in G.attributes) {
        const A = G.attributes[a], n = A.itemSize; let m = 0, neg = false; for (let i = 0; i < A.count; i++) for (let j = 0; j < n; j++) { const v = A.getComponent(i, j); m = Math.max(m, Math.abs(v)); if (v < 0) neg = true }
        if (a === 'position') o[a] = m <= 1 ? put(wide(A, 4, 1, v => Math.round(cl(v) * 32767), Int16Array), 2, 4, 1) : put(wide(A, 4, 1, half, Uint16Array), 6, 4, 0)
        else if (a === 'normal') o[a] = put(wide(A, 4, 0, v => Math.round(cl(v) * 127), Int8Array), 0, 4, 1)
        else if (a === 'uv' && !neg && m <= 1) o[a] = put(wide(A, 2, 0, v => Math.round(v * 65535), Uint16Array), 3, 2, 1)
        else if (a === 'skinIndex') o[a] = put(wide(A, 4, 0, v => v, Uint8Array), 1, 4, 0)
        else if (a === 'skinWeight') { const w = new Uint8Array(A.count * 4); for (let i = 0; i < A.count; i++) { w[i * 4] = Math.round(A.getX(i) * 255); w[i * 4 + 1] = Math.round((A.getX(i) + A.getY(i)) * 255) - w[i * 4] } o[a] = put(w, 1, 4, 1) }
        else if (n === 1) o[a] = put(wide(A, 1, 0, v => v, Float32Array), 4, 1, 0)
        else o[a] = put(wide(A, n + (n & 1), 1, half, Uint16Array), 6, n + (n & 1), 0)
      }
      if (G.index) { const c = G.index.count, big = G.attributes[Object.keys(G.attributes)[0]].count > 65535, I = big ? new Uint32Array(c) : new Uint16Array(c); for (let i = 0; i < c; i++) I[i] = G.index.getX(i); o.index = put(I, big ? 5 : 3, 1, 0) }
    }
    for (const a in r.arr) { const v = r.arr[a] as any, t = v instanceof Int8Array ? 0 : v instanceof Uint8Array ? 1 : v instanceof Uint16Array ? 3 : 4; h.a[a] = put(v, t, 1, 0) }
  }
  const J = new TextEncoder().encode(JSON.stringify(H)), n = 4 + (J.length + 3 & ~3), out = new Uint8Array(n + off); new DataView(out.buffer).setUint32(0, J.length, true); out.set(J, 4); let q = n; for (const p of P) { out.set(p, q); q += p.length } return b64(out)
}
export const image = (k: 'down' | 'egg') => { const v = k === 'down' ? down() : egg(); return { w: v.width, h: v.height, d: b64(new Uint8Array(v.data.buffer)) } }
export const list = () => [...recorded()].map(([k, r]) => `${k} ${Object.values(r.geo).map(g => `${Object.values(g.attributes)[0].count}點 ${(g.index?.count ?? 0) / 3}面`).join('、')}`)
