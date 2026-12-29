import type { Geo, Species } from './species'

// Worker 與不支援模組 Worker 的 WebView 共用同一套解碼。
export function unpack(name: string, ab: ArrayBuffer): Species {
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
    const nor = m.normal3 ? new Int8Array(l.n*4) : new Int8Array(ab,base+l.nor,l.n*4)
    if(m.normal3)for(let i=0;i<l.n;i++)for(let k=0;k<3;k++)nor[i*4+k]=bytes[base+l.nor+i*3+k]
    const ji=l.palette?new Uint8Array(l.n*4):new Uint8Array(ab,base+l.ji,l.n*4)
    const jw=l.palette?new Uint8Array(l.n*4):new Uint8Array(ab,base+l.jw,l.n*4)
    if(l.palette){
      let at=base+l.jw
      for(let i=0;i<l.n;i++){
        const p=base+l.palette+bytes[base+l.ji+i]*4
        let left=255
        for(let j=0;j<4;j++){
          ji[i*4+j]=bytes[p+j]
          jw[i*4+j]=j<3&&left?bytes[at++]:left
          left-=jw[i*4+j]
        }
      }
    }
    return { pos, nor, ji, jw,
      pat: new Uint8Array(ab, base + l.pat, l.n * 4), flow: new Int8Array(ab, base + l.flow, l.n * 4), idx: indices(base+l.idx,l.t*3), tris: l.t }
  })
  const s: Species = { ...m, lods, bi: Object.fromEntries(m.bones.map((b: string, i: number) => [b, i])) }
  return s
}

if (typeof document === 'undefined' && typeof self !== 'undefined') {
  self.onmessage = ({ data: { name, ab } }) => {
    const species = unpack(name, ab)
    const buffers = new Set(species.lods.flatMap(l => [l.pos.buffer, l.idx.buffer, l.nor.buffer]))
    self.postMessage(species, { transfer: [...buffers] as ArrayBuffer[] })
  }
}
