import * as T from 'three'
import { HeroBee } from './hero'
import type { BeeState,GameState } from '../game/contract'
import { V,mesh,output } from './mesh'

export const sunlight=V(.54,.73,-.45).normalize()
export function flightBody():BeeState{
  return {p:V(),q:new T.Quaternion(),v:V(),mode:'fly',wing:1,pollen:0,basket:0,nectar:0,stride:0,waggle:0,t:0}
}
export function aura(){
  return mesh(new T.PlaneGeometry(4.5,4.5),new T.ShaderMaterial({
    uniforms:{strength:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v; void main(){v=uv-.5;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
      p.xy+=position.xy*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,
    fragmentShader:`uniform float strength;varying vec2 v;void main(){float r=dot(v,v);
      gl_FragColor=vec4(1.24,.68,.094,strength*.38*exp(-17.*r)*(1.-smoothstep(.12,.25,r)));
    ${output}`}))
}
export class Queen {
  private rig=new HeroBee('queen')
  private b=flightBody()
  private wall=new T.Quaternion().setFromAxisAngle(V(1,0,0),Math.PI/2)
  private halo=aura()
  group=this.rig.group
  constructor(){this.halo.material.uniforms.strength.value=.25;this.group.add(this.halo);this.group.visible=false}
  update(q:GameState['queen'],t:number,sun:T.Vector3=sunlight,player?:T.Vector3){
    this.group.visible=q.on
    if(!q.on)return
    const b=this.b
    b.p.copy(q.p);b.q.copy(q.q)
    // 女王沒有 mode。巢內迎接時的位置在 z=0，未轉向前先讓背朝洞外。
    const landed=q.p.z===0&&q.p.y>0&&q.p.y<10
    // At the greeting the interaction target is the queen's centre. Let her
    // step aside as the worker arrives, keeping the marker and hit radius intact.
    if(player && q.p.z===0){
      const dx=b.p.x-player.x,dy=b.p.y-player.y
      if(Math.abs(dy)<1.43 && Math.abs(dx)<1.43){
        b.p.x=player.x+(dx<0?-1:1)*Math.max(Math.abs(dx),Math.sqrt(1.43**2-dy*dy))
      }
    }
    b.mode=landed?'rest':'fly';b.wing=landed?0:1
    if(landed&&Math.abs(q.q.w)>.999)b.q.copy(this.wall)
    if(!landed)b.p.y+=.047*Math.sin(5.1*t)
    b.t=t
    this.rig.update(b,1/60,t,sun)
    this.halo.scale.setScalar(.51+.024*Math.sin(3.2*t))
  }
  hidden(){return [this.group]}
  dispose(){this.rig.dispose()}
}
