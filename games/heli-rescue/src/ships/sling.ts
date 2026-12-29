import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape'
import type { Game } from '../game/game'
import type { Sling } from '../game/sling'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { rng, smooth, V } from '../core/math'
import { boulder } from './island'
import { win } from './ship'
import { makeBus } from './valley'

type RGB = [number, number, number]
const steel: RGB = [0.16, 0.23, 0.27], yellow: RGB = [1, 0.49, 0.035], white: RGB = [0.92, 0.91, 0.82]
function block(q: Geo, c: RGB, x: number, y: number, z: number, w: number, h: number, d: number) {
  q.color = c; q.at([x,y,z], null, o => o.box(w,h,d,Math.min(w,h,d)<.1 ? 0 : undefined))
}
function beam(q: Geo, x: number, y: number, z: number, a: number, b: number, c: number, r = 0.11) {
  q.tube([[x,y,z],[a,b,c]], r, 6)
}
function metal(g: Game, q: Geo, root: TransformNode) {
  const m = q.boxUv(5).build('freight', g.scene, mats.surf('hull', { bump: 0.5, key: 'village' }), root)
  m.receiveShadows = true
  return m
}
export function powerPier(g: Game, p: Vector3, root: TransformNode) {
  const q = new Geo(), slab = new Geo(), rust: RGB = [.29,.12,.045]
  block(slab,[.34,.31,.27],0,-.55,0,14,.68,12)
  // 舊混凝土分縫，靠護欄和承座的積泥較深。
  for (let i=-2;i<=2;i++) for (let j=-1;j<=1;j++) {
    const c = .71 - .09*Math.abs(i) - .06*Math.abs(j) + .04*Math.sin(i*4+j)
    slab.col(c,c*.96,c*.87).at([i*2.8,-.12,j*4],null,o=>o.box(2.77,.24,3.97,.018))
  }
  for (const x of [-5,5]) for (const z of [-4,4]) {
    slab.col(.55,.51,.44).at([x,-6,z],null,o=>o.cyl(.83,.61,11,10))
    block(slab,[.3,.24,.17],x,-8.65,z,1.58,.72,1.58)
    block(q,rust,x,-1.3,z,1.75,.42,1.78)
    block(q, yellow,x,0.12,z,2,0.24,0.38)
    q.color = steel; beam(q,x,-9,z,-x,-1,z,0.18)
  }
  for (const z of [-5.6,5.6]) {
    block(q,steel,0,-1.06,z,13.8,.52,.32)
    q.color = [.79,.41,.07]; beam(q,-6,1,z,6,1,z,.07)
    beam(q,-6,.51,z,6,.51,z,.04)
    for (let x=-6;x<=6;x+=3) {
      q.color = [.6,.34,.08]; beam(q,x,0,z,x,1,z,.063)
      block(q,rust,x,.044,z,.38,.088,.4)
      block(q,rust,x,-.35,Math.sign(z)*6,.14,.43+.2*Math.sin(x*4+z),.025)
    }
  }
  const foot = slab.boxUv(8.3).build('abutment',g.scene,mats.surf('conc',{bump:.8}),root)
  foot.position.copyFrom(p); foot.receiveShadows = true
  const deck = metal(g,q,root); deck.position.copyFrom(p)
  // 每日救援才需要實體踏面。網格釋放時 Babylon 會收回剛體，碰撞形狀需另收。
  if (g.mission?.power) {
    const body = new PhysicsBody(foot, PhysicsMotionType.STATIC, false, g.scene)
    const shape = new PhysicsShapeBox(V(0,-.45,0), Quaternion.Identity(), V(14,.9,12), g.scene)
    body.shape = shape
    foot.onDisposeObservable.addOnce(() => shape.dispose())
  }
}
// 河心距離 d 以公尺計，路肩 40–50 m 為同一橫坡，兩端和外緣沒入水下。
function bank(d: number,z: number,side: number) {
  const bend = Math.sin(.067*z+side*2), cut = Math.sin(.14*z+side)
  const edge = 22 + 4*bend + 2*cut
  const h = 3.05 + 1.28*bend + .52*cut - 3.6*smooth(16,0,Math.abs(z-(side<0?196:343)))
  // 外排有單層民宅，保留部分淹到一樓的街區。
  const back = smooth(50,72,d)*(1.4*Math.sin(d*.21+z*.09)-1.2)
  const terrace = Math.min(h+back,4.9-2.5*smooth(50,57,d)-2.1*smooth(70,78,d))
  return -3 + (terrace+3)*smooth(edge,40,d)*smooth(130,107,d)*smooth(75,114,z)*smooth(450,393,z)
}
function floodplain(g: Game, root: TransformNode) {
  const v = g.valley!, land = v.land, soil = new Geo(), road = new Geo(), random = rng(414)
  // 同一批濕牆、瓦壟、街道附件跟著送電／斷橋的河岸一起釋放。
  const town = new Geo()
  for (const {x,z,W,D,top,yaw,flat,k} of v.lots ?? []) town.at([x,0,z],[0,yaw,0],q=>{
    const a=W/2,b=D/2
    for(const s of [-1,1]){
      for(const side of [false,true])q.surf((u,h)=>{
        const t=h*Math.min(top-.09,2.85+.35*Math.sin(15*u+k)+.17*Math.cos(23*u+z))
        q.col(.13+h*.32,.095+h*.24,.06+h*.16)
        return side?[s*(a+.025),t,(2*u-1)*b,s,0,0]:[(2*u-1)*a,t,s*(b+.025),0,0,s]
      },7,1)
      if(!flat)q.surf((u,t)=>{
        const lip=Math.round(u*10)%2, tile=Math.round(t*14)%2
        q.col(.19+.26*lip+.12*tile,.066+.094*lip,.04+.055*lip)
        return [s*u*(a+.71),top+1.88-1.5*u+.062*lip+.05*tile,(t-.5)*(D+1.42),s*.4,1,tile-.5]
      },10,14)
    }
    if(top<3) return
    const y=top-3.05
    block(q,[.31,.29,.26],0,y-.055,-b-.49,W+.3,.09,1.18)
    block(q,[.12,.075,.042],0,y+1.1,-b-.05,1.28,2.25,.09)
    block(q,steel,0,y+2.27,-b-.34,2.25,.09,.85)
    for(const s of [-1,1]){
      block(q,[.063,.125,.155],s*a*.65,y+1.6,-b-.06,1.28,1.35,.075)
      block(q,white,s*a*.65,y+1.6,-b-.12,.065,1.39,.065)
      block(q,[.48,.39,.28],s*(a+.28),1.9,-b*.53,.09,4.3,b+2)
      block(q,[.27,.215,.16],s*(a+.28),4.1,-b*.53,.28,.09,b+2.16)
      q.col(.54,.18,.085).at([s*1.42,y+.36,-b-.56],null,o=>o.cyl(.24,.36,.72,6))
      q.col(.12,.27,.061).at([s*1.42,y+.91,-b-.56],null,o=>o.cyl(.51,.22,.66,6))
    }
  })
  if(town.p.length)metal(g,town,root).position.copyFrom(v.pos)
  for (const side of [-1,1]) {
    const strip = (q: Geo, start: number, width: number, rise: number, n: number) => {
      q.loft((u,t) => {
        const z = 75+375*t, d = start+width*u
        return [land.river(z)+side*d,bank(d,z,side)+rise,z]
      }, n,75,()=>[0,1,0])
    }
    const first = soil.p.length/3
    strip(soil,15,115,0,23)
    for (let i=first;i<soil.p.length/3;i++) {
      const x=soil.p[i*3], y=soil.p[i*3+1], z=soil.p[i*3+2]
      const dry = smooth(.2,3.3,y), grass = dry*smooth(-.4,.7,Math.sin(.32*x+.07*z)+.5*Math.sin(z*.35))
      const k = (.54+.52*dry)*(.8+.35*random())
      soil.c[i*4]=k*(1.3-.72*grass); soil.c[i*4+1]=k*(.86+.12*grass); soil.c[i*4+2]=k*(.48-.2*grass)
    }
    let last:[number,number,number] | undefined
    for(let z=139;z<390;z+=37){
      const x=land.river(z)+side*49.5,y=bank(49.5,z,side)+7.8
      road.col(.27,.24,.2).at([x,y-4.6,z],null,q=>q.cyl(.19,.125,10,6))
      block(road,steel,x,y,z,2.7,.09,.25)
      if(last)for(const dx of [-1,1]){
        const [px,py,pz]=last
        road.tube([[px+dx,py,pz],[(px+x)/2+dx,(py+y)/2-1.14,(pz+z)/2],[x+dx,y,z]],.039,3)
      }
      last=[x,y,z]
    }
    const begin=road.p.length/3
    strip(road,42,6,.085,8)
    for(let i=begin;i<road.p.length/3;i++){
      const lane=(i-begin)%9, z=road.p[3*i+2]
      const wear=(lane%2 ? .185 : .27)+.048*Math.sin(z*.31+lane)+.036*Math.cos(z*.086)
      road.c.fill(wear,i*4,i*4+3)
    }
    for(let z=115;z<409;z+=10){
      const x=land.river(z), y=bank(45,z,side)
      const slope=-(bank(45,z+2,side)-bank(45,z-2,side))*14.32
      road.at([x+side*45,y+.13,z],[slope,Math.atan((land.river(z+2)-land.river(z-2))/4)*57.3,0],q=>{
        block(q,yellow,0,0,0,.14,.024,3.7)
        if((z+side*10)%70!==35 || y<.4)return
        const d=side*1.55, paint=side<0?[.52,.055,.025] as RGB:white
        block(q,[.048,.038,.03],d,.065,0,1.72,.09,3.96)
        block(q,paint,d,.61,0,1.86,.76,4.4)
        block(q,[.046,.095,.12],d,1.23,-.22,1.64,.69,2.67)
        block(q,paint,d,1.6,-.22,1.68,.085,2.6)
        for(const s of [-1,1])for(const r of [-1,1])
          q.col(.024,.022,.021).at([d+s*.84,.36,r*1.32],[0,0,90],o=>o.cyl(.36,.36,.29,7))
      })
    }
    road.col(.82,.72,.5); strip(road,42.35,.15,.095,1); strip(road,47.5,.15,.095,1)
    for (let i=0;i<6;i++) {
      const z=137+44*i+random()*12, d=32+random()*5
      boulder(soil,land.river(z)+side*d,bank(d,z,side)-.32,z,.8+random()*1.45,random)
    }
  }
  for (const [q,name,mat,scale] of [[soil,'banks',mats.surf('rock',{bump:1.2}),7.5],[road,'road',mats.surf('conc',{bump:.8}),8.3]] as const) {
    const m = q.boxUv(scale).build(name,g.scene,mat,root)
    m.position.copyFrom(v.pos); m.receiveShadows=true
  }
  // 搬原本谷底的樹到路肩與坡上，保留樹種、交叉樹冠、風動和整片樹林的一次繪製。
  const trees = land.trees, original = trees.getVerticesData('position')!, p = new Float32Array(original)
  for (let i=0;i<p.length;i+=24) {
    const x=(p[i]+p[i+3])/2, z=(p[i+2]+p[i+5])/2
    if (z<85 || z>430 || p[i+1]>1 || Math.abs(x-land.river(z))>112) continue
    const side = Math.sign(x-land.river(z)) || 1
    const nearPier = Math.abs(z-306)<9 || (side<0 && Math.abs(z-328)<10)
    const d = random()<.55 && !nearPier ? 36+random()*3 : 71+random()*6
    // tree.ktx2 的底部 192/512 是透明的。把可見樹幹貼回地表，樹冠向上長。
    const k = .49+random()*.3, X=land.river(z)+side*d
    const y=Math.max(bank(d,z,side),land.h(v.pos.x+X,v.pos.z+z))-.35
    const foot=original[i+1]+.375*(original[i+7]-original[i+1])
    for (let j=i;j<i+24;j+=3) {
      p[j]=X+(original[j]-x)*k
      p[j+1]=y+(original[j+1]-foot)*k*1.9
      p[j+2]=z+(original[j+2]-z)*k
    }
  }
  trees.setVerticesData('position',p)
  return () => trees.setVerticesData('position',original)
}
function generator() {
  const q = new Geo()
  block(q,steel,0,0.22,0,6.6,0.44,3.4)
  block(q,yellow,0,1.55,0,6,2.6,3.1)
  for (const z of [-1.58,1.58]) {
    block(q,steel,-1.2,1.55,z,2.9,1.92,0.1)
    for (let i=0;i<8;i++) block(q,[0.45,0.48,0.47],-1.2,0.79+i*0.22,z,2.7,0.08,0.22)
    block(q,white,1.5,1.5,z,1.7,1.7,0.12)
    q.color = [0.75,0.12,0.02]
    const face=z*1.07
    beam(q,1.8,2.2,face,1.2,1.5,face)
    beam(q,1.2,1.5,face,1.8,1.5,face)
    beam(q,1.8,1.5,face,1.2,.85,face)
  }
  for (const x of [-2.8,2.8]) block(q,steel,x,1.6,0,0.22,2.8,3.3)
  return q
}
function section() {
  const q = new Geo()
  block(q,steel,0,-0.48,0,23.98,0.96,7.2)
  for (let i=-10;i<=10;i+=4) block(q,white,i,0.03,0,2,0.06,0.18)
  for (const z of [-3.5,3.5]) {
    block(q,yellow,0,0.78,z,24,0.19,0.22)
    block(q,[0.82,0.17,0.045],0,-1,z,24,0.45,0.46)
    q.color = yellow
    for (let i=-12;i<12;i+=3) beam(q,i,-0.92,z,i+3,0.78,z,0.14)
    for (let i=-12;i<=12;i+=3) beam(q,i,-0.92,z,i,0.78,z)
  }
  return q
}

/** 每趟離開時由 Game.clear 釋放根節點。變色、亮燈都沿用進場預熱的材質。 */
export class SlingView {
  private pieces: TransformNode[] = []
  private cable: TransformNode
  private bridle: TransformNode
  private slot: TransformNode
  private bus?: ReturnType<typeof makeBus>
  private restoreTrees: () => void
  private lamps: Vector3[] = []
  private windows?: ReturnType<Geo['build']>
  private litIndices: number[] = []
  private riders: ReturnType<Game['npc']>[]=[]
  private axis = V()
  constructor(private g: Game, s: Sling) {
    const root = new TransformNode('sling', g.scene)
    g.extra.push(root)
    this.restoreTrees = floodplain(g,root)
    const a = s.base, q = new Geo(), w = new Geo()
    if (s.bridge) {
      for (const x of [-36,-12,12,36]) {
        for (const z of [-2.8,2.8]) {
          q.col(0.58,0.55,0.49).at([x,-7,z],null,o=>o.cyl(1.2,0.86,11.5,10))
          block(q,yellow,x,-2,z,2,0.5,2)
        }
        block(q,steel,x,-1.55,0,3.3,1.1,9)
      }
      for (const side of [-1,1]) {
        // 便橋接到兩端架高的避難平台，讓整輛校車停在水面以上。
        block(q,steel,side*43,-0.6,0,14,1.2,9)
        for (const z of [-3.6,3.6]) {
          block(q,white,side*43,0.04,z,14,0.08,0.2)
          block(q,[0.52,0.54,0.49],side*48,-7,z,2,13,1.6)
          q.color = steel; beam(q,side*37,-11,z,side*48,-1,z,0.34)
          q.color = yellow; beam(q,side*36,0.88,z,side*50,0.88,z)
          for (let i=38;i<=50;i+=3) beam(q,side*i,0,z,side*i,0.88,z)
        }
      }
      metal(g,q,root).position.copyFrom(a)
      const bus = this.bus = makeBus(g.scene, true)
      bus.heading = Math.PI/2; bus.pos.set(a.x-42,a.y,a.z); bus.update(0,g.waves)
      bus.root.parent = root
      for(const i of [-1,1]){
        const n=g.npc(i<0?'oilskin':'crew',V(a.x+42+i*1.25,a.y,a.z+2.45),0,'wave')
        n.ph=i*1.4; n.h.root.setEnabled(false)
        this.riders.push(n)
      }
      // 堆料台和待吊梁。
      block(w,steel,0,-0.8,0,27,1.6,10)
      for (const x of [-10,10]) block(w,steel,x,-5,0,2,10,6)
      metal(g,w,root).position.copyFrom(s.depot)
    } else {
      powerPier(g,a,root)
      this.village(root)
    }
    // 到這裡直屬的網格都不移動。校車在另一層，吊具與貨物在下面才建立。
    for (const m of root.getChildMeshes(true)) m.freezeWorldMatrix()
    const load = s.bridge ? section() : generator()
    for (let i=0;i<s.count;i++) this.pieces.push(metal(g,load,root))
    const lines = new Geo(), span = s.bridge ? 8 : 2.6
    lines.color = white
    for (const x of [-span,span]) for (const z of [-1.4,1.4]) beam(lines,x,s.bridge ? 0 : 2.85,z,0,4,0,0.067)
    this.bridle = metal(g,lines,root)
    const cable = new Geo()
    cable.color = yellow; cable.cyl(0.084,0.084,1,6)
    this.cable = metal(g,cable,root)
    this.cable.rotationQuaternion = Quaternion.Identity(); this.cable.scaling.y = 12
    const slot = new Geo(), half = s.bridge ? 11.6 : 4
    for (const x of [-half,half]) for (const z of [-3,3]) {
      block(slot,white,x,0,z,0.3,0.16,1.6); block(slot,white,x-Math.sign(x),0,z,2.3,0.16,0.3)
    }
    this.slot = slot.build('socket',g.scene,mats.glow('flood',[1,0.94,0.8],5),root)
  }
  private village(root: TransformNode) {
    const g=this.g, v=g.valley!, posts=new Geo(), lit=new Geo()
    const glass=v.meshes.find(m=>m.name==='vilw')!, p=glass.getVerticesData('position')!, n=glass.getVerticesData('normal')!
    // house() 的窗框是薄盒。只取面積夠大的玻璃面，按供電順序合為單一網格。
    const groups: number[][]=Array.from({length:10},()=>[]), random=rng(512)
    for (let j=0;j<p.length;j+=12) {
      if (p[j+1]<.5 || Math.abs(n[j+1])>.5) continue
      if (Math.hypot(p[j]-p[j+3],p[j+1]-p[j+4],p[j+2]-p[j+5])<.3 ||
          Math.hypot(p[j]-p[j+9],p[j+1]-p[j+10],p[j+2]-p[j+11])<.3) continue
      // 一部分房間仍暗著，背向河心的窗也不用疊畫。
      const z=p[j+2], side=p[j]>v.land.river(z)?1:0
      if (n[j]*(side?1:-1)>.65 || random()<.22) continue
      groups[Math.min(9,Math.floor(Math.abs(z-328)/17)+side*3)].push(j)
    }
    for (let i=0;i<10;i++) {
      const side=i%3===2?1:-1, z=340-17*i, x=v.land.river(z)+side*48.6, y=bank(48.6,z,side)+6
      posts.color=steel; beam(posts,x,-3,z,x,y,z,.11); beam(posts,x,y,z,x-side*2,y,z,.075)
      block(posts,steel,x-side*2,y,z,.98,.26,.55)
      block(lit,white,x-side*2,y-.16,z,.87,.09,.43)
      this.lamps.push(v.at(x-side*2,y-.2,z))
      for (const j of groups[i]) {
        const a=lit.p.length/3
        for (let l=0;l<4;l++) {
          const k=j+l*3
          lit.v(p[k]+n[k]*.045,p[k+1],p[k+2]+n[k+2]*.045,n[k],0,n[k+2],l===1||l===2?1:0,l>>1)
        }
        lit.quad(a,a+1,a+2,a+3)
      }
      this.litIndices.push(lit.idx.length)
    }
    metal(g,posts,root).position.copyFrom(v.pos)
    this.windows=lit.build('villageLights',g.scene,win(.78),root)
    this.windows.position.copyFrom(v.pos); this.windows.setEnabled(false)
    for (const side of [-1,1]) {
      const p=v.school.p
      const resident=g.npc(side<0?'oilskin':'crew',v.at(p.x+4,p.y,p.z+side*2.4),1.2,'wave')
      resident.ph=side*1.4
    }
  }
  light(i: number) {
    const m=this.windows!
    m.subMeshes[0].indexCount=this.litIndices[i]
    if (!i) m.setEnabled(true)
    const h = this.g.fx.addHalo([1,.71,.38],1.15,1.65)
    h.p.copyFrom(this.lamps[i]); this.halos.push(h)
  }
  private halos: ReturnType<Game['fx']['addHalo']>[] = []
  private layout = -1
  dispose() { this.restoreTrees(); for (const h of this.halos) this.g.fx.removeHalo(h) }
  draw(s: Sling, dropping: boolean) {
    const a = s.base, p = this.g.fl.pos, c = s.cargo
    const held = !s.finale && (!s.returning || dropping)
    const layout = s.n*4 + (dropping ? 1 : s.returning ? 2 : s.finale ? 3 : 0)
    if (layout !== this.layout) {
      this.layout = layout
      for (let i=0;i<this.pieces.length;i++) {
        const m = this.pieces[i]
        if (i < s.n) { m.position.set(a.x+(s.bridge ? (i-1)*24 : 0),a.y,a.z); m.rotation.z = 0 }
        else m.position.set(s.depot.x,s.depot.y+1.3+(i-s.n)*1.5,s.depot.z)
      }
      this.slot.setEnabled(!s.finale && !dropping)
      this.slot.position.copyFrom(s.target); this.slot.position.y += s.returning ? 4.1 : 0.25
      this.bridle.setEnabled(held); this.cable.setEnabled(held)
    }
    if (held) {
      const m = this.pieces[s.n - +dropping]
      m.position.copyFrom(c); m.rotation.z = dropping ? 0 : s.angle * 0.24
      this.bridle.position.copyFrom(c)
      const d = this.axis.set(p.x-c.x,p.y-c.y-5.25,p.z-c.z)
      this.cable.position.set(c.x+d.x/2,c.y+4+d.y/2,c.z+d.z/2)
      this.cable.scaling.y = d.length()
      Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly,d.normalize(),this.cable.rotationQuaternion!)
    }
    if (this.bus && s.finale) {
      this.bus.root.position.x = a.x+s.busX
      if(s.finale>7.4)for(const n of this.riders)if(!n.h.root.isEnabled(false))n.h.root.setEnabled(true)
    }
  }
}
