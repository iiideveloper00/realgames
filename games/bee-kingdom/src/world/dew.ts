import * as T from 'three'
import type { WithDew } from '../render/air'
import { groundY } from '../game/field'
import { Surface } from './surface'

export function dewLeaf(scene:T.Scene,m:T.Material){
  const g=new Surface()
  g.grid(12,16,1,(u,t,p)=>{
    const x=2*u-1,z=(t-.5)*7
    p.set(x*2.05*Math.sin(t*Math.PI)**.73,.34*x*x+.048*z*z-.024*z*z*z,z)
  })
  const leaf=new T.Mesh(g.geometry(),m)
  const stem=new Surface()
  stem.tube(new T.Vector3(),new T.Vector3(0,1,0),.096,.065,2,7,4,.14)
  const stalk=new T.Mesh(stem.geometry(),m)
  leaf.visible=stalk.visible=false
  scene.add(leaf,stalk)
  return (s:WithDew)=>{
    const d=s.dew
    leaf.visible=stalk.visible=!!d?.on
    if(!d?.on)return
    leaf.position.copy(d.p);leaf.position.y-=d.r*.94
    leaf.scale.setScalar(d.r)
    const base=stalk.position.copy(leaf.position)
    base.z-=3.5*d.r
    const top=base.y+1.617*d.r
    base.y=groundY(base.x,base.z)-1
    stalk.scale.set(d.r,top-base.y,d.r)
  }
}
