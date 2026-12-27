// KTX2 壓縮貼圖：下載後在背景執行緒轉成手機晶片的原生格式（ASTC／ETC2，電腦上是 BC7），顯示記憶體只要原本的八分之一到四分之一，主執行緒不用解碼。
import { registerTextureLoader } from '@babylonjs/core/Materials/Textures/Loaders/textureLoaderManager'
import type { InternalTexture } from '@babylonjs/core/Materials/Textures/internalTexture'
import type { Engine } from '@babylonjs/core/Engines/engine'
interface Lv { w: number; h: number; d: Uint8Array }
type F = [number, number]   // [轉檔器的格式, WebGL 的格式]
const wait = new Map<number, { ok: (r: { L: Lv[]; gl: number }) => void; no: (e: Error) => void }>(); let ws: Worker[] = [], id = 0, U: F[], E: F[], left = 0, timer = 0
export const texBytes = new WeakMap<InternalTexture, number>()
export function useKtx(e: Engine) {
  const c = e.getCaps() as any, ast: F = [10, 37808], bc7: F = [7, 36492], raw: F = [13, 0]
  U = c.astc ? [ast, ast] : c.bptc ? [bc7, bc7] : c.etc2 ? [[0, 37492], [1, 37496]] : c.s3tc ? [[2, 33776], [3, 33779]] : [raw, raw]
  E = c.etc2 ? [[0, 37492], [1, 37496]] : c.bptc ? [bc7, bc7] : c.s3tc ? [[2, 33776], [3, 33779]] : c.astc ? [ast, ast] : [raw, raw]
  boot(); registerTextureLoader('.ktx2', () => ({ supportCascades: false, loadCubeData() { /* 用不到 */ }, loadData(data: ArrayBufferView | ArrayBuffer, t: InternalTexture, cb: (w: number, h: number, mip: boolean, comp: boolean, done: () => void, fail?: boolean) => void) {
    const buf = data instanceof ArrayBuffer ? data : data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer
    turn(buf).then(({ L, gl }) => { let n = 0; for (const l of L) n += l.d.byteLength; texBytes.set(t, n); if (gl) t.format = gl; cb(L[0].w, L[0].h, true, true, () => { L.forEach((l, i) => gl ? e._uploadCompressedDataToTextureDirectly(t, gl, l.w, l.h, l.d, 0, i) : e._uploadDataToTextureDirectly(t, l.d, 0, i)) }) }, err => { console.error(err); cb(1, 1, false, false, () => {}, true) })
  } }))
}
function boot() { if (ws.length) return; ws = [0, 1].map(() => { const w = new Worker('./basis/worker.js'); w.onmessage = ({ data: d }) => { const q = wait.get(d.id); if (!q) return; wait.delete(d.id); if (--left === 0) { clearTimeout(timer); timer = window.setTimeout(bye, 8000) } d.err ? q.no(new Error(d.err)) : q.ok(d) }; w.onerror = () => { for (const q of wait.values()) q.no(new Error('貼圖轉檔程式開不起來')); wait.clear(); left = 0; clearTimeout(timer); bye() /* 壞掉的執行緒收掉，下次重開 */ }; return w }) }
/** 都轉完了就收掉背景執行緒，把轉檔器佔的記憶體還給手機 */
function bye() { if (left) return; for (const w of ws) w.terminate(); ws = [] }
function turn(buf: ArrayBuffer) { boot(); clearTimeout(timer); return new Promise<{ L: Lv[]; gl: number }>((ok, no) => { const i = id++; wait.set(i, { ok, no }); left++; setTimeout(() => { const q = wait.get(i); if (!q) return; wait.delete(i); left = Math.max(0, left - 1); q.no(new Error('貼圖轉檔太久')) }, 40000); ws[i % ws.length].postMessage({ id: i, buf, u: U, e: E }, [buf]) }) }
