import * as THREE from 'three'
import { limit } from '../core/limit'

export type V3 = [number, number, number]
export type Species = { name: string; height: number; bones: string[]; joints: Record<string, V3>; fur: number; lods: Geo[]; bi: Record<string, number> }
export type Geo = { pos: Float32Array; nor: Int8Array; ji: Uint8Array; jw: Uint8Array; pat: Uint8Array; flow: Int8Array; idx: Uint16Array; tris: number }

const cache = new Map<string, Promise<Species>>()
export const SPECIES: Record<string, Species> = {}
export function loadSpecies(name: string): Promise<Species> {
  if (!cache.has(name)) cache.set(name, (async () => {
    const ab = await limit(fetch(`models/${name}.bin`).then((re) => { if (!re.ok) throw new Error(`${name}.bin ${re.status}`); return re.arrayBuffer() }), 20000)
    const n = new DataView(ab).getUint32(0, true); const m = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n))); const base = 4 + n
    const bytes = new Uint8Array(ab)
    const indices = (offset:number,count:number) => {
      if(!m.delta)return new Uint16Array(ab,offset,count)
      const idx=new Uint16Array(count)
      let prev=0
      for(let i=0;i<count;i++){
        let d=0, shift=0, b
        do {
          b=bytes[offset++]
          if(b===undefined || shift>14)throw Error(name+'.bin')
          d|=(b&127)<<shift;shift+=7
        }while(b&128)
        prev+=(d>>>1)^-(d&1)
        idx[i]=prev
      }
      return idx
    }
    const lods = m.lods.map((l: any): Geo => {
      const stride = m.xyz ? 3 : 4, q = new Uint16Array(ab, base + l.pos, l.n * stride), pos = new Float32Array(l.n * 3)
      for (let i = 0; i < l.n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = m.lo[k] + q[i * stride + k] / 65535 * (m.hi[k] - m.lo[k])
      return { pos, nor: new Int8Array(ab, base + l.nor, l.n * 4), ji: new Uint8Array(ab, base + l.ji, l.n * 4), jw: new Uint8Array(ab, base + l.jw, l.n * 4),
        pat: new Uint8Array(ab, base + l.pat, l.n * 4), flow: new Int8Array(ab, base + l.flow, l.n * 4), idx: indices(base+l.idx,l.t*3), tris: l.t }
    })
    const s: Species = { ...m, lods, bi: Object.fromEntries(m.bones.map((b: string, i: number) => [b, i])) }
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

// 只在圍牛時借用麝牛骨架。抬高肩峰、收窄後臀，依變形的斜率修正法線。
export function bisonShape(): Species {
  const src = SPECIES.musk
  const lods = src.lods.map(g => {
    const pos = g.pos.slice(), nor = g.nor.slice(), pat = g.pat.slice()
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const x = pos[i], y = pos[i+1], z = pos[i+2], d = z-.34
      // 原模型的無毛角有單獨的角質色。從額側向外伸，角尖往上彎。
      const horn = !pat[j+3] && pat[j+2]===140
      const hump = .49*Math.exp(-d*d*7.5), width = 1+.23*z
      const lift = Math.max(0,y-.82)*hump
      const tuck = .12*Math.exp(-((y-.49)**2)*19), belly = tuck*Math.max(0,.54-z)
      let nx = nor[j]/width, ny = nor[j+1]/(1+(y>.82?hump:0)-38*(y-.49)*belly)
      let nz = nor[j+2] - .23*x*nx + (15*d*lift+(z<.54?tuck:0))*ny
      pos[i]=x*width;pos[i+1]+=lift+belly
      if(horn){
        pos[i]=x*1.58;pos[i+1]=1.13+(y-1.12)*.62+(z-.98)*1.19;pos[i+2]=.98+(z-.98)*.64
        nx=nor[j]/1.58;ny=nor[j+1]/.62;nz=(nor[j+2]-1.19*ny)/.64
        pat[j+1]=Math.abs(x)>.25?32:240
      }else if(z<.2){
        // 麝牛的長裙毛收到腹線，讓後腿和蹄子的動作露出來。
        pat[j+3]*=THREE.MathUtils.clamp(.34+y-.55,.32,1)
      }
      const k = 127/(Math.hypot(nx,ny,nz)||1)
      nor[j] = nx*k; nor[j+1] = ny*k; nor[j+2] = nz*k
    }
    return { ...g, pos, nor, pat }
  })
  return { ...src, name:'bison', lods }
}
export function releaseBison() {
  for (const [id,g] of geoCache) if (id.startsWith('bison|')) { g.dispose(); geoCache.delete(id) }
  for (const id of attrs.keys()) if (id.startsWith('bison|')) attrs.delete(id)
}
