import { bearing, PATCHES, rng, type Patch } from './field'
import type { FlowerKind } from './contract'

export function localDate(now = new Date()) {
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-')
}

const kinds: FlowerKind[] = ['daisy','foxglove','sunflower','poppy']
export function daily(date = localDate(), seed = Number(date.replaceAll('-', ''))) {
  const random = rng(seed)
  const kind = kinds[Math.floor(random()*4)]
  const patch: Patch = { id: 4, kind, x: 0, z: 0, r: 150, n: kind === 'foxglove' ? 6 : kind === 'sunflower' ? 10 : 24 }
  // 整片花田（含邊緣的花）都留在距離範圍內。
  do {
    const a = random()*2.65 - 1.325, d = 750 + random()*500
    patch.x = d*Math.sin(a)
    patch.z = -d*Math.cos(a)
  } while (PATCHES.some(p => Math.hypot(p.x-patch.x, p.z-patch.z) < p.r+patch.r+20))
  const sun = bearing(patch.x,patch.z) + (random()<0.5 ? -1 : 1)*(0.46+random()*0.63)
  return { date, seed, patch, tint: 0.04+random()*0.95, sun, day: random(), storm: random()**2*0.7, wind: random() }
}
