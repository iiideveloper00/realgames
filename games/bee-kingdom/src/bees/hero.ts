import * as T from 'three'
import type { BeeState, FlowerKind } from '../game/contract'
import { HOME, PATCHES } from '../game/field'
import { daily } from '../game/daily'
import { anatomy,pollen,shell,type Species } from './anatomy'
import { Wings } from './wings'
import { V,mesh,tau } from './mesh'

const X=V(),Y=V(),Z=V(),A=V(),B=V(),C=V(),D=V(),E=V(),pole=V(),delta=V(),rot=new T.Euler()
const inverse=new T.Quaternion(),invBody=new T.Quaternion(),up=V(0,1,0),side=V(1,0,0)
const pollenColors={daisy:V(.91,.61,.126),sunflower:V(.93,.39,.074),poppy:V(.46,.205,.086),foxglove:V(.32,.262,.51)}
// 花田互不重疊。只有增量時辨認來源，離開花田、回巢時保留最後一次沾到的顏色。
function sourceAt(p:T.Vector3):FlowerKind{
  for(const f of PATCHES)if((p.x-f.x)**2+(p.z-f.z)**2<=(f.r+14)**2)return f.kind
  return daily().patch.kind
}
function bone(m:T.Matrix4,a:T.Vector3,b:T.Vector3,axis=up){
  Z.subVectors(b,a)
  X.crossVectors(axis,Z)
  if(X.lengthSq()<1e-9)X.crossVectors(side,Z)
  X.normalize();Y.crossVectors(Z,X).normalize()
  return m.makeBasis(X,Y,Z).setPosition(a)
}

export class HeroBee {
  group=new T.Group()
  private body=new T.Group()
  private bones=Array.from({length:34},()=>new T.Matrix4())
  private sun=V(.4,.8,-.6).normalize()
  private shell:ReturnType<typeof shell>
  private wings=new Wings()
  private dust?:ReturnType<typeof pollen>
  private feet=Array.from({length:6},()=>({pos:V(),from:V(),phase:-1}))
  private prevQ=new T.Quaternion()
  private velocity=V()
  private lean=0
  private bend=0
  private airborne=-1
  private lastBasket=0
  private species:Species
  constructor(species:Species='worker'){
    this.species=species
    this.shell=shell(this.bones,this.sun,species)
    const model=anatomy(species)
    this.body.add(mesh(model.solid,this.shell.mat),this.wings.obj)
    if(model.grains.length)this.body.add(this.dust=pollen(model.grains,this.shell.uniforms))
    this.group.add(this.body)
    this.group.scale.setScalar(species==='hornet'?2.72:species==='queen'?1.14:1)
    this.wings.u.span.value=species==='queen'?.79:1
    this.wings.u.blur.value=species==='hornet'?1.36:1
  }
  update(b:BeeState,dt:number,t:number,sunDir:T.Vector3,source?:FlowerKind){
    const fly=b.mode==='fly'||b.mode==='tumble',fan=b.mode==='fan',dance=b.mode==='dance'
    const feed=b.mode==='collect'?Math.min(1,b.t*6):0
    const u=this.shell.uniforms,m=this.bones,alpha=1-Math.exp(-16*dt)
    this.sun.copy(sunDir).normalize()
    // Visual transfer during the sip. The simulation commits nectar only at the end.
    const dust=b.mode==='collect'?Math.min(.16,b.t*.125):0
    const basket=Math.min(1,b.basket+dust)
    u.honey.value=b.nectar;u.load.value=Math.min(1,b.pollen+dust)
    if(this.dust)this.dust.visible=u.load.value>0
    if(basket>this.lastBasket && (dust===0 || this.lastBasket<=b.basket) && this.species==='worker'){
      const kind=source??(b.p.z< -50?sourceAt(b.p):'daisy')
      u.basketColor.value.copy(pollenColors[kind])
    }
    this.lastBasket=basket
    if(this.airborne<0){this.airborne=+fly;this.prevQ.copy(b.q);this.velocity.copy(b.v)}
    this.airborne+=(+fly-this.airborne)*alpha
    inverse.copy(b.q).invert()
    const acc=delta.subVectors(b.v,this.velocity).applyQuaternion(inverse).z/Math.max(dt,.001)
    this.velocity.copy(b.v)
    this.lean+=(T.MathUtils.clamp(acc*.00028,-.19,.14)-this.lean)*alpha
    const turn=delta.set(0,0,-1).applyQuaternion(this.prevQ).applyQuaternion(inverse).x
    this.prevQ.copy(b.q)
    this.bend+=(T.MathUtils.clamp(turn*2,-.33,.33)-this.bend)*alpha
    this.group.position.copy(b.p);this.group.quaternion.copy(b.q)
    // p 是接觸面上的腳點；飛行時收起離地高度。翻滾的主旋轉已由模擬寫進 q。
    const jitter=Math.sin(t*86)*feed
    this.body.position.set(.012*jitter,(1-this.airborne)*.326-.067*feed+.009*jitter,0)
    this.body.rotation.set((this.lean+(this.species==='worker'?.17:0))*this.airborne-.24*feed+(b.mode==='tumble'?.41*Math.sin(b.t*tau*2):0),
      .025*jitter,.033*jitter+.03*b.waggle*Math.sin(t*82))
    invBody.copy(this.body.quaternion).invert()
    const breath=.016*Math.sin(t*4.6)
    const poised=b.mode==='rest' && b.p.distanceToSquared(HOME.hole)<4
    m[2].makeRotationFromEuler(rot.set(fan?-.57:.048+breath+(this.species==='worker'?(poised?.31:.15*this.airborne):0),
      this.bend+.45*b.waggle*Math.sin(t*tau*13),.04*Math.sin(t*2.4)))
    m[2].scale(X.set(1+.052*b.nectar+breath,1+.06*b.nectar+breath,
      (this.species==='queen'?1.63:1)+.112*b.nectar+breath*1.8)).setPosition(0,0,.123)
    m[1].makeRotationFromEuler(rot.set(-.38*feed+.04*Math.sin(t*4),-.5*this.bend+.035*Math.sin(t*3),0))
      .setPosition(0,-.012,-.33)
    const mouth=.038+feed*(.214+.031*Math.sin(t*23))
    bone(m[3],A.set(0,-.14,-.294),B.set(0,-.14-mouth,-.294-mouth*.52),side).premultiply(m[1])
    for(let j=0;j<2;j++){
      const s=j?1:-1,clean=b.mode==='rest'?Math.max(0,Math.sin(t*3+s*1.6)):0
      A.set(.065*s,.045,-.307)
      B.set(s*(.115+.024*Math.sin(t*6+s)),.177-.115*clean,-.446)
      C.set(s*(.246+.06*Math.sin(t*4+s)),.111+.072*Math.cos(8*t+s)-.18*clean,-.675)
      bone(m[4+2*j],A,B).premultiply(m[1])
      bone(m[5+2*j],B,C).premultiply(m[1])
    }
    for(let i=0;i<6;i++)this.leg(i,b,t,feed)
    const wing=this.wings.u
    wing.clock.value=t;wing.beat.value=fan?1:b.wing
    wing.spread.value=fan?1:dance?.35:Math.max(.04,b.wing)
  }

  private leg(i:number,b:BeeState,t:number,feed:number){
    const k=i%3,s=i<3?-1:1,f=this.feet[i],m=this.bones,j=8+4*i
    const phase=b.stride+(i%2)*.5,p=phase-Math.floor(phase)
    const walk=b.mode==='walk'||b.mode==='dance'
    // 支撐期完全保留世界落點，擺動期才瞄準下一個支撐區中心。
    E.set(s*(k===1?.51:.362),.008,(k-1)*.51-.071).applyQuaternion(b.q).add(b.p)
    if(!walk||f.phase<0||f.pos.distanceToSquared(E)>.62){
      f.pos.copy(E);f.from.copy(E)
    }else if(p<.46){
      if(f.phase>=.46)f.from.copy(f.pos)
      const u=p/.46
      E.addScaledVector(delta.copy(b.v).normalize(),.217)
      f.pos.lerpVectors(f.from,E,u*u*(3-2*u))
    }else if(f.phase<.46)f.pos.copy(E).addScaledVector(delta.copy(b.v).normalize(),.217)
    f.phase=walk?p:-1
    E.subVectors(f.pos,b.p).applyQuaternion(inverse)
    if(walk&&p<.46)E.y+=.093*Math.sin(p*Math.PI/.46)
    if(!k){
      E.z-=feed*.118*Math.cos(t*24+s)
      E.y+=feed*.094*(1+Math.sin(t*24+s))
      if(b.mode==='rest')E.lerp(delta.set(.145*s,.386,-.785),Math.max(0,Math.sin(t*3+s*1.6)))
    }
    E.sub(this.body.position).applyQuaternion(invBody)
    E.lerp(delta.set(s*(.19+k*.083+(k===2?.105:0)),-.228-k*.046,-.123+.357*k),this.airborne)
    A.set(.092*s,-.127,-.244+.146*k)
    B.set(.158*s,-.194,-.244+.156*k)
    D.copy(E).add(delta.set(-.07*s,.067,(1-k)*.099-.074*this.airborne))
    delta.subVectors(D,B)
    const h=Math.sqrt(Math.max(.001,(.218+.047*k)**2-.25*delta.lengthSq()))
    delta.normalize()
    pole.set(.91*s,1.2,(k-1)*.42)
    pole.addScaledVector(delta,-pole.dot(delta)).normalize()
    C.lerpVectors(B,D,.5).addScaledVector(pole,h)
    bone(m[j],A,B);bone(m[j+1],B,C);bone(m[j+2],C,D,side);bone(m[j+3],D,E)
    if(k===2&&this.species==='worker'){
      const load=Math.sqrt(this.lastBasket)
      // 長軸沿脛節，向外側偏移，收腳時花粉不會浮在半空。
      bone(m[i<3?32:33],C,D,side)
      m[i<3?32:33].scale(X.set(load*1.16,load*1.12,load/Math.max(.001,C.distanceTo(D))))
        .setPosition(delta.lerpVectors(C,D,.61).addScaledVector(side,s*(.027+.043*load)))
    }
  }
  get fever(){return this.shell.uniforms.fever}
  hidden(){return [this.group]}
  dispose(){
    this.group.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}})
  }
}
