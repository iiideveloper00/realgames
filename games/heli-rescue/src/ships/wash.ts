import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Quaternion, type Vector3 } from '@babylonjs/core/Maths/math.vector'
import { ParticleSystem } from '@babylonjs/core/Particles/particleSystem'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { clamp, hdist, rng, smooth, V } from '../core/math'
import type { Game, Npc } from '../game/game'
import type { Wash } from '../game/wash'
import { house, makeRaft, makeTrawler, type Ship, win } from './ship'

/** 保留水面自有的起伏和煙柱。雪面由谷底隆起，屋前兩個雪堆能各自退開。 */
export class WashView {
  private root: TransformNode
  private people: Npc[]=[]
  private rafts: TransformNode[]=[]
  private boats: Ship[]=[]
  private drifts: Mesh[]=[]
  private flakes?: ParticleSystem
  private beacon: ReturnType<Game['fx']['addHalo']>[]=[]
  private gates: Mesh[]=[]
  constructor(private g:Game, w:Wash) {
    this.root=new TransformNode('windSite',g.scene)
    if (w.snow) this.valley(w)
    else this.harbour(w)
  }
  private harbour(w:Wash) {
    const g=this.g, a=w.sites[0]
    for (let i=0;i<2;i++) {
      const b=makeTrawler(g.scene)
      b.pos.copyFrom(i ? w.dock : a).addInPlaceFromFloats(i ? 0 : -22,0,i ? 8 : 7)
      b.heading=i ? Math.PI/2 : .19
      if (i) {
        const hull=new Geo()
        for (const side of [-1,1]) {
          hull.color=[.9,.16,.035]
          hull.at([3.33*side,1.4,-2],null,q=>q.box(.08,1.26,10,.035))
          hull.color=[.98,.97,.85]
          hull.at([3.38*side,1.4,-1],null,q=>{q.box(.06,1.12,.34);q.box(.06,.34,1.12)})
          for (const z of [-6,-4,2]) hull.at([3.4*side,1.15,z],[0,90,0],q=>{q.color=[.036,.043,.05];q.torus(.46,.14,16,7)})
        }
        b.add(hull,mats.surf('hull',{bump:.7}))
      }
      g.addShip(b); this.boats.push(b)
      if (!i) for (const z of [-6,-1,5]) {
        const p=V(z*.23,b.deckY(z)+.4,z), slot=V(), f=g.flame(b.toWorld(p),4.3+z*.12,true,1.55)
        f.follow=()=>b.toWorld(p,slot)
      }
    }
    for (let i=0;i<3;i++) {
      const n=makeRaft(g.scene); n.parent=this.root; n.scaling.setAll(1.25)
      n.rotationQuaternion=Quaternion.Identity(); this.rafts.push(n)
      this.people.push(g.npc(i===1 ? 'crew':'oilskin',w.sites[i],Math.PI,'sit'))
      this.beacon.push(g.fx.addHalo([1,.49,.08],2,1.4,.01))
    }
    for (const sign of [-1,1]) {
      const h=g.fx.addHalo([.17,1,.63],3,2.1,.014)
      h.p.copyFrom(w.dock).addInPlaceFromFloats(8*sign,2,3)
      this.beacon.push(h)
    }
  }
  private valley(w:Wash) {
    const g=this.g, land=g.valley!.land, r=rng(19), floor=w.floor
    const snow=mats.surf('cloth',{scale:1.27,bump:.52,tint:[1.28,1.36,1.47],rough:1})
    g.fx.powder=floor
    land.mat.setFloat('uSnow',1); land.tree.setFloat('uSnow',1)
    const field=new Geo(), wood=new Geo(), glass=new Geo(), caps=new Geo(), iron=new Geo()
    // 不規則風積脊。屋前走道壓平，屋腳和雪簷下保留接觸暗部。
    const origin=g.valley!.at(0,floor,0)
    this.root.position.copyFrom(origin)
    const drift=(u:number,v:number):[number,number,number]=>{
      const x=u*356-152,z=v*685-56
      let d=1e4
      for(const p of w.sites) d=Math.min(d,Math.hypot(x+origin.x-p.x,z+origin.z-p.z+5))
      const depth=smooth(12,33,d), edge=smooth(49,149,Math.abs(x-30))
      const wind=z+.31*x+3*Math.sin(x*.081+z*.027)
      const ridge=Math.sin(wind*.26)+.36*Math.sin(wind*.62+x*.05)+.21*Math.cos(z*.47-x*.19)
      const c=(.85+.086*Math.sin(x*.08+z*.071)+.088*ridge)*(.66+.34*smooth(4,12,d))
      field.color=[c*.96,c*.99,c]
      const slope=2.3+1.7*Math.sin(z*.046+x*.052)+1.25*ridge+.6*Math.abs(ridge)
      return [x,slope*depth+edge*(18+ridge*3)-24*(1-smooth(0,.13,Math.min(v,1-v))),z]
    }
    field.loft(drift,84,154,()=>[0,1,0],undefined,0,(u,v)=>[u*15+v*8+.25*Math.sin(v*43),v*72+u*11+.32*Math.sin(u*31+v*13)])
    // 使用同一高度函式把迎風面的林帶和露出雪面的碎石埋進坡裡。
    const rnd=rng(912)
    for(const p of w.sites)for(const side of [-1,1])for(let j=0;j<13;j++){
      const x=p.x-origin.x+side*(15+rnd()*26), z=p.z-origin.z+54*rnd()-19
      const y=drift((x+152)/356,(z+56)/685)[1], h=3+rnd()*7
      if(j%3===0){
        iron.col(.19,.18,.17).at([x,y-.39,z],[rnd()*25,j*47,13],q=>q.cyl(h*.42,h*.21,h*.33,6))
        caps.col(.74,.85,.96).at([x,y+h*.13,z],[9,0,13],q=>q.cyl(h*.24,.21,h*.086,6))
      }else{
        wood.col(.13,.073,.04).at([x,y+.5,z],null,q=>q.cyl(.32,.16,3.8,5))
        for(let k=0;k<3;k++){
          const r=h*(.24-k*.047), a=y+h*(.31+k*.216)
          wood.col(.03,.105,.073).at([x,a,z],[0,j*43+k*17,3],q=>q.cyl(r,.04,h*.53,6))
          caps.col(.65+.1*k,.79,.86).at([x,a+.057*h,z],[0,j*43+k*17,3],q=>q.cyl(r*.96,.05,h*.5,6))
        }
      }
    }
    field.build('snowpack',g.scene,snow,this.root).receiveShadows=true
    for (let i=0;i<3;i++) {
      const s=w.sites[i], x=s.x-origin.x,z=s.z-origin.z, width=10+i
      house(wood,glass,x,-.32,z,width,4.55,9,[.3+i*.06,.16,.081],1.2,.55,4)
      for (const sign of [-1,1]) {
        const half=width/2+1
        caps.loft((u,v)=>[x+sign*u*half,7.7-u*3+.1*Math.sin(v*15+i)*u,z+12*v-6],5,13,()=>[0,1,0],undefined,0,(u,v)=>[u*2,v*3])
        wood.color=[.16,.075,.037]
        for (const offset of [-5.85,5.85]) wood.tube([[x,7.48,z+offset],[x+sign*half,4.46,z+offset]],.23,7)
        for (let j=0;j<13;j++) {
          const d=half*j/13
          wood.at([x+sign*d,4.2+(1-j/13)*1.44,z-4.5],null,q=>q.box(.47,(1-j/13)*2.98+.1,.19,.03))
          caps.at([x+sign*half,4.56,z-5.7+j*.92],null,q=>q.cyl(.012,.095,.28+r()*.75,5))
        }
        for (const h of [-4.66,4.66]) wood.at([x+sign*(width/2-.32),2.36,z+h],null,q=>q.cyl(.22,.18,5.1,9))
      }
      // 清出入口之後，兩側背風牆腳仍然埋在雪裡。
      for(const sign of [-1,1]){
        caps.loft((u,v)=>{
          const h=smooth(0,.29,u)*smooth(1,.35,u)*smooth(0,.22,v)*smooth(1,.76,v)
          return [x+sign*(1+12*u),-.28+h*(2.86+.51*Math.sin(v*9+i)+.32*Math.cos(16*u+v*8)),z-9+18*v]
        },16,21,()=>[0,1,0])
      }
      iron.color=[.15,.17,.18]
      iron.at([x+2.9,6.85,z+2],null,q=>{q.cyl(.31,.25,3.7,12);q.at([0,1.88,0],null,m=>m.cyl(.49,.18,.33,10))})
      for(let j=0;j<9;j++) {
        wood.color=[.27+.04*r(),.12,.05]
        wood.at([x-3.2+j%3*.36,.21+Math.floor(j/3)*.35,z-5.2],[90,0,0],q=>q.cyl(.18,.19,1.1,8))
      }
      const gate=new Geo().col(.54,.085,.02)
      gate.at([.86,1.42,0],null,q=>q.box(1.72,2.84,.19,.045))
      const door=gate.build('cabinDoor',g.scene,mats.surf('deck',{bump:.8}),this.root)
      door.position.set(x-.86,0,z-4.68); this.gates.push(door)
      iron.color=[.035,.026,.017]; iron.at([x,1.4,z-4.54],null,q=>q.box(1.74,2.8,.06))
      const m=i===1 ? 10 : -10
      iron.color=[.91,.042,.008]
      for(const a of [-45,45]) iron.at([x+m,.11,z-11],[0,a,0],q=>q.box(.88,.13,6,.04))
      for (const k of [0,1]) {
        // 雪崩堆積沿牆延伸，屋門前隆起，往下坡攤成扇形。
        const pile=new Geo(), span=k?width*.9:8
        pile.loft((u,v)=>{
          const a=u*2-1,b=v*2-1
          const lip=.24*Math.sin(6*a+i)+.09*Math.sin(13*a+4*b)
          const fan=smooth(-1,-.06,b+lip*.55)*smooth(1,.45,b)*smooth(1,.58,Math.abs(a)+lip*.27)
          const h=fan*(1+.16*Math.sin(a*7+b*3+i)+.07*Math.sin(b*16-a*5))
          const c=.75+.16*h+.05*Math.cos(9*a-3*b)
          pile.color=[c*.94,c*.98,c]
          return [a*span,-.26+(k?3.55:2.35)*h,b*(k?7:6)]
        },30,25,()=>[0,1,0],undefined,0,(u,v)=>[u*.9+v*.2,v*2.2+u*.43])
        for(let j=0;j<45;j++){
          const a=r()*2-1, b=r()*.28-.97, size=.16+r()**2*.84
          pile.col(.82,.88,.94).at([a*span,.05,b*(k?7:6)],[r()*36,r()*180,r()*32],q=>q.cyl(size*.85,size*.61,size*.72,5))
        }
        const n=pile.build('drift',g.scene,snow,this.root)
        n.position.set(x+(k?0:m),0,z-(k?5.5:11)); n.receiveShadows=true; this.drifts.push(n)
      }
      this.people.push(g.npc(i===1?'crew':'oilskin',s.add(V(0,0,-5.3)),Math.PI,'wave'))
    }
    for (const [geo,mat] of [[wood,mats.surf('deck',{bump:.8})],[glass,win(.85)],[caps,snow],[iron,mats.surf('hull',{bump:.7})]] as const) {
      const m=geo.build('alpine',g.scene,mat,this.root); m.receiveShadows=true; m.freezeWorldMatrix()
    }
    const ps=this.flakes=new ParticleSystem('flurry',210,g.scene)
    ps.particleTexture=g.fx.washPS.particleTexture; ps.emitter=g.fl.pos
    ps.minEmitBox=V(-38,1,-18); ps.maxEmitBox=V(27,28,40)
    ps.direction1=V(1,-2.8,1); ps.direction2=V(5,-5,2)
    ps.minSize=.07; ps.maxSize=.32; ps.minLifeTime=2; ps.maxLifeTime=5
    ps.blendMode=ParticleSystem.BLENDMODE_STANDARD; ps.updateSpeed=1/60
    ps.emitRate=62; ps.preWarmCycles=60; ps.preWarmStepOffset=2; ps.start()
  }
  approach(i:number,p:Vector3,t:number) {
    const n=this.people[i]
    if(t>0) { n.to??=()=>V(p.x+1.38,p.y-1.94,p.z+.3); n.speed=3.2 }
    else n.to=null
  }
  board(i:number,name:string) { this.g.hop(this.people[i],name) }
  draw(w:Wash,dt:number) {
    const g=this.g, p=g.fl.pos
    if (w.snow) {
      for(let i=0;i<6;i++) {
        const m=this.drifts[i], t=clamp(w.n*2+w.phase+w.cleared-i)
        m.scaling.y=Math.max(.03,1-t*.94); m.position.y=-.38*t
        if(m.isEnabled(false)!==(t<1)) m.setEnabled(t<1)
      }
      for(let i=0;i<3;i++) {
        const open=i<w.n || i===w.n && w.boarding
        this.gates[i].rotation.y=1.42*+open
        if (!w.finale && i<w.n && this.g.npcs.includes(this.people[i])) this.people[i].h.root.setEnabled(false)
        if (i>=w.n) {
          const root=this.people[i].h.root
          if(root.isEnabled(false)!==open) root.setEnabled(open)
        }
      }
      if(w.finale){
        // 落地後依序走到艙門外，跳到結尾或續飛時也沿用同一批人物。
        for(let i=0;i<3;i++){
          const n=this.people[i],t=w.finale-1.2-i*.68,k=smooth(0,3.2,t)
          const root=n.h.root
          root.setEnabled(t>0)
          if(t<=0)continue
          n.to=null
          n.p.set(p.x+1.2+k*(4+i*1.3),w.floor+1.04*(1-smooth(0,.6,t)),p.z+k*(1.5-i*1.3))
          root.position.copyFrom(n.p)
          n.yaw=2.41
          Quaternion.RotationYawPitchRollToRef(n.yaw,0,0,root.rotationQuaternion!)
          n.h.pose=k<1?'step':'wave'
          n.h.update(dt,g.time+i*.8)
        }
      }
      const k=smooth(0,9,w.finale), e=g.env
      this.flakes!.emitRate=62*(1-k)
      e.dirty=true
      e.fog=g.scene.fogDensity=.0034-.0022*k
      const land=g.valley!.land
      land.mat.setFloat('uFog',e.fog); land.tree.setFloat('uFog',e.fog)
      e.sunDir.set(.63,.57+.14*k,-.54).normalize()
      e.light.direction.copyFrom(e.sunDir).scaleInPlace(-1)
      e.sunCol.set(1.55+.8*k,1.53+.69*k,1.5+.52*k)
      e.light.diffuse.set(1,.98,.94)
      e.light.intensity=1.85+.4*k
      return
    }
    for (const b of this.boats) {
      b.update(dt,g.waves); b.place()
      const a=b.pos, x=Math.sin(b.heading)*10,z=Math.cos(b.heading)*10
      if (b.slots.length) g.ocean.setObj(b.slots[0],a.x-x,a.z-z,a.x+x,a.z+z,3,.82,5,1.34)
    }
    const fire=this.boats[0].pos, k=smooth(35,10,hdist(p,fire))*smooth(20,7,p.y)
    g.fire.outflow=(fire.x-p.x)*k*.74; g.fire.outflowZ=(fire.z-p.z)*k*.74
    for (let i=0;i<3;i++) {
      const b=this.rafts[i], n=this.people[i], h=this.beacon[i], saved=i<w.n
      const a=saved ? w.dock : i===w.n ? w.raft : w.sites[i]
      const x=a.x+(saved ? (i-1)*5 : 0), z=a.z+(saved ? 1.5 : 0), s=g.waves.sample(x,z)
      b.position.set(x,s.h,z)
      const roll=i===w.n ? Math.PI*smooth(2.5,1.6,w.roll)*(1-smooth(.9,0,w.roll)) : 0
      Quaternion.RotationYawPitchRollToRef(.23*i+.1*Math.sin(g.time+i),s.nz,-s.nx+roll,b.rotationQuaternion!)
      n.p.set(x,s.h+.21,z+.6)
      if(w.finale){n.h.pose=n.idle='wave';n.ph=i*1.12}
      if (n.h.root.isEnabled(false)!==(roll<1)) n.h.root.setEnabled(roll<1)
      // 此關前兩格留給兩艘船，另外三格給筏底的水線和接觸暗部。
      g.ocean.setObj(i+2,x,z-.5,x,z+.5,1.35,.42,1.55,.92)
      h.p.set(x,s.h+2.3,z); h.i=i===w.n ? 2.2+Math.sin(g.time*5) : 0
    }
  }
  dispose() {
    const g=this.g
    if(this.flakes) {
      g.fx.washPS.reset()
      g.fx.splashPS.reset()
      this.flakes.dispose(false); g.fx.powder=0
      const land=g.valley!.land
      land.mat.setFloat('uSnow',0); land.tree.setFloat('uSnow',0)
    }
    g.fire.outflow=g.fire.outflowZ=0
    for(const h of this.beacon) g.fx.removeHalo(h)
    this.root.dispose()
  }
}
