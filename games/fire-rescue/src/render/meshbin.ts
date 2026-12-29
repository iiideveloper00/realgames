// 離線雕塑／浮雕網格的載入（量化 int16 位置、int8 法線、uint8 顏色）
import * as THREE from 'three'
import { decode } from './meshData.ts'
export { unpackIndices } from './meshData.ts'
const cache = new Map<string, Promise<THREE.BufferGeometry>>()
/** 一次最多等 15 秒；失敗自動再試兩次 */
async function grab(name: string, n = 0): Promise<THREE.BufferGeometry> {
  try { const r = await fetch(`./mesh/${name}.bin`, { signal: AbortSignal.timeout?.(15000) }); if (!r.ok) throw new Error('mesh ' + name + ' ' + r.status); return await parse(await r.arrayBuffer()) } catch (e) { if (n > 1) throw e; await new Promise((ok) => setTimeout(ok, n ? 1500 : 500)); return grab(name, n + 1) } }
export function loadMesh(name: string) {
  let p = cache.get(name); if (!p) cache.set(name, (p = grab(name).catch((e) => { cache.delete(name); /* 失敗不記著，下次再抓 */ throw e }))); return p
}

type MeshData=Awaited<ReturnType<typeof decode>>
let worker:Worker|undefined,failed=false,seq=0
const jobs=new Map<number,(data?:MeshData)=>void>()
function unpack(bytes:ArrayBuffer):Promise<MeshData>{
  if(failed || typeof Worker==='undefined')return decode(bytes)
  if(!worker){
    try{
      worker=new Worker(new URL('./meshWorker.ts',import.meta.url),{type:'module'})
      worker.onmessage=({data})=>jobs.get(data.id)?.(data.mesh)
      worker.onerror=()=>{
        failed=true;worker?.terminate()
        for(const resume of jobs.values())resume()
      }
    }catch{failed=true;return decode(bytes)}
  }
  return new Promise(resolve=>{
    const id=++seq
    const timer=setTimeout(()=>jobs.get(id)?.(),5000)
    jobs.set(id,data=>{
      clearTimeout(timer);jobs.delete(id)
      resolve(data??decode(bytes))
    })
    worker!.postMessage({id,bytes})
  })
}
async function parse(bytes:ArrayBuffer){
  const {p,q,c,u,I}=await unpack(bytes)
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(q, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); return g
}
