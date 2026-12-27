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
console.log('kind scale Hz gait slip bend sole tailY minX maxX harmonic footMesh grade')
let cases=0
for (const [kind,k] of Object.entries(K)) {
  if (kind==='mosa'||kind==='croc') continue // Swim, no stance
  const name=k.asset
  for (const S of new Set([scales[kind],1])) for (const hz of [60,30]) for (const mode of ['walk','run']) {
  const speed=k[mode]*Math.sqrt(S)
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
  let mesh=Infinity,grade=Infinity
  r.place(0,0,0)
  r.phase=r.t=0
  let low=Infinity,high=-Infinity,bend=Infinity,sole=Infinity,tail=Infinity,cs=0,sn=0
  for(const l of r.legs) { l.count=l.slip=l.padSlip=0 }
  for(let i=0;i<hz*16;i++){
    r.z+=speed/hz
    r.update(1/hz)
    if(i<2*hz) continue
    mesh=Math.min(mesh,skin())
    const tip=at(r.c.tail.at(-1)), x=(tip.x-at('tail1').x)/H
    tail=Math.min(tail,tip.y/H)
    low=Math.min(low,x); high=Math.max(high,x)
    cs+=x*Math.cos(r.phase*Math.PI*2); sn+=x*Math.sin(r.phase*Math.PI*2)
    for(const l of r.legs){
      const h=at(l.hip),b=at(l.knee),a=at(l.ank),v=at(l.toe)
      bend=Math.min(bend,b.clone().sub(h).normalize().cross(a.sub(b).normalize()).x * l.dir)
      sole=Math.min(sole,(v.y-l.rest.y*S)/H)
      const pad=new Vector3()
      for(const {e,x,y,z,w} of l.padSkin){
        pad.x+=(x*e[0]+y*e[4]+z*e[8]+e[12])*w
        pad.z+=(x*e[2]+y*e[6]+z*e[10]+e[14])*w
      }
      if(l.down && l.last){
        l.padSlip+=pad.distanceTo(l.lastPad)/H
        l.slip+=Math.hypot(v.x-l.last.x,v.z-l.last.z)/H
        l.count++
      }
      l.last=l.down?v:null; l.lastPad=pad
    }
  }
  const worst=Math.max(...r.legs.map(l=>Math.max(l.slip,l.padSlip)*hz/l.count))
  const wave=2*Math.hypot(cs,sn)/(14*hz)
  assert.ok(bend>0 && sole>=-1e-6,'signed knee / elbow bend and sole clearance')
  assert.ok(tail>0 && low<0 && high>0 && high-low<1 && wave>0.01,'tail clearance and stride harmonic')
  // Start, bank through a turn and brake on a gentle grade. Keep this
  // separate from the steady, straight-line acceptance measurements.
  r.ground=(x,z)=>0.04*x+0.03*z
  r.place(0,0,0)
  for(let i=0;i<hz*6;i++){
    const t=i/hz, v=speed*Math.min(1,t,Math.max(0,5-t))
    r.yaw=Math.min(1.2,Math.max(0,t-2))*0.8
    r.x+=Math.sin(r.yaw)*v/hz
    r.z+=Math.cos(r.yaw)*v/hz
    r.update(1/hz)
    grade=Math.min(grade,skin(true))
    for(const l of r.legs) {
      const v=at(l.toe)
      assert.ok(Number.isFinite(v.length()) && v.y>r.ground(v.x,v.z),'slope toe joint')
    }
    const tip=at(r.c.tail.at(-1))
    assert.ok(tip.y>r.ground(tip.x,tip.z),'slope tail')
  }
  console.log(kind,S,hz,mode,...[worst,bend,sole,tail,low,high,wave,mesh,grade].map(n=>n.toFixed(5)))
  assert.ok(r.legs.every(l=>l.count>=20) && worst<0.05,'stance slip (hip heights/s)')
  assert.ok(mesh>=-1e-6 && grade>=-1e-6,'skinned sole clearance')
  cases++
  }
}
console.log(cases,'gaits')
