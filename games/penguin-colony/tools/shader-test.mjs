// CPU-only symbol and interface checks. No renderer, asset decoding or WebGL.
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { readFileSync } from 'node:fs'
import * as T from 'three'

// Expose private shader factories only in the test bundle. Substitute an empty
// model for the pack so the real Shelf, shadow and contact batches are created.
await build({
  stdin:{resolveDir:process.cwd(),contents:['glsl','land','penguin','sea','sky','fx','post','scan','shelf','moods']
    .map(k=>'export * from "./src/render/'+k+'.ts"').join('\n')+'\nexport {Game} from "./src/sim/game.ts"'},
  platform:'node',packages:'external',bundle:true,format:'esm',outfile:'dist-test/shaders.mjs',
  plugins:[{name:'fixtures',setup(b){
    b.onLoad({filter:/[\\/]scan\.ts$/},args=>({
      loader:'ts',contents:readFileSync(args.path,'utf8')+
        '\nexport {surface as scanSurface, terrain as scanTerrain}\n'
    }))
    b.onLoad({filter:/[\\/]shelf\.ts$/},args=>({
      loader:'ts',contents:readFileSync(args.path,'utf8').replace(/import \{ initScan, loadScan \} from '.\/scan'/,
        'const initScan=()=>true,loadScan=()=>({finish(){},get:()=>({geometry:new T.BoxGeometry(),material:{},slot:{limit:1}})})')
    }))
  }}]
})
const R=await import('../dist-test/shaders.mjs')
const words=s=>s.split(/\s+/)
const builtins=words('precision highp mediump lowp uniform varying attribute flat in out inout const struct if else for while break continue return discard true false gl_Position gl_InstanceID gl_FragCoord gl_FrontFacing gl_FragColor sin cos atan asin abs sign exp exp2 pow sqrt inversesqrt floor ceil fract mod min max clamp mix step smoothstep length distance dot cross normalize reflect refract transpose inverse texture texture2D textureLod textureGrad dFdx dFdy fwidth')
const types=words('void bool int uint float vec2 vec3 vec4 ivec2 ivec3 ivec4 mat2 mat3 mat4 sampler2D sampler2DArray sampler2DShadow')
const clean=s=>s.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'')
const expand=s=>s.replace(/#include\s+<(\w+)>/g,(_,key)=>{
  assert(key in T.ShaderChunk,key)
  return expand(T.ShaderChunk[key])
})
// Three's unmodified library is trusted. Check hook additions in their final
// positions, with the library's own identifiers available (including chunks).
const standard=T.ShaderLib.standard
const library=['vertexShader','fragmentShader'].map(k=>new Set(clean(expand(standard[k])).match(/\b[a-zA-Z_]\w*/g)))
function check(src,stage,standardHook=false,raw=true){
  const known=new Set([...builtins,...types,...(standardHook?library[stage]:[])])
  if(!raw)for(const k of words('viewMatrix modelMatrix projectionMatrix modelViewMatrix normalMatrix cameraPosition position normal uv instanceMatrix'))known.add(k)
  const names=new Set(types), scopes=[known], vary=new Map()
  src=clean(src).replace(/^\s*#define\s+(\w+)(?:\((\w+)\))?[ \t]+(.+)$/gm,(_,name,arg,body)=>{
    // The game's function-like macro is sat(x). Check its expression too.
    if(arg)return 'float '+name+'(float '+arg+'){return '+body+';}'
    known.add(name);return ''
  }).replace(/^\s*#.*$/gm,'')
  const t=src.match(/(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?[uUfF]?|[a-zA-Z_]\w*|[^\s]/g)??[]
  let params=null
  const declarations=new Map()
  for(let i=0;i<t.length;i++){
    const w=t[i],next=t[i+1],prev=t[i-1]
    if(w==='{'){scopes.push(params??new Set());params=null;continue}
    if(w==='}'){assert(scopes.length>1);scopes.pop();continue}
    if(prev==='struct'){names.add(w);known.add(w);continue}
    if(names.has(w)&&/^[a-zA-Z_]/.test(next)){
      if(t[i+2]==='('){
        known.add(next);params=new Set();i++;continue
      }
      // Track comma declarations, skipping nested call arguments and arrays.
      const link=!params&&scopes.length===1&&(prev==='varying'||prev===(stage?'in':'out'))
      declarations.set(i+1,w)
      if(!params){
        let depth=0
        for(let j=i+2;j<t.length&&t[j]!==';';j++){
          if(['(','['].includes(t[j]))depth++
          if([')',']'].includes(t[j]))depth--
          if(!depth&&t[j]===',')declarations.set(j+1,w)
        }
      }
      if(link)for(const [j,type] of declarations)if(j>i)vary.set(t[j],type)
    }
    if(declarations.has(i)){(params??scopes.at(-1)).add(w);continue}
    if(!/^[a-zA-Z_]/.test(w)||prev==='.'||scopes.some(s=>s.has(w)))continue
    throw Error('undeclared '+w+' near '+t.slice(i-5,i+7).join(' '))
  }
  assert.equal(scopes.length,1)
  assert(known.has('main'))
  return vary
}
function link(v,f){
  for(const [id,type] of f)assert.equal(v.get(id),type,'missing or mismatched varying '+id)
}
const seen=new Set()
function inspect(m,label,renderer){
  const base=m.isMeshStandardMaterial?standard:m
  const s={vertexShader:base.vertexShader,fragmentShader:base.fragmentShader,uniforms:{...base.uniforms}}
  m.onBeforeCompile(s,renderer)
  const key=s.vertexShader+'\0'+s.fragmentShader
  if(seen.has(key))return
  try{
    const stages=[s.vertexShader,s.fragmentShader].map((source,i)=>{
      if(m.isMeshStandardMaterial)expand(source)
      return check(source,i,m.isMeshStandardMaterial,!!m.isRawShaderMaterial)
    })
    link(...stages)
    seen.add(key)
  }catch(e){throw Error(label+' '+e.message,{cause:e})}
}
for(const id of ['uw','uMissing','vMissing','missingFn()'])
  assert.throws(()=>check('void main(){if('+id+')return;}',0),/undeclared/)
assert.throws(()=>link(check('void main(){}',0),check('in vec3 v;void main(){}',1)),/varying/)
const bad=new T.ShaderMaterial({vertexShader:'void main(){}',fragmentShader:'void main(){}'})
bad.onBeforeCompile=s=>s.vertexShader='void main(){gl_Position=oops();}'
assert.throws(()=>inspect(bad,'hook'),/undeclared oops/)
console.log('PASS undeclared local/uniform/varying/function, stage link and hook regressions')
const light={value:new T.Matrix4()},shelf=await R.prepareShelf({})
assert(shelf)
const hooks=['model','plant'].map(kind=>R.scanSurface({kind},[new T.Texture(),new T.Texture()],{value:0}))
for(let n=1;n<=4;n++)for(const mask of [null,new T.Texture()])
  hooks.push(R.scanTerrain(Array(n).fill({meters:1}),null,null,mask))
let combinations=0
for(const tier of Object.keys(R.QUALITY))for(let level=0;level<=6;level++){
  const game=new R.Game()
  game.start(level)
  const f=game.frame
  R.applyMood(R.MOODS[f.mood],R.MOODS[f.mood],0,f.wind,f.windX,f.windZ)
  const renderer={getContext:()=>({getExtension:()=>true,getInternalformatParameter:()=>[2,4]}),
    setDrawingBufferSize(){},getDrawingBufferSize:v=>v.set(1830,824)}
  const post=new R.Post(renderer)
  post.resize(tier,915,412,2.625)
  const crowd=new R.Crowd(460,light),sea=new R.Sea(),path=new R.Path()
  const land=R.buildLand(f.place,light),scan=R.buildLand(f.place,light,true)
  shelf.reset(f.place)
  const materials=new Set([...post.passes,...hooks])
  for(const root of [R.flakes(tier==='low'?600:1100),new R.Puffs().mesh,new R.Prints().mesh,
    path.mesh,path.ring,R.skyMesh(),crowd.group,crowd.shadow,sea.group,sea.egg,
    land.group,land.casters,scan.group,scan.casters,shelf.group,shelf.casters])
    root.traverse(o=>{if(o.material)materials.add(o.material)})
  for(const m of materials)inspect(m,'level '+level+' '+tier+' '+m.type+' #'+m.id,renderer)
  land.dispose();scan.dispose();combinations++
}
console.log('PASS',combinations,'level/quality combinations including home,',seen.size,'unique shader pairs')
