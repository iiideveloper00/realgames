import { decode } from './meshData.ts'

self.onmessage=async ({data:{id,bytes}})=>{
  try{
    const mesh=await decode(bytes)
    self.postMessage({id,mesh},{transfer:Object.values(mesh).map(v=>v.buffer)})
  }catch{self.postMessage({id})}
}
