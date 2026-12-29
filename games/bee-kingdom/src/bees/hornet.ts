import * as T from 'three'
import type { Hornet as HornetState } from '../game/contract'
import { HeroBee } from './hero'
import { aura,flightBody,sunlight } from './queen'
import { tau,V } from './mesh'

export class Hornet {
  private rig=new HeroBee('hornet')
  private b=flightBody()
  group=this.rig.group
  private stars=new T.Group()
  private previous=V()
  private recoil=0
  private last=-1
  constructor(){
    for(let i=0;i<5;i++){
      const a=i*tau/5,glow=aura()
      glow.scale.setScalar(.13)
      glow.position.set(.37*Math.sin(a),.39+.063*Math.cos(a),.34*Math.cos(a)-.5)
      this.stars.add(glow)
    }
    this.group.add(this.stars);this.group.visible=false
  }
  update(h:HornetState,t:number,sun:T.Vector3=sunlight){
    this.group.visible=h.on&&h.mode!=='gone'
    if(!this.group.visible){this.last=-1;this.recoil=0;return}
    const b=this.b,dizzy=h.mode==='dizzy',trapped=h.mode==='balled',chase=h.mode==='chase'
    b.p.copy(h.p);b.q.copy(h.q);b.t=h.t
    const dt=t-this.last
    // 被守衛嚇退時，量身體沿自身後方的速度，切鏡、重玩不繼承後仰。
    const speed=this.last>=0&&dt>0&&dt<.2?this.previous.subVectors(h.p,this.previous).dot(b.v.set(0,0,1).applyQuaternion(h.q))/dt:0
    b.v.set(0,0,0)
    this.previous.copy(h.p);this.last=t
    this.recoil=h.mode==='hover'&&dt>=0&&dt<.2?Math.max(this.recoil*Math.exp(-4*dt),T.MathUtils.smoothstep(speed,3,8)):0
    b.waggle=trapped?1:0;b.wing=trapped?.38:dizzy?.65:1
    b.p.y+=dizzy?.52*Math.sin(9*t):trapped?.12*Math.cos(46*t):.14*Math.sin(4*t)
    this.rig.fever.value=h.heat*.23
    this.rig.update(b,1/60,t,sun)
    this.group.rotateX(chase?-.28:trapped?.35*Math.cos(t*41):.079*Math.sin(t*4)+.61*this.recoil)
    if(h.mode==='hover')this.group.rotateY(.085*Math.sin(t*3.1))
    if(trapped){
      // 偶爾從相反的兩面探出觸角或尾尖，完全成團後才開始。
      const kick=Math.sin(t*3.6)
      this.group.translateZ((kick<0?2.47:2.09)*kick**5*T.MathUtils.smoothstep(h.t,.96,1.6))
    }
    this.group.rotateZ(dizzy?.83*Math.sin(6*t):trapped?.48*Math.sin(38*t):.05*Math.cos(4*t))
    this.stars.visible=dizzy;this.stars.rotation.y=7*t
  }
  hidden(){return [this.group,this.stars]}
  dispose(){this.rig.dispose()}
}
