import { Group, Mesh, Vector3 } from 'three'
import { A, DA, Path } from './route.ts'
import { Kit } from './kit.ts'
import { frame } from './track.ts'
import { clamp, lerp, ss } from './util.ts'
import { Midnight } from './midnight.ts'
import type { Sim } from './physics.ts'
import type { World } from './world.ts'
import type { Person } from './creatures.ts'

export type EveSave = { done:number, thrown:boolean, aided:boolean }
export type Fork = { at:number, left:boolean, branch:boolean, far:Path, main:Path, end:number, meet:boolean }
const vector=()=>new Vector3()
const offset=(d:number)=>3.85*ss(0,30,d)*(1-ss(79,109,d))
function copy(p:Path) {
  const q=new Path(p.n)
  for(const k of ['x','y','z','th','g','k'] as const) q[k].set(p[k])
  q.structs=p.structs
  return q
}

// 三條線共用里程。車輪與提示走實際扳好的線，原來的 A、DA 永遠不改。
export class NightTrain {
  main:Path
  path:Path
  side:Path
  forks:Fork[]=[]
  done=0
  thrown=false
  aided=false
  wait=0
  wrong=0
  scene=0
  family:Person[]=[]
  lake:boolean
  finish:number
  midnight?:Midnight
  private root=new Group()
  private yards:Group[]=[]
  private arm:Group[]=[]
  private blades:Group[]=[]
  private lamps:Group[]=[]
  private restore:(()=>void)[]=[]
  private pose={p:vector(),t:vector(),fov:55}
  private points:number[]=[]
  private rolls=[0,0,0]
  private reach:number[]=[]
  private w:World
  private motion=1
  constructor(w:World,lake:boolean,finish:number,saved?:EveSave) {
    this.w=w; this.lake=lake; this.finish=finish
    const p=this.main=lake?DA:A
    this.path=copy(p); this.side=copy(p)
    const o=w.opp
    o.setup(lake?['diesel','wood']:['coach','coach2','view'])
    o.g.visible=false
    const gates=lake?[1772,1420,1235,1068,931]:[212,483,862]
    let head=w.train.loco.len/2
    for(const [i,a] of gates.entries()) {
      const at=lake?p.len-a:a, branch=lake?i!==1 && i!==3:i!==1
      this.reach.push(head)
      // 調車時前端是上一節的車鉤。月台對準第一節客車的前門。
      const end=lake?at+(i===2?58:74):at+49-head
      this.forks.push({at,branch,left:branch!==lake,far:this.side,main:p,end,meet:lake && i<2})
      if(!lake) head+=o.cars[i].len+.1
      for(let j=at;j<=at+109;j++) {
        const x=(lake?1:-1)*offset(j-at)
        this.side.x[j]+=Math.cos(p.th[j])*x
        this.side.z[j]+=Math.sin(p.th[j])*x
      }
      for(let j=at;j<=at+109;j++) {
        const angle=Math.atan2(this.side.x[j+1]-this.side.x[j-1],this.side.z[j-1]-this.side.z[j+1])
        this.side.th[j]=angle+Math.round((p.th[j]-angle)/(2*Math.PI))*2*Math.PI
      }
    }
    this.reach.push(head)
    this.done=saved?.done??0
    this.aided=saved?.aided??false
    this.thrown=!!this.fork && !!saved?.thrown
    for(let i=0;i<this.done+Number(this.thrown);i++) this.connect(this.forks[i])
  }
  get fork():Fork|undefined { return this.forks[this.done] }
  get phase() { return this.lake?(this.done<2?0:this.done===2?1:2):Math.min(2,this.done) }
  get front() { return this.reach[this.done] }
  get aboard() { return this.done>2 && !this.scene }
  get limit() { return this.lake?5.65:6.1 }
  get duration() { return this.lake?12.8:4.2 }
  save():EveSave { return {done:this.done,thrown:this.thrown,aided:this.aided} }
  private connect(f:Fork) {
    if(f.branch) for(const key of ['x','z','th'] as const)
      this.path[key].set(this.side[key].subarray(f.at,f.at+110),f.at)
  }
  throwLever(manual:boolean) {
    if(!this.fork || this.thrown)return
    this.connect(this.fork)
    if(!manual)this.aided=true
    this.thrown=true; this.motion=this.wait=0
  }
  // 分段建置。與原有軌道共用道碴、枕木、鋼軌、燈罩及接收陰影材質。
  *build() {
    const w=this.w,sd=this.lake?1:-1
    w.sc.add(this.root)
    for(const [i,f] of this.forks.entries()) {
      const k=new Kit(),p=f.far,yard=new Group()
      this.yards.push(yard);this.root.add(yard)
      for(let d=0;d<109;d++) {
        const a=f.at+d
        if(d%2===0) {
          const b=Math.min(a+2,f.at+109)
          for(const x of [-.403,.403]) k.tint(1.2).beam('rail',w.at(p,a,x,-.052),w.at(p,b,x,-.052),.071,.105)
          if(offset(d)>1) {
            k.tint(.77).beam('ballast',w.at(p,a,0,-.54),w.at(p,b,0,-.54),2.22,.73,.86)
            for(const x of [-1,1])k.tint(.58).beam('ballast',w.at(p,a,x*1.12,-.67),w.at(p,b,x*1.12,-.67),.62,.73,.86)
          }
        }
        if(offset(d)>.95)k.in(frame(p,a),()=>k.tint(.86+.16*Math.sin(a)).box('timber',0,-.145,0,1.77,.12,.21,0))
      }
      yield
      // 手柄、偏心輪與兩個方向的路燈。
      const post=frame(f.main,f.at,sd*1.59)
      k.in(post,()=>{
        k.tint(.46).cylY('iron',0,.22,0,.21,1.1,10,.12)
        k.tint(.98,.61,.13).cylZ('paint',0,.81,0,.28,.22,14)
        k.tint(.5).box('iron',-sd*.73,.04,0,1.42,.062,.09,0)
      })
      const tongue=new Kit()
      for(const x of [-.33,.33])tongue.tint(1.45).box('rail',x,0,-2.7,.045,.055,5.4,0)
      const blades=tongue.build(w.tr.M,false)
      blades.position.copy(w.at(f.main,f.at,0,-.014))
      this.blades.push(blades);yard.add(blades)
      const arm=new Kit()
      arm.tint(.42).cylY('iron',0,.56,0,.056,1.2,7)
      arm.tint(1.8,.29,.07).cylZ('lampion',0,1.22,0,.23,.18,12)
      const g=arm.build(w.tr.M,false)
      g.position.set(0,.81,0).applyMatrix4(post)
      g.rotation.y=-this.main.th[f.at]
      this.arm.push(g); yard.add(g)
      for(const alt of [false,true]) {
        const q=alt?p:this.main, l=new Kit()
        for(const d of [18,34,54,72]) {
          const x=(alt?sd:-sd)*1.38
          k.in(frame(q,f.at+d,x),()=>{
            k.tint(.75).cylY('iron',0,.12,0,.067,1.02,6)
            k.tint(.34).cylZ('iron',0,.68,0,.185,.26,10)
          })
          l.in(frame(q,f.at+d,x),()=>l.tint(2.8).cylZ('lamp',0,.68,.14,.146,.04,10))
        }
        const group=l.build(w.tr.M,false)
        this.lamps.push(group);yard.add(group)
      }
      if(this.lake && i===2) {
        for(let d=31;d<=54;d++) k.in(frame(p,f.at+d,2.63),()=>{
          k.tint(.84+.09*Math.cos(d)).box('wood',0,.44,0,2.7,.22,1.02,0)
          if(d%4===0) {
            k.tint(.63).box('stone',0,-.32,0,2.4,1.35,.34,0)
            k.tint(.96).cylY('timber',1.18,1.83,0,.088,3.4,7)
            k.tint(2,.4,.15).sphere('lampion',1.18,3.17,0,.26,9,6)
          }
        })
      }
      // 留在調車線外側的枕木、鋼軌料架和吊燈，與實際的車鉤在同一排。
      if(!this.lake) {
        for(const d of [35,61])k.in(frame(p,f.at+d,-3.6),()=>{
          for(let j=0;j<4;j++)for(let l=0;l<7-j;l++)
            k.tint(.58+.12*Math.cos(j+l+d)).box('timber',0,j*.15-.41,l*.24-.76,1.86,.148,.232,0,1,[0,.08*Math.sin(j+l),0])
          k.tint(.51).cylY('iron',-1.31,1.96,0,.087,5.1,9,.064)
          k.tint(.7).box('iron',-.54,4.46,0,1.67,.082,.07,0)
          k.tint(.72).cylY('iron',.22,4.31,0,.39,.24,12,.08)
          k.tint(2.2).sphere('lamp',.22,4.18,0,.165,8,5)
        })
      }
      yard.add(k.build(w.tr.M,false))
      this.restore.push(w.veg.clearBank(frame(this.main,f.at+54), (x,z)=>Math.abs(z)<58 && x*sd>0 && x*sd<9))
      yield
    }
    if(this.lake) {
      this.midnight=new Midnight(w)
      yield
      // 沿線屋舍分群合批。遠岸朝向橋心，近處避開正線、岔道與月台。
      for(const [a,side,count] of [[666,-1,13],[862,1,4],[981,-1,5],[1130,1,3],[1295,-1,5],[1470,1,4],[1655,-1,6],[1785,1,4]]) {
        const k=new Kit()
        for(let i=0;i<count;i++) {
          const z=(i-(count-1)*.5)*8.4, shore=a===666
          const x=side*(shore?89-z*z*.009:17+((i*23+a)%47))
          const base=frame(DA,DA.len-a-z,x), v=base.elements
          v[13]=w.hf.height(v[12],v[14])
          if(w.ter && (w.hf.trackDist(v[12],v[14])<10 || shore && v[13]<DA.y[DA.len-a]-3.9))continue
          k.in(base,()=>{
            const h=3.2+(i%3)*.8
            k.tint(.68,.52,.4).box('timber',0,h/2-.6,0,5,h+1.2,6,0)
            for(const sign of [-1,1]) k.tint(.38).box('paint',sign*1.38,h+.34,0,3.1,.22,7,0,1,[0,0,-sign*.32])
            for(const d of [-1.7,0,1.7]) {
              k.tint(1.6,.95,.43).box('lamp',-side*2.51,h-1.33,d,.08,.92,.87,0)
              k.box('lamp',d,h-1.33,3.01,.8,.92,.08,0)
            }
          })
        }
        this.root.add(k.build(w.tr.M,false))
        yield
      }
    }
  }
  target(s:number) {
    const f=this.fork
    if(f && this.thrown) return this.lake && this.done===2?f.end:f.end+this.front
    const goal=f?.at??this.finish
    // 長彎道上，標記依序交給固定的近處引導點。
    return goal-Math.max(0,Math.floor((goal-s-this.front-28)/54))*54
  }
  step(s:Sim,dt:number,reg:number,brake:number) {
    const f=this.fork
    if(this.scene>0) {
      this.scene=Math.max(0,this.scene-dt)
      if(!this.scene)return 'depart'
      return ''
    }
    const pause=!this.lake || this.done===2
    const stop=!f?this.finish:!this.thrown?f.at-this.front-6:pause?f.end:this.finish
    const gap=Math.max(0,stop-s.s), v0=s.v
    const cap=Math.min(this.limit,Math.sqrt(gap*1.65))
    const power=reg>0?(1.04+.45*reg):0
    const v=clamp(v0+(power-.19-2.2*brake)*dt,0,cap)
    const d=Math.min(gap,(v+v0)*dt*.5)
    const held=gap-d<.002
    s.acc=dt?(v-v0)/dt:0
    s.reg=v>=cap?0:reg; s.brake=held?1:Math.max(brake,clamp(-s.acc*.42))
    s.bc.fill(s.brake);s.u.fill(held?0:v)
    for(let i=0;i<s.n;i++) {
      s.q[i]+=d
      s.roll[i]=s.path.at(s.path.k,s.q[i])*v*v*.085
    }
    s.dist+=d; s.drv+=d/.42
    if(!f)return held?'finish':''
    if(!this.thrown || s.s<f.end-.003)return ''
    this.done++; this.thrown=false; this.motion=1
    if(!pause)return 'pass'
    this.scene=this.lake?4.7:2.15
    if(this.lake) for(const [i,p] of this.family.entries()) {
      p.wantWave=0;p.pace=1.8
      const a=f.end-this.w.train.off[2+i]+3.6
      p.go([this.w.at(this.path,a,2,.55),this.w.at(this.path,a,.79,.82)])
    }
    return this.lake?'board':'couple'
  }
  update(s:Sim,dt:number,end:number) {
    const w=this.w,o=w.opp,f=this.fork
    this.motion=Math.min(1,this.motion+dt*3.6)
    for(let i=0;i<this.forks.length;i++) {
      const q=this.forks[i], open=i<this.done || i===this.done && this.thrown
      this.yards[i].visible=q.at-s.s<191 && q.at-s.s> -162
      const k=open?i===this.done?ss(0,1,this.motion):1:0
      this.arm[i].rotation.z=(q.branch?1:-1)*(this.lake?-1:1)*(k-.5)*1.45
      this.blades[i].rotation.y=-q.main.th[q.at]-(this.lake?1:-1)*.065*(q.branch?k:1-k)
      this.lamps[2*i].visible=open!==q.branch
      this.lamps[2*i+1].visible=open===q.branch
    }
    if(!this.lake) {
      o.g.visible=true
      for(const [i,q] of this.forks.entries()) {
        const parked=q.end+this.reach[i]+o.cars[i].len/2+.1
        this.points[i]=i<this.done?parked+s.s-q.end:parked
        o.cars[i].g.visible=this.points[i]-s.s<155
      }
      o.dist=this.done?s.s-this.forks[0].end:0
      o.place(this.path,this.points,1,this.rolls,0,0,a=>{
        for(let i=this.done;i<this.forks.length;i++) {
          const q=this.forks[i]
          if(q.branch && !(i===this.done && this.thrown) && a>q.at && a<q.at+109)return -offset(a-q.at)
        }
        return 0
      })
      // 車輪是整列合批，和車身同步裁掉遠端尚未接上的車。
      if(o.wh) {
        let count=0
        for(const c of o.cars)if(c.g.visible)count+=c.wheels.length
        o.wh.small.count=count
      }
    } else {
      o.g.visible=!!f?.meet && f.at-s.s<125
      if(f?.meet && o.g.visible) {
        const at=f.at+clamp(94-(s.s-f.at+46)*.86,-14,94)
        this.points[0]=at;this.points[1]=at+o.off[1]
        o.dist=f.at-at
        o.place(f.branch?this.main:this.side,this.points,-1,this.rolls)
      }
      for(const p of this.family)p.g.visible=!this.aboard && !p.done && this.forks[2].at-s.s<120
      this.midnight?.update(end,dt)
    }
    const q=this.pose, n=this.lake?0:this.done
    const cut=this.scene>0 || end>0
    if(end && this.lake) {
      const a=ss(.65,5.8,end), x=lerp(4.9,36,a)+ss(5,12,end)*4
      w.beside(this.main,s.s-14+5*a,x,q.p)
      w.beside(this.main,s.s-14-2*a,-3*a,q.t)
      q.p.y+=lerp(2.08,6.4,a);q.t.y+=lerp(1.88,7.3,a)
      q.fov=lerp(39,57,a)
    } else if(cut) {
      const aim=this.lake?s.s-13:s.s+this.front-(end?14:9)
      const pull=end?ss(0,3.6,end):0
      w.beside(this.path,aim-4,(this.lake?1:-1)*(this.lake?12:8+pull*19),q.p)
      w.beside(this.path,aim,0,q.t)
      q.p.y+=this.lake?3.8:2.2+pull*6;q.t.y+=1.55
      q.fov=48
    } else {
      w.beside(this.path,s.s-12-n*1.4,(this.lake?1:-1)*(4.7+n*1.8),q.p)
      w.beside(this.path,s.s+8+n*2.7,0,q.t)
      q.p.y+=8+n*2.2;q.t.y+=1.9
      q.fov=56
    }
    w.override=q;w.cut(q.fov)
  }
  dispose() {
    for(const c of this.w.opp.cars)c.g.visible=true
    for(const restore of this.restore.reverse())restore()
    this.midnight?.dispose()
    this.root.removeFromParent()
    this.root.traverse(o=>{if(o instanceof Mesh)o.geometry.dispose()})
  }
}
