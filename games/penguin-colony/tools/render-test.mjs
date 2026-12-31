// CPU only. Never construct a WebGL context here.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { buildSync } from 'esbuild'
import * as T from 'three'
import sim from './bundle.mjs'
buildSync({stdin:{contents:['post','penguin','surfaces','land','fx','sea','glsl'].map(n=>'export * from "./src/render/'+n+'.ts"').join('\n')+'\nexport * from "./src/pace.ts"',resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist-test/render.mjs'})
const {dimensions,Post,Pace,Crowd,buildLand,scanGeometry,layers,Puffs,Prints,Sea,U,flakes}=await import('../dist-test/render.mjs')
for(const [tier,width,height,canvas] of [['high',1830,824,2],['mid',1418,639,2],['low',1007,453,1.5]])
  assert.deepEqual(dimensions(tier,915,412,2.625),{width,height,canvas})
const pace=new Pace()
for(let i=0;i<30;i++)assert(!pace.gpu(i*100,20))
assert(!pace.gpu(3000,9))
for(let i=0;i<30;i++)assert(!pace.gpu(3100+i*100,19))
assert(pace.gpu(6100,19))
pace.free=true
for(let i=0;i<50;i++)assert(!pace.gpu(6200+i*100,80))
console.log('PASS quality, continuous GPU samples, uncap')

{
  const p=new Pace()
  let now=0,scale=p.scale(0)
  const run=(hz,seconds)=>{
    for(let i=1;i<=hz*seconds;i++)scale=p.scale(now+1000*i/hz)
    now+=1000*seconds
    return scale
  }
  assert.equal(run(54,2),1)
  assert.equal(run(55,1),1)
  assert.equal(run(50,2),1)
  p.suspend();now+=12000;p.scale(now)
  assert.equal(run(50,3),.95)
  assert.equal(run(40,20),.75)
  assert.equal(run(60,5),.75)
  assert.equal(run(60,1),.8)
  assert.equal(run(60,24),1)
  p.eco=true;assert.equal(run(30,6),1)
  p.eco=false;p.free=true;assert.equal(run(35,6),1)
  console.log('PASS sustained <55, pause reset, 0.75 floor, recovery, eco and uncap')
}
for(const packed of [true,false]){
  const gl={R11F_G11F_B10F:1,RGBA16F:2,getExtension:()=>true,
    getInternalformatParameter:(_,format)=>format===1&&!packed?[2]:[4,2]}
  const post=new Post({getContext:()=>gl,setDrawingBufferSize(){},getDrawingBufferSize:v=>v.set(1830,824)})
  post.resize('high',915,412,2.625)
  assert.equal(post.rt.texture.type,packed?T.UnsignedInt101111Type:T.HalfFloatType)
  assert.equal(post.a.texture.type,T.HalfFloatType)
  assert.equal(post.rt.samples,4)
  const targets=[post.rt,post.a,post.b]
  for(const t of targets)t.addEventListener('dispose',()=>assert.fail('reallocated during scale change'))
  for(const k of [.95,.85,.75,1]){
    post.setScale(k)
    const w=Math.ceil(1830*k),h=Math.ceil(824*k)
    assert.deepEqual(post.rt.viewport.toArray(),[0,0,w,h])
    assert.deepEqual(post.b.viewport.toArray(),[0,0,w>>2,h>>2])
    assert.deepEqual(targets,[post.rt,post.a,post.b])
    for(const t of targets)assert(t.viewport.equals(t.scissor)&&t.scissorTest===(k<1))
    assert(Math.abs(1830/U.uCanvas.value.x-w/1830)<1e-6)
    assert(Math.abs(824/U.uCanvas.value.y-h/824)<1e-6)
  }
}
console.log('PASS packed HDR and fallback, 4x MSAA, fixed attachments, aligned depth')

for(const implicit of [true,false]){
  const calls=[]
  const gl={COLOR_ATTACHMENT0:1,DEPTH_ATTACHMENT:2,DRAW_FRAMEBUFFER:3,
    getExtension:n=>n==='WEBGL_multisampled_render_to_texture'?implicit:true,
    getInternalformatParameter:()=>[4,2],invalidateFramebuffer:(target,list)=>{
      assert.equal(target,3);calls.push(list)
    }}
  const post=new Post({getContext:()=>gl,setDrawingBufferSize(){},getDrawingBufferSize:v=>v.set(1830,824),
    setRenderTarget(){},clear(){},render(){}})
  for(const [tier,marks,depth] of [['high',false,true],['low',false,false],['low',true,true]]){
    calls.length=0
    post.resize(tier,915,412,2.625)
    post.begin(marks);post.beforeResolve()
    assert.equal(post.rt.resolveDepthBuffer,depth)
    assert.deepEqual(calls,depth?[]:[[2]])
    post.finish(new T.PerspectiveCamera(),{ring:{r:0}},new T.Vector3(0,0,-1))
    assert.deepEqual(calls.slice(depth?0:1),implicit?[]:[[1,2]])
  }
}
console.log('PASS depth consumers and transient MSAA attachments')

// Exercise the shipped Basis WASM decoder without a browser or a GPU.
const basisDir='node_modules/three/examples/jsm/libs/basis/'
const factory=new Function('require','__dirname',readFileSync(basisDir+'basis_transcoder.js','utf8')+'\nreturn BASIS')
const basis=await factory(createRequire(import.meta.url),basisDir)({wasmBinary:readFileSync(basisDir+'basis_transcoder.wasm')})
basis.initializeBasis()
for(const key of ['noise','ice',...layers])for(const size of [128,1024]){
  const f=readFileSync('dist/tex/'+(size===128?'preview/':'')+key+'.ktx2')
  assert.equal(f.toString('ascii',1,7),'KTX 20')
  assert.equal(f.readUInt32LE(20),size)
  assert.equal(f.readUInt32LE(24),size)
  const count=f.readUInt32LE(40)
  assert.equal(count,Math.log2(size)+1)
  const file=new basis.KTX2File(new Uint8Array(f))
  assert(file.isValid()&&file.isUASTC()&&file.getHasAlpha()&&file.startTranscoding(),key)
  for(let i=0;i<count;i++){
    for(const format of [10,1]){ // ASTC 4x4, ETC2 RGBA
      const dst=new Uint8Array(file.getImageTranscodedSizeInBytes(i,0,0,format))
      assert(file.transcodeImage(dst,i,0,0,format,0,-1,-1),key)
    }
    const pos=80+i*24
    assert(f.readBigUInt64LE(pos)+f.readBigUInt64LE(pos+8)<=BigInt(f.length))
  }
  file.close();file.delete()
}
const model={position:[0,0,0,1,0,0,0,1,0],index:[0,1,2]}
assert.equal(scanGeometry('chip',model).index.count,3)
assert.throws(()=>scanGeometry('stone',{...model,index:[0,1,3]}))
assert.throws(()=>scanGeometry('peak',{...model,index:Array(4053).fill(0)}))
console.log('PASS 40 KTX2 files, ASTC/ETC2 CPU transcode, mip bounds, scan validation')

for(const pool of [new Puffs(),new Prints()]){
  const push=()=>pool instanceof Prints?pool.add(0,0,0,0,.13,.19,0,1):pool.add(0,1,1,1,1,1,1,1,1,1)
  for(let i=0;i<pool.constructor.CAP-1;i++){push();pool.flush()}
  for(let i=0;i<3;i++)push()
  pool.flush()
  const ranges=pool.mesh.geometry.attributes.pa.updateRanges
  assert.equal(ranges.length,2)
  assert.equal(ranges.reduce((n,r)=>n+r.count,0),12)
}
console.log('PASS print and particle ring wrap')

const light={value:new T.Matrix4()},crowd=new Crowd(460,light),sea=new Sea()
const cam=new T.Vector3(),dir=new T.Vector3()
{
  const snow=flakes(1100)
  assert.equal(snow.geometry.instanceCount,1109)
  assert.equal(snow.geometry.attributes.ra.count,1109)
  assert(snow.material.forceSinglePass&&snow.material.depthTest&&!snow.material.depthWrite)
  const batch=new Crowd(460,light),data=new Float32Array(4*sim.BN)
  for(const [i,z] of [7,4,6,5].entries()){
    data[i*sim.BN+2]=z;data[i*sim.BN+16]=1;data[i*sim.BN+17]=i/127
  }
  batch.update({data,n:4},cam,new T.Vector3(0,0,1),1,15,cam,0)
  const body=batch.group.children.find(o=>o.geometry.instanceCount===4&&!o.material.transparent)
  const {loc,identity}=body.geometry.attributes
  assert.deepEqual([0,1,2,3].map(i=>loc.getZ(i)/256),[4,5,6,7])
  assert.deepEqual([0,1,2,3].map(i=>identity.getY(i)),[1,3,2,0])
  assert.equal(batch.uploadBytes,4*24)
  assert(!/\bdiscard\b|gl_FragDepth/.test(body.material.fragmentShader))
  assert(body.material.vertexShader.includes('smoothstep(60.,90.,pixels)'))
  // One bird crossing the sightline. Keep the ordinary flock on early depth.
  data[0]=.48
  const focus=new T.Vector3(0,0,9)
  for(const j of [1,2,3])data[j*sim.BN]=1
  batch.update({data,n:4},cam,new T.Vector3(0,0,1),1,15,focus,0)
  const fade=batch.group.children.find(o=>o.geometry.instanceCount&&o.material.uniforms.uCutout?.value)
  assert.equal(fade.geometry.instanceCount,1)
  assert.equal(fade.geometry.attributes.loc.getZ(0),7*256)
  assert.equal(fade.geometry.index,body.geometry.index)
  assert.equal(batch.uploadBytes,5*24)
  data[0]=0
  batch.update({data,n:4},cam,new T.Vector3(0,0,1),1,15,focus,0)
  assert.equal(fade.geometry.instanceCount,0)
  assert.equal(batch.uploadBytes,4*24)
  console.log('PASS isolated dither stream and opaque bird materials')
  console.log('PASS single weather batch and front-to-back poses')
}
for(const place of ['march','colony','edge']){
  const land=buildLand(place,light,true)
  const tops=land.group.children.filter(o=>o.userData.top)
  const cuts=tops.filter(o=>/\bdiscard\b/.test(o.material.fragmentShader))
  assert(tops.length>cuts.length)
  assert.equal(!!cuts.length,place==='edge')
  if(place==='edge')for(const h of sim.HOLES){
    for(const o of tops){
      const {min,max}=o.geometry.boundingBox
      if(min.z<=h.z+1.085*h.r&&max.z>=h.z-1.085*h.r)assert(cuts.includes(o))
    }
  }
  land.dispose()
}
console.log('PASS solid snow and coastal cutouts')
function count(root){
  let tris=0,calls=0
  root.traverseVisible(m=>{
    const g=m.geometry
    if(!g)return
    const n=g.instanceCount??1
    if(n>0){calls++;tris+=n*(g.index?.count??g.attributes.position.count)/3}
    for(const shader of [m.material.vertexShader,m.material.fragmentShader]){
      assert(!/uSnowT|uFeatherT/.test(shader))
      assert.equal(shader.split('{').length,shader.split('}').length)
    }
  })
  return {tris,calls}
}
let peak=0,maxCalls=0,maxBytes=0
for(const level of [1,3,5,6]){
  const game=new sim.Game()
  game.start(level,{count:420})
  const f=game.frame,land=buildLand(f.place,light)
  for(const slot of [0,1,2]){
    if(slot){game.start(level,{count:420});game.seek(slot,level===6||level===3&&slot===2)}
    if(level===1&&slot===1){
      for(let j=0;j<400&&game.s.stage!==2;j++){
        const a=game.goal
        game.step(.1,{...sim.idle,btn:!!a.act,tapWorld:{x:a.x,z:a.z,marker:true}})
        game.evs.length=0
      }
      game.step(2)
      assert.equal(game.s.stage,2)
    }
    if(level===5&&slot===0){
      for(let i=0;i<600&&(!f.under||game.film);i++){
        const a=game.goal
        game.step(1/60,{...sim.idle,btn:!!a.act,tapWorld:{x:a.x,z:a.z,marker:true}})
        game.evs.length=0
      }
      assert(f.under&&f.fish.n===180)
      // Reproduce the review camera after the hands-off swim. Project the
      // catchable school, not its decorative companions, in logical pixels.
      const swim=new sim.Game()
      swim.start(5)
      for(let j=0;j<400&&(!swim.frame.under||swim.film);j++){
        const a=swim.goal
        swim.step(.1,{...sim.idle,btn:!!a.act,tapWorld:{x:a.x,z:a.z,marker:true}})
        swim.evs.length=0
      }
      swim.step(7.8)
      const pin=new sim.Layout(),p={},a=swim.goal,q=swim.frame.fish.data
      pin.size(915,412,false)
      const project=(x,y,z)=>sim.project(swim.frame.cam,915,412,x,y,z,p)
      project(a.x,a.y+.45,a.z)
      pin.locate(915,412,p.x,p.y,p.z>1,pin.cx,pin.cy,.5,true)
      let clear=0
      for(let j=0;j<60;j++){
        project(q[j*6],q[j*6+1],q[j*6+2])
        if(!p.z&&p.x>0&&p.x<915&&p.y>0&&p.y<412&&Math.hypot(p.x-pin.x,p.y-pin.y)>34)clear++
      }
      project(swim.x,swim.y+.18,swim.z)
      assert(!p.z&&p.y>205&&p.y<350&&clear>=42,'fish visible outside marker: '+clear)
      console.log('PASS swim framing, first school outside marker',clear,'/60')
    }
    if(level===6&&slot===2)game.step(3)
    const c=f.cam
    cam.set(c.x,c.y,c.z)
    dir.set(c.tx,c.ty,c.tz).sub(cam).normalize()
    U.uFocus.value.set(game.x,game.y,game.z);U.uUnder.value=+f.under
    crowd.update(f.birds,cam,dir,Math.tan(c.fov*Math.PI/360)*Math.hypot(1,915/412),15,U.uFocus.value,f.t)
    sea.update(f)
    land.detail(c.z,f.under)
    for(const o of land.group.children){
      if(o.userData.under)o.visible=f.under
      if(o.userData.top)o.visible=!f.under
    }
    // Count even offscreen terrain chunks. Reserve room for sky, snow, prints,
    // particles, path, target, egg and post. Include the shadow refresh frame.
    let tris=6000,calls=12
    for(const root of [land.group,crowd.group,f.under?sea.group:crowd.shadow]){
      const n=count(root);tris+=n.tris;calls+=n.calls
    }
    const bytes=crowd.uploadBytes+f.fish.n*24+90*16+80*48+(f.under?0:60*32)
    console.log('scene',level,slot,tris,calls,bytes,crowd.counts.join('/'))
    peak=Math.max(peak,tris);maxCalls=Math.max(maxCalls,calls);maxBytes=Math.max(maxBytes,bytes)
  }
  land.dispose()
}
console.log('CPU estimates',peak,maxCalls,maxBytes)
assert(peak<=280000&&maxCalls<=100&&maxBytes<=20000)
console.log('PASS scene geometry and dynamic buffer estimates')
