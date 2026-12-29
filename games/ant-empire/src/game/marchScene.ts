import * as T from 'three'
import { AntBody, BODY_H } from '../ants/rig'
import { V, clamp, smooth, lerp, rng } from '../core/math'
import { M, U, patch, previews, sharpen, instDepth } from '../world/materials'
import { cx3 } from '../world/pot'
import { splash } from '../world/roommats'
import type { Game } from './game'
import type { MarchSave } from './march'

const END=506
const zAt=(d:number)=>258-d
const width=(d:number)=>12+1.4*Math.sin(d*.078)+10*smooth(55,28,d)+12*smooth(460,502,d)
const axis=(d:number)=>cx3(zAt(d))+6*Math.sin(d*.046)+2.7*Math.cos(d*.073)
const rise=(d:number)=>5+smooth(32,430,d)*26+smooth(34,72,d)*(1.4*Math.sin(d*.059)+.45*Math.cos(d*.13))
const hollows=(d:number)=>Math.max(smooth(52,32,d),smooth(470,496,d))
// 同一個表面取樣供樹皮、腳掌、幼蟲與路標使用。兩端收進土丘，中段頂脊高、側面陡。
export function along(d:number,lane:number,out:T.Vector3){
  const k=lane/width(d), rim=Math.abs(k)
  const groove=.17*Math.sin(lane*1.9+d*.16)+.09*Math.sin(lane*3.2-d*.29)
  const wall=(d<52?8.2:12)*smooth(.48,.92,rim)*(1+.16*Math.sin(d*.46+lane))*(lane<0?1:.32)
  const edge=lerp(-4*k*k,wall,hollows(d))-40*smooth(.9,1.17,rim)
  return out.set(axis(d)+lane,rise(d)+edge+groove,zAt(d))
}

function bank(a:number,b:number,soil:boolean){
  const queue=soil&&a<0,rows=Math.ceil((b-a)/(queue?1.14:1.8)),cols=queue?48:32
  const geo=new T.PlaneGeometry(1,1,cols,rows)
  const {position:p,uv}=geo.attributes,mask=new T.BufferAttribute(new Float32Array(p.count*3),3)
  const v=V()
  for(let i=0;i<p.count;i++){
    const u=i%(cols+1)/cols, d=lerp(b,a,Math.floor(i/(cols+1))/rows)
    const side=(u-.5)*2.36,w=width(d)
    along(d,w*side,v)
    const lip=soil?smooth(28,4,d+24)+smooth(510,534,d):0
    const rough=Math.sin(31*u+d*.14)+Math.sin(18*u-d*.41)*.6
    v.y+=rough*smooth(.36,.97,Math.abs(side))+(side<.43?lip*11:lip*2)
    if(soil){
      // 土丘的邊緣往外斜斜鋪開、沒進水裡，不要像切下來的一塊
      const out=Math.max(0,Math.abs(side)-.84),end=smooth(1,0,Math.min(b-d,d-a)/11)
      v.x+=Math.sign(side)*out*w*(2.1+.5*rough)
      v.z+=(d-a<b-d?1:-1)*end*(17+3*rough);v.y-=end*end*36
    }else v.y-=smooth(1,0,Math.min(b-d,d-a)/2)*3
    p.setXYZ(i,v.x,v.y,v.z)
    uv.setXY(i,side*.67+.014*rough,d/36+.04*Math.sin(d*.12+u*4))
    if(!queue){ mask.setXYZ(i,.21,.26+rough*.17,.94-.52*smooth(.35,.68,Math.abs(side))); continue }
    const ridge=smooth(.34,.79,Math.abs(side))
    mask.setXYZ(i,.17+.16*rough,.2+.22*rough,.96-.22*ridge+.09*rough)
    p.setY(i,v.y+ridge*(.32*Math.sin(d*2.3+u*27)+.51*Math.sin(d*.93-u*38)))
  }
  if(soil)geo.setAttribute('aMask',mask)
  geo.computeVertexNormals()
  return geo
}

// 雨把泥沙沖到根側，露出深淺不一的苔石和側根。遠近共用同一批幾何。
function scree(){
  const g=new T.IcosahedronGeometry(1,0),p=g.attributes.position,r=rng(522)
  const moss=new T.BufferAttribute(new Float32Array(p.count),1)
  const color=new T.BufferAttribute(new Float32Array(p.count*3),3)
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.13*Math.sin(x*9+z*4)*Math.cos(6*y-z*3)
    p.setXYZ(i,x*k,y*k,z*k)
    color.setXYZ(i,.84+.16*y,.78+.14*y,.62+.22*y)
    moss.setX(i,.48+.42*Math.cos(x*4+z*8))
  }
  g.setAttribute('color',color);g.setAttribute('aMoss',moss);g.computeVertexNormals()
  const stones=new T.InstancedMesh(g,M.rock,115),q=new T.Quaternion(),a=new T.Euler()
  const f=V(),scale=V(),matrix=new T.Matrix4()
  for(let i=0;i<stones.count;i++){
    const d=i<27?r()*52-14:i<47?485+r()*38:r()*492
    const side=r()>.4?-1:1
    const w=width(d)*(.63+.28*r())*side
    const k=d<52?(.32+1.92*r()**2)*(side<0?1.22:.69):(.45+2.3*r()**2)*(side<0?1.38:.69)
    along(d,w,f).y-=k*.32
    q.setFromEuler(a.set(r()-.5,r()*5,r()*.6))
    stones.setMatrixAt(i,matrix.compose(f,q,scale.set(k,k*(.65+.64*r()),k*(1+r()))))
  }
  stones.castShadow=stones.receiveShadow=true;stones.customDepthMaterial=instDepth
  return stones
}

function tendrils(){
  const r=rng(91),n=14,steps=18,ribs=7
  const p=[],uv=[],idx=[]
  for(let j=0;j<n;j++){
    const start=24+32*j+15*r(),sign=j%3?-1:1,len=18+r()*23
    for(let k=0;k<=steps;k++){
      const t=k/steps,d=start+t*len,rad=lerp(3.3,.18,t)
      const base=along(d,sign*width(d)*.74,V())
      const x=base.x+sign*(t*17+2*Math.sin(7*t+j)), y=base.y+1.4*Math.sin(t*8)-t*t*35
      for(let i=0;i<=ribs;i++){
        const a=i*2*Math.PI/ribs,v=p.length/3
        p.push(x+rad*Math.cos(a),y+rad*Math.sin(a),base.z)
        uv.push(i/ribs,t*2.5)
        if(k&&i)idx.push(v-ribs-2,v,v-ribs-1,v-ribs-2,v-1,v)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx);geo.computeVertexNormals()
  const o=new T.Mesh(geo,M.bark)
  o.castShadow=o.receiveShadow=true;o.customDepthMaterial=M.depth as T.MeshDepthMaterial
  return o
}

// 有腰節、微彎的乳白幼蟲，共用一次實例繪製。
function brood(){
  const geo=new T.SphereGeometry(1,12,32).rotateX(Math.PI/2)
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i),r=.87+.09*Math.cos(z*23)
    p.setXYZ(i,p.getX(i)*r+.65*z*z,p.getY(i)*r+.26*z*z,z*2.06)
  }
  geo.computeVertexNormals()
  const silk=patch(new T.MeshStandardMaterial({roughness:.39,color:0xffe6ae}),{
    trans:'gTrans=.55;gTransCol=vec3(1.2,1.,.67);',fMap:'diffuseColor.rgb*=.88+.23*vn(vW*6.);'
  })
  const o=new T.InstancedMesh(geo,silk,6)
  o.frustumCulled=false;o.castShadow=o.receiveShadow=true;o.customDepthMaterial=instDepth
  return o
}

// 沿用花盆水面的天空反射、擾動法線與漣漪。水簾從根側湧上，越過樹脊再流回水道。
function torrent(flood:boolean){
  const geo=new T.PlaneGeometry(1,1,28,flood?46:12),p=geo.attributes.position
  const depth=new T.BufferAttribute(new Float32Array(p.count),1)
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)*2,z=p.getY(i)*2
    depth.setX(i,Math.min(5,(1-Math.abs(z))*12,(1-Math.abs(x))*21))
  }
  geo.setAttribute('aD',depth)
  const water=M.water as T.ShaderMaterial
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    uniforms:{...water.uniforms,front:{value:0},bank:{value:V()},flow:{value:1}},
    vertexShader:`uniform float uTime,front,flow; uniform vec3 bank;
    attribute float aD; varying float vD; varying vec3 vP; varying float spray;
    void main(){
      vec2 q=position.xy*2.;
      float a=sin(q.x*15.+q.y*4.-uTime*4.*flow)+.56*sin(q.y*14.+q.x*9.+uTime*5.);
      ${flood?`
      vP=bank+vec3(q.x*46.,front+.29*a,-q.y*57.);
      vD=aD; spray=.28*smoothstep(.9,1.53,a);`:`
      float dx=(q.x-front)*flow;
      float r=abs(q.x);
      float crest=exp(-dx*dx*16.);
      vP=bank+vec3(q.x*17.,.28+.27*a+crest*1.4-7.6*r*r-24.*smoothstep(.64,1.,r),-q.y*(5.+a*.75)+2.*q.x);
      spray=crest*smoothstep(-.5,1.4,a);
      vD=aD*(1.-smoothstep(-.36,.14,dx));`}
      gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
    }`,
    fragmentShader:'varying float spray;\n'+water.fragmentShader.replace('gl_FragColor=vec4(c*F','gl_FragColor=vec4(vec3(.64,.78,.81)*spray+c*F')
  })
  const o=new T.Mesh(geo,mat);o.renderOrder=12;o.frustumCulled=false
  return o
}

const tmp=V(),dir=V(),size=V(),mat=new T.Matrix4()
export class MarchScene {
  private group=new T.Group()
  private bodies:AntBody[]=[]
  private loads=brood()
  private wash=torrent(false)
  private flood=torrent(true)
  private glow=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  private focus=V()
  private old:{fov:number;focus:number;lens:number;wet:number;storm:number}
  private history=new Float32Array(END+1)
  private previous=0
  stream=false
  private streak=0
  private elapsed=0
  private bloomed=false
  constructor(private g:Game,private s:MarchSave){
    const e=g.engine,r=rng(1289)
    this.old={fov:e.cam.fov,focus:e.post.focus,lens:e.post.aperture,wet:U.uWet.value,storm:e.storm}
    for(let i=0;i<9;i++){
      const b=new AntBody()
      b.flat=true;b.hero=i===0?1:0;b.s=!i?1:i===6?1.29:.8+.14*r()
      if(i===6)b.gasterS=1.68
      if(i)b.tint.setScalar(.89+.19*r())
      this.bodies.push(b)
    }
    this.history.fill(s.lane)
  }
  async prepare(){
    const e=this.g.engine
    const tex=['bark','bark_n']
    if(typeof e.r.initTexture==='function'){
      await previews(tex);await sharpen(e.r,tex,async()=>{})
    }
    for(const [a,b] of [[-26,46],[42,147],[143,254],[250,359],[355,478],[474,542]]){
      const soil=a<0||b>END
      const mesh=new T.Mesh(bank(a,b,soil),soil?M.ground:M.bark)
      mesh.castShadow=mesh.receiveShadow=true;mesh.customDepthMaterial=M.depth as T.MeshDepthMaterial
      this.group.add(mesh)
    }
    this.flood.material.uniforms.bank.value.copy(along(13,0,V())).y=0
    // 巢口向內收成一個有陰影的洞，暖光從洞內向外透。
    const rim=new T.TorusGeometry(6,2.35,12,38)
    const pos=rim.attributes.position
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i)
      pos.setXYZ(i,x+.42*Math.sin(y*2),y+.36*Math.sin(x*2),pos.getZ(i)+.45*Math.cos(y+x))
    }
    rim.computeVertexNormals()
    const arch=new T.Mesh(rim,M.bark)
    arch.rotation.set(-.48,-.12,.21);arch.position.copy(along(514,-2,V())).y+=2.8
    arch.castShadow=arch.receiveShadow=true;arch.customDepthMaterial=M.depth as T.MeshDepthMaterial
    // 漸縮的樹洞保留木紋和凹凸，背面朝洞內。洞深處由暖光照亮。
    const tunnel=new T.CylinderGeometry(5.6,.35,11,29,6,true).rotateX(Math.PI/2).scale(-1,1,1).translate(0,0,-5)
    const inside=new T.Mesh(tunnel,M.bark)
    inside.receiveShadow=true
    inside.position.copy(arch.position);inside.rotation.copy(arch.rotation)
    this.glow.position.copy(arch.position).z+=2.1;this.glow.scale.setScalar(28)
    this.glow.material.color.setRGB(2.3,1.05,.28)
    const bytes=new Uint8Array(64*64*4)
    for(let i=0;i<4096;i++){
      const fall=(Math.pow((i%64-31.5)/32,2)+Math.pow((Math.floor(i/64)-31.5)/32,2))
      bytes.set([255,255,255,255*Math.max(0,1-fall)**4],i*4)
    }
    const halo=new T.DataTexture(bytes,64,64);halo.magFilter=T.LinearFilter;halo.needsUpdate=true
    this.glow.material.map=halo
    this.group.add(scree(),tendrils(),this.loads,this.wash,this.flood,arch,inside,this.glow)
    e.scene.add(this.group)
    await e.adopt(this.group,true)
    e.litter.force()
  }
  dispose(){
    const e=this.g.engine
    e.scene.remove(this.group)
    for(const o of this.group.children)if(o instanceof T.Mesh){
      o.geometry.dispose()
      if(o instanceof T.InstancedMesh)o.dispose()
      if(o.material!==M.bark&&o.material!==M.ground&&o.material!==M.rock)o.material.dispose()
    }
    this.glow.material.map?.dispose();this.glow.material.dispose()
    e.cam.fov=this.old.fov;e.cam.updateProjectionMatrix()
    e.post.focus=this.old.focus;e.post.aperture=this.old.lens;e.storm=this.old.storm
    U.uWet.value=this.old.wet;e.litter.force()
  }
  private poseAnt(i:number,d:number,x:number,dt:number){
    const b=this.bodies[i],time=this.elapsed
    const p=along(d,x,tmp);p.y+=BODY_H*b.s
    b.vel.subVectors(p,b.c).multiplyScalar(dt?1/dt:0).clampLength(0,16)
    b.c.copy(p)
    along(d+.6,x,dir).sub(along(d-.6,x,tmp)).normalize()
    if(i===6&&this.s.index<=17)dir.negate()
    if(i===6&&this.s.finish)dir.applyAxisAngle(b.n,Math.PI*smooth(7,9.5,this.s.finish))
    if(!i&&this.s.finish){
      const f=this.s.finish
      dir.applyAxisAngle(b.n,Math.PI*smooth(.25,1.6,f)*(1-smooth(5.8,7.6,f)))
    }
    b.f.copy(dir);b.n.set(0,1,0).addScaledVector(b.f,-b.f.y).normalize()
    b.basis();b.gait(dt)
    b.headP=-.14+.08*Math.sin(time*3+i)
    b.jaw=.14+.09*Math.sin(time*4+i);b.lift=.055*Math.cos(time*4+i)
    this.g.ants.push(b,!i?this.g.engine.q.name==='low'?1:0:i===6||i===1?1:i<5?2:3,i?i:-1)
    return b
  }
  pose(dt:number){
    const s=this.s,g=this.g,e=g.engine,c=e.cam,t=this.elapsed+=dt
    const f=s.finish,d=s.distance,j=s.index
    const file=j<2?0:j===2?smooth(1.9,0,s.delay):1
    const broken=s.waiting&&j>1&&j!==17&&j!==25
    // 沖散時先抓住背水側，口令響起後跑回原先的足跡。
    this.streak=broken?1:Math.max(0,this.streak-dt/1.22)
    for(let k=Math.floor(this.previous);k<=d;k++)this.history[k]=s.lane
    this.previous=d
    const end=smooth(5.7,9.45,f)
    this.loads.count=6
    g.ants.begin()
    for(let i=0;i<this.bodies.length;i++){
      const queen=i===6,behind=i>6?i-1:i
      let back=behind*8.3
      if(queen)back=11
      else if(j>17&&i)back+=14*smooth(346,357,d)
      let at=d-back
      const held=this.history[Math.max(0,Math.floor(at))]
      let x=lerp(held,this.history[Math.max(0,Math.ceil(at))],at-Math.floor(at))
      if(!i){at=d;x=s.lane}
      else if(queen&&j<=17){at=351;x=-3}
      else if(queen){at=lerp(351,d-back,smooth(346,360,d));x=lerp(-3,x,smooth(346,360,d))}
      else {
        if(i>=2){
          x=lerp(x,i%2?3:5,this.streak)
          at-=this.streak*(j>17?2.4:4.4)
        }
        at=Math.max(-19+(8-i)*4,at)
        at=lerp(16+Math.sin(i*3.8)*9,at,file)
        x=lerp((i%2?1:-1)*(5+i*.72),x,file)
      }
      if(f){
        const pair=Math.floor((behind-1)/2)
        at=lerp(at,!i?500:queen?510:504-5.6*pair,end)
        x=lerp(x,!i?0:queen?-2:(behind%2?1:-1)*(7+2*Math.sin(pair)),end)
      }
      const visible=Math.abs(at-d)<65
      if(!visible)continue
      const b=this.poseAnt(i,at,x,dt)
      if(i<6){
        const pickup=i?Math.min(1,3*file):j===1?smooth(.75,0,s.delay):Number(j>1)
        const load=along(i?16+Math.sin(i*3.8)*9+3:14,i?(i%2?1:-1)*(5+i*.72):0,tmp)
        load.y+=.86
        dir.copy(b.c).addScaledVector(b.f,3.85*b.s).y+=.68+Math.sin(t*3+i)*.12
        load.lerp(dir,pickup)
        if(f>7)load.y-=smooth(7,9,f)*1.12
        this.loads.setMatrixAt(i,mat.compose(load,b.q,size.setScalar(i?.8+.03*i:1)))
      }
    }
    this.loads.instanceMatrix.needsUpdate=true
    g.player.b.c.copy(this.bodies[0].c)
    this.focus.copy(g.player.b.c)
    const flashback=f>1.9&&f<5.8
    if(broken||this.streak>0)this.focus.lerp(along(d-(j>17?33:21),5,tmp),.48*this.streak)
    // 集合時鏡頭沿著一隻接一隻排好的搬運工掃過去，回到領隊再交還操作。
    const joining=j===2?Math.sin(file*Math.PI):0
    if(joining)this.focus.lerp(along(d-22,0,tmp),.78*joining)
    if(flashback)along(15,0,this.focus).y=7
    else if(f)this.focus.lerp(along(505,0,tmp),end*.7)
    const angle=flashback?.86:f?1.09-.83*end:1.09
    const dist=(flashback?75:f?50+end*5:lerp(29,50,smooth(22,48,d))+6*this.streak+joining*12)*Math.max(1,2.08/c.aspect)
    const pitch=flashback?.74:f?.57-end*.18:.55
    const r=dist*Math.cos(pitch)
    c.position.copy(this.focus).add(tmp.set(r*Math.sin(angle),dist*Math.sin(pitch),r*Math.cos(angle)))
    c.up.set(0,1,0)
    tmp.copy(this.focus);tmp.y+=f?1:lerp(2.9,5.4,smooth(22,48,d))
    c.lookAt(tmp);c.updateMatrixWorld()
    if(c.fov!==42){c.fov=42;c.updateProjectionMatrix()}
    e.post.focus=dist;e.post.aperture=flashback?.25:lerp(.22,.45,smooth(22,48,d))
    if(f)e.post.fade=Math.max(smooth(.32,0,Math.abs(f-1.9)),smooth(.32,0,Math.abs(f-5.8)))
    e.storm=(.28+.18*smooth(35,130,d))*(1-end)
    U.uWet.value=.39*(1-end)
    this.glow.material.opacity=.04+end*.9
    const wash=this.wash,flow=wash.material.uniforms
    wash.visible=this.stream&&!f
    const bank=flow.bank.value
    const hit=j===0?12:26+(j-1)*20
    along(broken?hit-(j>17?26:15):hit,0,bank)
    flow.flow.value=j%2?1:-1
    flow.front.value=flow.flow.value*(broken?.54*Math.sin(3*t):lerp(-1,1,smooth(hit-10,hit,d)))
    this.flood.visible=d<114||flashback
    this.flood.material.uniforms.front.value=1.3+smooth(2,5,f)*14
    if(dt){
      if(f>6.8&&!this.bloomed){this.bloomed=true;g.fx.spark(this.focus,58);g.audio.play('hatch')}
      if(flashback||wash.visible&&Math.random()<dt*5){
        const at=flashback?this.focus:bank
        splash(at.x+Math.sin(t*4)*10,at.z+Math.cos(t*6)*7,1.2)
        if(Math.random()<dt*6)g.fx.burst(at,7,.5,true)
      }
      if(f>6&&Math.random()<dt*9)g.fx.spark(this.glow.position,5)
      g.fx.raining=(1-end)*.95;g.audio.level('rain',Math.round((1-end)*12)/24)
      g.audio.update(dt)
    }
  }
  render(dt:number){
    const g=this.g,e=g.engine
    g.fx.update(dt);e.update(dt,this.focus)
    e.scene.environmentIntensity=e.mood.ei+.68+.42*(1-smooth(22,48,this.s.distance))
    g.ants.end(e.r.shadowMap.needsUpdate);e.render()
  }
}
