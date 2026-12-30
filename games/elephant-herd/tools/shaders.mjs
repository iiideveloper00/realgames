// No GL context. Let the installed Three revision produce its exact prefixes,
// expanded chunks, light counts, unrolled loops and onBeforeCompile results.
import assert from 'node:assert/strict'
import * as T from 'three'
import {ShaderChunk} from 'three/src/renderers/shaders/ShaderChunk.js'
import {WebGLPrograms} from 'three/src/renderers/webgl/WebGLPrograms.js'
import {WebGLProgram} from 'three/src/renderers/webgl/WebGLProgram.js'
import {load,done} from './load.mjs'
import {assets,Game,saves} from './fixtures.mjs'

function active(source){
  const defs=new Map([['GL_ES','1'],['__VERSION__','300']]),stack=[],code=[]
  function test(expr){
    const s=expr.replace(/defined\s*(?:\(\s*(\w+)\s*\)|(\w+))/g,(_,a,b)=>+defs.has(a||b))
      .replace(/\b[A-Za-z_]\w*/g,k=>defs.get(k)||'0')
    if(!/^[\s0-9.+*/%!&|<>=()-]+$/.test(s))throw Error('unsupported GLSL condition '+s)
    return !!Function('return ('+s+')')()
  }
  let on=true
  for(const line of source.replace(/\\\r?\n/g,' ').replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,' ').split('\n')){
    const m=/^\s*#\s*(\w+)\s*(.*)/.exec(line)
    if(!m){if(on)code.push(line);continue}
    const [,op,rest]=m,arg=rest.trim(),last=stack.at(-1)
    if(['if','ifdef','ifndef'].includes(op)){
      const take=on&&(op==='if'?test(arg):defs.has(arg)===(op==='ifdef'))
      stack.push({parent:on,taken:take});on=take
    }else if(op==='else'||op==='elif'){
      on=last.parent&&!last.taken&&(op==='else'||test(arg));last.taken||=on
    }else if(op==='endif')on=stack.pop().parent
    else if(on&&op==='define'){
      const [,k,val]=/^(\w+)(.*)/.exec(arg)
      defs.set(k,val.trim()||'1')
    }else if(on&&op==='undef')defs.delete(arg)
    else if(on&&['include','error'].includes(op))throw Error(line)
  }
  assert.equal(stack.length,0)
  return {src:code.join('\n'),defs}
}
const words=s=>new Set(s.split(/\s+/))
const types=words('void float int uint bool vec2 vec3 vec4 ivec2 ivec3 ivec4 uvec2 uvec3 uvec4 bvec2 bvec3 bvec4 mat2 mat3 mat4 mat2x3 mat3x2 mat4x3 mat3x4 sampler2D sampler3D samplerCube sampler2DArray sampler2DShadow samplerCubeShadow sampler2DArrayShadow isampler2D isampler3D isamplerCube isampler2DArray usampler2D usampler3D usamplerCube usampler2DArray')
const keywords=words('attribute const varying in out inout uniform precision highp mediump lowp flat smooth centroid layout location struct if else for while do break continue discard return true false switch case default invariant')
const builtin=words('radians degrees sin cos tan asin acos atan sinh cosh tanh pow exp log exp2 log2 sqrt inversesqrt abs sign floor ceil trunc round roundEven fract mod modf min max clamp mix step smoothstep isnan isinf length distance dot cross normalize faceforward reflect refract matrixCompMult transpose inverse determinant lessThan lessThanEqual greaterThan greaterThanEqual equal notEqual any all not texture texture2D textureCube textureLod textureGrad textureSize textureProj texelFetch dFdx dFdy fwidth floatBitsToInt floatBitsToUint uintBitsToFloat intBitsToFloat gl_Position gl_PointSize gl_FragColor gl_FragDepth gl_FragCoord gl_FrontFacing gl_VertexID gl_InstanceID gl_PointCoord')
function symbols(source){
  const {src,defs}=active(source)
  const known=new Set([...types,...keywords,...builtin,...defs.keys()])
  const named=new Set(types),io=new Map(),functions=new Set([...builtin,...types,...defs.keys()])
  for(const [,k] of src.matchAll(/\bstruct\s+(\w+)/g)){known.add(k);named.add(k);functions.add(k)}
  const t=src.match(/[A-Za-z_]\w*|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?[uf]?|[^\s]/g)||[]
  const id=s=>s&&/^[A-Za-z_]/.test(s)
  for(let i=0;i<t.length;i++){
    if(!named.has(t[i])||!id(t[i+1]))continue
    if(t[i+2]==='('){functions.add(t[i+1]);known.add(t[i+1]);continue}
    let j=i-1
    if(['highp','mediump','lowp'].includes(t[j]))j--
    const qualifier=t[j]
    let depth=0
    for(let k=i+1;k<t.length;k++){
      if(k===i+1||(!depth&&t[k-1]===',')){
        if(!id(t[k])||keywords.has(t[k])||named.has(t[k]))break
        known.add(t[k])
        if(['varying','uniform'].includes(qualifier))io.set(t[k],[qualifier,t[i],t[k+1]==='['?t[k+2]:''])
      }
      if(t[k]===';'||t[k]==='{'||t[k]==='}'||(!depth&&t[k]===')'))break
      if(t[k]==='('||t[k]==='[')depth++
      if(t[k]===')'||t[k]===']')depth--
    }
  }
  const missing=new Set()
  for(let i=0;i<t.length;i++){
    const k=t[i]
    if(!id(k)||t[i-1]==='.')continue
    if(!known.has(k)||(t[i+1]==='('&&!keywords.has(k)&&!functions.has(k)))missing.add(k)
  }
  if(missing.size)throw Error('undeclared '+[...missing].join(', '))
  assert(functions.has('main'),'missing main')
  for(const [k,d] of io)if(d[0]==='varying'&&t.indexOf(k)===t.lastIndexOf(k))io.delete(k)
  return io
}
function check(v,f,uniforms={}){
  const vert=symbols(v),frag=symbols(f)
  for(const [name,[kind,type]] of [...vert,...frag]){
    if(kind!=='uniform')continue
    const t=uniforms[name]?.value
    if(type==='sampler2DArray')assert(t?.isCompressedArrayTexture||t?.isDataArrayTexture,'expected texture array '+name)
    if(type==='isampler2D')assert(t?.format===T.RGBAIntegerFormat&&t.type===T.ShortType,'expected signed bone texture '+name)
    if(type==='sampler2D'&&t?.isTexture)assert(!t.isCompressedArrayTexture&&!t.isDataArrayTexture&&!t.compareFunction,'expected 2D texture '+name)
  }
  for(const [key,d] of frag)if(d[0]==='varying'||vert.has(key))assert.deepEqual(vert.get(key),d,'stage mismatch '+key)
}
for(const expr of ['uUndefined','vUndefined','missingFn(1.)']){
  assert.throws(()=>symbols('void main(){float x='+expr+';}'),/undeclared/)
}
assert.throws(()=>check('void main(){}','varying vec2 vLost;void main(){vec2 q=vLost;}'),/stage mismatch/)

assert.throws(()=>check('void main(){}','uniform sampler2DArray tCol;void main(){}',{tCol:{value:new T.Texture()}}),/expected texture array/)

// Capture source strings only. No graphics API, browser or native driver.
const noop=()=>{},gl={createShader:()=>({}),createProgram:()=>({}),shaderSource:(s,src)=>s.src=src,
  compileShader:noop,attachShader:noop,linkProgram:noop,bindAttribLocation:noop}
let screen=false
const renderer={getContext:()=>gl,getRenderTarget:()=>screen?null:{},outputColorSpace:T.SRGBColorSpace,
  state:{buffers:{depth:{getReversed:()=>false}}},toneMapping:T.ACESFilmicToneMapping,shadowMap:{enabled:true,type:T.PCFShadowMap}}
const pc=WebGLPrograms(renderer,{get:()=>null},{has:()=>false},{precision:'highp'},null,{numPlanes:0,numIntersection:0})
const lights={sun:[],directional:[1],spot:[],point:[],hemi:[],rectArea:[],spotLightMap:[],pointShadowMap:[],spotShadowMap:[],sunShadowMap:[],directionalShadowMap:[1],numSpotLightShadowsWithMaps:0,numLightProbes:0}
const seen=new Set(),scene=new T.Scene()
function inspect(o,m,lit,display){
  screen=display
  const p=pc.getParameters(m,lit?lights:{...lights,directional:[],directionalShadowMap:[]},lit?[1]:[],scene,o,[])
  p.uniforms=pc.getUniforms(m)
  m.onBeforeCompile(p,renderer)
  const key=pc.getProgramCacheKey(p)+p.vertexShader+p.fragmentShader
  if(seen.has(key))return
  seen.add(key)
  const program=new WebGLProgram(renderer,key,p,{})
  try{
    check(program.vertexShader.src,program.fragmentShader.src,p.uniforms)
    // Same source counter as the external profiler. It includes inactive branches
    // and excludes texture2D, so this is a source regression check, not a GPU timer.
    const label=m.customProgramCacheKey().split('|')[0]
    const mapped=['beastd','beastwd','savanna-0','savanna-1'].includes(label)
    if(mapped){
      const raw=program.fragmentShader.src
      assert(!raw.includes('PhysicalMaterial')&&raw.length<23000,label+' full physical shader')
      assert(raw.includes('texture2D(dfgLUT')&&raw.includes('habitat(R,r)'),label+' reflections')
      if(m.transparent)assert(active(raw).src.includes('diffuseColor.a=vOpacity'))
      if(label.startsWith('savanna'))assert(active(raw).src.includes('fwidth( diffuseColor.a )'))
    }
    if((mapped||['terrain','flora','grass0','grass1','grass2'].includes(label))&&!display&&!m.transparent){
      const raw=program.fragmentShader.src
      const sites=(raw.match(/texture(Lod|Grad|Proj)?\s*\(|texelFetch\s*\(/g)||[]).length
      const pcf=(active(raw).src.match(/texture\(sm,/g)||[]).length
      assert(sites<=(mapped?(label.startsWith('beast')?7:5):10),label+' sample sites: '+sites)
      assert.equal(pcf,label==='grass1'||label==='grass2'?0:4,label+' PCF')
      console.log('shader',label,'source sites',sites,'PCF',pcf,'length',raw.length)
    }
    if(m.customProgramCacheKey()==='terrain|fx'){
      // Exercise post-hook substitutions, not just the toy snippets.
      const src=program.fragmentShader.src
      for(const [a,b] of [['uHush,uScanned','uHush'],['varying float vSh;',''],['float greenAt(','float removed(']]){
        assert.throws(()=>check(program.vertexShader.src,src.replace(a,b),p.uniforms),/undeclared/)
      }
    }
  }
  catch(e){throw Error(m.type+' '+m.customProgramCacheKey()+' '+e.message,{cause:e})}
}

try{
  const mod={}
  for(const name of ['scene','flora','gland','grass','birds','scatter','sky','puffs','water','post','savanna','scan'])
    Object.assign(mod,await load('/src/render/'+name+'.ts'))
  // Three's ESM source and bundled build have distinct chunk tables.
  Object.assign(ShaderChunk,T.ShaderChunk)
  const {Herd}=await load('/src/ele/asset.ts')
  const tex=new T.Texture(),array=new T.CompressedArrayTexture([],1,1,3)
  mod.bindMaps({col:array,nrm:array,bark:tex,barkN:tex,stone:tex,stoneN:tex,hide:tex})
  const game=new Game(assets,saves.fresh()),grass=new mod.Grass(),puffs=new mod.Puffs(tex)
  const water=new mod.Water(tex),post=new mod.Post({getContext:()=>({getExtension:()=>null,getInternalformatParameter:()=>[]})})
  const scan=new mod.Savanna(mod.names.map((_,i)=>[new T.InstancedMesh(new T.PlaneGeometry(),mod.surface(i,[tex,tex],array),1)]))
  const world=[new mod.Terrain().mesh,grass.group,new mod.FloraView(tex).group,new mod.Birds().mesh,
    new mod.Scatter().group,new mod.Sky().mesh,water.mesh,water.wells,puffs.group,scan.group]
  const herds=[]
  for(const webp of [false,true])for(const detail of [null,tex]){
    const a={skel:assets.adult,min:[0,0,0],scale:1,at:{},ranges:[[0,3]],index:null,map:tex,nrm:tex,webp}
    const herd=new Herd(a,1,detail)
    herds.push(herd);world.push(herd.group)
    if(!detail&&!webp)world.push(mod.distantHerd(herd,true))
  }
  let cases=0
  for(let level=1;level<=7;level++)for(let tier=0;tier<mod.QUALITY.length;tier++){
    game.play(level,false);grass.tier(tier);post.tier=tier
    for(const h of herds)h.uDet.value=tier===2?0:1
    // Level and tier switch uniforms/visibility. Include dormant materials too.
    const visited=new Set()
    for(const root of [...world,puffs.markers])root.traverse(o=>{
      if(!o.material||visited.has(o.material))return
      visited.add(o.material)
      inspect(o,o.material,root!==puffs.markers,root===puffs.markers)
      if(o.customDepthMaterial){
        const dm=o.customDepthMaterial
        dm.map=o.material.map
        dm.alphaTest=o.material.alphaToCoverage ? .5 : o.material.alphaTest
        inspect(o,dm,false,false)
      }
    })
    for(const m of [post.down,post.filter,post.output])inspect(post.tri,m,false,m===post.output)
    cases++
  }
  assert(seen.size>=30)
  console.log('ok shaders',cases,'level/quality combinations,',seen.size,'unique pairs, 8 negative checks')
}finally{await done()}
