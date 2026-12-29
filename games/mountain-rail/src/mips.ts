// KTX2 儲存順序是小圖在前。保留原始前段供稍後無損接回，解碼只傳副本給 Worker。
export function preview(data: ArrayBuffer) {
  const copy=data.slice(0), h=new DataView(copy)
  const levels=h.getUint32(40,true), skip=2
  if(levels<=skip || h.getUint32(104,true)!==data.byteLength)throw Error('KTX2 mip')
  for(const i of [20,24])h.setUint32(i,h.getUint32(i,true)>>>skip,true)
  h.setUint32(40,levels-skip,true)
  const b=new Uint8Array(copy)
  b.copyWithin(80,80+24*skip,80+24*levels)
  // ETC1S 的全域資料每級有一筆 20-byte image descriptor，碼表位置不動。
  const start=h.getUint32(64,true),size=h.getUint32(72,true)
  if(size){
    b.copyWithin(start+20,start+20+20*skip,start+20+20*levels)
    b.copyWithin(start+20*(levels+1-skip),start+20*(levels+1),start+size)
    h.setUint32(72,size-20*skip,true)
  }
  return copy
}
