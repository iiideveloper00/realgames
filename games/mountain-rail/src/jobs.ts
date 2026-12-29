/** 把重活交給背景執行緒。首頁一出來就開始，三維程式還在下載時地形已經在算。 */
import type { Ops } from './ops.ts'
type Wait = { op: keyof Ops, a: unknown[], ok: (v: unknown) => void, no: (e: unknown) => void }
const W: (Worker | null)[] = [], P = new Map<number, Wait>(); let n = 0
const slow = Math.min(8, Math.max(1, +(new URLSearchParams(location.search).get('slow') ?? 1) || 1))
/** 背景跑不起來就在這裡算，慢一點但一定有 */
const here = async (w: Wait) => { try { const { OPS } = await import('./ops.ts'); w.ok(await (OPS[w.op] as (...a: unknown[]) => unknown)(...w.a)) } catch (e) { w.no(e) } }
function worker(i: number) {
  if (W[i] !== undefined) return W[i]; try {
    const w = W[i] = new Worker(new URL('./work.ts', import.meta.url), { type: 'module' })
    w.onmessage = (e: MessageEvent<{ id: number, r?: unknown, x?: string }>) => { const q = P.get(e.data.id); if (!q) return; P.delete(e.data.id); e.data.x ? void here(q) : q.ok(e.data.r) }
    w.onerror = () => { W[i] = null; for (const [k, q] of [...P]) if (k % 2 === i) { P.delete(k); void here(q) } }; return w
  } catch { return W[i] = null }
}
/** lane 0 地形與地圖；lane 1 貼圖、外形、聲音 */
export function job<K extends keyof Ops>(lane: 0 | 1, op: K, ...a: Parameters<Ops[K]>): Promise<Awaited<ReturnType<Ops[K]>>> {
  return new Promise((ok, no) => { const q: Wait = { op, a, ok: ok as Wait['ok'], no }, w = worker(lane); if (!w) { void here(q); return } const id = n++ * 2 + lane; P.set(id, q); w.postMessage({ id, op, a, slow }) })
}
/** 壓縮貼圖先下載：地面五層、木、石、瓦、樹皮，各有顏色和法線；法線最後兩層是金屬刮痕與髒污。順序要和 mats.ts 的 LAYER 一樣 */
import { preview } from './mips.ts'
const files=new Map<string,Promise<ArrayBuffer>>()
function get(f:string) {
  const old=files.get(f)
  if(old)return old
  const once=async (cache:RequestCache)=>{
    const abort=new AbortController(), timer=setTimeout(()=>abort.abort(),12000)
    try {
      const r=await fetch(new URL('tex/'+f,document.baseURI),{cache,signal:abort.signal})
      if(!r.ok)throw Error(f)
      return await r.arrayBuffer()
    } finally {clearTimeout(timer)}
  }
  const data=once('default').catch(()=>once('reload'))
  files.set(f,data);data.catch(()=>files.delete(f))
  return data
}
const L=['forest','grass','alpine','rock','ballast','wood','stone','roof','bark']
const textures=(full:boolean)=>{
  const load=async (key:string)=>{
    const f=key+'.ktx2',head=await get(f)
    if(!import.meta.env.PROD)return head.slice(0)
    if(!full)return preview(head)
    const tail=await get(f+'.hi'),b=new Uint8Array(head.byteLength+tail.byteLength)
    b.set(new Uint8Array(head));b.set(new Uint8Array(tail),head.byteLength)
    files.delete(f);files.delete(f+'.hi')
    return b.buffer
  }
  const read=(k:string)=>{const p=load(k);p.catch(()=>0);return p}
  return {col:L.map(read),nrm:[...L.map(k=>k+'_n'),'metal_n','metal'].map(read),leaves:read('leaves')}
}
export const ktx=textures(false)
export const detail=()=>import.meta.env.PROD?textures(true):null
/** 開機就先排好的工作 */
const farm=()=>Promise.all([job(1,'body','buffalo'),job(1,'body','egret')])
let herd:ReturnType<typeof farm>|undefined
export const early = {
  hiss: job(1, 'hiss', 48000), mesh: job(1,'mesh'), land: job(0, 'land'), plant: job(0, 'plant'), map: job(0, 'map'),
  folk: Promise.all([0, 1, 2, 3, 4, 5].map(i => job(1, 'body', 'h' + i))), get farm(){return herd ??= farm()},
}
/** 用完就收掉，把記憶體還給手機 */
export const rest = () => { if (!P.size) { for (const w of W) w?.terminate(); W.length = 0 } }
