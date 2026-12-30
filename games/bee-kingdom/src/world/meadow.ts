import * as T from 'three'
import type { MakeView } from '../game/contract'
import { meadowTarget } from '../render/trail'
import { dewLeaf } from './dew'
import { textures } from './tex'
import { lighting,surfaceMaterial } from './materials'
import { flowers } from './flowers'
import { foliage } from './foliage'
import { forest } from './scan'
import { prairie } from './prairie'
import { oak } from './oak'
import { SplashSites,weather } from './weather'

export const makeMeadow:MakeView=(renderer,state)=>{
  const scene=new T.Scene(), maps=textures(), light=lighting(maps.uniforms)
  const woodland=renderer?forest(scene,light):null
  if(renderer)void woodland!.load(renderer).catch(()=>{ /* Keep the built-in meadow. */ })
  const green=surfaceMaterial(light),petal=surfaceMaterial(light,true)
  const jobs:Array<()=>void>=[]
  const hits=new SplashSites(),sky=weather(scene,light,hits)
  const leaf=dewLeaf(scene,green)
  const field=flowers(scene,green,petal,jobs)
  const leaves=foliage(scene,light)
  const grass=prairie(scene,green,petal,leaves,light,jobs)
  oak(scene,green,leaves,false)
  jobs.push(()=>oak(scene,green,leaves,true))
  // 外部的蜜蜂、光路、粒子會在兩個場景間移動，只釋放自己建的資源。
  const own=new Set<T.Object3D>(scene.children)
  let next=0,density=1,disposed=false
  return {
    scene, ready:maps.ready,
    setTier(t){ density=t.density;light.coverDensity.value=density },
    more(){
      if(disposed || next===jobs.length)return true
      const start=performance.now()
      do{
        const first=scene.children.length
        jobs[next++]()
        for(let i=first;i<scene.children.length;i++)own.add(scene.children[i])
      }while(next<jobs.length && performance.now()-start<2.4)
      return next===jobs.length
    },
    hidden(){return scene.children.filter(o=>!o.visible)},
    update(s,dt,cam){
      meadowTarget(s)
      hits.n=0
      leaf(s)
      field(s,dt,cam,hits)
      woodland?.update(cam,dt)
      grass(cam,density,s,hits)
      sky(s,cam)
    },
    dispose(){
      if(disposed)return
      disposed=true
      const materials=new Set<T.Material>()
      for(const o of own){
        const mesh=o as T.Mesh
        if(mesh.geometry)mesh.geometry.dispose()
        if(mesh.material && !Array.isArray(mesh.material))materials.add(mesh.material)
        if((o as T.InstancedMesh).isInstancedMesh)(o as T.InstancedMesh).dispose()
        if((o as T.DirectionalLight).isDirectionalLight)(o as T.DirectionalLight).dispose()
        scene.remove(o)
      }
      for(const m of materials)m.dispose()
      woodland?.dispose()
      maps.dispose()
      own.clear()
    }
  }
}
