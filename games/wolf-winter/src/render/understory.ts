import * as THREE from 'three'
import { height, riverDist } from './field'
import { patch, U } from './shared'
import type { Forest } from './forest'
import { rng } from '../game/daily'

type Point = { x:number; z:number }

// 只佈景，不加入樹林的碰撞、尋路或掩護表。乾草、落葉和枝條共一批。
// 空的網格也掛在場景中，開場 cook 會先編好頂點色及雙面光照。
export class Understory {
  private litter = new THREE.Mesh(new THREE.BufferGeometry(),patch(
    new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),
    {key:'litter',frag:{map_fragment:'diffuseColor.rgb *= .74+.56*texture2D(uNoise,vWP.xz*1.7).r;'}}))
  private stone?: THREE.InstancedMesh
  constructor(private scene:THREE.Scene,private forest:Forest) {
    this.litter.receiveShadow=true
    this.litter.visible=false
    scene.add(this.litter)
  }
  clear(){
    U.uSite.value.set(0,0,0,0)
    if(this.litter.visible){
      this.litter.geometry.dispose()
      this.litter.geometry=new THREE.BufferGeometry()
      this.litter.visible=false
    }
    this.stone?.removeFromParent()
    this.stone?.dispose()
    this.stone=undefined
  }
  place(kind:'den'|'thaw'|'drift',p:Point,yaw:number,reach=61){
    this.clear()
    const den=kind==='den', wind=kind==='drift', sin=Math.sin(yaw), cos=Math.cos(yaw)
    U.uSite.value.set(den?1:wind?3:2,sin,cos,0)
    const r=rng(732), pose=new THREE.Object3D(), pos:number[]=[], rgb:number[]=[]
    const m=this.stone=this.forest.outcrops(48,1,!den)
    m.count=0
    const rock=(x:number,z:number,y:number,w:number,h:number,d:number,a:number)=>{
      pose.position.set(x,height(x,z)+y,z)
      pose.rotation.set(.13*r(),a,(r()-.5)*.34)
      pose.scale.set(w,h,d);pose.updateMatrix()
      m.setMatrixAt(m.count++,pose.matrix)
    }
    // 斜坡上的草莖兩端分別貼地，根部深、折斷的梢端較亮。
    const blade=(x:number,z:number,y:number,a:number,len:number,rise:number,w:number,l:number,green:number)=>{
      const u=Math.cos(a),v=Math.sin(a), X=x+len*u,Z=z+len*v
      pos.push(x-v*w,y,z+u*w,x+v*w,y,z-u*w,X,height(X,Z)+rise,Z)
      for(const k of [.43,.68,1.22])rgb.push(k*l,k*l*green,k*l*.37)
    }
    if(den){
      // 兩腳、後壁、錯開的楣石和碎石坡。後壁退到洞內，留出真正的空腔。
      const slab=(u:number,b:number,y:number,w:number,h:number,d:number,a:number)=>
        rock(p.x+cos*u-sin*b,p.z-sin*u-cos*b,y,w,h,d,yaw+a)
      slab(-.7,8,.72,3.4,2.35,1.6,.12)
      for(const side of [-1,1]){
        slab(-.7+side*2.68,5.55,.66,1.44,2.43,2.14,side*.26)
        slab(-.7+side*3.85,5.82,.32,1.84,1.85,1.63,-side*.37)
        slab(-.7+side*2.14,5.19,1.54,1.2,1.26,1.52,side*.42)
        for(let j=0;j<7;j++){
          const s=.13+r()**2*.74
          slab(-.7+side*(1.7+r()*2.85),3.55+r()*1.3,-s*.1,s,s*1.12,s*.85,r()*6)
        }
      }
      slab(-.72,5.45,2.09,2.62,.93,1.84,.08)
      slab(-1.18,6.35,2.54,2.18,.74,1.62,-.16)
      for(let i=0;i<1500;i++){
        const a=r()*6.28, d=.95*Math.sqrt(r()),u=d*Math.cos(a)*1.64-.36,b=d*Math.sin(a)*1.11+.42
        const x=p.x+cos*u-sin*b,z=p.z-sin*u-cos*b
        blade(x,z,height(x,z)+.028,a-yaw+1.25+r()*.7,.18+r()*.55,.045+d*d*r()*.15,.009+r()*.023,.24+r()*.48,.64)
      }
    }else{
      // 雪野留出中間的光路；鏡頭兩旁用小簇柳枝打破雪線。
      for(let i=0;i<88;i++){
        const u=(i%2?1:-1)*(1.8+r()**2*(wind?21:12)),b=-4+r()*(wind?reach:46)
        const x=p.x+cos*u+sin*b,z=p.z-sin*u+cos*b
        if(riverDist(x,z)<1)continue
        const size=.16+r()**2*(wind?.57:.23)
        if(wind&&i%3===0)rock(x,z,-size*.17,size*1.42,size,size*.92,r()*6)
        for(let j=0;j<16;j++){
          const X=x+r()*.48,Z=z+r()*.48,h=size*(.4+.62*r()),a=r()*6.28
          blade(X,Z,height(X,Z)-.05,a,h*.76,h,wind?.022:.014,wind?.13:.48+r()*.25,.71)
          if(wind)blade(X+h*.33*Math.cos(a),Z+h*.33*Math.sin(a),height(X,Z)+h*.39,a+1,h*.43,h*.77,.013,.21,.73)
          else {
            const L=X+r()*2-1,M=Z+r()*2-1
            blade(L,M,height(L,M)+.026,a,.09+r()*.13,.035,.055,.26+r()*.31,.39+r()*.21)
          }
        }
      }
    }
    if(m.count){m.castShadow=m.receiveShadow=true;this.scene.add(m)}
    const geo=this.litter.geometry
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
    geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3))
    geo.computeVertexNormals()
    this.litter.visible=true
  }
}
