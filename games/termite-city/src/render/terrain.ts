import * as T from 'three'
import type {Chunk} from '../gen/nets'
import type {Field} from '../sim/field'
import {mud} from './mudmat'

/** Reuse meshes and their material until a replacement is fully available. */
export class Terrain {
  group=new T.Group()
  material=mud()
  blocks=new Map<number,T.Mesh>()
  queue:Chunk[]=[]
  private reserve:T.Mesh[]=[]
  private current=new Map<number,Chunk>()
  private transfer?:{chunk:Chunk,mesh:T.Mesh,offset:number,data:Float32Array}
  epoch=0
  ready=false
  failed=false
  total=1
  received=0
  worker=new Worker(new URL('../gen/worker.ts',import.meta.url),{type:'module'})
  /** Receives the sliced tower built by the same worker. */
  onTower=(slab:{vertices:Float32Array,indices:Uint32Array,id:number})=>{}
  constructor() {
    this.worker.onerror=()=>this.failed=true
    this.worker.onmessage=({data})=>{
      if (data.tower) return this.onTower(data.tower)
      if (data.epoch!==this.epoch) return
      if (data.done) this.ready=true
      else {
        this.total=data.total
        this.received++
        // Many brushes overlap. Never send superseded geometry to the GPU.
        const index=this.queue.findIndex(c=>c.key===data.chunk.key)
        if(index<0) this.queue.push(data.chunk)
        else this.queue[index]=data.chunk
      }
    }
  }
  reset(field:Field) {
    for (const child of this.group.children) (child as T.Mesh).geometry.dispose()
    this.reserve=[]
    this.current.clear()
    this.transfer=undefined
    this.group.clear()
    for (let i=0;i<6;i++) this.reserve.push(this.allocate())
    this.blocks.clear()
    this.queue=[]
    this.received=0
    // A restored checkpoint can already contain several completed edits.
    for (let z=0;z<field.nz;z+=16)
      for (let y=0;y<field.ny;y+=16)
        for (let x=0;x<field.nx;x+=16) field.dirty.add(field.key(x,y,z))
    this.ready=false
    this.epoch++
    this.worker.postMessage({snapshot:field,edits:[],epoch:this.epoch})
    field.edits.length=0
    field.dirty.clear()
  }
  /** Reserve a small set of spare buffers at the loading screen. Invisible
   * spares are included in warm(). Keep the old mesh until every slice arrives. */
  private allocate() {
    const stride=this.garden?11:10
    const b=new T.InterleavedBuffer(new Float32Array(17**3*stride),stride)
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.InterleavedBufferAttribute(b,3,0))
    g.setAttribute('normal',new T.InterleavedBufferAttribute(b,3,3))
    g.setAttribute('earth',new T.InterleavedBufferAttribute(b,4,6))
    if (this.garden) g.setAttribute('arrival',new T.InterleavedBufferAttribute(b,1,10))
    g.setIndex(new T.BufferAttribute(new Uint16Array(16**3*18),1))
    g.setDrawRange(0,0)
    g.boundingSphere=new T.Sphere()
    const m=new T.Mesh(g,this.material)
    m.visible=false
    this.group.add(m)
    return m
  }
  private pack(chunk:Chunk) {
    const v=chunk.vertices
    if(!this.garden) return v
    const data=new Float32Array(v.length/10*11)
    for(let i=0,j=0;i<v.length;i+=10,j+=11){
      for(let k=0;k<10;k++) data[j+k]=v[i+k]
      let arrival=1e5
      for(const {p,time} of this.garden){
        const sq=(v[i]-p.x)**2+(v[i+1]-p.y)**2+(v[i+2]-p.z)**2
        if (sq<169) arrival=Math.min(arrival,time+Math.sqrt(sq)*.145)
      }
      data[j+10]=arrival
    }
    return data
  }
  update(field:Field,playing=false) {
    if (field.edits.length) {
      this.worker.postMessage({edits:field.edits,epoch:this.epoch})
      field.edits.length=0
      field.dirty.clear()
    }
    let bytes=0
    const budget=playing?6144:360000
    while (bytes<budget && (this.queue.length || this.transfer)) {
      if (!this.transfer) {
        const chunk=this.queue.shift()!,prev=this.current.get(chunk.key)
        if(!this.garden && prev && same(prev.vertices,chunk.vertices) && same(prev.indices,chunk.indices)) continue
        if(!chunk.indices.length && !prev) continue
        const mesh=(playing && this.reserve.pop()) || this.allocate()
        mesh.frustumCulled=mesh.castShadow=false
        mesh.visible=true
        const vertices=mesh.geometry.attributes.position as T.InterleavedBufferAttribute
        vertices.data.clearUpdateRanges()
        mesh.geometry.index!.clearUpdateRanges()
        mesh.geometry.setDrawRange(0,0)
        this.transfer={chunk,mesh,offset:0,data:this.pack(chunk)}
      }
      const job=this.transfer,{chunk,mesh,data}=job
      const g=mesh.geometry,b=(g.attributes.position as T.InterleavedBufferAttribute).data
      const old=this.blocks.get(chunk.key)
      // An empty draw range still binds the attributes and index in Three.
      // Stage at most one unfinished mesh and never expose half-built faces.
      if(job.offset<data.byteLength){
        const offset=job.offset/4
        const n=Math.min(data.length-offset,Math.floor((budget-bytes)/4))
        if (!n) break
        b.array.set(data.subarray(offset,offset+n),offset)
        b.addUpdateRange(offset,n)
        b.needsUpdate=true
        bytes+=n*4
        job.offset+=n*4
        if (job.offset<data.byteLength) break
      }
      const index=g.index!,start=(job.offset-data.byteLength)/2
      const count=Math.min(chunk.indices.length-start,Math.floor((budget-bytes)/2))
      if(count){
        index.array.set(chunk.indices.subarray(start,start+count),start)
        index.addUpdateRange(start,count)
        index.needsUpdate=true
        bytes+=count*2
        job.offset+=count*2
      }
      if(start+count<chunk.indices.length) break
      if(old) {
        old.visible=false
        this.reserve.push(old)
        this.blocks.delete(chunk.key)
        this.current.delete(chunk.key)
      }
      if(chunk.indices.length){
        const k=chunk.key,h=field.h,o=field.origin
        const sphere=g.boundingSphere!
        sphere.center.set(o.x+((k&255)*16+7.5)*h,o.y+(((k>>8)&255)*16+7.5)*h,o.z+((k>>16)*16+7.5)*h)
        sphere.radius=15*h
        g.setDrawRange(0,chunk.indices.length)
        mesh.castShadow=mesh.receiveShadow=mesh.frustumCulled=true
        this.blocks.set(k,mesh)
        this.current.set(k,chunk)
      } else { mesh.visible=false; this.reserve.push(mesh) }
      this.transfer=undefined
      if (playing) break
    }
    return bytes
  }
  get uploading() {return !!this.transfer || this.queue.length>0}
  garden?:{p:{x:number,y:number,z:number},time:number}[]
}


function same(a:Float32Array|Uint16Array,b:Float32Array|Uint16Array) {
  if(a.length!==b.length) return false
  for(let i=0;i<a.length;i++) if(a[i]!==b[i]) return false
  return true
}
