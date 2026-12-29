import * as T from 'three'
import { WebGLUtils } from 'three/src/renderers/webgl/WebGLUtils.js'

// 一次請求，瀏覽器的圖片解碼執行緒只解這個場景實際取用的圖。
export async function previews(){
  const r=await fetch('./alley.bin',{signal:AbortSignal.timeout?.(9000)})
  if(!r.ok)throw Error('alley '+r.status)
  const data=new Uint8Array(await r.arrayBuffer()),images=new Map<string,Blob>()
  const decoder=new TextDecoder()
  for(let i=0;i<data.length;){
    const j=data.indexOf(10,i)
    if(j<0)throw Error('alley header')
    const [name,size]=decoder.decode(data.subarray(i,j)).split(' ')
    i=j+1+Number(size)
    if(!(i>j+1 && i<=data.length))throw Error('alley size')
    images.set(name+'.webp',new Blob([data.subarray(j+1,i)],{type:'image/webp'}))
  }
  return images
}

// 先配置不可變儲存空間，逐列傳 4×4 壓縮區塊。全部 mip 完成才交給原材質。
export function* upload(r:T.WebGLRenderer,low:T.Texture,high:T.CompressedTexture){
  const gl=r.getContext() as WebGL2RenderingContext
  const format=new WebGLUtils(gl,r.extensions).convert(high.format,high.colorSpace)
  if(!format)throw Error('texture format '+high.format)
  high.source.dataReady=false
  r.initTexture(high)
  const handle=(r.properties.get(high) as {__webglTexture:WebGLTexture}).__webglTexture
  const raw=Number(high.format)===T.RGBAFormat
  try{
    let budget=32768
    for(const [level,m] of high.mipmaps.entries()){
      const unit=raw?1:4,rows=Math.ceil(m.height/unit),stride=m.data.byteLength/rows
      if(stride>32768 || !Number.isInteger(stride))throw Error('texture stride')
      const bytes=new Uint8Array(m.data.buffer,m.data.byteOffset,m.data.byteLength)
      for(let row=0;row<rows;){
        if(budget<stride){yield;budget=32768}
        const n=Math.min(rows-row,Math.floor(budget/stride)),height=Math.min(n*unit,m.height-row*unit)
        const part=bytes.subarray(row*stride,(row+n)*stride)
        r.state.bindTexture(gl.TEXTURE_2D,handle)
        if(raw)gl.texSubImage2D(gl.TEXTURE_2D,level,0,row,m.width,height,gl.RGBA,gl.UNSIGNED_BYTE,part)
        else gl.compressedTexSubImage2D(gl.TEXTURE_2D,level,0,row*unit,m.width,height,format,part)
        r.state.unbindTexture()
        budget-=part.length;row+=n
      }
    }
    // Three 以 source 和取樣參數共用 WebGLTexture。保留所有 uniform、材質的物件參照。
    low.dispose()
    low.copy(high)
    Object.assign(low,{isCompressedTexture:true})
    r.initTexture(low)
    low.mipmaps=[]
  }finally{high.dispose()}
}
