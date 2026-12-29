import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {BufferGeometry,Matrix4,Vector3,Texture,ShaderLib} from 'three'

// Exercise the real Actor, Rig, terrain and camera in the two offline story runs.
// Only substitute texture decoding and GPU buffers. Keep all four skin weights.
export function asset(name){
  const buf=readFileSync('public/dino/'+name+'.bin'),off=4+buf.readUInt32LE()
  const h=JSON.parse(buf.subarray(4,off)),v=h.verts,front=[]
  for(let i=0;i<v;i++){
    const p=h.min.map((x,j)=>x+buf.readUInt16LE(off+8*i+2*j)*h.scale/65535)
    if(p[2]<(name==='trike'?4.3:4.8))continue
    // Only the central horn can count as contact, never the lower beak or brow horns.
    if(name==='trike'&&(p[1]<2.12||Math.abs(p[0])>.1))continue
    const parts=[]
    for(let j=0;j<4;j++){
      const w=buf[off+20*v+4*i+j]/255
      if(!w)continue
      const {n,t}=h.bones[buf[off+16*v+4*i+j]]
      parts.push([n,w,p[0]-t[0],p[1]-t[1],p[2]-t[2]])
    }
    front.push(parts)
  }
  return {...h,name,front,geos:[new BufferGeometry()],dequant:new Matrix4(),map:new Texture(),nrm:new Texture()}
}
function tip(a,dir){
  const hit=a.rig.contact
  let nearest=Infinity,front=-dir*Infinity
  for(const parts of a.d.asset.front){
    let x=0,y=0,z=0
    for(const [n,w,x0,y0,z0] of parts){
      const e=a.d.bones[n].matrixWorld.elements
      x+=w*(x0*e[0]+y0*e[4]+z0*e[8]+e[12])
      y+=w*(x0*e[1]+y0*e[5]+z0*e[9]+e[13])
      z+=w*(x0*e[2]+y0*e[6]+z0*e[10]+e[14])
    }
    if(z*dir>front*dir)front=z
    nearest=Math.min(nearest,(x-hit.x)**2+(y-hit.y)**2+(z-hit.z)**2)
  }
  return {z:front,error:Math.sqrt(nearest)}
}
export function clashTest(g,K,Fx,ground){
  delete g.spawn
  for(const kind of ['rex','juv','trike','baby','croc']){
    const name=K[kind].asset
    g.assets[name]=asset(name)
  }
  const rock=new Texture(),normal=new Texture()
  const f=g.fx=new Fx(new Texture(),new Texture(),rock,normal)
  const shader={...ShaderLib.standard,uniforms:{}}
  f.bm.onBeforeCompile(shader)
  assert.equal(f.bm.map,rock);assert.equal(f.bm.normalMap,normal)
  assert.match(shader.fragmentShader,/vNormalMapUv.*\.ra/);assert.match(shader.fragmentShader,/tbn \* vec3\(slope/)
  const {position:p,normal:n,uv}=f.bg.attributes
  for(let i=0;i<p.count;i++){
    assert.ok(new Vector3().fromBufferAttribute(p,i).dot(new Vector3().fromBufferAttribute(n,i))>0)
    assert.ok(Number.isFinite(uv.getX(i)+uv.getY(i)))
  }
  let area=0,tiles=0,rays=0
  for(let i=0;i<p.count;i+=3){
    const v=j=>new Vector3().fromBufferAttribute(p,i+j)
    area+=v(1).sub(v(0)).cross(v(2).sub(v(0))).length()/2
    const u=j=>uv.getX(i+j)-uv.getX(i),w=j=>uv.getY(i+j)-uv.getY(i)
    tiles+=Math.abs(u(1)*w(2)-u(2)*w(1))/2
  }
  const metres=Math.sqrt(area/tiles)
  assert.ok(Math.abs(metres-1/.42)<.65)
  assert.equal(f.prints.material.map.isTexture,true)
  const trees=g.plants.trees.filter(t=>t.kind.alive[t.i])
  const stats={},tmp=new Vector3()
  let slow=false,falling=false,digs=0
  const dig=f.dig.bind(f)
  f.dig=(...args)=>{if(args[3])digs++;dig(...args)}
  return (c,frame)=>{
    if(!c){
      console.log('clash geometry',JSON.stringify(stats),{slow,falling,digs,metres,rays})
      assert.ok(slow&&falling&&digs>0)
      assert.ok(trees.every(t=>t.kind.alive[t.i]))
      for(const s of Object.values(stats))assert.ok(s.samples>100&&s.gap<.01&&s.separation<.012&&s.slip<.001&&s.settle<.01&&s.stretch<1.12)
      return
    }
    // Trace the lower half of the frame, including both edges and the victory pullback.
    if(frame%30===0){
      const eye=g.cam.position
      for(const y of [-1,-.5,-.08])for(let i=-5;i<=5;i++){
        const ray=tmp.set(i/5,y,.5).unproject(g.cam).sub(eye).normalize()
        let d=0
        for(;d<640;d+=.5){
          const x=eye.x+ray.x*d,z=eye.z+ray.z*d
          assert.ok(Math.max(Math.abs(x),Math.abs(z))<320,'terrain edge '+[c.scene,i,y,x,z])
          if(eye.y+ray.y*d<=Math.max(0,ground(x,z)))break
        }
        assert.ok(d<640);rays++
      }
    }
    if(c.charge && c.phase==='dodge' && c.age>.3){
      const a=g.player, head=a.d.bones.head.getWorldPosition(tmp).project(g.cam).y
      assert.ok(head-tmp.set(a.x,a.rig.y,a.z).project(g.cam).y>=.4,'herd hero height')
      c.rival.d.bones.head.getWorldPosition(tmp).project(g.cam)
      assert.ok(Math.abs(tmp.x)<.78 && Math.abs(tmp.y)<.65 && tmp.z<1,'charging horns in view')
      assert.ok(g.cam.position.y-ground(a.x,a.z)<6,'shoulder camera')
    }
    if(c.scene==='leader'&&frame%60===0){
      const {x,z}=g.player
      g.plants.near(x+6,z-5,20,t=>{
        assert.ok(t.x<x-2||t.x>x+14||t.z<z-18||t.z>z+5,'obstructing tree')
      })
    }
    if(c.scene==='ridge'){
      if(g.scale<.5)slow=true
      for(const b of f.bombs){
        tmp.copy(b.m.position).project(g.cam)
        if(Math.max(Math.abs(tmp.x),Math.abs(tmp.y),Math.abs(tmp.z))<1)falling=true
      }
    }
    if(c.charge||c.phase==='won'||!g.player.rig.contact||g.player.rig.contact.y===0)return
    const s=stats[c.scene]??={samples:0,gap:0,separation:0,slip:0,settle:0,stretch:0}
    const a=g.player,b=c.rival
    for(const actor of [a,b]){
      const {bones,rest}=actor.d
      actor.d.updateMatrixWorld(true)
      s.stretch=Math.max(s.stretch,bones.neck2.position.length()/rest.neck2.distanceTo(rest.neck1))
      for(const leg of actor.rig.legs){
        if(!leg.down){leg.prev=null;continue}
        const pos=bones[leg.toe].getWorldPosition(tmp)
        if(leg.prev){
          s.slip=Math.max(s.slip,Math.hypot(pos.x-leg.prev.x,pos.z-leg.prev.z))
          s.settle=Math.max(s.settle,Math.abs(pos.y-leg.prev.y))
        }
        leg.prev=pos.clone()
      }
    }
    if(frame%6)return
    s.samples++
    const left=tip(a,-1),right=tip(b,1)
    // The young rex presses the near side of its muzzle into contact, 6 cm past the tip.
    s.gap=Math.max(s.gap,Math.abs(left.z-right.z+(c.scene==='prey'?.06:0)))
    s.separation=Math.max(s.separation,left.error+right.error)
    const hit=a.rig.contact
    tmp.set(hit.x,hit.y,hit.z).project(g.cam)
    assert.ok(Math.abs(tmp.x)<.6&&Math.abs(tmp.y)<.68)
    assert.ok(g.cam.position.y>ground(g.cam.position.x,g.cam.position.z)+1)
    if(c.scene==='ridge'){
      const depth=o=>-tmp.set(o.x,o.rig.y+3,o.z).applyMatrix4(g.cam.matrixWorldInverse).z
      assert.ok(b.S/depth(b)>a.S/depth(a)&&b.d.mat.userData.uMark.value.w===2)
    }
  }
}
