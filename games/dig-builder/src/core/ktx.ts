import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { RawTexture2DArray } from '@babylonjs/core/Materials/Textures/rawTexture2DArray';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Constants } from '@babylonjs/core/Engines/constants';
import type { Scene } from '@babylonjs/core/scene';

/** 壓縮貼圖：手機上是 ASTC 4x4（老手機 ETC2、電腦 BC7），顯示記憶體是原本的四分之一。檔案在背景執行緒讀取和轉檔，主執行緒只上傳 */
interface Lv { w: number; h: number; d: Uint8Array }
const url = (p: string) => new URL(p, document.baseURI).href;
let W: Worker | null | undefined, id = 0, idle = 0, last = 0; const wait = new Map<number, { ok: (l: Lv[]) => void; no: (e: Error) => void }>();
const script = (u: string) => new Promise<void>((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = () => ok(); s.onerror = () => no(new Error(u)); document.head.append(s); }); let plain: Promise<unknown> | null = null;
function retireWorker() {
  clearTimeout(idle);
  if(!wait.size) idle=window.setTimeout(()=>{ if(W && !wait.size){ W.terminate(); W=undefined; } },8000);
}
async function levels(u: string, fmt: number, skip: number): Promise<Lv[]> {
  if (W === undefined) try { W = new Worker(url('basis/w.js')); W.onmessage = e => { last = performance.now(); const p = wait.get(e.data.id); wait.delete(e.data.id); retireWorker(); if (e.data.err) p?.no(new Error(e.data.err)); else p?.ok(e.data.out); }; W.onerror = () => { W?.terminate(); W = null; for (const p of wait.values()) p.no(new Error('worker')); wait.clear(); }; } catch { W = null; }
  clearTimeout(idle);
  /* 背景執行緒沒回應（解碼器壞了、下載斷了）：15 秒都沒有一張做好就放棄它（網路慢但一直有進度不算），改在主頁面轉一次，不能一直停在載入畫面。主頁面這條每一段也都有期限，過了就丟錯，讓外面重試、借同組的貼圖或跳出重試鈕 */
  if (W) try { return await new Promise<Lv[]>((ok, no) => { const k = ++id, dead = () => { const q = 15000 - (performance.now() - last); if (q > 0) { t = window.setTimeout(dead, q); return; } wait.delete(k); W?.terminate(); W = null; no(new Error('逾時')); for (const p of wait.values()) p.no(new Error('逾時')); wait.clear(); }; if (!wait.size) last = performance.now(); let t = window.setTimeout(dead, 15000); wait.set(k, { ok: l => { clearTimeout(t); ok(l); }, no: e => { clearTimeout(t); no(e); } }); W!.postMessage({ id: k, u, fmt, skip }); }); } catch (e) { if (W) throw e; }
  const g = window as any; g.__basisDir = url('basis/'); try { await late(plain ??= script(url('basis/basis_transcoder.js')).then(() => script(url('basis/w.js'))), slow); const decode = g.__readKtx ? g.__readKtx(u, fmt, skip, pull) : g.__ktx(await pull(u), fmt, skip); return await late(decode as Promise<Lv[]>, 25); } catch (e) { plain = null; slow = 8; /* 已經等過一輪了，重試不用再等那麼久 */ throw e; }
}
let slow = 18; const late = <T>(p: Promise<T>, s: number) => { let t = 0; return Promise.race([p, new Promise<never>((_, no) => { t = window.setTimeout(() => no(new Error('逾時')), s * 1000); })]).finally(() => clearTimeout(t)); };
/** 下載：網路慢沒關係，12 秒完全沒有新資料才算斷了 */
async function pull(u: string) { const c = new AbortController(); let t = 0; const beat = () => { clearTimeout(t); t = window.setTimeout(() => c.abort(), 12000); }; beat(); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok || !r.body) throw new Error(u + ' ' + r.status); const R = r.body.getReader(), L: Uint8Array[] = []; let n = 0; for (;;) { const { done, value } = await R.read(); if (done) break; beat(); L.push(value); n += value.length; } const o = new Uint8Array(n); n = 0; for (const q of L) { o.set(q, n); n += q.length; } return o.buffer; } finally { clearTimeout(t); } }
/** [WebGL 格式, 轉檔格式] */
let F: [number, number] | null = null; const pick = (gl: WebGL2RenderingContext): [number, number] => F ??= gl.getExtension('WEBGL_compressed_texture_astc') ? [0x93B0, 10] : gl.getExtension('EXT_texture_compression_bptc') ? [0x8E8C, 6] : gl.getExtension('WEBGL_compressed_texture_etc') ? [0x9278, 1] : gl.getExtension('WEBGL_compressed_texture_s3tc') ? [0x83F3, 3] : [0, 13];
/** 安卓的瀏覽器核心會拒收「多層 ASTC 貼圖」（three.js #29539），單張卻正常，電腦上測不出來；地面就會整片黑。先用最小的一張試，不收就改用 ETC2 */
let FA: [number, number] | null = null; const pickArr = (gl: WebGL2RenderingContext): [number, number] => {
  if (FA) return FA; const f = pick(gl); if (f[1] !== 10) return FA = f;
  const T = gl.TEXTURE_2D_ARRAY, old = gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY), t = gl.createTexture(); for (let i = 0; i < 9 && gl.getError(); i++); gl.bindTexture(T, t);
  gl.compressedTexImage3D(T, 0, f[0], 4, 4, 2, 0, new Uint8Array(32)); const ok = gl.getError() === 0; gl.bindTexture(T, old); gl.deleteTexture(t);
  return FA = ok ? f : gl.getExtension('WEBGL_compressed_texture_etc') ? [0x9278, 1] : [0, 13];
};
let all = 0, dead = 0; /** 大半的貼圖都讀不到（解碼器壞了、斷線）：寧可給重試鈕，也不要讓人走進一片黑的工地 */ export const sick = () => dead > 1 && dead > all / 2;
interface Opt { /** 跳過最大的幾層（低檔手機） */ skip?: number; aniso?: number; clampV?: boolean; linear?: boolean }
// 開場只解小 mip。整頁共用一條佇列，每格最多補 256 KiB，整組完成才交換 GPU 資源。
let detail = false, compact=false;
const jobs: (() => Promise<void>)[] = [];
export async function startDetail(small=false) {
  if(small) { compact=true; jobs.length=0; return; }
  if (detail) return;
  detail = true;
  for (const job of jobs.splice(0)) {
    try { await job(); } catch (err) { console.warn('保留小貼圖', err); }
  }
}
async function upgrade(t: RawTexture | RawTexture2DArray, L: Lv[][], C: number, valid: () => boolean) {
  const e = t.getScene()!.getEngine() as any, gl = e._gl as WebGL2RenderingContext;
  const arr = t instanceof RawTexture2DArray, T = arr ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D;
  const it = t.getInternalTexture() as any, next = gl.createTexture();
  if (!next) return;
  let bytes = 0, left = 0, used = false;
  const bind = (fn: () => void) => {
    const prev = gl.getParameter(arr ? gl.TEXTURE_BINDING_2D_ARRAY : gl.TEXTURE_BINDING_2D);
    gl.bindTexture(T, next);
    try { fn(); } finally { gl.bindTexture(T, prev); }
  };
  const {w, h} = L[0][0], n = L[0].length;
  try {
    bind(() => {
      if (arr) gl.texStorage3D(T, n, C || gl.RGBA8, w, h, L.length);
      else gl.texStorage2D(T, n, C || gl.RGBA8, w, h);
      gl.texParameteri(T, gl.TEXTURE_MAX_LEVEL, n - 1);
      gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (t.wrapV === Texture.CLAMP_ADDRESSMODE) gl.texParameteri(T, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    });
    if (gl.getError()) return;
    for (let i = 0; i < L.length; i++) for (const [l, mip] of L[i].entries()) {
      const {w, h, d} = mip, block = C ? 4 : 1, row = d.length / Math.ceil(h / block);
      for (let y = 0; y < h;) {
        if (left < row) {
          await new Promise(requestAnimationFrame);
          left = 256 * 1024;
        }
        if (!valid() || gl.isContextLost()) return;
        const rows = Math.min(Math.ceil((h - y) / block), Math.floor(left / row));
        const pixels = Math.min(h - y, rows * block);
        const data = d.subarray(y / block * row, (y / block + rows) * row);
        bind(() => {
          e._unpackFlipY(false);
          if (arr) {
            if (C) gl.compressedTexSubImage3D(T, l, 0, y, i, w, pixels, 1, C, data);
            else gl.texSubImage3D(T, l, 0, y, i, w, pixels, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
          } else if (C) gl.compressedTexSubImage2D(T, l, 0, y, w, pixels, C, data);
          else gl.texSubImage2D(T, l, 0, y, w, pixels, gl.RGBA, gl.UNSIGNED_BYTE, data);
        });
        if (gl.getError()) return;
        bytes += data.length; left -= data.length; y += pixels;
      }
    }
    const hw = it._hardwareTexture, old = hw.underlyingResource;
    hw.set(next); used = true;
    it.width = it.baseWidth = w; it.height = it.baseHeight = h; it._bytes = bytes;
    it._cachedAnisotropicFilteringLevel = it._cachedWrapU = it._cachedWrapV = it._cachedWrapR = null;
    e.resetTextureCache(); gl.deleteTexture(old);
  } finally { if (!used) gl.deleteTexture(next); }
}

const sync = <T extends RawTexture | RawTexture2DArray>(t: T, names: string[], o: Opt, scene: Scene): T & { done: Promise<void> } => {
  t.wrapU = Texture.WRAP_ADDRESSMODE; t.wrapV = o.clampV ? Texture.CLAMP_ADDRESSMODE : Texture.WRAP_ADDRESSMODE; t.anisotropicFilteringLevel = o.aniso ?? 4; if (o.linear) t.gammaSpace = false; const e = scene.getEngine() as any, gl = e._gl as WebGL2RenderingContext, arr = t instanceof RawTexture2DArray, T = arr ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D;
  let version = 0;
  const fill = async (rgba=false):Promise<void> => {
    const run = ++version, full = o.skip ?? 0;
    const skip = detail && !rgba ? full : names[0] === 'sky_clear' || names[0] === 'facade' ? 3 : 2;
    if(!rgba) all++;
    const it = t.getInternalTexture()! as any; it.isReady = false; const [C, f] = rgba ? [0, 13] : arr ? pickArr(gl) : pick(gl); let L: Lv[][]; try { const q = await Promise.all(names.map(n => levels(url(`tex/${n}.ktx2`), f, skip).catch(() => levels(url(`tex/${n}.ktx2`), f, skip)).catch(x => { console.error('貼圖', n, x); return null; }))), a = q.find(l => l); /* 一張壞了就借同組的，不要整片地都沒了 */ if (!a) throw new Error('整組都讀不到'); L = q.map(l => l ?? a); } catch (x) { if(run!==version || t.getInternalTexture()!==it)return; console.error('貼圖', names[0], x); dead++; it.isReady = true; return; }
    if (run!==version || t.getInternalTexture()!==it || gl.isContextLost()) return;
    // 部分手機的小圖格式測試通過，實際尺寸或層數仍被拒收。只在整組首傳時檢查。
    for(let i=0;i<9 && gl.getError();i++);
    e._bindTextureDirectly(T, it, true); e._unpackFlipY(false); let b = 0; gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    L[0].forEach(({ w, h, d }, l) => { b += d.length * L.length; if (!arr) { if (C) gl.compressedTexImage2D(T, l, C, w, h, 0, d); else gl.texImage2D(T, l, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); return; } const A = new Uint8Array(d.length * L.length); L.forEach((q, i) => A.set(q[l].d, i * d.length)); if (C) gl.compressedTexImage3D(T, l, C, w, h, L.length, 0, A); else gl.texImage3D(T, l, gl.RGBA8, w, h, L.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, A); });
    gl.texParameteri(T, gl.TEXTURE_MAX_LEVEL, L[0].length - 1); e._bindTextureDirectly(T, null, true);
    const error=gl.getError();
    if(gl.isContextLost())return;
    if(error){
      if(C || (!rgba && detail))return fill(true);
      // 延用解碼失敗的重試處理，不讓換關卡在黑幕裡。
      console.error('貼圖上傳失敗',names[0],error); dead++; it.isReady=true; return;
    }
    it.width = it.baseWidth = L[0][0].w; it.height = it.baseHeight = L[0][0].h; it._bytes = b; it.isReady = true;
    if (!rgba && !compact && skip > full) jobs.push(async () => {
      const valid = () => run === version && t.getInternalTexture() === it;
      if (!valid()) return;
      const hi = await Promise.all(names.map(n => {
        const get = () => levels(url(`tex/${n}.ktx2`), f, full);
        return get().catch(get);
      }));
      if (valid()) await upgrade(t, hi, C, valid);
    });
  };
  const r = t as T & { done: Promise<void> }; r.done = fill(); const ob = e.onContextRestoredObservable.add(() => { F = FA = null; r.done=fill(); }); t.onDisposeObservable.add(() => e.onContextRestoredObservable.remove(ob)); return r;
};
export const ktx = (scene: Scene, name: string, o: Opt = {}) => sync(new RawTexture(null, 4, 4, Constants.TEXTUREFORMAT_RGBA, scene, true, false, Texture.TRILINEAR_SAMPLINGMODE), [name], o, scene);
export const ktxArray = (scene: Scene, names: string[], o: Opt = {}) => sync(new RawTexture2DArray(null, 4, 4, names.length, Constants.TEXTUREFORMAT_RGBA, scene, true, false, Texture.TRILINEAR_SAMPLINGMODE), names, o, scene);
