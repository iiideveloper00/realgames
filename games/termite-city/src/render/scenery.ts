import * as T from 'three'
import {loadScan} from './scan'

export const names={
  sand:'grassland_african_mound_termite_sand_medium_01_9258',
  apron:'grassland_african_mound_termite_sand_medium_02_7832',
  peak:'grassland_african_mound_termite_sand_small_03_2cf0',
  rock:'shrubland_african_mound_termite_rock_medium_bd4f',
  soil:'dry_soil_ground_229d',crack:'cracked_mud_ground_1db2',chips:'scattered_wood_chips_911d',
  wood:'rotten_wood_debris_ce90',root:'forest_american_tree_root_mixed_medium_01_9397',
  large:'forest_american_tree_root_mixed_large_3214',stones:'small_stones_pack_b091'
}
type Model=Exclude<keyof typeof names,'soil'|'crack'|'chips'>
type Asset={geometry:T.BufferGeometry,material:T.MeshStandardMaterial}
export const models=new Map<Model,Asset>()
export const reveal={value:0}
export const groundMaps:Record<string,T.IUniform>={scanFade:reveal}
for(const k of ['soil','crack','chips']) {
  groundMaps[k]={value:null}
  groundMaps[k+'N']={value:null}
}
export const openLight={value:0}
function prepare(id:Model,a:Asset) {
  const {geometry:g,material:m}=a
  // Local coordinates are half-width, height and half-depth. Keep the
  // inverse-transpose normals so nonuniform instance scales cancel correctly.
  g.computeBoundingBox()
  const d=g.boundingBox!.getSize(new T.Vector3())
  g.scale(2/d.x,1/d.y,2/d.z)
  if(id==='peak') {
    // The launch and steam sockets stay at the summit as the tower grows.
    const v=g.attributes.position
    let top=0
    for(let i=1;i<v.count;i++) if(v.getY(i)>v.getY(top)) top=i
    g.translate(-v.getX(top),0,-v.getZ(top))
  }
  const mound=['peak','apron','rock','sand'].includes(id)
  const compile=m.onBeforeCompile
  m.customProgramCacheKey=()=>'field-scan-'+mound
  m.onBeforeCompile=(s,r)=>{
    compile.call(m,s,r)
    Object.assign(s.uniforms,{beyond:openLight,scanFade:reveal})
    s.vertexShader='varying vec3 deposit;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ndeposit=position; transformed*=scanFade;')
    s.vertexShader='uniform float scanFade;\n'+s.vertexShader
    s.fragmentShader='varying vec3 deposit;\n'+s.fragmentShader
      .replace('#include <metalnessmap_fragment>','const float metalnessFactor=0.;')
      .replace('#include <color_fragment>',`
      #include <color_fragment>
      float grit=sampledDiffuseColor.g;
      float foot=smoothstep(.03,.36,deposit.y+.13*grit);
      ${mound?`
      diffuseColor.rgb=mix(vec3(.118,.057,.025)+grit*.18,diffuseColor.rgb,foot)*(.57+.43*foot);
      vec2 cliff=vec2(deposit.x+.49*deposit.z,deposit.y);
      vec2 cell=cliff*vec2(11.,13.)+.17*grit;
      vec2 ij=floor(cell);
      float seed=fract(sin(dot(ij,vec2(43.71,17.19)))*437.23);
      float vent=smoothstep(.88,.95,seed)*smoothstep(.12,.4,deposit.y);
      diffuseColor.rgb*=vec3(1.03,.87,.71);
      if(vent>0.) {
        vec2 p=fract(cell)-.5+.21*sin(ij.yx*8.5);
        float rim=length(p*vec2(1.,1.18));
        float hole=1.-smoothstep(.076,.16,rim);
        float lip=smoothstep(.12,.17,rim)*(1.-smoothstep(.17,.25,rim));
        diffuseColor.rgb*=1.+vent*(lip*.28-hole*.94);
      }
      diffuseColor.rgb*=.91+.12*smoothstep(.05,.27,grit+.06*sin(cliff.x*48.+cliff.y*4.));` : `
      // Lift dark scan midtones in linear space, keeping cavities dark.
      vec3 warm=sqrt(max(vec3(0.),diffuseColor.rgb))*vec3(.68,.45,.31);
      diffuseColor.rgb=(diffuseColor.rgb*.82+warm)*(.68+.32*foot);
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.21,.155,.115);
      `}
    `)
    if(!mound) s.fragmentShader=s.fragmentShader.replace('indirectDiffuse *= scanN.a','indirectDiffuse *= (.39+.61*scanN.a)')
  }
  g.name=m.name=names[id]
  g.userData.packed=m.userData.packed=true
}
// Only the peak is needed before Play. Never request the full pack for a poster.
let previewPeak:Asset|undefined
async function upload(r:T.WebGLRenderer,tex:T.CompressedTexture) {
  const size=tex.mipmaps!.reduce((n,m)=>n+m.data.byteLength,0)
  if(size>500000) throw Error('scan texture budget')
  await frame()
  r.initTexture(tex)
}
export async function titlePeak(r:T.WebGLRenderer) {
  const pack=await loadScan('./scan/termite-city.pak',true)
  if(!pack) return
  try {
    const a=await pack.get(names.peak,0)
    if(!a) return
    if(models.has('peak')) { pack.dispose(); return }
    await upload(r,a.material.map as T.CompressedTexture)
    await upload(r,a.material.normalMap as T.CompressedTexture)
    prepare('peak',a)
    previewPeak=a
    return a
  } catch { pack.dispose(); return } finally { pack.finish() }
}
export function batch(id:Model,count:number) {
  const a=models.get(id)!
  const mesh=new T.InstancedMesh(a.geometry,a.material,count)
  mesh.name=names[id]
  mesh.receiveShadow=true
  return mesh
}
let turn=Promise.resolve()
export const frame=()=>turn=turn.then(()=>new Promise<void>(ok=>requestAnimationFrame(()=>ok())))
export async function stream(r:T.WebGLRenderer,target:T.Scene,camera:T.Camera) {
  const pack=await loadScan('./scan/termite-city.pak')
  if(!pack) throw Error('scan index')
  const pending=new Map<Model,Asset>()
  const ground:Record<string,T.Texture>={}
  let bytes=0
  try {
    for(const id of ['soil','crack','chips'] as const) {
      const [color,data]=await pack.ground(names[id])
      await upload(r,color)
      await upload(r,data)
      ground[id]=color
      ground[id+'N']=data
    }
    const warm=new T.Group()
    for(const id of ['stones','wood','root','large','peak','sand','apron','rock'] as const) {
      const a=id==='peak' && previewPeak?previewPeak:await pack.get(names[id],id==='peak'?0:id==='sand'?1:2)
      if(!a) throw Error(id)
      if(a!==previewPeak) {
        prepare(id,a)
        await upload(r,a.material.map as T.CompressedTexture)
        await upload(r,a.material.normalMap as T.CompressedTexture)
      }
      const g=a.geometry
      bytes+=g.index!.array.byteLength+Object.values(g.attributes).reduce((n,v)=>n+v.array.byteLength,0)
      pending.set(id,a)
      const mesh=new T.InstancedMesh(g,a.material,1)
      mesh.setColorAt(0,new T.Color())
      warm.add(mesh)
    }
    if(bytes>440000) throw Error('scan geometry budget')
    await frame()
    await r.compileAsync(warm,camera,target)
    warm.children.forEach(m=>(m as T.InstancedMesh).dispose())
    await frame()
    for(const [id,a] of pending) models.set(id,a)
    for(const [id,t] of Object.entries(ground)) groundMaps[id].value=t
    return bytes
  } catch(e) {
    pack.dispose()
    throw e
  } finally { pack.finish() }
}
