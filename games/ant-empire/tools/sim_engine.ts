// 只給 tools/sim.mjs 用：不畫圖的引擎替身。碰撞、風、天色狀態跟真的一樣，畫面全部略過。
import * as THREE from 'three'
import { QUALITY, type Quality } from '../src/render/post'
import { makeMaterials, U, SUN_DIR } from '../src/world/materials'
import { SKIES, type Sky, type SkyId } from '../src/world/skies'
import { buildYard, type MapId } from '../src/world/layout'
import { buildKitchen } from '../src/world/kitchen'
import { buildPot } from '../src/world/pot'
import { wind } from '../src/world/sdf'
import { roomMaterials } from '../src/world/roommats'
import { gen } from './sim_gen'
export const EYE = 31
export class Engine {
  r = { shadowMap: { needsUpdate: false }, info: { memory: { geometries: 0, textures: 0 } } }; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(52, 915 / 412, 0.4, 1500); post = { aperture: 1, focus: 10, hurt: 0, fade: 0, storm: 0, render() {} }; q: Quality = QUALITY.low; time = 0; storm = 0; mood: Sky = SKIES.clear; moodId: SkyId = 'clear'
  onLand?: () => void
  async begin() { makeMaterials(); roomMaterials() }
  async setMap(id: MapId, _p?: unknown, again = false) { if (this.id === id && !again) return null; this.id = id; gen.fresh(); if (id === 'yard') buildYard(); else if (id === 'pot') buildPot(undefined, false); else buildKitchen(undefined, false); this.onLand?.(); return null } private id = ''
  async setSky(id: SkyId) { const s = (this.mood = SKIES[id] as Sky); this.moodId = id; SUN_DIR.set(...s.dir).normalize(); U.uRoom.value = id[0] === 'k' ? 1 : 0 }
  every = 2; async adopt() {} async warm() {} async compileRest() {} async sharpen() {} async ahead() {}
  litter = { force() {} }; setQuality(q: Quality) { this.q = q } resize() {} render() {} stats() { return { calls: 0, tris: 0, texMB: 0, bufMB: 0, textures: 0, geometries: 0, quality: this.q.name } }
  update(dt: number) { this.time += dt; wind.t = this.time; wind.amp = U.uRoom.value ? 0 : 0.8 * (this.mood.wind ?? 1) }
}
