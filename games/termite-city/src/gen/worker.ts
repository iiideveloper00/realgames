import {Field,Edit} from '../sim/field'
import {mesh} from './nets'
import {section,Plan} from './section'

let field:Field
type Job={snapshot?:Field,edits:Edit[],epoch:number,plan?:Plan}
/** Initial snapshot, then small brush commands in simulation order. */
self.onmessage=({data}:{data:Job})=>{
  if (data.plan) {
    const tower=section(data.plan)
    self.postMessage({tower},{transfer:[tower.vertices.buffer,tower.indices.buffer]})
    return
  }
  if (data.snapshot) field=Object.assign(new Field(),data.snapshot)
  for (const edit of data.edits) field.apply(edit)
  field.edits.length=0
  const total=field.dirty.size
  for (const key of field.dirty) {
    const chunk=mesh(field,key)
    const transfer=[chunk.vertices.buffer,chunk.indices.buffer]
    self.postMessage({chunk,epoch:data.epoch,total},{transfer})
  }
  field.dirty.clear()
  self.postMessage({done:true,epoch:data.epoch})
}
