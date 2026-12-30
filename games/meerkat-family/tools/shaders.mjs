// No GL context. Let the installed Three revision generate the actual WebGL2
// prefixes, chunks, light counts and defines. Capture both stages at shaderSource.
import * as T from 'three'
import {WebGLPrograms} from 'three/src/renderers/webgl/WebGLPrograms.js'
import {WebGLProgram} from 'three/src/renderers/webgl/WebGLProgram.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const base=new URL('../../mars-base/node_modules/@babylonjs/core/assets/glslang/',import.meta.url)
const js=readFileSync(new URL('glslang.js',base),'utf8')
const factory=Function('module','exports','require','fetch',js+'\nreturn Module;')()
let log=[]
const compiler=await new Promise(resolve=>factory({
  wasmBinary:readFileSync(new URL('glslang.wasm',base)),
  printErr:m=>log.push(m),onRuntimeInitialized(){resolve(this.compileGLSL)}
}))
const sources={}
const gl={VERTEX_SHADER:'vertex',FRAGMENT_SHADER:'fragment',createProgram(){return {}},
  createShader:k=>k,shaderSource(k,s){sources[k]=s},compileShader(){},attachShader(){},bindAttribLocation(){},linkProgram(){}}
const renderer={getContext:()=>gl,getRenderTarget:()=>null,outputColorSpace:T.SRGBColorSpace,
  toneMapping:T.NoToneMapping,shadowMap:{enabled:true,type:T.PCFShadowMap},state:{buffers:{depth:{getReversed:()=>false}}}}
const programs=WebGLPrograms(renderer,{get:()=>null},{has:()=>false},{precision:'highp'},null,{numPlanes:0,numIntersection:0})
const lights={sun:[],directional:[{}],point:[],spot:[],spotLightMap:[],rectArea:[],hemi:[],sunShadowMap:[],
  directionalShadowMap:[{}],pointShadowMap:[],spotShadowMap:[],numSpotLightShadowsWithMaps:0,numLightProbes:0}

// The local WASM emits SPIR-V for Vulkan. Supply descriptor bindings and
// interface locations, leaving all executable GLSL and Three's #ifs intact.
function spirvSource(source){
  let binding=0,location=0
  return source.replace('#version 300 es','#version 450\n#define gl_InstanceID gl_InstanceIndex\n#define gl_VertexID gl_VertexIndex')
    .replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g,'')
    .replace(/\buniform\s+((?:(?:highp|lowp|mediump)\s+)?\w+)\s+([^;{}]+);/g,(_,type,names)=>{
      if(type.includes('sampler'))return names.split(',').map(n=>'layout(binding='+(binding++)+') uniform '+type+' '+n+';').join('\n')
      return 'layout(binding='+binding+') uniform Block'+binding+++' { '+type+' '+names+'; };'
    })
    .replace(/\b(flat\s+)?(attribute|varying)\s+((?:(?:highp|lowp|mediump)\s+)?\w+)\s+([\w,\s[\]]+);/g,
      (_,flat,kind,type,names)=>names.split(',').map(n=>{
        const loc=location
        location+=type==='mat4'?4:1
        return 'layout(location='+loc+') '+(flat||'')+kind+' '+type+' '+n+';'
      }).join('\n'))
}
const compiled=new Set()
const broken=new Set()
function varyings(s){
  const result=new Map()
  for(const [,type,names] of s.matchAll(/\bvarying[ \t]+(\w+)[ \t]+([\w, \t[\]]+);/g))
    for(const name of names.split(','))result.set(name.trim(),type)
  return result
}
function check(o,mat,scene,label){
  const params=programs.getParameters(mat,lights,[{}],scene,o,[])
  params.uniforms=programs.getUniforms(mat)
  // Three templates can contain inactive conditional declarations (e.g. vNormal
  // in basic). Cross-check the interfaces introduced by our own code only.
  const builtins=mat.isShaderMaterial?new Map():varyings(params.fragmentShader)
  if(mat.isMeshDepthMaterial&&o.material.map){
    params.map=true;params.mapUv='uv';params.alphaTest=o.material.alphaTest>0
  }
  mat.onBeforeCompile(params,renderer)
  const outputs=varyings(params.vertexShader)
  for(const [name,type] of varyings(params.fragmentShader))
    if(!builtins.has(name))assert.equal(outputs.get(name),type,mat.customProgramCacheKey()+' varying '+name)
  if(mat.customProgramCacheKey().startsWith('strata')){
    assert.equal(params.uniforms.uOpen.value,label.open)
    assert.equal(label.open.length,6)
  }
  for(const [key,u] of Object.entries(params.uniforms))assert(!u.value?.value?.isTexture,key)
  for(const a2c of new Set([params.alphaToCoverage,...(mat.customProgramCacheKey().startsWith('mk-fur')?[true,false]:[])])){
    params.alphaToCoverage=a2c
    new WebGLProgram(renderer,'cpu',params,{})
    for(const [stage,src] of Object.entries(sources)){
      if(compiled.has(src))continue
      const code=spirvSource(src)
      if(stage==='fragment'&&mat.customProgramCacheKey()==='strata'&&!broken.size){
        for(const [name,bad] of [
          ['uOpen',src.replace(/uniform float uOpen\[\d+\];/,'')],
          ['vNN',src.replace('varying vec3 vNN;','')],
          ['missingFn',src.replace('normalize(vNN+','missingFn(vNN+')]
        ]){
          log=[]
          assert.throws(()=>compiler(spirvSource(bad),stage,false))
          assert(log.join(' ').includes(name),log.join(' '))
          broken.add(name)
        }
      }
      log=[]
      try{compiler(code,stage,false)}
      catch(err){
        const line=Number(/ERROR: \d+:(\d+)/.exec(log.join('\n'))?.[1])
        throw Error([label.name,mat.type,mat.customProgramCacheKey().slice(0,45),stage,...log,
          code.split('\n').slice(Math.max(0,line-3),line+2).join('\n')].join('\n'),{cause:err})
      }
      compiled.add(src)
    }
  }
}
export function checkShaders(stage,g,phase){
  const {scene,post}=stage
  const visited=new Set()
  for(const tier of ['high','mid','low']){
    post.tier=tier;stage.resize()
    for(let l=0;l<=5;l++){
      if(l)g.play(l,0);else g.home()
      stage.update(.033)
      const label={name:phase+' '+tier+' '+l,open:stage.den.open}
      // Include hidden rooms, every LOD and shadow-only meshes.
      const visit=(o,m)=>{
        if(!m)return
        const id=[tier,l,m.id,!!o.isInstancedMesh,!!o.isSkinnedMesh,!!o.geometry.attributes.color].join('/')
        if(visited.has(id))return
        visited.add(id);check(o,m,scene,label)
      }
      scene.traverse(o=>{
        if(!o.isMesh)return
        for(const m of [o.material].flat())visit(o,m)
        visit(o,o.customDepthMaterial)
      })
      for(const m of post.shaders)visit(post.quad,m)
    }
  }
  assert.equal(broken.size,3)
  console.log(phase,visited.size,'material variants checked,',compiled.size,'unique GLSL stages compiled,',broken.size,'invalid shaders rejected')
}
