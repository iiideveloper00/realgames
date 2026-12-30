import * as T from 'three'
import {budget,nextFrame} from './upload'

// A visible parent alone is insufficient. Three culls terrain chunks and skips
// zero-instance draws. Pre-submit each vertex layout and index buffer under cover.
export async function warmDraws(r:T.WebGLRenderer,scene:T.Scene,cam:T.Camera,
  target:T.WebGLRenderTarget,seen:WeakSet<object>){
  const restore:(()=>void)[]=[],groups:T.Mesh[][]=[]
  let bytes=budget
  scene.traverse(o=>{
    const visible=o.visible,culled=o.frustumCulled
    restore.push(()=>{o.visible=visible;o.frustumCulled=culled})
    o.visible=true;o.frustumCulled=false
    if(!(o instanceof T.Mesh))return
    const g=o.geometry as T.BufferGeometry
    if(g instanceof T.InstancedBufferGeometry&&g.instanceCount===0){
      g.instanceCount=1
      restore.push(()=>{g.instanceCount=0})
    }
    let cost=0
    for(const a of [g.index,...Object.values(g.attributes)]){
      if(!a)continue
      const b=a instanceof T.InterleavedBufferAttribute?a.data:a
      if(!seen.has(b)){cost+=b.array.byteLength;seen.add(b)}
    }
    if(!groups.length||cost+bytes>budget){groups.push([]);bytes=0}
    bytes+=cost;groups[groups.length-1].push(o)
  })
  try{
    scene.updateMatrixWorld(true)
    r.setRenderTarget(target)
    await r.compileAsync(scene,cam)
    for(const list of groups)for(const o of list)o.visible=false
    for(const list of groups){
      await nextFrame()
      r.setRenderTarget(target)
      r.setScissor(0,0,4,4);r.setScissorTest(true)
      for(const o of list)o.visible=true
      r.render(scene,cam)
      for(const o of list)o.visible=false
    }
  }finally{
    r.setScissorTest(false);r.setRenderTarget(null)
    for(const fn of restore)fn()
  }
}
