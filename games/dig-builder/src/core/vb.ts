import { Buffer, VertexBuffer } from '@babylonjs/core/Buffers/buffer';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';

/** 頂點資料擠在同一個緩衝裡：手機讀得快、記憶體少一半。每項＝[名稱, 位元組位移, 幾個, 型別, 是否正規化] */
export type Attr = [string, number, number, number, boolean];
export function pack(m: Mesh, data: ArrayBuffer, stride: number, at: Attr[], updatable = false) {
  const e = m.getEngine(), b = new Buffer(e, data, updatable, stride, false, false, true);
  return { buf: b, vbs: at.map(([kind, offset, size, type, normalized]) => new VertexBuffer(e, b, kind, { stride, offset, size, type, normalized, useBytes: true, updatable, takeBufferOwnership: true /* 網格丟掉時，底下的緩衝跟著放 */ })) };
}
export const F32 = VertexBuffer.FLOAT, I16 = VertexBuffer.SHORT, I8 = VertexBuffer.BYTE, U8 = VertexBuffer.UNSIGNED_BYTE;
/** 三角形索引：放得下就用 16 位元 */
export const indices = (a: ArrayLike<number>, verts: number) => (verts < 65536 ? new Uint16Array(a) : new Uint32Array(a));
/** 帶貼圖座標的網格（葉片卡、房子立面）：位置 12、法線 4、貼圖座標 8、顏色 4，共 28 位元組 */
export function packUV(m: Mesh, pos: number[], nor: number[], uv: number[], col: number[] | null, ind: number[]) {
  const n = pos.length / 3, B = new ArrayBuffer(n * 28), f = new Float32Array(B), b = new Int8Array(B), u = new Uint8Array(B); for (let i = 0; i < n; i++) { const o = i * 28; for (let k = 0; k < 3; k++) { f[i * 7 + k] = pos[i * 3 + k]; b[o + 12 + k] = Math.round(nor[i * 3 + k] * 127); } f[i * 7 + 4] = uv[i * 2]; f[i * 7 + 5] = uv[i * 2 + 1]; for (let k = 0; k < 4; k++) u[o + 24 + k] = col ? Math.min(1, col[i * 4 + k]) * 255 + .5 : 255; }
  const at: Attr[] = [['position', 0, 3, F32, false], ['normal', 12, 3, I8, true], ['uv', 16, 2, F32, false]]; if (col) at.push(['color', 24, 4, U8, true]); for (const v of pack(m, B, 28, at).vbs) m.setVerticesBuffer(v); m.setIndices(indices(ind, n), n);
}
