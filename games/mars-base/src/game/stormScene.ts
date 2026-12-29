import { Vector3, Vector4, Quaternion } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { ModView } from '../base/modules'
import { Geo, Kit } from '../geo'
import { M } from '../mats'
import { G, mat, type Lamp } from '../world/materials'
import { CLEAN, GATE, MATE, depart, type StormRun, type Stop } from './storm'
import type { Game } from './game'

const ease=(x:number)=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
const angle=(x:number)=>Math.atan2(Math.sin(x),Math.cos(x))
export function stormScene(g:Game,f:StormRun,path:Stop[]){
  const {hero:h,mate:m,w,gale}=g,{cam,scene,atmo:A,terrain:T,dust}=w
  const old={hour:A.hour,storm:A.storm,stormTarget:A.stormTarget,density:A.density,stormRate:A.stormRate}
  const casters=w.casters,fov=cam.fov,hab=g.view('hab')!
  const greenhouse=g.view('greenhouse')
  const garden=greenhouse && greenhouse.m.z>3 ? greenhouse : undefined
  const prior=G.lamps.filter(l=>l.on && l!==h.lamp && !hab.lamps.includes(l) && !garden?.lamps.includes(l))
  for(const l of prior)l.on=false
  G.cut[3]=0
  const walk=(x:number,z:number)=>new Vector3(x,T.height(x,z),z)
  const anchors=path.map(p=>walk(p.x,p.z))
  const panels=path.slice(0,3).map(({x,z},i)=>{
    const v=new ModView(scene,T,{id:-1-i,kind:'solar',x,z,yaw:[-1.36,-2.38,-1.76][i],
      linked:true,ok:true,built:1,dust:.04},true)
    v.panelMat!.bumpTexture=M.alu.bumpTexture
    w.rocks.clear(x,z,3.6)
    return v
  })
  // 順著地形打樁，銅芯索在兩個絕緣座之間下垂，燈管沿彎處加密。
  const kit=new Kit({alu:M.alu,dark:M.dark,orange:M.orange,white:M.white})
  const {alu,dark,orange,white}=kit.g, bulbs=Array.from({length:12},()=>new Geo())
  const relays:{i:number;arm:ReturnType<Geo['mesh']>}[]=[]
  const lines:{i:number;line:ReturnType<Geo['mesh']>;sag:number;length:number}[]=[]
  let last:Vector3|undefined, count=0
  for(let i=0;i<=GATE;i++){
    const a=path[i-1]??depart(),p=path[i],d=Math.hypot(a.x-p.x,a.z-p.z)
    const n=Math.ceil(d/4.7)
    for(let j=1;j<=n;j++){
      const x=a.x+(p.x-a.x)*j/n,z=a.z+(p.z-a.z)*j/n
      w.rocks.clear(x,z,2.6)
      if(i<3)continue
      const post=j===n,high=post?1.48:.94+.1*Math.sin(count*1.7)
      const q=walk(x+1.14*(p.z-a.z)/d,z-1.14*(p.x-a.x)/d)
      kit.at(q.x,q.y,q.z)
      dark.at(0,.04,0).cyl(post?.21:.105,.19,8).end()
      alu.at(0,high*.5,0).cyl(post?.056:.031,high,8).end()
      orange.at(0,high-.24,0).cyl(post?.086:.058,.14,8).end()
      white.at(0,high+.19,0).cyl(post?.155:.088,.06,8).end()
      if(post){
        for(const side of [-1,1])dark.tube([[side*.31,0,0],[0,.46,0]],.024,5)
        dark.at(0,high-.14,0).cyl(.15,.08,10).end()
        if(i!==MATE && i<GATE)anchors[i].copyFrom(q)
        if(p.job==='link'){
          // 絞盤的偏心把手拉起鬆弛的索，下一段才通電。
          const lever=new Geo().torus(.26,.034,18,6)
          lever.tube([[-.26,0,0],[.26,0,0]],.024)
          lever.at(.21,.09,0).cyl(.042,.2,8).end()
          const arm=lever.mesh('tensioner',scene,M.orange)
          arm.position.set(q.x-.12,q.y+.92,q.z-.19);arm.rotation.x=Math.PI/2
          relays.push({i,arm})
          dark.at(0,.86,0).cyl(.23,.27,12).end()
        }
      }
      kit.end()
      q.y+=high
      bulbs[(i>10?6:i>7?3:0)+count++%3].at(q.x,q.y,q.z).cyl(post?.118:.066,.31,9).end()
      if(last){
        const mid=Vector3.Center(last,q)
        if(j===1&&path[i-1].job==='link'){
          // 兩截在索的最低點相連，捲動時抬高最低點。
          for(const end of [last,q]){
            const line=new Geo().cyl(.044,1,7).mesh('slack',scene,M.orange,false)
            line.position.copyFrom(end);line.position.y-=.24
            line.rotationQuaternion=Quaternion.Identity()
            const sag=end.y-mid.y
            const length=Math.hypot(end.x-mid.x,end.z-mid.z)
            line.metadata={end:line.position.clone(),mid}
            line.scaling.y=length
            lines.push({i:i-1,line,sag,length})
          }
        }else{
          orange.tube([[last.x,last.y-.24,last.z],[mid.x,mid.y-.62,mid.z],[q.x,q.y-.24,q.z]],.032,6,2)
          dark.tube([[last.x,last.y-.30,last.z],[mid.x,mid.y-.72,mid.z],[q.x,q.y-.30,q.z]],.016,5,1)
        }
      }
      last=q
    }
  }
  // 回家時最先亮的是氣閘兩側的跑道燈。
  for(let i=0;i<12;i++)for(const side of [-1,1]){
    const x=side*(1.28+i*.21),z=-6.8-i*1.52,y=T.height(x,z)
    dark.at(x,y+.035,z).cyl(.155,.19,9).end()
    bulbs[9+Math.floor(i/4)].at(x,y+.146,z).cyl(.115,.06,10).end()
  }
  const light=bulbs.map((_,i)=>mat(scene,'wick'+i,{emissive:[2,1,.3],dust:0,cut:false}))
  const fixed=[...kit.build('lifeline',scene,null),...bulbs.map((b,i)=>b.mesh('wick',scene,light[i],false))]
  for(const o of fixed)o.freezeWorldMatrix()
  const tether=new Geo().cyl(.027,1,7).mesh('buddy',scene,M.orange,false)
  tether.rotationQuaternion=Quaternion.Identity()
  const blade=new Geo().box(.088,.072,2.54,.012).mesh('squeegee',scene,M.orange,false)
  blade.parent=panels[0].spin
  // 風牆遮掉日光時，靴底仍保留窄而柔的接觸陰影。
  const shade=mat(scene,'bootShade',{color:[.012,.006,.003],alpha:.52,dust:0,cut:false})
  shade.zOffset=-2;shade.disableDepthWrite=true
  const contact=new Geo()
  for(const side of [-1,1])contact.grid(8,8,(i,j)=>{
    const x=i/4-1,z=j/4-1
    const v=contact.col(1,1,1).v(new Vector3(side*.12+x*.31,.022,z*.46),Vector3.Up(),x,z)
    contact.c[4*v+3]=Math.max(0,1-x*x-z*z)**2
    return v
  })
  const shadows=[h,m].map(()=>{
    const o=contact.mesh('boots',scene,shade,false)
    o.hasVertexAlpha=true;o.receiveShadows=false
    return o
  })
  const own=[...fixed,...shadows,tether,blade,...relays.map(v=>v.arm),...lines.map(v=>v.line)]
  const glow=(r:number,green:number,b:number,range:number):Lamp=>({pos:new Vector3(),color:new Color3(r,green,b),range,power:0,on:true})
  const fill=glow(.85,.91,1,7),amber=glow(1,.51,.12,8),blue=glow(.21,.82,1,7)
  const lamps=[fill,amber,blue]
  G.lamps.push(...lamps)
  const at=path[Math.min(f.i,CLEAN)]
  let yaw=Math.atan2(at.x-f.x,at.z-f.z),time=0,fx=0,hit=0
  h.setVisible(true);h.grounded=true;h.pose='move'
  h.teleport(walk(f.x,f.z),yaw)
  m.make();m.show(true);m.grounded=true
  m.put(f.i<=MATE?anchors[MATE]:walk(f.x+Math.cos(yaw)*1.2,f.z-Math.sin(yaw)*1.2),yaw+Math.PI)
  const mounted=panels.flatMap(v=>v.meshes)
  tether.scaling.y=1.3
  const objects=[...hab.meshes,...(garden?.meshes??[]),...h.meshes,...m.meshes,...mounted,...own]
  const sand=gale.parts()[1]
  w.casters=new Set([...w.rocks.casters,...objects.filter(o=>(o as any).castS || (o as any).cast0)])
  w.stageGround=true
  w.stage=[...objects,A.dome,w.front.parts()[1],dust.parts()[1],sand,...gale.bits.flatMap(b=>b.m),
    ...scene.meshes.filter(o=>o.material===T.mat||o.material===w.rocks.mat||['foot','guide','goalring'].includes(o.name))]
  const warming=[...mounted,...own,...gale.bits.flatMap(b=>b.m)].filter(o=>o.layerMask)
  for(const o of warming){o.computeWorldMatrix(true);o.isReady(true)}
  function ready(){
    for(let i=warming.length-1;i>=0;i--)if(warming[i].isReady(true))warming.splice(i,1)
    return !warming.length
  }
  dust.clear()
  A.stormRate=0
  const focus=new Vector3(),look=new Vector3(),delta=new Vector3(),beam=new Vector4()
  const target=new Vector3()
  const draw=(dt:number,act=-1,progress=0,reveal=0)=>{
    time+=dt;hit*=Math.exp(-6*dt)
    const i=act>=0?act:Math.min(CLEAN,f.i),p=path[i],q=anchors[i]
    const clear=i>GATE?1:i===GATE?ease((progress-.28)/.43):0, pull=ease((reveal-.45)/5.8)
    A.hour=15.5+Math.min(.94,f.time*.005)+clear*1.22+pull*.55
    A.storm=(1-clear)*Math.min(.94,.105+f.time*.004+Math.min(5,i)*.085)
    A.stormTarget=i<3?.97:A.storm
    A.density=.00048+.022*ease((A.storm-.55)/.35)
    const dx=p.x-f.x,dz=p.z-f.z,d=Math.hypot(dx,dz)
    for(const r of relays){
      const turn=act===r.i?ease(progress*1.42):Number(f.i>r.i)
      r.arm.rotation.z=turn*5.6
    }
    for(const {line,i:id,sag,length} of lines){
      if(time>dt && act!==id)continue
      const tight=act===id?ease(progress*1.42):Number(f.i>id)
      const {end,mid}=line.metadata
      delta.set(mid.x-end.x,-sag-.87+.68*tight,mid.z-end.z)
      line.position.copyFrom(end);delta.scaleAndAddToRef(.5,line.position)
      line.scaling.y=Math.hypot(length,delta.y)
      Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3,delta.normalize(),line.rotationQuaternion!)
    }
    const next=path[i+1]
    const turn=act>=0&&next?ease((progress-.72)/.28):0
    const heading=Math.atan2(dx,dz)
    yaw+=angle(heading+(turn?turn*angle(Math.atan2(next.x-f.x,next.z-f.z)-heading):0)-yaw)*Math.min(1,dt*6)
    g.yaw=yaw
    const s=Math.sin(yaw),c=Math.cos(yaw)
    const place=(a:typeof h,x:number,z:number,heading:number,ramp=false)=>{
      a.vel.set((x-a.pos.x)/(dt||1),0,(z-a.pos.z)/(dt||1))
      if(a.vel.lengthSquared()>9)a.vel.normalize().scaleInPlace(2.6)
      a.pos.set(x,ramp?hab.root.position.y+Math.max(0,Math.min(1.52,(z+6.34)*.56)):T.height(x,z),z)
      a.yaw+=angle(heading-a.yaw)*Math.min(1,dt*7)
      a.lookYaw=a.yaw
      a.animate(dt)
    }
    const reach=Math.sin(progress*Math.PI)
    h.reachT=act>=0?reach:0;h.lampOn=A.storm>.51
    const airlock=act===GATE?ease(progress/.48)*(1-ease((progress-.54)/.44)):0
    place(h,f.x*(1-airlock),f.z+(-3.65-f.z)*airlock,airlock>.06?0:yaw+pull*1.95,airlock>0)
    const buddy=i>MATE, wait=anchors[MATE],k=Math.min(1,dt*3)
    const bx=buddy?m.pos.x+(f.x-1.22*c-.48*s-m.pos.x)*k:wait.x
    const bz=buddy?m.pos.z+(f.z+1.22*s-.48*c-m.pos.z)*k:wait.z
    m.windF=h.windF;m.windR=h.windR
    m.reachT=buddy?pull:Math.max(0,Math.sin(time*3))
    if(i>=MATE-1)place(m,bx*(1-airlock)+.38*airlock,bz+(-4.8-bz)*airlock,
      airlock>.06?0:buddy?yaw-pull*1.95:Math.atan2(f.x-bx,f.z-bz),airlock>0)
    if(m.root.isEnabled()!==(i>=MATE-1))m.root.setEnabled(i>=MATE-1)
    for(let j=0;j<2;j++){
      const a=j?m:h,o=shadows[j]
      o.isVisible=airlock===0 && (!j||i>=MATE-1)
      if(o.isVisible){
        o.position.copyFrom(a.pos)
        T.normal(a.pos.x,a.pos.z,delta)
        o.rotation.set(Math.atan2(delta.z,delta.y),0,-Math.atan2(delta.x,delta.y))
      }
    }
    if(i===MATE||pull>.4){
      Quaternion.RotationYawPitchRollToRef(0,-2.16,.24+.45*Math.sin(time*7),m.n.armR.rotationQuaternion!)
    }
    tether.isVisible=buddy && i<=GATE || act===MATE && progress>.35
    if(tether.isVisible){
      Vector3.LerpToRef(h.pos,m.pos,.5,tether.position);tether.position.y+=.96
      m.pos.subtractToRef(h.pos,delta);tether.scaling.y=delta.length()
      Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3,delta.normalize(),tether.rotationQuaternion!)
    }
    target.copyFrom(q)
    target.y+=i<GATE&&i>=3&&i!==MATE?1.69:i===MATE?1.96:2.1
    if(i===GATE)target.set(0,hab.root.position.y+2.82,-3)
    const swept=ease(reveal/1.75)
    blade.isVisible=reveal>0&&reveal<1.8
    blade.position.set(-2.6+swept*5.2,.074,0)
    panels.forEach((v,j)=>{
      const open=act===j?1-ease(progress*1.26):f.i<=j?1:j===0?clear:ease((reveal-j*.64)/1.6)
      if(v.deploy!==open){
        v.deploy=open
        v.wings.forEach((wing,n)=>wing.rotation.z=(n<2?-1:1)*(1-open)*(n%2?-3.05:1.5))
      }
      v.panelMat!.mars.dust=.12+1.64*clear*(1-(j?open:swept))
    })
    const lit=reveal>1.55
    hab.update(dt,time,g.S.sim,lit,1,0,null)
    if(garden && (reveal || time<1.5))garden.update(dt,time,g.S.sim,reveal>2.56,1,0,null)
    for(let j=0;j<light.length;j++){
      const relay=j<3?-1:j<6?7:j<9?10:GATE
      const powered=relay<0 || (act===relay?progress>.51:f.i>relay)
      const pulse=.5+.5*Math.cos(time*4-j*2.094)
      const wave=ease((reveal-1.55-(j>=9?j-9:4-Math.floor(j/3))*.37)/.46)
      const b=lit ? .06+wave*(4+pulse) : clear>.9||!powered ? .06 : 1.6+2.5*pulse
      light[j].emissiveColor.set(b,lit?b*.88:b*.57,lit?b*.56:b*.15)
    }
    // 偏肩跟拍。擦亮後升到兩人身後，讓暖色舷窗、整串航燈和日落一起入鏡。
    const near=ease((9-d)/7),zoom=near*.7+reach*.36
    const back=6.28-zoom,side=1.56+.68*near
    focus.copyFrom(h.pos);focus.y+=1
    cam.position.set(f.x-s*back+c*side,h.pos.y+2.34+near*.48+hit*Math.sin(47*time),f.z-c*back-s*side)
    look.set(f.x+s*3+c*.46,h.pos.y+(i===GATE?2.52:1.90-.32*near),f.z+c*3-s*.46)
    if(i===GATE){
      const a=ease((13-d)/10)*(1-turn)
      Vector3.LerpToRef(look,delta.set(-.38,hab.root.position.y+2.48,-4.5),a,look)
      Vector3.LerpToRef(cam.position,delta.set(3.3,3.15,-14.1),a,cam.position)
    }
    if(reveal){
      Vector3.LerpToRef(cam.position,delta.set(5,7.8,-31),pull,cam.position)
      Vector3.LerpToRef(look,delta.set(-14,2.5,-11.8),pull,look)
    }
    look.subtractToRef(cam.position,delta)
    cam.rotation.set(-Math.atan2(delta.y,Math.hypot(delta.x,delta.z)),Math.atan2(delta.x,delta.z),0)
    cam.fov=.79+.08*pull
    fill.pos.copyFrom(focus).addInPlaceFromFloats(-s,1.62,-c);fill.power=1.2+A.storm*3
    amber.pos.copyFrom(q);amber.pos.y+=1.6;amber.power=2+Math.sin(time*4)+hit*32
    blue.pos.copyFrom(m.pos);blue.pos.y+=2.2;blue.power=i>=MATE-1?2+1.32*Math.cos(time*5):0
    gale.update(dt,true)
    w.env(dt,focus)
    T.update(cam,0);w.rocks.update(cam.position,0)
    fx+=dt
    if(fx>=1/30-.0001){
      if((act>=0 && i<3 || blade.isVisible) && Math.random()<.67){
        const v=blade.isVisible?blade.getAbsolutePosition():q
        dust.puff(v.x,v.y+(blade.isVisible?.13:1.35),v.z+Math.random()-.5,2.2,.48,.3,{s:.15,gs:.8,a:.43,life:.92})
      }
      const l=h.lamp
      dust.update(fx,cam.position,A.storm,h.lampOn?beam.set(l.pos.x,l.pos.y,l.pos.z,14):null,l.dir)
      w.tracks.update(cam.position,false)
      fx=0
    }
  }
  draw(0);A.flushEnv()
  return {draw,ready,target,get yaw(){return cam.rotation.y},impact(){hit=.065;dust.step(h.pos,.8)},
    dispose(){
      w.stage=undefined;w.stageGround=false;w.casters=casters
      w.sg.getShadowMap()!.renderList!.length=0
      for(const o of own)o.dispose()
      for(const v of panels)v.dispose()
      for(const l of lamps)G.lamps.splice(G.lamps.indexOf(l),1)
      for(const l of prior)l.on=true
      shade.dispose()
      for(const v of light)v.dispose()
      h.reachT=m.reachT=h.windR=h.windF=m.windR=m.windF=0
      h.lampOn=false;h.lamp.power=0
      gale.k=0;gale.update(0,false)
      cam.fov=fov;Object.assign(A,old);A.update(0);dust.clear()
    }}
}
