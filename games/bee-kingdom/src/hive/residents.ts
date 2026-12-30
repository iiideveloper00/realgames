import * as T from 'three'
import type { Crowd,GameState } from '../game/contract'
import { CombSpace } from '../game/spacing'
import { CrowdView } from '../bees/crowd'
import { mesh,stream,output } from '../bees/mesh'
import { centers,type Lighting } from './comb'

// 同伴及蜂鏈共用相同的投影分級、步態、翅膜與蠟面接觸陰影。
export function residents(u:Lighting){
  const view=new CrowdView(180,4),obj=view.group
  const F=(k=1)=>new Float32Array(k*180)
  const group:Crowd={cap:180,n:0,pos:F(3),quat:F(4),wing:F(),stride:F(),waggle:F(),heat:F(),scale:F(),pollen:F(),seed:F()}
  const rot=new T.Quaternion(),euler=new T.Euler()
  const plane=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry(),stamp=stream(4,700)
  g.setAttribute('position',plane.attributes.position);g.setIndex(plane.index);g.setAttribute('stamp',stamp.attr)
  const shadow=mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,
    vertexShader:`attribute vec4 stamp;varying vec2 v;
      void main(){
        v=position.xy*2.;
        vec2 d=v*vec2(.67,1.06)*stamp.z;
        float c=cos(stamp.w),s=sin(stamp.w);
        vec2 p=stamp.xy+mat2(c,-s,s,c)*d+vec2(.065,-.098)*stamp.z;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,.087,1.);
      }`,fragmentShader:`varying vec2 v;
      void main(){
        vec2 q=vec2(v.x*(1.+.18*v.y),v.y+.08*v.x*v.x);
        float a=max(0.,1.-dot(q,q));
        gl_FragColor=vec4(.004,.001,0.,.72*a*a);
      ${output}`}))
  shadow.renderOrder=-2
  obj.add(shadow)
  const ids=new Int16Array(centers.length)
  const space=new CombSpace()
  let n=0,baseY=9.75,baseX=0
  function update(state:GameState,changed:boolean,density:number,cam?:T.Camera){
    const c=state.colony
    if(changed){
      n=0;baseY=9.75;baseX=0
      for(let i=0;i<c.kind.length;i++){
        if(!c.kind[i])continue
        ids[n++]=i
        const v=centers[i]
        if(v.y+.044*Math.abs(v.x)<baseY+.044*Math.abs(baseX)){baseY=v.y;baseX=v.x}
      }
    }
    const total=Math.min(Math.floor(n*.175),Math.floor(Math.min(160,c.bees*.265)*Math.min(1,density)))
    g.instanceCount=0
    if(!cam)return
    const links=n?(n<90?7:4):0,t=u.clock.value,player=u.player.value,dance=u.dance.value
    function contact(x:number,y:number,size:number,angle:number){
      if(g.instanceCount<stamp.attr.count)stamp.attr.setXYZW(g.instanceCount++,x,y,size,angle)
    }
    const b=state.bee
    if(b.p.z<.7)contact(b.p.x,b.p.y,1,Math.atan2(b.q.x*b.q.z+b.q.w*b.q.y,b.q.y*b.q.z-b.q.w*b.q.x)+Math.PI)
    space.clear()
    if(state.queen?.on)space.reserve(state.queen.p.x,state.queen.p.y,1.02)
    const companions=state.crowd
    if(companions)for(let i=0;i<companions.n;i++){
      if(Math.abs(companions.pos[i*3+2])>.48)continue
      space.reserve(companions.pos[i*3],companions.pos[i*3+1],state.airflow?.on?1.02:.83)
      const q=rot.fromArray(companions.quat,i*4)
      contact(companions.pos[i*3],companions.pos[i*3+1],companions.scale[i]||1,Math.atan2(q.x*q.z+q.w*q.y,q.y*q.z-q.w*q.x))
    }
    let j=0
    for(let i=0;i<total+links;i++){
      const pair=i>>1,chain=i>=total,side=i%2?1:-1,seed=pair*7.452
      const beat=t*(.65+.21*Math.sin(seed))+seed
      const home=centers[ids[(pair*137+17)%n]]
      let x=home.x-side*(.82+.18*Math.cos(beat)),y=home.y+.31*Math.cos(.73*beat)
      let size=.69+.073*Math.cos(seed),angle=side*1.57+.47*Math.cos(.73*beat)
      if(chain){
        y=baseY-.53-1.07*(i-total)
        x=baseX+.16*Math.sin(.77*(i-total))+.137*Math.sin(1.47*t+y*.34)
        angle=.117*Math.cos(t*1.47+y*.34);size=.86
      }else{
        const visibility=Math.min((Math.hypot(x-player.x,y-player.y)-2.51)*2,
          u.stage.value?(Math.hypot(x-dance.x,y-dance.y)-dance.z)*1.54:1)
        if(visibility<.06)continue
        size*=Math.min(visibility,1)
      }
      const gap=space.room(x,y)
      if(gap<.32 || (x-player.x)**2+(y-player.y)**2<1.56**2)continue
      size=Math.min(size,gap*1.29)
      space.reserve(x,y,size*.77)
      if(!chain)contact(x,y,size,angle)
      group.pos[j*3]=x;group.pos[j*3+1]=y;group.pos[j*3+2]=chain?-.17:0
      const dip=chain?0:Math.max(0,Math.sin(beat))*.29
      rot.setFromEuler(euler.set(Math.PI/2-dip,0,-angle,'ZXY')).toArray(group.quat,j*4)
      group.scale[j]=size;group.seed[j]=seed;group.stride[j]=beat*.61;group.wing[j]=.04;group.waggle[j]=.06
      j++
    }
    group.n=j
    stamp.send(g.instanceCount)
    view.update(group,cam,t)
  }
  return {obj,update}
}
