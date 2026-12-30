// CPU only. Capture Three's actual shaderSource after hooks, defines, chunks and loop unrolling.
import {readFileSync,existsSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import * as T from 'three'
import {WebGLProgram} from 'three/src/renderers/webgl/WebGLProgram.js'
import {Sim,save} from './test.mjs'
const {Stage}=await import('../src/ui/stage.ts')
const {makeMeadow}=await import('../src/world/meadow.ts')
const {makeHive}=await import('../src/hive/hive.ts')
const {forest}=await import('../src/world/scan.ts')
const {Post,QUALITY}=await import('../src/render/post.ts')
const dirs=['.','../mars-base','../heli-rescue','../dig-builder'].map(p=>p+'/node_modules/@babylonjs/core/assets/glslang')
const dir=process.env.GLSLANG_DIR||dirs.find(p=>existsSync(p+'/glslang.wasm'))
assert(dir,'Set GLSLANG_DIR to the Babylon glslang.js + glslang.wasm directory')
const context={console,WebAssembly,TextDecoder,TextEncoder,setTimeout,clearTimeout}
runInNewContext(readFileSync(dir+'/glslang.js','utf8'),context)
const errors=[]
const compiler=await new Promise(resolve=>context.Module({
  printErr:line=>errors.push(line),wasmBinary:readFileSync(dir+'/glslang.wasm'),
  onRuntimeInitialized(){resolve({compile:this.compileGLSL})}
}))

// glslang's WASM targets Vulkan. Only adapt the interface, never synthesize a missing name.
function adapt(source){
  let binding=0,location=0
  return source.replace(/\baverage\b/g,'threeAverage').replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'').replace('#version 300 es','#version 310 es\n#define gl_InstanceID gl_InstanceIndex\n#define gl_VertexID gl_VertexIndex')
    .replace(/\buniform\s+([^;{}]+);/g,(_,decl)=>{
      const slot=binding++
      return 'layout(binding='+slot+') '+(/\bsampler/.test(decl)?'uniform '+decl+';':'uniform Block'+slot+' { '+decl+'; };')
    })
    .replace(/(?<!#define )\b(attribute|varying)\s+((?:(?:highp|mediump|lowp)\s+)?\w+)\s+([^;{}]+);/g,(_,qual,type,names)=>
      names.split(',').map(name=>'layout(location='+(location+=4)+') '+qual+' '+type+' '+name+';').join('\n'))
}
function varyings(src){
  src=src.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'')
  const out=new Map()
  for(const [,type,names] of src.matchAll(/(?<!#define )\bvarying\s+(?:(?:highp|mediump|lowp)\s+)?(\w+)\s+([^;]+);/g))
    for(const name of names.split(','))out.set(name.trim(),type)
  return out
}
const seen=new Set(),stages=new Set()
function validate(pair,label){
  const vs=varyings(pair.vertex)
  for(const [name,type] of varyings(pair.fragment))assert.equal(vs.get(name),type,label+' varying '+name)
  for(const [kind,source] of Object.entries(pair)){
    if(stages.has(source))continue
    const code=adapt(source)
    errors.length=0
    try{compiler.compile(code,kind,false)}
    catch(e){
      const diagnostics=errors.join('\n')
      const line=Number(/ERROR: 0:(\d+):/.exec(diagnostics)?.[1])
      throw Error(label+' '+kind+': '+e.message+'\n'+diagnostics+'\n'+(code.split('\n')[line-1]??''))
    }
    stages.add(source)
  }
}
// Fail closed if the compiler or the vertex/fragment interface check ever stops working.
const good='#version 300 es\nprecision highp float; void main(){gl_Position=vec4(0.);}'
for(const expression of ['uMissing','vMissing','missingFunction(1.)']){
  assert.throws(()=>validate({vertex:good.replace('vec4(0.)','vec4('+expression+')'),fragment:''},'negative'),/undeclared identifier|no matching overloaded function/)
}
assert.throws(()=>validate({vertex:good,fragment:'varying vec2 absent;'},'negative'),/varying absent/)
const fake={extensions:{has:()=>false},getContext:()=>({getInternalformatParameter:()=>[]})}
const post=new Post(fake),actors=new Stage(fake).actors
function check(o,meadow,label){
  const m=o.material
  if(!m?.isShaderMaterial&&!m?.isMeshStandardMaterial)return
  const lib=m.isShaderMaterial?m:T.ShaderLib.standard
  const instancing=!!o.isInstancedMesh
  const shader={instancing,vertexShader:lib.vertexShader,fragmentShader:lib.fragmentShader,uniforms:{...lib.uniforms}}
  m.onBeforeCompile(shader,fake)
  const params={...shader,shaderType:m.type,shaderName:'Bee',defines:m.defines,precision:'highp',
    instancingColor:!!o.instanceColor,vertexNormals:!!o.geometry?.attributes.normal,
    doubleSided:m.side===T.DoubleSide,flipSided:m.side===T.BackSide,opaque:!m.transparent,
    fog:meadow,useFog:m.fog,fogExp2:meadow,shadowMapEnabled:meadow,shadowMapType:T.PCFShadowMap,
    outputColorSpace:T.LinearSRGBColorSpace,toneMapping:T.NoToneMapping,alphaToCoverage:m.alphaToCoverage,
    numClippingPlanes:0,numClipIntersection:0,numDirLights:+meadow,numDirLightShadows:+meadow,numHemiLights:+meadow,
    numPointLights:0,numPointLightShadows:0,numSpotLights:0,numSpotLightMaps:0,numSpotLightShadows:0,
    numSpotLightShadowsWithMaps:0,numRectAreaLights:0,numSunLights:0,numSunLightShadows:0}
  const key=JSON.stringify({...params,uniforms:null})
  if(seen.has(key))return
  seen.add(key)
  const pair={},noop=()=>{}
  const capture={VERTEX_SHADER:'vertex',FRAGMENT_SHADER:'fragment',createProgram:noop,createShader:k=>k,
    shaderSource:(k,s)=>pair[k]=s,compileShader:noop,attachShader:noop,linkProgram:noop}
  new WebGLProgram({getContext:()=>capture},'',params,{})
  assert(pair.vertex&&pair.fragment)
  if(pair.fragment.includes('vec3 litSurface(')){
    const calls=pair.fragment.match(/\btexture(?:2D|Grad)?\s*\(/g)?.length??0
    assert.ok(calls>0 && calls<=12,'meadow texture calls: '+calls)
    console.log(m.customProgramCacheKey(),instancing?'instanced':'mesh',calls,'texture sites,',pair.fragment.length,'chars')
  }
  validate(pair,label+' '+(o.name||m.customProgramCacheKey().slice(0,50)))
}
const sim=new Sim(save.newSave(),7)
let combinations=0
for(const level of [...save.levels,'daily']){
  sim.start(level)
  for(const [place,make] of [['meadow',makeMeadow],['hive',makeHive]]){
    const view=make(null,sim.state),outside=place==='meadow'
    while(!view.more()){}
    if(outside)forest(view.scene,view.scene.children.find(o=>o.material?.uniforms?.scanFade).material.uniforms)
    for(const q of Object.values(QUALITY)){
      view.setTier(q)
      const visit=o=>check(o,outside,[level,place,q.name].join('/'))
      view.scene.traverse(visit)
      actors.traverse(visit)
      for(const material of [...post.shaders(q),post.last])check({material},false,'post/'+q.name)
      combinations++
    }
    view.dispose()
  }
}
// Standalone bee.html has one extra background material outside the game scenes.
const look=readFileSync('src/bees/look.ts','utf8')
const {output}=await import('../src/bees/mesh.ts')
const [,vertexShader,fragmentShader]=look.match(/vertexShader:`([^`]+)`,\s*fragmentShader:`([^`]+)`/)
check({material:new T.ShaderMaterial({vertexShader,fragmentShader:fragmentShader.replace('${output}',output)})},false,'bee.html')
console.log('OK:',combinations,'level/place/quality combinations,',seen.size,'program variants,',stages.size,'unique GLSL stages')
