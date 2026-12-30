import * as T from 'three'
import { MOODS } from './moods'
import { U } from './glsl'
import type { MoodId } from '../contract'

// Three linear-light convolutions per season. The array keeps transitions continuous.
export const seasons = Object.keys(MOODS) as MoodId[]
export async function polarLight(){
  const bytes=await Promise.all(seasons.map(async id=>{
    const r=await fetch('./env/'+id+'.bin',{signal:AbortSignal.timeout(8000)})
    const data=new Uint8Array(await r.arrayBuffer())
    if(!r.ok||data.length!==64*32*3*4)throw Error(id)
    return data
  }))
  const pixels=new Uint8Array(bytes.length*bytes[0].length)
  bytes.forEach((b,i)=>pixels.set(b,i*b.length))
  const t=new T.DataArrayTexture(pixels,64,32,3*bytes.length)
  t.minFilter=t.magFilter=T.LinearFilter
  t.wrapS=T.RepeatWrapping
  t.needsUpdate=true
  U.uPolar.value=t
}
