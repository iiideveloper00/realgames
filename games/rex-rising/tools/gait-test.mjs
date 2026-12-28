import { build } from 'vite'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { Bone, Group, Vector3 } from 'three'

async function bundle(entry) {
  const r = await build({configFile:false, logLevel:'error', build:{write:false, minify:false, lib:{entry, formats:['es']}}})
  return 'data:text/javascript,' + encodeURIComponent((Array.isArray(r) ? r[0] : r).output[0].code)
}
const { Rig, QUAD, BIPED } = await import(await bundle('src/dino/rig.ts'))
// Read the same speed table as Actor, without loading renderer or browser modules.
const { K } = await import(await bundle('src/game/actor.ts'))
// CPU skinning with the same dequantization, inverse bind and four weights as DinoMesh.
// Evaluate the actual feet, including claws and vertices blended with the ankle.
function footSkin(buf,d,r) {
  const h=d.asset, o=4+buf.readUInt32LE(), v=h.verts, points=[]
  for(let i=0;i<v;i++) {
    const [x,y,z]=h.min.map((n,j)=>n+buf.readUInt16LE(o+8*i+2*j)*h.scale/65535)
    if(y>h.meta.hip*0.24) continue
    const parts=[]
    for(let j=0;j<4;j++) {
      const w=buf[o+v*20+i*4+j]/255
      if(!w)continue
      const b=h.bones[buf[o+v*16+i*4+j]], t=b.t
      parts.push({e:d.bones[b.n].matrixWorld.elements,x:x-t[0],y:y-t[1],z:z-t[2],w})
    }
    points.push(parts)
    const leg=r.legs.find(l=>l.toe===h.bones[buf[o+v*16+i*4]].n)
    if(leg && y<(leg.bottom??Infinity)) {leg.bottom=y;leg.padSkin=parts}
  }
  assert.ok(points.length)
  return (slope=false)=>{
    d.updateMatrixWorld(true)
    let min=Infinity
    for(const parts of points) {
      let height=0
      for(const {e,x,y,z,w} of parts) {
        height+=(x*e[1]+y*e[5]+z*e[9]+e[13])*w
        if(slope)height-=r.ground(x*e[0]+y*e[4]+z*e[8]+e[12],x*e[2]+y*e[6]+z*e[10]+e[14])*w
      }
      min=Math.min(min,height)
    }
    return min/r.S
  }
}
const scales = { baby:0.092, juv:0.42, rex:0.96, raptor:0.25, ornitho:0.4, anky:1.2, trike:1.12, edmonto:0.78, titan:2.42 }
console.log('kind scale Hz gait slip bend sole tailY minX maxX harmonic footMesh grade hipRange tailCorr gradeSlip peak turnBias')
let cases=0
for (const [kind,k] of Object.entries(K)) {
  if (kind==='mosa'||kind==='croc') continue // Swim, no stance
  const name=k.asset
  const rex=['rex','baby','juv'].includes(kind)
  for (const S of new Set([scales[kind],1,...(kind==='rex'?[1.08]:kind==='baby'?[.125]:[])])) for (const hz of [60,30]) for (const mode of (rex?['slow','walk','trot','run']:['walk','run'])) {
  const speed=(mode==='slow'?k.walk*.5:mode==='trot'?(k.walk+k.run)*.5:k[mode])*Math.sqrt(S)
  const buf = readFileSync('public/dino/'+name+'.bin')
  const d = new Group()
  d.asset = JSON.parse(buf.subarray(4,4+buf.readUInt32LE()).toString())
  d.asset.name = name
  d.rest = {}
  d.bones = {}
  for (const {n,p,t} of d.asset.bones) {
    const b = d.bones[n] = new Bone()
    b.position.copy(d.rest[n] = new Vector3(...t))
    if (p) b.position.sub(d.rest[p])
    ;(d.bones[p] ?? d).add(b)
  }
  const r = new Rig(d, k.quad ? QUAD : BIPED, S, () => 0)
  const H=r.hipH*S, at=n=>d.bones[n].getWorldPosition(new Vector3())
  const skin=footSkin(buf,d,r)
  const padOf=l=>{
    const pad=new Vector3()
    for(const {e,x,y,z,w} of l.padSkin) {
      pad.x+=(x*e[0]+y*e[4]+z*e[8]+e[12])*w
      pad.y+=(x*e[1]+y*e[5]+z*e[9]+e[13])*w
      pad.z+=(x*e[2]+y*e[6]+z*e[10]+e[14])*w
    }
    return pad
  }
  let minHip=Infinity,maxHip=-Infinity,xy=0,xx=0,yy=0,turnSlip=0,turnPeak=0,turnCount=0,worstBias=-Infinity
  let mesh=Infinity,grade=Infinity
  r.place(0,0,0)
  r.phase=r.t=0
  let low=Infinity,high=-Infinity,bend=Infinity,sole=Infinity,tail=Infinity,cs=0,sn=0
  for(const l of r.legs) { l.count=l.slip=l.padSlip=0 }
  const contactEnd=l=>{
    if(l.stanceFrames>=2){
      assert.ok(l.stanceMin<.04,kind+' '+l.toe+' floating stance '+l.stanceMin)
      l.stances=(l.stances??0)+1
    }
    l.stanceFrames=0;l.stanceMin=Infinity
  }
  for(const l of r.legs)contactEnd(l)
  for(let i=0;i<hz*16;i++){
    r.z+=speed/hz
    r.update(1/hz)
    if(i<2*hz) continue
    mesh=Math.min(mesh,skin())
    const tip=at(r.c.tail.at(-1)), x=(tip.x-at('tail1').x)/H
    const hip=at('root').y/H, sway=at('root').x/H
    minHip=Math.min(minHip,hip);maxHip=Math.max(maxHip,hip)
    xy+=x*sway;xx+=x*x;yy+=sway*sway
    tail=Math.min(tail,tip.y/H)
    low=Math.min(low,x); high=Math.max(high,x)
    cs+=x*Math.cos(r.phase*Math.PI*2); sn+=x*Math.sin(r.phase*Math.PI*2)
    for(const l of r.legs){
      const h=at(l.hip),b=at(l.knee),a=at(l.ank),v=at(l.toe)
      bend=Math.min(bend,b.clone().sub(h).normalize().cross(a.sub(b).normalize()).x * l.dir)
      sole=Math.min(sole,(v.y-l.rest.y*S)/H)
      const pad=padOf(l)
      if(l.down){
        l.stanceFrames++
        l.stanceMin=Math.min(l.stanceMin,pad.y/H)
      }else if(l.stanceFrames)contactEnd(l)
      if(l.down && l.last){
        l.padSlip+=pad.distanceTo(l.lastPad)/H
        l.slip+=Math.hypot(v.x-l.last.x,v.z-l.last.z)/H
        l.count++
      }
      l.last=l.down?v:null; l.lastPad=pad
    }
  }
  for(const l of r.legs){contactEnd(l);assert.ok(l.stances>0,l.toe)}
  const worst=Math.max(...r.legs.map(l=>Math.max(l.slip,l.padSlip)*hz/l.count))
  const wave=2*Math.hypot(cs,sn)/(14*hz)
  assert.ok(bend>(rex ? 0.44:.20) && sole>=-1e-6 && sole<.04,'signed knee / elbow bend and sole clearance')
  assert.ok(tail>(rex ? 0.8:.40) && low<-.05 && high>.05 && high-low<.75 && wave>(rex ? 0.14:.025),'tail clearance and stride harmonic')
  // Start, bank through a turn and brake on a gentle grade. Keep this
  // separate from the steady, straight-line acceptance measurements.
  for (const side of rex?[1,-1]:[1]) {
    r.ground=(x,z)=>side*(0.04*x+0.03*z)
    for(const l of r.legs)l.contact=null
    r.place(0,0,0)
    let floorHip=Infinity,ceilingHip=-Infinity
    for(let i=0;i<hz*6;i++){
      const t=i/hz, v=speed*Math.min(1,t,Math.max(0,5-t))
      r.yaw=side*Math.min(1.2,Math.max(0,t-2))*0.8
      r.x+=Math.sin(r.yaw)*v/hz
      r.z+=Math.cos(r.yaw)*v/hz
      r.update(1/hz)
      grade=Math.min(grade,skin(true))
      for(const l of r.legs) {
        const pad=padOf(l)
        if(l.down&&l.contact){
          const slip=pad.distanceTo(l.contact)*hz/H
          turnSlip+=slip;turnPeak=Math.max(turnPeak,slip);turnCount++
        }
        l.contact=l.down?pad:null
        const v=at(l.toe)
        assert.ok(Number.isFinite(v.length()) && v.y>r.ground(v.x,v.z),'slope toe joint')
      }
      const tip=at(r.c.tail.at(-1))
      assert.ok(tip.y>r.ground(tip.x,tip.z),'slope tail')
      if(rex&&t>=1.2&&t<4){
        const h=(at('root').y-r.ground(r.x,r.z))/H
        floorHip=Math.min(floorHip,h);ceilingHip=Math.max(ceilingHip,h)
      }
    }
    if(rex)assert.ok(ceilingHip-floorHip>.02 && ceilingHip-floorHip<.16,'hip range on grade')
  }
  // Compare each direction over opposite gait phases. A single 0.8s window
  // can contain less than one stride and include the normal walking sway.
  if(rex)for(const side of [1,-1]){
    let turnBias=0,turnFrames=0
    r.ground=(x,z)=>side*(0.04*x+0.03*z)
    for(const phase of [0,.5]){
      r.place(0,0,0);r.phase=phase;r.t=0
      for(let i=0;i<hz*3.2;i++){
        const t=i/hz,v=speed*Math.min(1,t)
        r.yaw=side*Math.max(0,t-2)*.8
        r.x+=Math.sin(r.yaw)*v/hz;r.z+=Math.cos(r.yaw)*v/hz;r.update(1/hz)
        if(t<2.4)continue
        const tailVector=at(r.c.tail.at(-1)).sub(at('tail1'))
        turnBias+=side*(tailVector.x*Math.cos(r.yaw)-tailVector.z*Math.sin(r.yaw))/H
        turnFrames++
      }
    }
    assert.ok(turnFrames>0 && turnBias/turnFrames<-.04,'tail counterbalances turn '+side)
    worstBias=Math.max(worstBias,turnBias/turnFrames)
  }
  const bob=maxHip-minHip, balance=xy/Math.sqrt(xx*yy)
  console.log(kind,S,hz,mode,...[worst,bend,sole,tail,low,high,wave,mesh,grade,bob,balance,turnSlip/turnCount,turnPeak,rex?worstBias:0].map(n=>n.toFixed(5)))
  assert.ok(r.legs.every(l=>l.count>=20) && worst<(rex ? 0.0001:.03),'stance slip (hip heights/s)')
  assert.ok(mesh>=-1e-6 && grade>=-1e-6 && mesh<.006 && grade<.005,'skinned sole clearance')
  if(rex){
    // Skip the pose solve through a lift, a turn and a new landing.
    r.ground=()=>0;r.place(0,0,0);r.update(1/hz)
    const foot=r.legs.find(l=>l.down)
    assert.ok(foot&&Number.isFinite(foot.plantedYaw))
    d.still=true
    let lifted=false
    for(let i=0;i<5*hz;i++){
      r.yaw=Math.min(.8,(i+1)/hz)
      r.x+=Math.sin(r.yaw)*speed/hz;r.z+=Math.cos(r.yaw)*speed/hz;r.update(1/hz)
      if(!foot.down)lifted=true
      else if(lifted)break
    }
    assert.ok(lifted&&foot.down&&Number.isNaN(foot.plantedYaw),'offscreen step cleared old planted foot')
    d.still=false;r.update(1/hz)
    assert.ok(foot.down&&foot.plantedYaw===r.yaw,'first visible stance')
    assert.ok(bob>.028&&bob<.10&&balance<-.68,'hip bob and opposing tail')
    assert.ok(turnCount>50 && turnSlip/turnCount<.008 && turnPeak/hz<.014,'turn contact drift')
    if(kind!=='juv')assert.ok(turnPeak<.0001,'adult/baby planted sole peak speed')
  }
  if((kind==='rex'||kind==='juv')&&mode==='slow'){
    r.ground=()=>0
    let peak=0,frames=0
    for(const dir of [-1,1]){
      r.place(0,0,dir===1?Math.PI:0)
      for(const l of r.legs)l.contact=null
      for(let i=0;i<5*hz;i++){
        const t=i/hz,u=Math.min(1,Math.max(0,(t-2)/1.6))
        r.braceRoll=dir*.18*Math.sin(Math.PI*Math.min(1,t/2))
        r.pose.crouch=.22;r.pose.lower=.33;r.z=-1.35*u*u*(3-2*u)
        r.update(1/hz);skin()
        for(const l of r.legs){
          const pad=padOf(l)
          if(l.down&&l.contact){peak=Math.max(peak,pad.distanceTo(l.contact)*hz/H);frames++}
          l.contact=l.down?pad:null
        }
      }
    }
    console.log('brace peak',kind,S,hz,peak.toFixed(6))
    assert.ok(frames>hz && peak<.001,'planted foot in clash')
  }
  cases++
  }
}
console.log(cases,'gaits')
