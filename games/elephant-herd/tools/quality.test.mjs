// CPU only. No renderer, browser, network, or GPU.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { read } from 'ktx-parse'
import { load,done } from './load.mjs'
import { assets } from './fixtures.mjs'
try{
  const {dimensions,Pressure,FrameScale,Post}=await load('/src/render/post.ts')
  assert.deepEqual([0,1,2].map(i=>dimensions(915,412,2.625,i)),[
    {width:1830,height:824,canvas:2},{width:1418,height:639,canvas:2},{width:1007,height:453,canvas:1.5}])
  assert.equal(dimensions(1600,800,3,0).width,3200)
  console.log('ok 1 resolution and canvas tiers')
  const p=new Pressure()
  for(let i=0;i<30;i++)assert(!p.sample(i*100,18))
  assert(!p.sample(3000,5))
  for(let i=31;i<61;i++)assert(!p.sample(i*100,21))
  assert(p.sample(6100,22))
  assert(!p.sample(6200,21))
  assert(!p.sample(9600,21))
  p.reset()
  assert(!p.sample(12600,NaN))
  console.log('ok 2 uninterrupted frame pressure only')
  const auto=new FrameScale()
  let now=0
  auto.frame(0)
  function seconds(n,fps){
    for(let i=0;i<n;i++){
      const start=now
      for(let j=1;j<=fps;j++)auto.frame(now=start+j*1000/fps)
    }
  }
  seconds(2,50);seconds(1,55);seconds(2,54)
  assert.equal(auto.scale,1)
  auto.frame(now+=2000);seconds(2,45)
  assert.equal(auto.scale,1)
  seconds(1,45);assert.equal(auto.scale,.95)
  seconds(20,45);assert.equal(auto.scale,.75)
  seconds(4,60);seconds(1,57);seconds(4,60);assert.equal(auto.scale,.75)
  seconds(1,60);assert.equal(auto.scale,.8)
  seconds(30,60);assert.equal(auto.scale,1)
  console.log('ok 2a sustained low fps, pause, 0.75 floor and stable recovery')
  const T=await import('three')
  for(const pack of [false,true]){
    const gl={getExtension:()=>({}),R11F_G11F_B10F:1,RGBA16F:2,
      getInternalformatParameter:(_,fmt)=>fmt===1&&!pack?[2]:[4,2]}
    const post=new Post({getContext:()=>gl,setPixelRatio(){},setSize(){}})
    post.resize(915,412,2.625,0)
    const rt=post.target
    assert.equal(rt.texture.type,pack?T.UnsignedInt101111Type:T.HalfFloatType)
    assert.equal(post.b.texture.format,T.RGBAFormat)
    for(const target of [rt,post.a,post.b])target.addEventListener('dispose',()=>assert.fail('reallocated'))
    for(const scale of [.95,.75,1]){
      post.setScale(scale)
      assert.deepEqual([rt.width,rt.height,rt.samples],[1830,824,4])
      assert(rt.depthTexture && rt.resolveDepthBuffer)
      for(const target of [rt,post.a,post.b]){
        assert.deepEqual(target.viewport.toArray(),[0,0,Math.ceil(target.width*scale),Math.ceil(target.height*scale)])
        assert(target.scissor.equals(target.viewport))
        assert.equal(target.scissorTest,scale<1)
      }
    }
  }
  console.log('ok 2b 4x packed HDR or half-float fallback, stable attachments')
  for(const separate of [false,true]){
    const discarded=[],passes=[]
    const gl={getExtension:()=>({}),getInternalformatParameter:()=>[4],
      COLOR_ATTACHMENT0:1,DEPTH_ATTACHMENT:2,DRAW_FRAMEBUFFER:3,
      invalidateFramebuffer(target,attachments){assert.equal(target,3);discarded.push(attachments)}}
    let current
    const post=new Post({getContext:()=>gl,properties:{get:()=>({__webglMultisampledFramebuffer:separate})},
      setRenderTarget(t){current=t},render(){passes.push(current)}})
    post.target.samples=4
    for(const [tier,heat,markers] of [[0,0,false],[2,0,false],[2,1,false],[2,0,true],[0,0,true]]){
      discarded.length=passes.length=0
      post.tier=tier;post.heat.x=heat
      post.render(new T.Scene(),new T.PerspectiveCamera(),markers)
      const depth=tier===0||heat>0||markers
      assert.equal(post.target.resolveDepthBuffer,depth)
      assert.equal(passes.filter(t=>t?.samples).length,1)
      assert.deepEqual(discarded,separate?[[1,2]]:depth?[]:[[2]])
    }
  }
  console.log('ok 2c single MSAA pass, lens, heat and guide depth, explicit and implicit resolve')
  const {limits,geometry,surfaces}=await load('/src/render/scan.ts')
  const slots=JSON.parse(fs.readFileSync('public/scan/scan.json')).items
  assert.deepEqual(Object.keys(slots).sort(),[...surfaces,...Object.keys(limits)].sort())
  const tri={position:[0,0,0,1,0,0,0,0,1],normal:[0,1,0,0,1,0,0,1,0],uv:[0,0,1,0,0,1],index:[0,2,1]}
  assert.equal(geometry('boulder',tri).attributes.aK.getX(0),3)
  assert.throws(()=>geometry('twig',{...tri,index:[0,1,3]}))
  assert.throws(()=>geometry('track',{...tri,index:Array(51).fill(1)}))
  console.log('ok 3 scan slots, indices and triangle limits')
  for(const f of fs.readdirSync('public/tex/lo')){
    for(const dir of ['','lo/']){
      const t=read(fs.readFileSync('public/tex/'+dir+f))
      if(!dir)assert.equal(t.pixelWidth,1024,f)
      assert.equal(t.pixelWidth,t.pixelHeight)
      assert.equal(t.levels.length,Math.log2(t.pixelWidth)+1,f)
      assert(t.levels.every(l=>l.levelData.length>0))
    }
  }
  console.log('ok 4 full and preview material mip chains')
  const {Elephant}=await load('/src/ele/elephant.ts'),{Herd}=await load('/src/ele/asset.ts')
  for(const skel of Object.values(assets)){
    const herd=new Herd({skel,min:[0,0,0],ranges:[[0,3]],at:{},index:null,map:null,nrm:null},14,null)
    const e=new Elephant(skel,.87,()=>.46)
    e.place(-205.52,175.85,2.71)
    for(let i=0;i<75;i++){
      e.z+=.01;e.update(1/60);herd.begin();herd.elephant(e,0,0);herd.end()
      const d=herd.tex.image.data
      assert.equal(herd.tex.updateRanges.at(-1).count*2,704)
      for(let j=0;j<skel.n;j++){
        const k=8+j*8,x=d[k]/32767,y=d[k+1]/32767,z=d[k+2]/32767,w=d[k+3]/32767,s=d[k+7]/4096
        const rows=[1-2*y*y-2*z*z,2*x*y-2*z*w,2*x*z+2*y*w,2*x*y+2*z*w,1-2*x*x-2*z*z,2*y*z-2*x*w,2*x*z-2*y*w,2*y*z+2*x*w,1-2*x*x-2*y*y]
        for(let a=0;a<3;a++){
          const off=j*12+a*4
          assert(Math.abs(d[a]+d[4+a]/16384+d[k+4+a]/4096-herd.data[off+3])<.0004)
          for(let b=0;b<3;b++)assert(Math.abs(s*rows[a*3+b]-herd.data[off+b])<.0005)
        }
      }
      herd.tex.clearUpdateRanges()
    }
  }
  console.log('ok 5 packed rotations and world translations for 3 rigs, 704 bytes/pose')
  const {grab}=await load('/src/core/net.ts')
  const {gzipSync}=await import('node:zlib')
  const oldFetch=globalThis.fetch
  try{
    const raw=fs.readFileSync('public/ele/calf.bin')
    for(const bytes of [raw,gzipSync(raw),gzipSync(gzipSync(raw))]){
      globalThis.fetch=async()=>new Response(bytes)
      assert(Buffer.from(await grab('ele/calf.bin',1)).equals(raw))
    }
  }finally{globalThis.fetch=oldFetch}
  console.log('ok 6 raw, compressed and portal-wrapped mesh decoding')
}finally{await done()}
