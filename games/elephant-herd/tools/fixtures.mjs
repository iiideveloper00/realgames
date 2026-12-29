import fs from 'node:fs'
import { load } from './load.mjs'
export const {Game}=await load('/src/game/game.ts')
export const {Input}=await load('/src/core/input.ts')
export const saves=await load('/src/core/save.ts')
export const land=await load('/src/world/land.ts')
const {skelOf}=await load('/src/ele/asset.ts')
export const assets={}
for(const k of ['adult','calf','juv']){
  const b=fs.readFileSync('public/ele/'+k+'.bin')
  assets[k]=skelOf(JSON.parse(b.subarray(4,4+b.readUInt32LE(0)).toString()))
}
land.buildLand()
const {buildFlora}=await load('/src/world/trees.ts')
buildFlora()
export function aim(g,input,sign=1){
  const t=g.guide.target,p=g.p,a=Math.atan2(t.x-p.x,t.z-p.z)-g.camera.yaw
  input.stick.x=-Math.sin(a)*sign;input.stick.y=-Math.cos(a)*sign
}
