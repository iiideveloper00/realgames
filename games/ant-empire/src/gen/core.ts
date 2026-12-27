// 背景執行緒要做的事：地形與植物的模型、動物與食物的模型、回巢流場。
// 同一份程式在主執行緒也能跑（執行緒開不起來的舊裝置）
import { buildYard, MAP, type MapId } from '../world/layout'
import { buildKitchen, kitchenParts } from '../world/kitchen'
import { buildPot, potParts } from '../world/pot'
import { relief, water } from '../world/sdf'
import { strip, strips } from './strip'
import { groundGeo, plantParts, yardParts } from './geo'
import { field, resetField } from './field'
import { model } from './models'
import { nestWall } from './nestwall'

export type Job = { op: 'world'; map: MapId; mound: number; mound2: number } | { op: 'flow'; R: number; bridges: { ax: number; az: number; bx: number; bz: number }[] } | { op: 'model'; key: string } | { op: 'nest'; open: number[] }
/** 地圖分三段交回來：高度圖、地面、植物，主執行緒可以邊收邊擺 */
export function run(j: Job, send: (part: string, data: unknown) => void) {
  if (j.op === 'world') { MAP.mound = j.mound; MAP.mound2 = j.mound2; resetField(); relief.onBase = (h) => send('heights', h); if (j.map === 'yard') buildYard(); else if (j.map === 'pot') buildPot(); else buildKitchen(); relief.onBase = null; { const g = groundGeo(); send('ground', { ...strip(g.tiles), outer: g.outer }) } send('parts', strips(j.map === 'yard' ? yardParts() : j.map === 'pot' ? [...plantParts(), ...potParts()] : kitchenParts())); send('flow', field(6)) }
  else if (j.op === 'flow') { water.bridges.length = 0; water.bridges.push(...j.bridges); send('flow', field(j.R)) }
  else if (j.op === 'model') send('model', model(j.key)); else send('nest', nestWall(j.open))
}
