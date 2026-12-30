// CPU only. Capture both sources at Three's shaderSource boundary, after
// material hooks, #include expansion, light counts, loop unrolling and prefixes.
Error.stackTraceLimit=2
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {build} from 'esbuild'
import {WebGLPrograms} from 'three/src/renderers/webgl/WebGLPrograms.js'
import {ShaderChunk} from 'three/src/renderers/shaders/ShaderChunk.js'
import {checkScans} from './scan_test.mjs'

function preprocess(source) {
  const macros=new Map([['GL_ES','1'],['__VERSION__','300']])
  const stack=[],out=[]
  let active=true
  function test(expr) {
    const v=expr.replace(/defined\s*(?:\(\s*(\w+)\s*\)|(\w+))/g,(_,a,b)=>Number(macros.has(a||b)))
      .replace(/\b[A-Za-z_]\w*/g,k=>macros.get(k)??'0')
    if(!/^[\d\s.()!<>=&|+*/%-]+$/.test(v)) throw Error('unsupported #if '+expr)
    return !!Function('return ('+v+')')()
  }
  for(const line of source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'').replace(/\\\r?\n/g,' ').split('\n')) {
    const directive=line.trim().match(/^#\s*(\w+)\s*(.*)$/)
    if(!directive) {
      if(active && line.trim()) out.push(line.replace(/\b[A-Za-z_]\w*/g,k=>{
        const value=macros.get(k)
        return value && /^\w+$/.test(value)?value:k
      }))
      continue
    }
    const [,op,arg]=directive
    if(['if','ifdef','ifndef'].includes(op)) {
      const yes=active && (op==='if'?test(arg):macros.has(arg)===(op==='ifdef'))
      stack.push({parent:active,done:yes})
      active=yes
    } else if(op==='else'||op==='elif') {
      const top=stack.at(-1)
      active=top.parent&&!top.done&&(op==='else'||test(arg))
      top.done ||= active
    } else if(op==='endif') active=stack.pop().parent
    else if(active && op==='define') {
      const [,key,value]=arg.match(/^(\w+)(.*)$/)
      macros.set(key,value.startsWith('(')?key:value.trim()||'1')
    } else if(active && op==='undef') macros.delete(arg)
    else if(active && !['version','pragma','extension','line'].includes(op)) throw Error(line)
  }
  assert.equal(stack.length,0)
  return {code:out.join('\n'),macros}
}

const types=new Set(('void bool int uint float vec2 vec3 vec4 ivec2 ivec3 ivec4 uvec2 uvec3 uvec4 bvec2 bvec3 bvec4 mat2 mat3 mat4 '+
  'sampler2D samplerCube sampler3D sampler2DArray sampler2DShadow samplerCubeShadow sampler2DArrayShadow '+
  'isampler2D isampler3D isamplerCube isampler2DArray usampler2D usampler3D usamplerCube usampler2DArray').split(' '))
const builtins=new Set(('const uniform in out inout flat smooth precision highp mediump lowp struct layout location return if else for while break continue discard true false '+
  'radians degrees sin cos tan asin acos atan pow exp log exp2 log2 sqrt inversesqrt abs sign floor trunc round ceil fract mod modf min max clamp mix step smoothstep isnan isinf '+
  'length distance dot cross normalize faceforward reflect refract matrixCompMult transpose inverse determinant lessThan lessThanEqual greaterThan greaterThanEqual equal notEqual any all not '+
  'texture textureGrad textureLod textureSize texelFetch textureProj dFdx dFdy fwidth gl_Position gl_PointSize gl_PointCoord gl_FragCoord gl_FrontFacing gl_FragDepth gl_VertexID gl_InstanceID').split(' '))

function validate(source,stage) {
  const {code,macros}=preprocess(source)
  const names=new Set(types),scopes=[new Set()],links=new Map()
  const tokens=code.match(/(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[uUfF]?|[A-Za-z_]\w*|[^\s]/g)??[]
  let depth=0,params=null,decl=-1
  for(let i=0;i<tokens.length;i++){
    const k=tokens[i],prev=tokens[i-1],next=tokens[i+1]
    if(k==='{'){scopes.push(params??new Set());params=null;decl=-1;continue}
    if(k==='}'){assert.ok(scopes.length>1);scopes.pop();decl=-1;continue}
    if(k==='('){depth++;continue}
    if(k===')'){if(decl===depth) decl=-1;depth--;continue}
    if(k===';'){decl=-1;params=null;continue}
    if(!/^[A-Za-z_]/.test(k)||prev==='.') continue
    if(prev==='struct'){names.add(k);continue}
    if(names.has(prev) || (prev===',' && decl===depth)){
      if(next==='(' && !depth) {scopes[0].add(k);params=new Set();decl=-1;continue}
      ;(params??scopes.at(-1)).add(k)
      decl=depth
      continue
    }
    if(names.has(k)||builtins.has(k)||macros.has(k)||scopes.some(s=>s.has(k))||params?.has(k)) continue
    throw Error(stage+' undeclared '+k+' near '+tokens.slice(Math.max(0,i-9),i+9).join(' '))
  }
  assert.equal(depth,0)
  assert.equal(scopes.length,1)
  assert.ok(scopes[0].has('main'))
  for(const m of code.matchAll(/\b(in|out)\s+(?:(?:highp|lowp|mediump)\s+)?(\w+)\s+([\w,\s[\]]+);/g)) {
    if(m[1]!==stage) continue
    for(const id of m[3].split(',')) links.set(id.trim(),m[2])
  }
  return links
}
function check(v,f) {
  const outputs=validate(v,'out')
  for(const [k,type] of validate(f,'in')) assert.equal(outputs.get(k),type,'unmatched varying '+k)
}
for(const expr of ['lostUniform','missingFn(1.)','badVarying']) {
  assert.throws(()=>validate('void main(){float h='+expr+';}','in'),/undeclared/)
}
assert.throws(()=>check('void main(){}','in vec2 st; void main(){}'),/unmatched varying/)
console.log('Shader negative controls 4/4')

const result=await build({stdin:{resolveDir:process.cwd(),contents:[
  'render/engine','render/mudmat','render/chapter','render/defence','render/scenery','render/insects','render/fx','render/litter',
  'render/tower','render/post','sim/level','sim/save','core/math','core/pace','gen/nets'
].map(p=>'export * from "./src/'+p+'"').join('\n')+
  '\nexport * as T from "three"; export {shareBasis,scanSurface} from "./src/render/scan"'},
  // Also assemble the dormant plant branch without exposing internals in dist.
  plugins:[{name:'scan-material-test',setup(b){
    b.onLoad({filter:/[\\/]render[\\/]scan\.ts$/},({path})=>({
      contents:readFileSync(path,'utf8')+'\nexport {surface as scanSurface}',loader:'ts'
    }))
  }}],
  write:false,bundle:true,format:'esm',platform:'node',define:{'import.meta.url':JSON.stringify(import.meta.url)}})
const S=await import('data:text/javascript;base64,'+Buffer.from(result.outputFiles[0].contents).toString('base64'))
const {T}=S
Object.assign(ShaderChunk,T.ShaderChunk)
const noop=()=>{},stages=[]
const gl={createProgram:noop,createShader:noop,shaderSource:(_,s)=>stages.push(s),compileShader:noop,attachShader:noop,
  linkProgram:noop,bindAttribLocation:noop,getExtension:()=>true,getInternalformatParameter:()=>[4,2]}
const renderer={getContext:()=>gl,state:{buffers:{depth:{getReversed:()=>false}}},getRenderTarget:()=>null,
  shadowMap:{enabled:true,type:T.PCFShadowMap},toneMapping:T.NoToneMapping,outputColorSpace:T.SRGBColorSpace}
const programs=WebGLPrograms(renderer,{get:t=>t},{has:()=>false},{precision:'highp'},{},{numPlanes:0,numIntersection:0})
const lights={sun:[],directional:[1],hemi:[1],point:[],spot:[],spotLightMap:[],rectArea:[],sunShadowMap:[],directionalShadowMap:[1],
  pointShadowMap:[],spotShadowMap:[],numSpotLightShadowsWithMaps:0,numLightProbes:1}
const seen=new Set(),variants=new Set()
const fetches=new Map()
let checked=0
function visit(root,label) {
  root.traverse(o=>{
    for(const m of [o.material,o.customDepthMaterial,o.customDistanceMaterial].flat()){
      if(!m||(!m.isShaderMaterial && m.onBeforeCompile===T.Material.prototype.onBeforeCompile)) continue
      for(const env of m.isMeshStandardMaterial?[false,true]:[false]){
        const scene={fog:root.fog,environment:env?{mapping:T.CubeUVReflectionMapping,image:{height:256}}:null}
        const p=programs.getParameters(m,lights,[1],scene,o,[])
        p.uniforms=programs.getUniforms(m)
        m.onBeforeCompile(p,renderer)
        checked++
        variants.add(p.customProgramCacheKey)
        const key=programs.getProgramCacheKey(p)+'\n'+p.vertexShader+'\n'+p.fragmentShader
        if(seen.has(key)) continue
        seen.add(key)
        stages.length=0
        try {
          programs.acquireProgram(p,String(seen.size))
          assert.equal(stages.length,2)
          check(...stages)
          if(env && ['mud-field','mud-ball','mud-tower','mud-field-fungus','sunlit-wall','insect','field-scan-true'].includes(p.customProgramCacheKey)){
            const frag=stages[1]
            // Same raw-source count as the external profiler. This includes
            // inactive #if branches and excludes texture2D and loop iterations.
            fetches.set(p.customProgramCacheKey,(frag.match(/texture(Lod|Grad|Proj)?\s*\(|texelFetch\s*\(/g)??[]).length)
            assert.equal((frag.match(/texture\(shadowMap,vec3\(/g)??[]).length,4)
            assert.ok(frag.includes('if(dot(geometryNormal,directLight.direction)>0.)'))
          }
          if(p.customProgramCacheKey==='sunlit-wall' && !env) {
            const [vert,frag]=stages
            for(const [before,after] of [['uniform vec4 lamps[4];',''],['varying vec3 wp,wn;','varying vec3 wn;'],['void axisSample(','void lostAxis(']]){
              assert.ok(frag.includes(before),before)
              assert.throws(()=>check(vert,frag.replace(before,after)),/undeclared/)
            }
          }
        } catch(e) {
          throw Error(label+' '+m.type+' '+p.customProgramCacheKey.slice(0,60)+' '+e.message)
        }
      }
    }
  })
}
// Synthetic textures only. The real material wrapper is exercised by checkScans.
for(const kind of ['plant','model']){
  const m=S.scanSurface({kind,cutout:kind==='plant'},[new T.Texture(),new T.Texture()],S.clock)
  visit(new T.InstancedMesh(new T.PlaneGeometry(),m,1),'scan '+kind)
}
const camera=new T.PerspectiveCamera(52,2.22,.16,780)
const post=new S.Post(renderer)
assert.equal(post.rt.texture.type,T.UnsignedInt101111Type)
const fallback=new S.Post({getContext:()=>({...gl,R11F_G11F_B10F:1,
  getInternalformatParameter:(_,format)=>format===1?[2]:[4,2]})})
fallback.resize(1830,824,0)
assert.equal(fallback.rt.texture.type,T.HalfFloatType)
assert.equal(fallback.rt.samples,4)
post.resize(1830,824,0)
let reallocations=0
for(const target of [post.rt,post.soft,post.halo]) target.addEventListener('dispose',()=>reallocations++)
for(const tier of S.QUALITY.keys()){
  const {width,height}=S.resolution(915,412,2.625,tier)
  post.resize(width,height,tier,1830,824)
  assert.equal(post.rt.samples,4)
  assert.deepEqual(post.rt.viewport.toArray(),[0,0,width,height])
  assert.equal(post.rt.scissorTest,tier!==0)
  assert.equal(post.pass.uniforms.frameArea.value.z,(width-.5)/1830)
  for(const mat of [post.pass,post.blur,post.glow]) visit(new T.Mesh(post.quad.geometry,mat),'post')
}
post.resize(1830,824,0)
assert.equal(reallocations,0)
assert.equal(post.rt.scissorTest,false)
const proxy=new S.Batch('worker',3,1,true).mesh
assert.equal(proxy.geometry.drawRange.count,0)
proxy.onBeforeShadow()
assert.equal(proxy.geometry.drawRange.count,Infinity)
proxy.onAfterShadow()
assert.equal(proxy.geometry.drawRange.count,0)
console.log('Packed HDR, 4x fallback, stable viewports and shadow-only geometry pass')
const dates=[]
for(let d=1;d<=366;d++){
  const date=new Date(Date.UTC(2027,0,d)).toISOString().slice(0,10)
  dates[S.dailyPlan(date).weather]??=date
}
assert.equal(dates.filter(Boolean).length,4)
for(const packed of [false,true]){
  if(packed) await checkScans(S)
  const tower=new S.Tower()
  tower.applyScans()
  tower.flightMode(true)
  for(const tier of S.QUALITY) visit(tower.scene,'tower and flight '+tier.name)
  for(let n=0;n<10;n++){
    const g=n<6?S.levels[n](S.fresh()):S.daily(S.fresh(),dates[n-6])
    const scene=new T.Scene(),sun=S.lighting(scene,true)
    scene.fog=new T.FogExp2()
    S.chamberLevel.value=g.level
    const chapter=n===0?null:n===4||n===5?new S.Defence(g,scene,sun):new S.Chapter(g,scene,sun)
    const bugs=new S.Insects(g),litter=new S.Litter()
    litter.reset(g)
    const ground=new T.PlaneGeometry()
    scene.add(new T.Mesh(ground,S.mud('field',n===1,n===4)),bugs.group,litter.group,new S.Effects().group)
    chapter?.update(scene)
    for(const tier of S.QUALITY.keys()){
      bugs.update(g,camera,tier)
      visit(scene,'level '+(n+1)+' '+S.QUALITY[tier].name)
    }
    chapter?.dispose()
  }
}
for(const key of ['mud-field','mud-field-fungus','sunlit-wall','insect','winged-insect','elephant-legs','elephant-depth',
  'scan-plant','scan-model','muscular-tongue','crown-depth','field-scan-true','field-scan-false']) assert.ok(variants.has(key),key)
console.log('Raw shader call sites',Object.fromEntries(fetches))
console.log('Shader checks',checked,'combinations,',seen.size,'distinct programs, 6 levels + 4 daily weathers x',S.QUALITY.length,'scales, fallback + packed')

