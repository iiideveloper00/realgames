import { BufferGeometry, Float32BufferAttribute, Group, InstancedMesh, Mesh, Object3D } from 'three'
import { G, clamp, lerp, rng, smooth, wrap } from '../core/g'
import { buzz } from '../core/haptic'
import { fissureX, ground, noise2 } from '../world/terrain'
import type { Actor } from './actor'
import { Cancel, type Game } from './game'
import type { Missions } from './missions'
import { save, settle, type CrownRun } from './save'

// 兩聲呼救、倒木、等候的草食龍、落石、橋頭、對岸。
const road = [[-209,-108],[-250,-156],[-200,-201],[-132,-168],[-90,-110],[-36,-120],[0,-42],[0,18]] as const
const last = road.length - 2
const bearing = (i: number) => Math.atan2(road[i+1][0]-road[i][0], road[i+1][1]-road[i][1])
const deck = (x: number, z: number) => 2.48 + 1.95 * Math.sin(Math.PI * (z+38)/44)
  + .13*noise2(x*.36,z*.29) + .052*noise2(x*1.8,z*1.3)
const floor = (x: number, z: number) => Math.abs(x)<5.4 && z>=-38 && z<=6 ? Math.max(ground(x,z),deck(x,z)) : ground(x,z)

// 橋面、斷崖和拱腹共用一圈頂點，頂面高度也供腳掌與光路取樣。
function arch() {
  const geo = new BufferGeometry(), pos: number[] = [], uv: number[] = [], color: number[] = [], index: number[] = []
  const width = 24, ring = 2*(width+1)
  for (let j=0; j<=88; j++) {
    const z = -38+j*.5
    for (let k=0; k<ring; k++) {
      const top = k<=width, u = (top ? k : ring-1-k)/width*2-1
      const x = u*(5.7 + .58*noise2(u*3,z*.25) + .24*noise2(u,z*1.4))*(top ? 1 : .91)
      const y = top ? deck(x,z) : 2.66 - .018*(z+16)**2 + .35*noise2(x,z*.48)
      pos.push(x, y, z)
      // 沿兩側斷面展開岩紋，拱腹的取樣略微錯開。
      uv.push((x + (top ? 0 : Math.sign(u)*(deck(x,z)-y)) + .16*noise2(x,z*.26))*.31,(z+.42*noise2(x*.24,z*.13))*.34)
      const shade=top ? .96+.04*noise2(x,z) : .77
      color.push(shade,shade,shade)
      if (j) {
        const a = (j-1)*ring+k, b = (j-1)*ring+(k+1)%ring
        index.push(a,a+ring,b,b,a+ring,b+ring)
      }
    }
  }
  geo.setAttribute('position',new Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new Float32BufferAttribute(color,3))
  geo.setIndex(index); geo.computeVertexNormals()
  return geo
}

function resume(): CrownRun {
  const r = save.march
  if (!r || !Number.isInteger(r.step) || r.step<0 || r.step>last) return { step:0, clean:0, skips:0 }
  return { step:r.step, clean:clamp(r.clean|0,0,2), skips:clamp(r.skips|0,0,r.step) }
}

export class March {
  readonly floor = floor
  readonly group = new Group()
  private restore: () => void
  private bridge = arch()
  private log: Object3D
  private rocks = new Group()
  private herd: Actor[] = []
  private age = 0
  private dust = 0
  private clean = false
  private manual = false
  private waiting = 0
  private queued = false
  private alarm = 0
  private crossing = 0
  private shower = 0
  private flash = 0
  private surge = 0
  private wind = G.uWind.value.z
  ready = false
  assisted = false
  strayed = false
  phase: 'walk' | 'ram' | 'meet' | 'vista' | 'won' = 'walk'
  get step() { return this.run.step }
  get erupting() { return this.step >= 5 && this.phase !== 'won' }
  private get barrier() { return this.step === 2 || this.step === 4 }
  constructor(readonly g: Game, public run: CrownRun) {
    g.march = this
    this.restore = g.plants.clearPass(road)
    g.scene.add(this.group)
    g.hud.root.classList.add('march')
    G.uWind.value.z = .76
    g.plants.view = 1
    const p = g.player, yaw = bearing(this.step), [x,z] = road[this.step]
    p.floor = floor; p.ghost = true; p.place(x,z,yaw); g.cy = yaw; g.snapCam()
    this.log = g.props.fallen()
    this.log.scale.set(1.85,1.85,2.4)
    this.group.add(this.log,this.rocks)
    const stone = new Mesh(this.bridge,g.fx.basalt)
    stone.castShadow=stone.receiveShadow=true
    this.group.add(stone)
    const random = rng(738), transform = new Object3D()
    for (let v=0; v<3; v++) {
      const bank = g.props.stones(12,v,true), pile = g.props.stones(3,v)
      for (let i=0; i<12; i++) {
        const side = i%2 ? 1 : -1, t = -36 + i*3.5 + random()*4
        const size = .38 + random()**2*1.15, edge = side*(5.35+random()*.7)
        transform.position.set(edge,deck(edge,t)-size*.45,t)
        transform.rotation.set(random()*.7,t,random()*.52)
        transform.scale.set(size,size*1.2,size*1.56)
        transform.updateMatrix(); bank.setMatrixAt(i,transform.matrix)
      }
      for (let i=0; i<3; i++) {
        const size = (v ? .8+random()*.7 : i===1 ? 2.55 : 1.93)
        transform.position.set((i-1)*3.1+(random()-.5)*v,size*.46,(v-1)*1.2)
        transform.rotation.set(random()*.42,i+v,random()*.8)
        transform.scale.set(size,size*1.3,size)
        transform.updateMatrix(); pile.setMatrixAt(i,transform.matrix)
      }
      this.group.add(bank); this.rocks.add(pile)
    }
    this.shift(2,+(this.step>2)); this.shift(4,+(this.step>4))
    for (let i=0; i<4; i++) {
      const [ax,az] = road[i<2 ? i+1 : 4], side = i%2 ? -1 : 1
      const a = g.spawn(i<2 ? 'juv' : i===2 ? 'edmonto' : 'trike', [.38,.32,.74,.63][i],
        ax+(i<2 ? 0 : side*3.6),az,bearing(i<2 ? i : 3)+Math.PI, { tint: i%2 ? [1.1,.95,.82] : [.95,1,1.05] })
      a.floor = floor; a.ghost = true; a.solid = false; a.data.far = true
      if (this.joined(i)) a.place(x+side*2.5*Math.cos(yaw)-Math.sin(yaw)*(3+i*2),z-side*2.5*Math.sin(yaw)-Math.cos(yaw)*(3+i*2),yaw)
      a.brain = q => this.follow(q,i)
      this.herd.push(a)
    }
    g.audio.loop('amb','amb_ash',.56)
    g.tick = dt => this.update(dt)
    this.begin()
  }
  private joined(i: number) { return this.step > (i<2 ? i : 3) }
  private follow(a: Actor, i: number) {
    const p = this.g.player
    a.data.hideMe = a.dist(p)>88
    if (!this.joined(i)) {
      a.stop(); a.face(p)
      a.target.crouch = i<2 && this.phase!=='meet' ? .52 : 0
      a.target.jaw = Math.max(0,Math.sin(a.t*3+i))**6*.7
      return
    }
    a.rig.lookPitch=0
    a.target.crouch = a.target.jaw = 0
    const end = this.phase === 'vista' && this.age>1.8 || this.phase === 'won'
    const yaw = end ? 0 : p.yaw, side = (i%2 ? -1 : 1)*(i<2 ? 2.25 : 3.35)
    const back = end ? i<2 ? -2.7 : 3+i : i<2 ? 1.5+i*1.8 : 8+(i-2)*5
    const dx = p.x+side*Math.cos(yaw)-back*Math.sin(yaw)-a.x
    const dz = p.z-side*Math.sin(yaw)-back*Math.cos(yaw)-a.z
    const d = Math.hypot(dx,dz)
    if (d<.85) { a.stop(); if (end || this.ready) a.face(p); else a.wantYaw=yaw }
    else {
      a.wantYaw = Math.atan2(dx,dz)
      a.wantSp = Math.min(a.run, (end ? 1.4 : p.sp) + d*.84)
    }
  }
  private begin() {
    const g=this.g, i=this.step, [x,z]=road[i+1]
    this.age=this.waiting=0
    this.strayed=this.assisted=this.ready=this.clean=this.manual=this.queued=false
    this.phase='walk'
    g.cine=null; g.lock=false; g.hot=false; g.ctx='ram'; g.hud.show(true)
    // 過場後第一幀即對準新目標，靜止時路標不必追著轉動的鏡頭跑。
    g.cy=Math.atan2(x-g.player.x,z-g.player.z); g.snapCam()
    g.player.target={}; g.vista=i===last ? .65 : 0
    g.objective={ x,z, near:this.barrier ? 5 : 3, h:i<2 ? 1.55 : this.barrier ? 3 : 1,
      a:i<2 ? this.herd[i] : undefined, icon:i<2 ? 'duo' : i<5 ? 'ram' : 'bridge' }
    g.coach.clearHelp('ram'); g.coach.urge(5)
    if (i<2) g.audio.play('chirp1',{rate:1+i*.2})
    if (i===3) g.audio.play('honk')
    if (i===last) this.shower=.3
    if (i===5 || i===last) {
      G.uWind.value.z = .94
      if (g.sky.name!=='erupt') g.sky.set('erupt',3)
      g.fx.mood('erupt',true)
      g.audio.loop('music','m_boss',.54); g.volcano.burst()
      g.audio.play('boom'); g.addShake(.5)
    }
  }
  control(act: boolean, dt: number) {
    const g=this.g, p=g.player, input=g.input, o=g.objective
    if (!o || g.lock) { p.stop(); return }
    if (this.ready) {
      p.stop(); p.face(o)
      if (act) this.ram(false)
      return
    }
    const power=Math.hypot(input.mx,input.my)
    if (power<.05) { p.stop(); return }
    const angle=g.cy+Math.atan2(-input.mx,input.my), off=wrap(angle-p.to(o))
    const wrong=Math.abs(off)>1.3
    if (wrong) this.strayed=true
    if (!wrong && !g.returning) g.coach.walked(dt)
    // 跟著小龍的步幅走，橋頭才放開速度。崖緣只收窄轉角。
    const edge = this.step===last ? 2.1 : 3.8
    const yaw = bearing(this.step), [x,z]=road[this.step]
    const side = (p.x-x)*Math.cos(yaw)-(p.z-z)*Math.sin(yaw)
    const outward = side*Math.sin(angle-yaw)>0
    const assist = outward ? smooth(edge*.45,edge,Math.abs(side)) : 0
    const turn=wrong && !save.precise ? smooth(4.8,6,g.stalled) : 0
    p.wantYaw=angle-off*Math.max(assist,turn)
    p.wantSp=(this.step===last ? 6.7 : 2.34)*Math.min(1,power*1.8)*(1-turn)
  }
  // 量測入口由橋尾回望，與實際抵達使用同一段鏡頭。
  showVista() {
    const p=this.g.player, z=road[last+1][1]-1
    p.place(0,z,0)
    this.herd.forEach((a,i)=>a.place((i%2 ? -1 : 1)*(i<2 ? 2.25 : 3.35),z-2-i*4,0))
    this.g.sky.set('erupt')
    this.crossing=8.5
    this.finish()
  }
  private finish() {
    const g=this.g
    this.scene('vista'); g.volcano.burst(); this.flash=.86; g.addShake(.48); g.audio.play('boom')
  }
  ram(auto: boolean) {
    const g=this.g
    if (!this.ready || g.lock || g.paused || g.hud.carded) return
    this.manual=!auto; this.clean=!auto && this.waiting<5
    this.assisted ||= auto
    this.scene('ram')
    g.audio.play('strain'); buzz('light')
  }
  private scene(phase: 'meet'|'ram'|'vista') {
    const g=this.g, p=g.player, yaw=p.yaw
    this.phase=phase; this.age=0; this.ready=g.hot=false
    g.lock=true; g.hud.show(false); p.stop(); p.sp=0
    g.cine=(_,pos,look)=>{
      const t=this.age
      if (phase==='vista') {
        // 回望剛越過的拱橋。斜向拍進西北方的火山，再降到孩子眼前。
        const k=smooth(3,7,t), angle=lerp(.85,1.64,k)
        pos.set(p.x+Math.sin(angle)*(25-k*12),floor(p.x,p.z)+7-k*3,p.z+Math.cos(angle)*(25-k*12))
        look.set(p.x,p.rig.y+5.4-3.3*k,p.z-4+5*k)
        return 51
      }
      const k=Math.sin(Math.PI*clamp(t/2.65)), angle=yaw+(phase==='ram' ? 1.19 : -.94)*k
      const d=13.3-2.3*k
      pos.set(p.x-Math.sin(angle)*d,p.rig.y+6.2-2.4*k,p.z-Math.cos(angle)*d)
      look.set(p.x+Math.sin(yaw)*2.7,p.rig.y+2.5,p.z+Math.cos(yaw)*2.7)
      return 52-6*k
    }
  }
  private shift(i: 2|4, t: number) {
    const wood=i===2, m=wood ? this.log : this.rocks, yaw=bearing(i)
    const [x,z]=road[i+1], lateral=(wood ? 9 : -10)*t
    const px=x+lateral*Math.cos(yaw)+2*t*Math.sin(yaw), pz=z-lateral*Math.sin(yaw)+2*t*Math.cos(yaw)
    m.position.set(px,ground(px,pz)+(wood ? .88 : 0)+Math.sin(Math.PI*t)*(wood ? 1.6 : .96),pz)
    m.rotation.set(wood ? .06 : 0,yaw+(wood ? 1.48 : 0)+t*1.22,wood ? -t*4.1 : .08*Math.sin(t*6),'YXZ')
  }
  private update(dt: number) {
    const g=this.g, p=g.player, o=g.objective, i=this.step
    const prev=this.age
    this.age+=dt
    if (this.phase==='won') return
    if (this.flash>0) {
      this.flash=Math.max(0,this.flash-dt*1.35)
      g.sky.flash=this.flash
    }
    // 熱灰壓過後方河岸。追拍時保持在鏡頭外，回望時才看見紅光捲過橋。
    if (i===last && this.crossing>0 && (this.phase==='walk' || this.age<3) && (this.surge-=dt)<=0) {
      this.surge=.094
      const t=this.crossing+(this.phase==='vista' ? this.age : 0)
      const front=Math.min(-3,-54+4.6*t,this.phase==='vista' ? p.z-15 : p.z-26)
      for (let side=-1; side<=1; side++) {
        const x=side*11+(Math.random()-.5)*14, z=front-6*Math.random(), hot=Math.random()<.4
        const y=floor(x,z)+(hot ? 1 : 4)+Math.random()*3
        g.fx.p(x,y,z,{vx:2,vy:hot ? 3 : 6,vz:9,s:4+Math.random()*4,gs:5,life:2.2,
          a:hot ? .61 : .52,c:hot ? [3.8,.52,.045] : [.23,.16,.14]})
      }
    }
    if (i<=2 && (this.dust-=dt)<=0) {
      this.dust=.14
      const z=p.z+Math.cos(g.cy)*12+(Math.random()-.5)*28
      const x=fissureX(p.x+Math.sin(g.cy)*12,z), y=ground(x,z)+.18
      g.fx.p(x,y,z,{vx:.54,vy:1.35,s:.54,gs:1.12,life:1.9,a:.27,c:[.45,.37,.31]})
      g.fx.p(x,y,z,{vx:.28,vy:2+Math.random()*3,g:3,s:.13,gs:-.07,life:1.3,a:1,c:[5,1.3,.13]})
    }
    if (this.erupting && this.phase!=='vista' && (this.dust-=dt)<=0) {
      this.dust=.08
      const x=p.x+(Math.random()-.5)*26, z=p.z+Math.random()*21
      g.fx.p(x,p.rig.y+6+Math.random()*6,z,{vx:2,vy:-2,g:1.35,s:.11,gs:.02,a:.84,life:3,c:[2,.49,.09]})
    }
    if (this.phase==='walk' && o) {
      if (i===last && (p.z>-38 || this.crossing>0)) {
        this.crossing+=dt
        if (this.crossing>8 && this.crossing-dt<=8) {
          g.volcano.burst(); this.flash=.64; g.addShake(.48); g.audio.play('boom')
        }
      }
      // 熔岩彈在行進路線外落地，不打斷點按，也不會傷到隊尾。
      if (i>=2 && (this.shower-=dt)<0) {
        this.shower=i===last ? 1.1 : 4+Math.random()*5
        const t=bearing(i), side=(Math.random()<.5 ? -1 : 1)*(9+Math.random()*7)
        const x=p.x+side*Math.cos(t)+Math.sin(t)*19, z=p.z-side*Math.sin(t)+Math.cos(t)*19
        g.fx.bomb(x,z,0,1.6,()=>{
          if (ground(x,z)<0) g.fx.splash(x,z,2.4)
          g.audio.play('thud',{x,z,ref:15,vol:.6}); g.addShake(.15)
        },.36+Math.random()*.44)
      }
      const d=p.dist(o)
      if (i<2 && (this.alarm-=dt)<0) { this.alarm=6; g.audio.play('chirp2',{vol:.55,rate:1.16}) }
      if (this.ready) this.waiting+=dt
      else if (d< (this.barrier ? 5.45 : i===last ? 1.9 : 4.2)) {
        p.stop(); p.face(o)
        if (this.barrier) {
          this.ready=g.hot=true; g.coach.urge(5); g.audio.play('growl',{vol:.45})
          p.target.lower=.62
        } else if (i===last) this.finish()
        else {
          this.scene('meet'); g.audio.play(i<2 ? 'chirp1' : i===3 ? 'bellow' : 'boom')
          p.target.lower=i<2 ? .98 : .28
          if (i<2) this.herd[i].rig.lookPitch=-.24
        }
      }
      return
    }
    if (this.phase==='ram' && o) {
      const t=this.age, wood=i===2, hit=.78
      p.target.crouch=.62*(1-smooth(.48,.81,t))
      p.target.lower=.98*(1-smooth(.63,.95,t))
      p.target.strike=smooth(.53,.79,t)*1.32-smooth(.94,1.45,t)*1.32
      p.target.sweep=(wood ? 1 : -1)*.62*Math.sin(Math.PI*clamp((t-.65)/.78))
      if (prev<hit && t>=hit) {
        if (this.manual) g.coach.learn('ram')
        g.addShake(.63); g.slow(.34,.19); buzz('heavy')
        g.audio.play('bonk'); g.audio.play(wood ? 'treefall' : 'boom')
        g.fx.dust(o.x,o.z,2.8,26)
        g.fx.spark(o.x,ground(o.x,o.z)+1.7,o.z,1.4,[1,.66,.32],16)
      }
      if (t>=hit) this.shift(wood ? 2 : 4,smooth(hit,1.96,t))
      if (prev<1.96 && t>=1.96) {
        const v=(wood ? this.log : this.rocks).position
        g.audio.play('thud'); g.fx.dust(v.x,v.z,2.6,16); g.addShake(.27)
      }
    }
    if (this.phase==='vista' && prev<3 && this.age>=3) {
      G.uWind.value.z = .36
      g.sky.set('dawn',3.6); g.fx.mood('dawn',true); g.audio.loop('amb','amb_forest',.6)
      g.audio.loop('music','m_dawn',.55); p.target.lower=.74; g.audio.play('chirp2')
    }
    if (this.age >= (this.phase==='vista' ? 7 : 2.65)) this.queued=true
  }
  dispose() {
    this.g.sky.flash=0
    G.uWind.value.z = this.wind
    this.restore()
    this.group.removeFromParent()
    this.group.traverse(o=>{ if (o instanceof InstancedMesh) o.dispose() })
    this.bridge.dispose()
    this.g.hud.root.classList.remove('march')
  }
  async play(home: () => void) {
    const g=this.g, valid=()=>g.march===this
    for (;;) {
      await g.until(()=>this.queued)
      const next={step:this.step+1,clean:this.run.clean + +this.clean,skips:this.run.skips + +this.assisted}
      const end=this.step===last, stars=next.skips ? 1 : 1 + +(next.clean===2) + +(this.crossing<=11)
      for (;;) {
        const ok=await settle(commit=>{
          const before=resume(), old=save.march, tut=save.tut, rv=save.rv
          if (before.step!==this.step || before.clean!==this.run.clean || before.skips!==this.run.skips) return null
          save.march=end ? undefined : next
          if (end) save.tut={...tut,'march:20':Math.max(tut?.['march:20']??0,stars)}
          if (commit()) return true
          save.march=old; save.tut=tut; save.rv=rv
          return false
        },valid,g)
        if (!valid()) throw new Cancel()
        if (g.paused) await g.until(()=>!g.paused)
        if (ok) break
        if (ok===null) { home(); throw new Cancel() }
        g.hud.card('<h2>無法存檔</h2><div><button id="retrySave">重試</button><button id="leaveSave">回巢</button></div>')
        let choice=''
        document.getElementById('retrySave')!.onclick=()=>{choice='retry'}
        document.getElementById('leaveSave')!.onclick=()=>{choice='leave'}
        await g.until(()=>!!choice)
        g.hud.card(null)
        if (choice==='leave') { home(); throw new Cancel() }
      }
      if (end) {
        this.phase='won'; g.objective=null; g.clearGuide(); g.audio.play('win')
        return stars
      }
      this.run=next; g.hud.check(); this.begin()
    }
  }
}

export async function playMarch(m: Missions) {
  const g=m.g, run=resume(), [x,z]=road[run.step]
  m.setup(false,'adult',x,z,bearing(run.step),1,'dusk')
  g.fx.mood('ash',true)
  const march=new March(g,run)
  const stars=await march.play(()=>m.onEnd?.())
  g.hud.result(stars, 'nextMarch', 'againMarch')
  let choice=''
  document.getElementById('nextMarch')!.onclick=()=>{choice='next'}
  document.getElementById('fin')!.onclick=()=>{choice='home'}
  document.getElementById('againMarch')!.onclick=()=>{choice='replay'}
  await g.until(()=>!!choice)
  g.hud.card(null)
  if (choice==='replay') void m.run(20)
  else if (choice==='next') void m.run(21)
  else m.onEnd?.()
}
