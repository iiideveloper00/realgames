// 建置與首載預算共用。KTX2 的小 mip 本來就排在檔案前段，保留原始碼表。
export const openingSounds = ['tap','crack','chirp1','chirp2']
export const openingModels = ['rex_adult','rex_baby']
export const splitTexture = (url:string) => url.startsWith('tex/') || openingModels.some(n=>url.startsWith('dino/'+n+'_'))
export function smallLevels(buffer:ArrayBuffer, url:string, rewrite=false) {
  const view=new DataView(buffer), get=(at:number)=>view.getUint32(at,true)
  const w=get(20), h=get(24), levels=get(40), limit=url.endsWith('_n.ktx2') ? 64 : 128
  const skip=Math.max(1,Math.ceil(Math.log2(w/limit)))
  const end=get(80+24*(skip-1))
  if (rewrite) {
    const b=new Uint8Array(buffer)
    if (buffer.byteLength!==end || skip>=levels) throw new Error(url)
    view.setUint32(20,w>>skip,true); view.setUint32(24,h>>skip,true)
    view.setUint32(40,levels-skip,true)
    b.copyWithin(80,80+24*skip,80+24*levels)
    if (get(44)===1) {
      // ETC1S 的每層影像描述佔 20 bytes，後面的端點及選擇器表跟著前移。
      const at=get(64), size=get(72)
      b.copyWithin(at+20,at+20+skip*20,at+size)
      view.setUint32(72,size-skip*20,true)
    }
  }
  return end
}

// 高度浮點數依位元組分成四段再 gzip，重複的指數和符號能一起壓縮。
// 新版多一個標頭。舊快取只做原本的 XOR，舊程式遇到新檔則依長度退回現算。
export const heightCount = 321*321
export function unpackGround(raw:ArrayBuffer) {
  const n=heightCount, bytes=new Uint8Array(raw)
  const tag=new DataView(raw).getUint32(0), split=tag===0x48475432
  if(split || tag===0x48475431){
    const out=raw.slice(4,split ? -4 : undefined), dest=new Uint8Array(out)
    if(split){
      const start=14*n, pixels=new DataView(raw).getUint32(start+4,true)
      if(start+2*pixels!==dest.length)throw Error('ground.bin')
      for(let i=0;i<pixels;i++){
        dest[start+2*i]=bytes[start+8+i]
        dest[start+2*i+1]=bytes[start+8+pixels+i]
      }
    }
    for(let j=0;j<4;j++)for(let i=0;i<n;i++)dest[i*4+j]=bytes[4+j*n+i]
    raw=out
  }
  const h=new Uint32Array(raw,0,n*2)
  for(let i=0;i<n;i++)h[n+i]^=h[i]
  return raw
}
