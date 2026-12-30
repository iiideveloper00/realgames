import { cling } from '../game/levels/rain'
import { beeLight } from '../bees/workers'
import { setReflection } from '../render/reflection'
import { loadMaterials } from '../world/tex'
import { sunHeight } from '../render/air'
import { Group, Mesh, Quaternion, ShaderMaterial, Vector3 } from 'three'
import { HeroBee } from '../bees/hero'
import { CrowdView } from '../bees/crowd'
import { SwarmView } from '../bees/swarm'
import { Hornet } from '../bees/hornet'
import { Queen } from '../bees/queen'
import type { GameState, Place, View } from '../game/contract'
import type { Engine } from '../render/engine'
import { Fx } from '../render/fx'
import { Ring, Trail } from '../render/trail'
import { makeMeadow } from '../world/meadow'

type Slot = { view?:View; ready?:Promise<void>; compiled:boolean; more:boolean }
const slot=():Slot=>({compiled:false,more:false})
const up=new Vector3(0,1,0), front=new Vector3(0,0,1)

export class Stage {
  private views={ meadow:slot(), hive:slot() }
  private actors=new Group()
  private hero=new HeroBee()
  private hangingPoint=new Vector3()
  private hangingPose=new Quaternion()
  private walker={} as GameState['bee']
  private crowd=new CrowdView()
  private swarm=new SwarmView()
  private queen=new Queen()
  private hornet=new Hornet()
  private trail=new Trail()
  private ring=new Ring()
  private sun=new Vector3()
  private water={value:0}
  private turn=false
  readonly fx=new Fx()
  constructor(private engine:Engine) {
    // 只對主角腹節做網點透明，維持原本深度寫入和預編譯流程。
    this.hero.group.traverse(obj=>{
      if(!(obj instanceof Mesh) || !(obj.material instanceof ShaderMaterial)) return
      const m=obj.material
      if(!m.uniforms.honey || !obj.geometry.hasAttribute('info') || !m.fragmentShader.includes('vInk')) return
      m.uniforms.carriedWater=this.water
      m.fragmentShader='uniform float carriedWater;\n'+m.fragmentShader.replace(/void\s+main\s*\(\s*\)\s*\{/,`void main(){
        if(carriedWater>0. && abs(vInk.x-2.)<.5) {
          float mask=fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403)));
          if(mask<.55*carriedWater)discard;
        }`)
    })
    this.actors.add(this.hero.group,this.crowd.group,this.swarm.group,this.queen.group,
      this.hornet.group,this.trail.mesh,this.ring.mesh,this.fx.group)
  }
  private loading?:Promise<void>
  prepareAll(s:GameState){
    return this.loading??=Promise.all([this.prepare('meadow',s),this.prepare('hive',s)]).then(()=>{})
  }
  ready(_place:Place) { return this.views.meadow.compiled && this.views.hive.compiled }
  prepare(place:Place,s:GameState) {
    const job=this.views[place]
    return job.ready??=this.load(job,place,s)
  }
  private async load(job:Slot,place:Place,s:GameState) {
    const make=place==='meadow'?makeMeadow:(await import('../hive/hive')).makeHive
    const view:View=make(this.engine.renderer,s)
    job.view=view
    view.setTier(this.engine.tier)
    // 兩邊燈光不同，連藏起來的蜂群也要各編一次。預編不搬走飛行中的主角。
    const hidden=view.hidden.bind(view)
    view.hidden=()=>hidden().concat(this.actors)
    job.more=true
    // 貼圖解碼與編譯互不依賴，慢網路上也能先用等待時間準備著色器。
    const assets=Promise.all([view.ready,loadMaterials(this.engine.renderer)])
    // 等分批建立的花冠和第二棵樹也入列，避免初次切鏡才出現新的材質組合。
    while(job.more) await new Promise(requestAnimationFrame)
    await Promise.all([assets,this.engine.compile(view)])
    this.engine.warm(view,this.actors)
    job.compiled=true
  }
  more() {
    const v=this.views
    this.turn=!this.turn
    const j=v.hive.more && (this.turn || !v.meadow.more)?v.hive:v.meadow
    if (j.more && j.view) j.more=!j.view.more()
  }
  update(s:GameState,dt:number,showBee=true) {
    const view=this.views[s.place].view!, cam=this.engine.cam, t=s.time
    if (this.actors.parent!==view.scene) view.scene.add(this.actors)
    this.engine.applyCam(s.cam)
    setReflection(s)
    view.update(s,dt,cam)
    const hive=s.place==='hive', a=s.weather.sun
    if (hive) this.sun.set(-.4,.8,.5)
    else this.sun.set(Math.sin(a),Math.tan(sunHeight(s.weather.day)),-Math.cos(a)).normalize()
    beeLight.value.copy(this.sun).normalize()
    this.water.value=s.bee.water??0
    this.hero.group.visible=showBee
    this.hero.group.scale.setScalar(!hive && s.dance.on?1.68:1)
    if (showBee) {
      const b=s.bee
      // 行走時讓腳跟著步幅，深入花蕊才伸口器。模擬仍鎖在同一次採集動作。
      const walking=s.target?.icon==='foxglove' && b.mode==='collect' && (b.t<.42 || b.t>.88)
      const hanging=s.level==='rain' && s.phase==='show' && s.target?.icon==='rain' && !hive
      const pose=walking||hanging?Object.assign(this.walker,b):b
      if(hanging){
        cling(b.p,0,this.hangingPoint,this.hangingPose)
        pose.p=this.hangingPoint;pose.q=this.hangingPose
      }
      if(walking) pose.mode='walk'
      this.hero.update(pose,dt,t,this.sun)
    }
    this.crowd.update(s.crowd,cam,t,!hive && s.swarm.on && s.crowd.n===12)
    this.swarm.update(s.swarm,t,cam)
    this.queen.update(s.queen,t,this.sun,hive?s.bee.p:undefined)
    this.hornet.update(s.hornet,t,this.sun)
    const target=s.target
    if (target && target.place===s.place && (s.phase==='play'||s.phase==='intro')) {
      const hue=target.icon==='heat'?0xff4422:s.coach.nudge?0xffed99:0xffc550
      this.trail.update(s.path,t,hive?.58:1,hue)
      let normal=hive || s.dance.on || target.icon==='home' || target.icon==='tree'?front:up
      for (let i=0;!hive && i<s.flowers.length;i++) {
        const f=s.flowers[i]
        if (f.p.distanceToSquared(target.p)<1 || (target.icon==='sunflower' && f.kind==='sunflower' && f.p.distanceToSquared(target.p)<f.r*f.r)) { normal=f.n; break }
      }
      if (s.dance.on || s.beat.on || s.bee.mode==='fan' || s.bee.mode==='cling' || target.dist<=target.r || s.bee.mode==='collect')
        this.ring.mesh.visible=false
      else this.ring.update(target.p,normal,target.r,t,hue)
    } else this.trail.mesh.visible=this.ring.mesh.visible=false
    for (let i=0;i<s.events.length;i++) {
      const e=s.events[i]
      this.fx.emit(e.type,e.p,e.k)
    }
    this.fx.update(dt,s,cam)
    return view.scene
  }
}
