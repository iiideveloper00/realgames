import * as THREE from 'three'
import { unpack } from './unpack'
import { limit } from '../core/limit'

export type V3 = [number, number, number]
export type Species = { name: string; height: number; bones: string[]; joints: Record<string, V3>; fur: number; lods: Geo[]; bi: Record<string, number> }
export type Geo = { pos: Float32Array; nor: Int8Array; ji: Uint8Array; jw: Uint8Array; pat: Uint8Array; flow: Int8Array; idx: Uint16Array; tris: number }

async function decode(name: string, ab: ArrayBuffer) {
  if (typeof Worker === 'undefined') return unpack(name, ab)
  let worker: Worker | undefined
  try {
    worker = new Worker(new URL('./unpack.ts', import.meta.url), { type: 'module' })
    return await limit(new Promise<Species>((resolve, reject) => {
      worker!.onmessage = e => resolve(e.data)
      worker!.onerror = reject
      // 保留小份壓縮原檔，Worker 若被 WebView 擋下仍能就地解碼。
      worker!.postMessage({ name, ab })
    }), 4000)
  } catch { return unpack(name, ab) }
  finally { worker?.terminate() }
}

const cache = new Map<string, Promise<Species>>()
export const SPECIES: Record<string, Species> = {}
export function loadSpecies(name: string): Promise<Species> {
  if (!cache.has(name)) cache.set(name, (async () => {
    const ab = await limit(fetch(`models/${name}.bin`).then((re) => { if (!re.ok) throw new Error(`${name}.bin ${re.status}`); return re.arrayBuffer() }), 20000)
    const s = await decode(name, ab)
    SPECIES[name] = s; return s
  })().catch((e) => { cache.delete(name); throw e }))   // 沒抓到就忘掉，下次要用時重新抓
  return cache.get(name)!
}

const geoCache = new Map<string, THREE.BufferGeometry>(), attrs = new Map<string, Record<string, any>>()
/** 同一級網格的頂點資料只上傳一次，不同殼層數共用 */
function shared(sp: Species, lod: number) { const k = `${sp.name}|${lod}`; let a = attrs.get(k); if (!a) { const g = sp.lods[lod]; attrs.set(k, (a = { position: new THREE.BufferAttribute(g.pos, 3), normal: new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(g.nor, 4), 3, 0, true), skinIndex: new THREE.BufferAttribute(g.ji, 4), skinWeight: new THREE.BufferAttribute(g.jw, 4, true), aPat: new THREE.BufferAttribute(g.pat, 4, true), aFlow: new THREE.BufferAttribute(g.flow, 4, true), idx: new THREE.BufferAttribute(g.idx, 1) })) } return a }
/** shells=0 → 投影用的單層網格；否則為毛髮分層（一次 draw call 畫完所有層） */
export function furGeometry(sp: Species, lod: number, shells: number): THREE.BufferGeometry {
  const key = `${sp.name}|${lod}|${shells}`; const c = geoCache.get(key); if (c) return c
  const A = shared(sp, lod); let bg: THREE.BufferGeometry
  if (shells) {
    const ig = new THREE.InstancedBufferGeometry(); const a = shells > 3 ? new Float32Array(shells).map((_, i) => (shells - 1 - i) / shells) : new Float32Array(shells === 3 ? [.86, .5, -.18] : shells === 2 ? [.78, -.34] : [-.55])   // 由外往內畫：被外層毛尖蓋住的內層不必再著色。負的＝實心，層數少時底層撐厚一點，身形才不會變瘦
    ig.setAttribute('shell', new THREE.InstancedBufferAttribute(a, 1)); ig.instanceCount = shells; bg = ig
  } else bg = new THREE.BufferGeometry()
  for (const n of ['position', 'normal', 'skinIndex', 'skinWeight', ...(shells ? ['aPat', 'aFlow'] : [])]) bg.setAttribute(n, A[n])
  bg.setIndex(A.idx); bg.addGroup(0, Infinity, 0); bg.addGroup(0, Infinity, 1); bg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3); geoCache.set(key, bg); return bg
}

