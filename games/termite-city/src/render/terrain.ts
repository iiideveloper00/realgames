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
        this.queue.push(data.chunk)
      }
    }
  }
  reset(field:Field) {
    for (const mesh of this.blocks.values()) mesh.geometry.dispose()
    this.group.clear()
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
  update(field:Field) {
    if (field.edits.length) {
      this.worker.postMessage({edits:field.edits,epoch:this.epoch})
      field.edits.length=0
      field.dirty.clear()
    }
    let count=0,bytes=0
    while (this.queue.length && count<2) {
      const chunk=this.queue[0]
      const cost=chunk.vertices.byteLength+chunk.indices.byteLength+(this.garden?chunk.vertices.length/10*4:0)
      if (count && cost+bytes>360000) break
      this.queue.shift()
      const old=this.blocks.get(chunk.key)
      if (!cost && !old) continue
      bytes+=cost
      count++
      if (old) {
        this.group.remove(old)
        old.geometry.dispose()
        this.blocks.delete(chunk.key)
      }
      if (!cost) continue
      const buffer=new T.InterleavedBuffer(chunk.vertices,10)
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0))
      g.setAttribute('normal',new T.InterleavedBufferAttribute(buffer,3,3))
      g.setAttribute('earth',new T.InterleavedBufferAttribute(buffer,4,6))
      if (this.garden) {
        const arrival=new Float32Array(buffer.count).fill(1e5)
        for (const {p,time} of this.garden) for (let i=0;i<buffer.count;i++) {
          const v=chunk.vertices,j=i*10
          const d=Math.hypot(v[j]-p.x,v[j+1]-p.y,v[j+2]-p.z)
          if (d<13) arrival[i]=Math.min(arrival[i],time+d*.145)
        }
        g.setAttribute('arrival',new T.BufferAttribute(arrival,1))
      }
      g.setIndex(new T.BufferAttribute(chunk.indices,1))
      const mesh=new T.Mesh(g,this.material)
      mesh.receiveShadow=true
      mesh.castShadow=true
      this.group.add(mesh)
      this.blocks.set(chunk.key,mesh)
    }
    return bytes
  }
  garden?:{p:{x:number,y:number,z:number},time:number}[]
}
