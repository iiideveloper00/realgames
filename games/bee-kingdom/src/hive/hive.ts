import * as T from 'three'
import type { MakeView } from '../game/contract'
import { lighting,Comb } from './comb'
import { hollow,air,danceTrail } from './hollow'
import { residents } from './residents'

export const makeHive:MakeView=(_renderer,initial)=>{
  const scene=new T.Scene(),root=new T.Group(),u=lighting()
  scene.background=new T.Color(0x160904)
  scene.add(root)
  scene.userData.hivePlayer=u.player.value
  const comb=new Comb(root,u),neighbors=residents(u)
  const cave=hollow(u),dust=air(u),trail=danceTrail(u)
  root.add(cave,neighbors.obj,dust,trail)
  let density=1,blowing=false,previous=initial.colony
  function update(s:typeof initial,_dt=0,cam?:T.PerspectiveCamera){
    const c=s.colony,d=s.dance,a=s.airflow
    // 風停後保留完成的風道，換巢、重玩時清除。第三道完成即全巢冷卻。
    if(previous!==c||s.time<u.clock.value||s.weather.heat>u.heat.value){
      u.passes.value=0;blowing=false
    }
    if(blowing&&!a.on&&u.passes.value<2)u.cooled.value[u.passes.value++].copy(u.wind.value)
    previous=c;blowing=a.on
    u.clock.value=s.time;u.player.value.copy(s.bee.p);u.heat.value=s.weather.heat
    u.wind.value.set(a.from.x,a.from.y,a.to.x,a.to.y)
    u.breeze.value=a.on?a.k:0
    cave.material.uniforms.sheetCount.value=cave.geometry.instanceCount=6+Math.min(4,c.sheets)
    dust.geometry.instanceCount=108+Math.floor(326*density)
    u.stage.value=+d.on;u.dance.value.set(d.center.x,d.center.y,Math.max(3,d.length*.7))
    trail.visible=d.on
    if(d.on){
      const q=trail.material.uniforms
      trail.position.copy(d.center);trail.position.z+=.116
      q.angle.value=d.angle;q.span.value=d.length;q.run.value=d.run
    }
    neighbors.update(s,comb.update(c,s.time),density,cam)
  }
  update(initial)
  return {
    scene,ready:Promise.resolve(),update,
    setTier(t){density=Math.min(1.25,t.density)},
    more(){return true},
    hidden(){return [root]},
    dispose(){
      // 主角和同伴由主迴圈跨場景共用，只釋放蜂巢自己建立的物件。
      root.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}})
      root.removeFromParent()
    }
  }
}
