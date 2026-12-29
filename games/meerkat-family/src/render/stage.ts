import * as T from 'three'
import {Herd,FUR_Q} from '../animal/herd'
import {Sky} from './sky'
import {U,hookCasters} from './shared'
import {Burrow} from './burrow'
import {floorOf} from '../game/home'
import {Land,Grass,textures,put,type Maps} from './land'
import {Wildlife} from './wildlife'
import {Effects} from './effects'
import {View} from '../game/camera'
import {ground,angle,clamp} from '../game/world'
import {sizeAt,roster} from '../game/family'
import type {Game} from '../game/game'

const pitSteps=[1,5,10,16]
export class Stage{
  r:T.WebGLRenderer;scene=new T.Scene();view=new View()
  herd:Herd;sky:Sky;land:Land;grass:Grass;den:Burrow;wild:Wildlife;fx:Effects
  fr=new T.Frustum();pm=new T.Matrix4();focus=new T.Vector3();head=new T.Vector3()
  fullGrass:Grass['cells'];shortGrass?:Grass['cells'];lastPit=-1
  castDay=-1;castCount=-1;epoch=-1;g:Game;frame=0;low=false
  static async create(g:Game){
    const r=new T.WebGLRenderer({canvas:document.getElementById('c') as HTMLCanvasElement,antialias:true,alpha:false})
    r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
    const [coat,maps]=await Promise.all([Herd.load(r).catch(()=>Herd.load(r)),textures(r)])
    const stage=new Stage(g,r,coat,maps)
    await stage.warm()
    return stage
  }
  constructor(g:Game,r:T.WebGLRenderer,coat:T.Texture,maps:Maps){
    this.g=g;this.r=r;const scene=this.scene
    hookCasters(r,scene)
    this.sky=new Sky(r,scene);this.sky.setShadow(1024,26)
    this.land=new Land(scene,maps);this.grass=new Grass(this.land.root,maps)
    this.fullGrass=this.grass.cells
    this.den=new Burrow(scene,maps);this.wild=new Wildlife(this.land.root,maps,scene);this.fx=new Effects(scene)
    this.herd=new Herd(r,scene,coat)
    this.cast()
    FUR_Q.tri=99000;FUR_Q.shells=[13,6,2];FUR_Q.cover=1.58
    this.resize(1)
  }
  cast(){
    const h=this.herd,g=this.g
    if(this.castCount===g.count&&this.castDay===g.day)return
    h.clear();this.castDay=g.day;this.castCount=g.count
    for(let i=0;i<g.count;i++){
      const a=roster[i],size=sizeAt(i,g.day)
      const m=h.add(i>=7&&i<14&&size<.78?'kit':'meerkat',a.look,size)
      const r=m.rig,update=r.update.bind(r),actor=g.actors[i]
      // Herd 按成員順序更新。先算成體，再取同一格的嘴，避免快跑時幼崽落後一格。
      r.update=(dt,floor,pose=true)=>{
        if(!m.visible)return
        if(actor.carrier>=0){
          const adult=h.all[actor.carrier].rig
          r.pos.x=adult.mouth.x;r.pos.z=adult.mouth.z;r.yaw=adult.yaw+Math.PI/2
          actor.carriedAt(adult.mouth,size)
          r.airY=0;floor=actor.onFloor
        }
        // 支撐腳每格鎖定世界座標，只省掉遠景關節矩陣。
        const far=i>0&&actor.carrier<0&&(!m.shown||m.dist>12)&&!actor.lift
        update(dt,floor,pose&&(!far||(this.frame+i)%3===0||this.epoch!==g.epoch))
      }
      m.hero=i===0;m.rig.kink=a.kink;h.relook(m)
      m.rig.onFoot=(_,p,yaw,v)=>this.fx.foot(g,p,yaw,v,i===0)
    }
  }
  resize(scale:number){
    const w=innerWidth,h=innerHeight,pixel=Math.min(devicePixelRatio,Math.sqrt(800000/(w*h)))*scale
    this.view.resize(w,h);this.r.setSize(Math.round(w*pixel),Math.round(h*pixel),false)
    FUR_Q.asp=w/h;FUR_Q.tri=this.low?76000:99000
  }
  async warm(){
    const {r,scene,view,herd}=this
    for(let i=0;i<18;i++)this.update(1/30)
    herd.warm()
    const back=[T.BackSide,T.FrontSide,T.DoubleSide]
    const rt=new T.WebGLRenderTarget(4,4),promises:Promise<unknown>[]=[]
    const restore:Array<()=>void>=[]
    scene.traverse(o=>{
      const m=o as T.Mesh
      if(!m.isMesh&&!(o instanceof T.Group))return
      const visible=o.visible,cull=o.frustumCulled
      o.visible=true;o.frustumCulled=false
      restore.push(()=>{o.visible=visible;o.frustumCulled=cull})
      if(m instanceof T.InstancedMesh&&m.count===0){m.count=1;restore.push(()=>{m.count=0})}
    })
    r.setRenderTarget(rt)
    scene.traverse(o=>{
      const m=o as T.Mesh,base=m.material as T.MeshLambertMaterial
      if(!m.isMesh||!m.castShadow)return
      const d=(m.customDepthMaterial||new T.MeshDepthMaterial()) as T.MeshDepthMaterial
      m.customDepthMaterial=d;d.side=(base.shadowSide??back[base.side]) as T.Side;d.map=base.map??null;d.alphaTest=base.alphaTest
      m.material=d;promises.push(r.compileAsync(m,view.cam,scene));m.material=base
    })
    r.setRenderTarget(null)
    promises.push(r.compileAsync(scene,view.cam))
    await Promise.all(promises)
    r.render(scene,view.cam)
    for(const f of restore)f()
    rt.dispose()
    r.shadowMap.autoUpdate=false
    this.draw(1/60)
  }
  update(dt:number){
    const g=this.g,p=g.hero,cam=this.view.cam,h=this.herd,base=g.den?floorOf[0]:ground
    this.cast()
    const sky=g.mode==='title'?(g.data.stars[4]?'dusk':'dawn'):g.stage.sky
    FUR_Q.tri=g.level===5||g.level===3?69000:this.low?76000:99000
    if(this.sky.name!==sky)this.sky.set(sky)
    U.uTime.value=g.clock
    U.uFocus.value.set(p.x,base(p.x,p.z),p.z)
    this.sky.update(dt,U.uFocus.value)
    U.uFog.value.x=(g.den?.0004:this.sky.cur.fog*2.05)*(1-g.rise*.32)
    U.uWind.value.set(1.3+g.rise*2,0,.4)
    const cloud=g.mode==='play'&&g.level===4&&g.round===3?g.kind==='cloud'?clamp(g.time*.32):1:0
    this.sky.sun.intensity=this.sky.cur.sunI*(1-.58*cloud)
    this.r.toneMappingExposure=this.sky.cur.exp*(1-.23*cloud)
    U.uCloud.value=this.sky.cur.cloud+.3*cloud
    this.view.update(g)
    FUR_Q.tanH=Math.tan(cam.fov*Math.PI/360);FUR_Q.pxm=this.r.domElement.height/(2*FUR_Q.tanH)
    this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    const reset=this.epoch!==g.epoch
    for(let i=0;i<h.all.length;i++){
      const m=h.all[i],a=g.actors[i],r=m.rig,w=r.want,s=a.pose
      m.ground=g.den?a.onFloor:undefined;m.visible=a.sink<1.43
      const dx=a.x-p.x,dz=a.z-p.z,front=dx*Math.sin(g.yaw)+dz*Math.cos(g.yaw)
      const near=front>0&&front<4&&Math.abs(dx*Math.cos(g.yaw)-dz*Math.sin(g.yaw))<front*.577
      const clear=i&&g.live&&!g.den&&a.carrier<0&&i!==g.carried
      m.fade=clear?clamp((Math.hypot(cam.position.x-a.x,cam.position.z-a.z)-.85)/.75):1
      if(clear&&near&&g.level<5&&i!==7+g.round&&g.kind!=='carry'&&g.kind!=='rescue')m.fade*=.12
      if(!m.visible)continue
      if(reset){
        r.place(a.x,a.z,a.yaw,m.ground||base)
        r.w.stand=+(s==='stand'||s==='sun'||!i&&g.rise===1)
        r.w.sun=+(s==='sun')
      }
      r.pos.x=a.x;r.pos.z=a.z;r.yaw=a.yaw;r.speed=a.speed;r.yawRate=a.rate
      w.stand=+(s==='stand'||s==='sun');w.sun=+(s==='sun')
      w.feed=+(s==='feed');w.dig=+(s==='dig');w.sit=+(s==='sit')
      w.lie=+(s==='lie');w.shake=+(s==='shake')
      w.crouch=+(s==='dive');r.sink=a.sink
      w.brace=+(s==='brace');w.curl=+(s==='curl');w.puff=+(s==='puff')
      w.side=a.roll/1.42
      r.tailUp=s==='puff'||g.kind==='lap'&&i===9?1:0
      if(g.mode==='title'){
        if(i===6&&g.clock%10>7){w.stand=w.sun=0;w.side=.77;w.lie=1}
        if(i===3&&g.clock%8>6.6){w.shake=1;w.sun=0;w.sit=1}
      }
      const leap=!i&&g.kind==='bite'&&g.time<.4
      w.air=+(leap||s==='dive'||a.lift>.01||a.carrier>=0);r.airY=leap?.38*Math.sin(g.time*7.85):a.lift;r.airPitch=s==='dive'?-.7:0
      r.headLow=i===6&&s==='sun'?clamp((Math.sin(g.clock*1.23)-.65)*3):0
      r.jaw=s==='feed'?.36+.32*Math.sin(g.clock*25):0
      r.wag=a.wag||(g.reunion||g.den?.47:0)
      if(!i&&g.watch)m.lookAt(this.head.set(p.x+Math.sin(g.yaw)*6,base(p.x,p.z)+(g.snake?.7:2.78),p.z+Math.cos(g.yaw)*6))
      else if(i&&g.startle>0||i===6&&g.kind==='share')m.lookAt(this.head.set(p.x,base(p.x,p.z)+.8,p.z))
      else if(s==='puff')m.lookAt(this.head.set(g.foe.x,ground(g.foe.x,g.foe.z)+1.25,g.foe.z))
      else if(g.kind==='flock')m.lookAt(this.head.set(p.x+3,base(p.x,p.z)+6,p.z+12))
      else m.lookAt(null)
      if(g.level===5&&g.kind==='call'&&i===7&&g.time<dt*1.1)r.bark()
      if(g.alarm&&g.time<dt*1.1&&i===(g.level===1||g.retry?1:0))r.bark()
    }
    if(reset){
      this.fx.prints.count=this.fx.index=0
      for(const grain of this.fx.particles)grain.t=0
    }
    h.update(dt,base,cam,this.fr,26)
    this.epoch=g.epoch
    if(reset){
      this.land.update(g);this.lastPit=-1
      if(g.level===4&&g.mode==='play'&&!g.den){
        this.shortGrass??=this.fullGrass.map(cell=>({...cell,items:cell.items.filter((_,i)=>i%2===0).map(p=>({...p,h:p.h*.44}))}))
        this.grass.cells=this.shortGrass
      }else this.grass.cells=this.fullGrass
      this.grass.lastX=999
    }
    // 共用地形的舊坑位採舊關卡編號，改用本關挖掘事件推進同一個批次。
    if(g.level===1&&g.mode==='play'&&!g.den){
      const ids=pitSteps,m=this.land.pits
      if(g.step!==this.lastPit||g.time<1.25&&ids.includes(g.step)){
        this.lastPit=g.step;m.count=0
        for(let i=g.step>=16?1:0;i<4&&ids[i]<=g.step;i++){
          const id=ids[i],b=g.stage.steps[id].from,s=clamp(id===g.step?g.time/1.2:1,.01,1)
          put(m,b.x,ground(b.x,b.z)+.01,b.z,s*.86,.35+s*.75,s*.86,i*1.7)
        }
        if(m.count)m.instanceMatrix.needsUpdate=true
      }
    }
    if(g.den){
      this.den.mark=g.digs===3?-1:g.rooms
      for(let i=0;i<this.den.want.length;i++){
        const v=i<g.rooms?1:i>g.rooms?0:g.digs===1?.4:g.digs===2?.7:g.digs===3?1:0
        this.den.want[i]=v
        if(reset)this.den.open[i]=v
      }
    }
    this.den.update(g,h,dt)
    if(g.den)this.wild.snake.mesh.visible=false
    else{
      if(reset||this.frame%2===0)this.grass.update(cam,g.yaw)
      this.wild.update(g,h,dt,this.fr,cam.position)
    }
    this.fx.update(g,dt,h)
  }
  draw(dt:number){
    this.update(dt)
    this.r.shadowMap.needsUpdate=this.frame++%2===0
    this.r.render(this.scene,this.view.cam)
  }
}
