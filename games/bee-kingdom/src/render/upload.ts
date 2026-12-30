import * as T from 'three'
import { WebGLUtils } from 'three/src/renderers/webgl/WebGLUtils.js'

// Share the RAF allowance across the two scenes, reflections and the optional pack.
const limit=384*1024
let left=0,queue=Promise.resolve()
async function reserve(bytes:number){
  if(bytes>limit)throw Error('Texture block exceeds frame budget')
  if(bytes>left){await new Promise(requestAnimationFrame);left=limit}
  left-=bytes
}
export function uploadTexture(r:T.WebGLRenderer,t:T.CompressedTexture|T.DataTexture){
  const work=queue.then(()=>stage(r,t))
  queue=work.catch(()=>{})
  return work
}
async function stage(r:T.WebGLRenderer,t:T.CompressedTexture|T.DataTexture){
  if(t instanceof T.DataTexture){
    await reserve(t.image.data!.byteLength)
    r.initTexture(t)
    return
  }
  const gl=r.getContext() as WebGL2RenderingContext
  const array=t instanceof T.CompressedArrayTexture
  const depth=array?t.image.depth:1
  const target=array?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D
  const format=new WebGLUtils(gl,r.extensions).convert(t.format,t.colorSpace)
  if(format==null)throw Error('Unsupported texture')
  // Three allocates immutable storage and owns the texture through context restoration.
  t.source.dataReady=false
  try{r.initTexture(t)}finally{t.source.dataReady=true}
  const texture=()=> (r.properties.get(t) as {__webglTexture:WebGLTexture}).__webglTexture
  const handle=texture()
  const plain=Number(t.format)===T.RGBAFormat
  for(const [level,m] of t.mipmaps!.entries()){
    const stride=m.data.byteLength/depth
    const data=new Uint8Array(m.data.buffer,m.data.byteOffset,m.data.byteLength)
    const line=stride/Math.ceil(m.height/4)
    const rows=Math.max(1,Math.floor(limit/line))*4
    for(let layer=0;layer<depth;layer++)for(let y=0;y<m.height;y+=rows){
      const h=Math.min(m.height-y,rows),start=layer*stride+y/4*line
      const part=data.subarray(start,start+Math.ceil(h/4)*line)
      await reserve(part.byteLength)
      if(gl.isContextLost()||texture()!==handle)throw Error('Texture context lost')
      r.state.bindTexture(target,handle)
      try{
        if(plain){
          if(array)gl.texSubImage3D(target,level,0,y,layer,m.width,h,1,gl.RGBA,gl.UNSIGNED_BYTE,part)
          else gl.texSubImage2D(target,level,0,y,m.width,h,gl.RGBA,gl.UNSIGNED_BYTE,part)
        }else if(array)gl.compressedTexSubImage3D(target,level,0,y,layer,m.width,h,1,format,part)
        else gl.compressedTexSubImage2D(target,level,0,y,m.width,h,format,part)
      }finally{r.state.unbindTexture()}
    }
  }
}
