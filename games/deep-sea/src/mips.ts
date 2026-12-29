// UASTC + Zstd 每層獨立壓縮，檔案由小到大排列。只分段，不重編或複製貼圖。
export const preview = ['reef','sand','basalt','coral','seafan']
export function splitAt(bytes: ArrayBuffer) {
  const v=new DataView(bytes), width=v.getUint32(20,true)
  const skip=Math.log2(width/128)
  if(!Number.isInteger(skip)||skip<1||v.getUint32(24,true)!==width||v.getUint32(44,true)!==2)
    throw Error('Expected square Zstd KTX2')
  return v.getUint32(80+24*(skip-1),true)
}
export function smallMips(bytes: ArrayBuffer) {
  const src=new DataView(bytes), skip=Math.log2(src.getUint32(20,true)/128), delta=24*skip
  const n=src.getUint32(40,true)-skip
  const out=bytes.slice(delta), v=new DataView(out)
  new Uint8Array(out,0,80).set(new Uint8Array(bytes,0,80))
  v.setUint32(20,128,true);v.setUint32(24,128,true);v.setUint32(40,n,true)
  for(const offset of [48,56])v.setUint32(offset,src.getUint32(offset,true)-delta,true)
  for(let i=0;i<n;i++){
    const at=80+i*24
    v.setUint32(at,v.getUint32(at,true)-delta,true)
  }
  return out
}
