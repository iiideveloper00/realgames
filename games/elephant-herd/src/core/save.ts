import { LAND, N, dent, wear, type Well } from '../world/land'
import type { Actor, Icon } from '../game/types'

export const KEY = 'elephant-herd-save'
export type Checkpoint = {
  level: number; index: number; x: number; z: number; yaw: number
  positions: number[]; bonus: number; assists: number; elapsed: number
}
export function fresh() {
  return {
    version: 1, stamp: 0, progress: 1, leaves: [0,0,0,0,0,0],
    family: ['gran','mom','sis'] as Actor['name'][], learned: [] as Icon[],
    road: '', wells: [] as Well[], checkpoint: null as Checkpoint | null,
    settings: { leftHand: false, music: .45, sound: .8, assist: true }
  }
}
export type Save = ReturnType<typeof fresh>
type StoragePort = Pick<Storage,'getItem'|'setItem'>
const locked = new WeakSet<Save>()
export function sandbox(s: Save) { locked.add(s) }
export function read(port?: StoragePort): Save {
  try {
    const v = JSON.parse((port ?? localStorage).getItem(KEY) || 'null')
    if (!v) return fresh()
    if (v.version !== 1 || !Number.isSafeInteger(v.stamp) || !Number.isInteger(v.progress) ||
        v.progress < 1 || v.progress > 7 || !Array.isArray(v.leaves) || v.leaves.length !== 6 ||
        !Array.isArray(v.family) || !Array.isArray(v.learned) || !Array.isArray(v.wells) ||
        !v.settings || typeof v.road !== 'string') throw Error('unsupported save')
    return v
  } catch {
    const s = fresh()
    sandbox(s)
    return s
  }
}
export function write(s: Save, port?: StoragePort) {
  if (locked.has(s)) return false
  try {
    const db = port ?? localStorage
    const last = JSON.parse(db.getItem(KEY) || 'null')
    if ((last?.stamp ?? 0) !== s.stamp) { sandbox(s); return false }
    const stamp = Math.max(Date.now(), s.stamp + 1)
    db.setItem(KEY, JSON.stringify({...s, stamp}))
    s.stamp = stamp
    return true
  } catch { return false }
}

// Compare against undisturbed soil, retaining the strongest footprint per 4 m cell.
// Four bits per cell keep even the UTF-16 representation below 24 KiB.
export class Trails {
  private base = LAND.slice()
  private grid = new Uint8Array(128 * 128)
  mark(x: number,z: number) {
    const i = Math.round(x+256), j = Math.round(z+256)
    if(i<0 || j<0 || i>=512 || j>=512) return
    const a = (j*N+i)*4+2, b = (j>>2)*128+(i>>2)
    const delta = Math.max(LAND[a]-this.base[a], (this.base[a+1]-LAND[a+1])*2/3)
    this.grid[b] = Math.max(this.grid[b], Math.min(15, Math.ceil(delta/8)))
  }
  encode() {
    let raw = ''
    for(let i=0;i<this.grid.length;i+=2) raw += String.fromCharCode(this.grid[i]*16+this.grid[i+1])
    return btoa(raw)
  }
  restore(s: Save) {
    let raw = ''
    try { raw = atob(s.road) } catch { /* skip damaged trail only */ }
    if(raw.length === 8192) for(let i=0;i<this.grid.length;i++){
      const value = this.grid[i] = (raw.charCodeAt(i>>1) >> (i%2 ? 0 : 4)) & 15
      if(value) wear((i%128)*4-254,(i>>7)*4-254,3.1,value*8/60)
    }
    for(const w of s.wells) dent(w.x,w.z,w.r,.72)
  }
}
