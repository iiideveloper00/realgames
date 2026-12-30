import * as T from 'three'

// Keep headroom below 0.5 MB. Loading is serial at the GPU boundary.
export const budget=480000
export const nextFrame=()=>new Promise<void>(ok=>requestAnimationFrame(()=>ok()))

// Block formats selected by Basis here have 4x4 blocks. Even the last two
// mip levels contain one complete block. Split only on block row boundaries.
export function* strips(width:number,height:number,bytes:number,raw:boolean){
  const step=raw?1:4,rows=Math.ceil(height/step),stride=bytes/rows
  const lines=Math.floor(budget/stride)
  if(!Number.isInteger(stride)||lines<1)throw Error('texture stride')
  for(let i=0;i<rows;i+=lines){
    const end=Math.min(rows,i+lines)
    yield {y:i*step,h:Math.min(height,end*step)-i*step,start:i*stride,end:end*stride}
  }
}

// Reserve immutable storage through Three, then fill it in bounded slices.
// Keep the source for normal Three context restoration. No other draws during load.
export async function stage(r:T.WebGLRenderer,t:T.CompressedTexture|T.DataArrayTexture){
  const gl=r.getContext() as WebGL2RenderingContext
  const image=t.image as {width:number;height:number;depth?:number;data?:Uint8Array}
  const layers=image.depth??1,target=layers>1?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D
  const raw=Number(t.format)===T.RGBAFormat
  const mips=(t.mipmaps?.length?t.mipmaps:[{width:image.width,height:image.height,data:image.data!}]) as {width:number;height:number;data:ArrayBufferView}[]
  await nextFrame()
  if(mips.reduce((sum,m)=>sum+m.data.byteLength,0)<=budget){r.initTexture(t);return}
  if(!raw&&t.colorSpace!==T.NoColorSpace)throw Error('unexpected large sRGB pack texture')
  t.source.dataReady=false
  try{r.initTexture(t)}finally{t.source.dataReady=true}
  const tex=(r.properties.get(t) as {__webglTexture:WebGLTexture}).__webglTexture
  const bind=()=>r.state.bindTexture(target,tex)
  let sent=0
  bind()
  try{
    for(const [level,m] of mips.entries()){
      const bytes=m.data.byteLength/layers
      for(let z=0;z<layers;z++)for(const s of strips(m.width,m.height,bytes,raw)){
        const data=new Uint8Array(m.data.buffer,m.data.byteOffset+z*bytes+s.start,s.end-s.start)
        if(sent+data.byteLength>budget){
          r.state.unbindTexture();await nextFrame();bind();sent=0
        }
        if(layers>1){
          if(raw)gl.texSubImage3D(target,level,0,s.y,z,m.width,s.h,1,gl.RGBA,gl.UNSIGNED_BYTE,data)
          else gl.compressedTexSubImage3D(target,level,0,s.y,z,m.width,s.h,1,t.format,data)
        }else if(raw)gl.texSubImage2D(target,level,0,s.y,m.width,s.h,gl.RGBA,gl.UNSIGNED_BYTE,data)
        else gl.compressedTexSubImage2D(target,level,0,s.y,m.width,s.h,t.format,data)
        sent+=data.byteLength
      }
    }
    if(t.generateMipmaps)gl.generateMipmap(target)
  }finally{r.state.unbindTexture()}
}
