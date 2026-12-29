import { download } from './math'
import { registerTextureLoader } from '@babylonjs/core/Materials/Textures/Loaders/textureLoaderManager'
import type { InternalTexture } from '@babylonjs/core/Materials/Textures/internalTexture'
/** KTX2 貼圖：在背景執行緒轉成這台機器的顯示晶片能直接讀的格式（手機 ASTC／ETC2、電腦 BC7／BC1），主執行緒只負責送進去。
 *  網址加 ?skip=1 就丟掉最大的那一層，等於半尺寸。 */
const WORKER = `let M;onmessage=async(e)=>{const d=e.data;if(d.wasm){M=BASIS({wasmBinary:d.wasm}).then((m)=>{m.initializeBasis();return{m}});M.catch(()=>{});return}
let f;try{const {m}=await M;f=new m.KTX2File(new Uint8Array(d.buf));if(!f.isValid()||!f.startTranscoding())throw new Error('KTX2 壞檔');const u=f.isUASTC(),c=d.caps,a=f.getHasAlpha();
// [轉碼格式, WebGL 內部格式]；0 = 沒有壓縮格式可用，退回 RGBA
const F=u?(c.astc?[10,37808]:c.bc7?[6,36492]:c.etc2?(a?[1,37496]:[0,37492]):c.s3tc?(a?[3,33779]:[2,33776]):[13,0]):(c.etc2?(a?[1,37496]:[0,37492]):c.s3tc?(a?[3,33779]:[2,33776]):c.bc7?[6,36492]:c.astc?[10,37808]:[13,0]);
const n=f.getLevels(),out=[],tr=[];for(let i=Math.min(d.skip,n-1);i<n;i++){const L=f.getImageLevelInfo(i,0,0),b=new Uint8Array(f.getImageTranscodedSizeInBytes(i,0,0,F[0]));if(!f.transcodeImage(b,i,0,0,F[0],0,-1,-1))throw new Error('轉碼失敗');out.push([L.origWidth,L.origHeight,b]);tr.push(b.buffer)}
postMessage({id:d.id,gl:F[1],mips:out},tr)}catch(x){postMessage({id:d.id,err:String(x&&x.message||x)})}finally{if(f){f.close();f.delete()}}}`
interface Out { id: number; gl: number; mips: [number, number, Uint8Array][]; err?: string }
let pool: Promise<Worker[]> | null = null, seq = 0, turn = 0; const wait = new Map<number, { f: (o: Out) => void; w: Worker }>()
const boot = async () => {
  const at = (n: string) => new URL('basis/' + n, document.baseURI).href, [js, wasm] = await Promise.all([download(at('basis_transcoder.js')), download(at('basis_transcoder.wasm'))]), url = URL.createObjectURL(new Blob([js, '\n', WORKER], { type: 'text/javascript' }))
  const workers: Worker[] = []
  const stop = (err: string) => {
    for (const w of workers) { w.onerror = null; w.terminate() }
    for (const [id, q] of wait) if (workers.includes(q.w)) {
      wait.delete(id); q.f({ id, gl: 0, mips: [], err })
    }
  }
  try {
    const n = Math.min(3, Math.max(1, (navigator.hardwareConcurrency || 4) - 2))
    for (let i = 0; i < n; i++) {
      const w = new Worker(url)
      workers.push(w)
      w.onmessage = (e: MessageEvent<Out>) => { const q = wait.get(e.data.id); wait.delete(e.data.id); q?.f(e.data) }
      w.onerror = e => { pool = null; stop(e.message || '解碼器停了') }
      w.postMessage({ wasm })
    }
    return workers
  } catch (e) { stop(String(e)); throw e }
  finally { URL.revokeObjectURL(url) }
}
/** 載入一開始就先叫起來，下載和編譯和別的事同時進行 */
export const readyKtx = () => (pool ??= boot().catch((e) => { pool = null; throw e }))
const transcode = async (buf: ArrayBuffer, skip: number, caps: object) => { const id = ++seq; try { const L = await readyKtx(), w = L[turn++ % L.length]; return await new Promise<Out>((f) => { wait.set(id, { f, w }); w.postMessage({ id, buf, skip, caps }, [buf]) }) } catch (e) { wait.delete(id); return { id, gl: 0, mips: [], err: String(e) } as Out } }
// 共用一條上傳佇列，包含天空。未完成的貼圖只在載入器內，材質仍取樣舊圖。
let uploads = Promise.resolve()
async function upload(tex: InternalTexture, format: number, levels: Out['mips']) {
  const engine = tex.getEngine() as any, gl = engine._gl as WebGL2RenderingContext
  const target = gl.TEXTURE_2D, budget = 512 * 1024
  for (let i = 0; i < levels.length; i++) {
    const [w, h, bytes] = levels[i], block = format ? 4 : 1
    const stride = bytes.length / Math.ceil(h / block)
    if (stride > budget || !Number.isInteger(stride)) throw new Error('貼圖列寬錯誤')
    const step = block * Math.floor(budget / stride)
    for (let row = 0; row < h; row += step) {
      await new Promise(requestAnimationFrame)
      if (!tex._hardwareTexture) throw new Error('已釋放')
      engine._bindTextureDirectly(target, tex, true)
      try {
        engine._unpackFlipY(false)
        if (!i && !row) gl.texStorage2D(target, levels.length, format || gl.RGBA8, w, h)
        const rows = Math.min(h - row, step)
        const part = bytes.subarray(row / block * stride, Math.ceil((row + rows) / block) * stride)
        if (format) gl.compressedTexSubImage2D(target, i, 0, row, w, rows, format, part)
        else gl.texSubImage2D(target, i, 0, row, w, rows, gl.RGBA, gl.UNSIGNED_BYTE, part)
      } finally { engine._bindTextureDirectly(target, null, true) }
    }
  }
}
registerTextureLoader('.ktx2', () => ({
  supportCascades: false,
  loadCubeData() { throw new Error('沒有用到') },
  loadData(data: ArrayBufferView, tex: InternalTexture, cb: (w: number, h: number, mip: boolean, comp: boolean, done: () => void, fail?: boolean) => void) {
    const E = tex.getEngine() as any, c = E.getCaps(), buf = data.byteOffset === 0 && data.byteLength === data.buffer.byteLength ? data.buffer as ArrayBuffer : (data.buffer as ArrayBuffer).slice(data.byteOffset, data.byteOffset + data.byteLength), skip = +(/skip=(\d)/.exec(tex.url)?.[1] ?? 0)
    void transcode(buf, skip, { astc: !!c.astc && !c.etc2, bc7: !!c.bptc, etc2: !!c.etc2, s3tc: !!c.s3tc }).then(async (o) => {
      if (o.err) { console.warn(tex.url, o.err); cb(0, 0, false, false, () => {}, true); return }
      const mip = tex.generateMipMaps && o.mips.length > 1, L = mip ? o.mips : o.mips.slice(0, 1)
      const stream = tex.url.includes('stream=')
      if (stream) {
        const job = uploads.then(() => upload(tex, o.gl, L))
        uploads = job.catch(() => {})
        try { await job } catch { cb(0, 0, false, false, () => {}, true); return }
      }
      cb(L[0][0], L[0][1], mip, true, () => { const gl = E._gl as WebGL2RenderingContext; E._unpackFlipY(false); if (!stream) L.forEach(([w, h, b], i) => { if (o.gl) gl.compressedTexImage2D(gl.TEXTURE_2D, i, o.gl, w, h, 0, b); else gl.texImage2D(gl.TEXTURE_2D, i, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, b) }); if (mip) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, L.length - 1); (tex as any).bytes = L.reduce((a, m) => a + m[2].byteLength, 0) })
    })
  },
}) as any)
