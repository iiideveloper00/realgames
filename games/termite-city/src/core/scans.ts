import * as T from 'three'

const limits:Record<string,number>={pebble:80,clod:60,twig:80,chip:48,leaflet:56,root:640,boulder:320}
const models=new Map<string,T.BufferGeometry>()
const surfaces=new Map<string,string>()
export const scanURL=(name:string)=>surfaces.get(name)
export const scanGeometry=(name:string)=>models.get(name)
function url(file:unknown,suffix:string) {
  if (typeof file==='string' && /^[\w-]+\.[\w]+$/.test(file) && file.endsWith(suffix)) return './scan/'+file
}
export function geometry(id:string,raw:Record<string,number[]>) {
  const {position,normal,uv,index}=raw
  if (!Object.hasOwn(limits,id) || ![position,normal,uv,index].every(a=>Array.isArray(a)&&a.every(Number.isFinite))
    || !index.length || index.length%3 || index.length>limits[id]*3 || position.length%3 ||
    position.length!==normal.length || position.length*2!==uv.length*3 ||
    index.some(n=>!Number.isInteger(n)||n<0||n>=position.length/3)) return
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(position,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index)
  return g
}
export async function loadScans() {
  try {
    const res=await fetch('./scan/scan.json',{signal:AbortSignal.timeout(6000)})
    if (!res.ok) return
    const data=await res.json()
    if (data?.version!==1) return
    for (const id of ['wall','ground','mud','comb','wood','shale','leaf','hide','cuticle']) {
      const entry=data.surfaces?.[id]
      const a=url(entry?.color,'.ktx2'),b=url(entry?.surface,'.ktx2')
      if (a && b) { surfaces.set(id,a); surfaces.set(id+'_n',b) }
    }
    await Promise.allSettled(Object.keys(limits).map(async id=>{
      const path=url(data.models?.[id],'.json')
      if (!path) return
      const g=geometry(id,await (await fetch(path,{signal:AbortSignal.timeout(12000)})).json())
      if (g) models.set(id,g)
    }))
  } catch { /* Optional, including servers returning the site HTML for a missing file. */ }
}
