import * as T from 'three'
import {frame} from './scenery'

const skies=new Map<string,T.DataTexture>()
// Upload before switching any scene to IBL. All hours share one shader variant.
export async function loadLight(r:T.WebGLRenderer) {
  await Promise.all(['nest','day','dawn','dusk','storm'].map(async name=>{
    const res=await fetch('./env/'+name+'.bin.gz',{signal:AbortSignal.timeout(20000)})
    if(!res.ok) throw Error(name)
    const bytes=new Uint8Array(await res.arrayBuffer())
    const data=bytes[0]===31?new Uint8Array(await new Response(new Blob([bytes]).stream()
      .pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):bytes
    if(data.length!==336*256*4) throw Error(name)
    const tex=new T.DataTexture(data,336,256)
    tex.mapping=T.CubeUVReflectionMapping
    tex.minFilter=tex.magFilter=T.LinearFilter
    tex.needsUpdate=true
    await frame()
    r.initTexture(tex)
    skies.set(name,tex)
  }))
}
export function light(scene:T.Scene) {
  const name=scene.userData.hour??(scene.userData.open?'day':'nest')
  scene.environment=skies.get(name)??null
  scene.environmentIntensity=name==='nest'?.84:.67
}
