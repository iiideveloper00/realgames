import * as THREE from 'three'
import type { SkyName } from '../game/types'
/** 每種天色：太陽方位（度）、高度（度）、光色、天空／地平線／地面反光的環境色、霧。線性色值 */
export type MoodSet = { az: number; el: number; sun: [number, number, number]; up: [number, number, number]; side: [number, number, number]; down: [number, number, number]; fog: [number, number, number]; glow: [number, number, number]; den: number; ex: number; sky: string; gain: number; wind: number }
export const MOODS: Record<SkyName, MoodSet> = {
  dawn: { az: 62, el: 15, sun: [5.6, 3.35, 1.75], up: [.50, .55, .68], side: [.58, .50, .47], down: [.34, .24, .15], fog: [.80, .56, .39], glow: [1.25, .72, .34], den: 0.0029, ex: .98, sky: 'sky_dawn', gain: 1.0, wind: .22 },
  morning: { az: 42, el: 27, sun: [5.9, 4.45, 2.9], up: [.52, .58, .69], side: [.72, .66, .60], down: [.38, .28, .17], fog: [.78, .68, .55], glow: [1.15, .84, .52], den: 0.0037, ex: .95, sky: 'sky_dawn', gain: 1.08, wind: .28 },
  dusk: { az: 262, el: 13, sun: [4.6, 2.55, 1.35], up: [.38, .37, .53], side: [.47, .39, .42], down: [.25, .175, .125], fog: [.60, .375, .295], glow: [1.25, .62, .30], den: 0.0026, ex: 1.05, sky: 'sky_dusk', gain: .85, wind: .30 },
  dry: { az: 150, el: 47, sun: [6.3, 5.4, 4.05], up: [0.493, 0.616, 0.829], side: [0.667, 0.667, 0.667], down: [0.486, 0.344, 0.189], fog: [.72, .66, .56], glow: [1.0, .86, .64], den: 0.0020, ex: .80, sky: 'sky_day', gain: 1.0, wind: .34 },
  cloudy: { az: 205, el: 38, sun: [3.9, 3.35, 2.7], up: [0.578, 0.640, 0.735], side: [0.650, 0.663, 0.663], down: [0.377, 0.293, 0.182], fog: [.60, .60, .57], glow: [.86, .76, .60], den: 0.0024, ex: .95, sky: 'sky_after', gain: .82, wind: .45 },
  storm: { az: 318, el: 24, sun: [2.1, 1.75, 1.35], up: [0.414, 0.471, 0.552], side: [0.478, 0.507, 0.536], down: [0.246, 0.217, 0.160], fog: [.36, .37, .37], glow: [.75, .58, .36], den: 0.0034, ex: 1.12, sky: 'sky_storm', gain: 1.05, wind: .8 },
  clear: { az: 328, el: 27, sun: [6.0, 4.6, 2.95], up: [.42, .54, .72], side: [.58, .59, .55], down: [.26, .29, .14], fog: [.74, .68, .54], glow: [1.25, .88, .50], den: 0.0017, ex: .95, sky: 'sky_after', gain: 1.0, wind: .32 },
}
export const sunDir = (m: MoodSet, o = new THREE.Vector3()) => { const a = m.az * Math.PI / 180, e = m.el * Math.PI / 180; return o.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)) }

const maps=new Map<SkyName,Promise<THREE.DataTexture>>()
export function environment(name:SkyName){
  if(!maps.has(name))maps.set(name,fetch('./env/'+name+'.bin').then(async res=>{
    if(!res.ok)throw Error('environment')
    const bytes=await res.arrayBuffer(),levels=[]
    let offset=0
    for(let i=0;i<8;i++){
      const width=128>>i,height=Math.max(1,64>>i),size=4*width*height
      levels.push({width,height,data:new Uint8Array(bytes,offset,size)})
      offset+=size
    }
    const t=new THREE.DataTexture(levels[0].data,128,64)
    t.mipmaps=levels;t.wrapS=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter
    t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true
    return t
  }))
  return maps.get(name)!
}
