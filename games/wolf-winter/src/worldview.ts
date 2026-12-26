// 場景檢視：?world&x=&z=&yaw=&tod=&d=&h=
import * as THREE from 'three'
import { Stage, type Tier } from './render/stage'
import { loadSpecies } from './animal/species'
import { Animal } from './animal/animal'
import { height, snowDepth } from './render/field'
import { U } from './render/shared'
import { Print } from './render/trail'
export async function worldview(q: URLSearchParams) {
  const s = new Stage(document.getElementById('c') as HTMLCanvasElement, (q.get('tier') || 'high') as Tier); await Promise.all([s.load(), loadSpecies('wolf')]); s.sky.set(q.get('tod') || 'morning'); const st = U.uFog.value.z; U.uWind.value.set(st ? 13 : 2.4, 0, st ? 5 : 1)
  s.snow.amount.value = st ? 1 : .3; const x = +(q.get('x') || -208), z = +(q.get('z') || -150), yaw = +(q.get('yaw') || 0) * Math.PI / 180, D = +(q.get('d') || 4.5), h = +(q.get('h') || 1.5), a = new Animal(s.scene, 'wolf', 'alpha'); const v = +(q.get('v') || 0); a.rig.place(x - Math.sin(yaw) * v * 4, z - Math.cos(yaw) * v * 4, yaw, height); a.rig.speed = v
  a.rig.onFoot = (i, p, y, sp) => s.trail.stamp(p.x, p.z, y, .085, Print.Paw, Math.min(1, snowDepth(p.x, p.z) * 2.2 + .12)); U.uScent.value = +(q.get('scent') || 0)
  if (U.uScent.value) { const t = s.scent.add('deer'); s.scent.lay(t, [[x + 3, z - 4], [x + 6, z + 20], [x - 4, z + 50]], 120, 5); const t2 = s.scent.add('mate'); s.scent.lay(t2, [[x - 5, z], [x - 9, z + 20], [x + 14, z + 60]], 200, 30) }
  const step = (dt: number) => { if (v) { const f = a.rig; f.pos.x += Math.sin(yaw) * v * dt; f.pos.z += Math.cos(yaw) * v * dt; if (Math.hypot(f.pos.x - x, f.pos.z - z) < .3 && !(a as any).stop) { (a as any).stop = 1; f.speed = 0 } if ((a as any).stop) { f.pos.x -= Math.sin(yaw) * v * dt; f.pos.z -= Math.cos(yaw) * v * dt } }
    const p = a.rig.pos, ca = yaw + +(q.get('az') || 180) * Math.PI / 180; s.cam.position.set(p.x + Math.sin(ca) * D, 0, p.z + Math.cos(ca) * D); s.cam.position.y = Math.max(height(s.cam.position.x, s.cam.position.z) + .4, p.y + h); s.cam.lookAt(p.x + Math.sin(yaw) * +(q.get('ahead') || 0), p.y + +(q.get('ty') || .8), p.z + Math.cos(yaw) * +(q.get('ahead') || 0)); s.prep(); a.update(dt, height, s.cam, s.frustum); s.render(dt, p) }
  for (let i = 0; i < 260; i++) step(1 / 30); s.r.setAnimationLoop(() => step(1 / 60)); (window as any).__w = { s, step, a, info: () => ({ calls: s.r.info.render.calls, tris: s.r.info.render.triangles, tex: s.r.info.memory.textures, prog: s.r.info.programs?.length, trees: s.forest.trees.length }) }
}
