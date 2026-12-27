// 主執行緒這一側：把工作交給兩條背景執行緒，結果用 Promise 拿。一條算地圖與路線，一條算動物與食物
import type { MapId } from '../world/layout'
import type { Geo, Part } from './pack'
import type { Strip } from './strip'
import type { Body } from './models'
import type { Job } from './core'

type Fn = (part: string, data: unknown) => void
const wait = new Map<number, Fn>(); let id = 0, bust!: (e: unknown) => void
/** 背景執行緒和主執行緒的備案都開不起來：等的人要知道失敗了，不能一直等 */
const broken = new Promise<never>((_ok, no) => (bust = no)); broken.catch(() => {})
class Line {
  private w: Worker | null = null; private left = new Map<number, Job>(); private dead = false
  private make() {
    try { const w = (this.w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })); w.onmessage = (e) => { const { id, part, data } = e.data as { id: number; part: string; data: unknown }; wait.get(id)?.(part, data) }; w.onerror = () => this.fail() } catch { this.fail() }
  }
  /** 開不起執行緒：改在主執行緒做，慢一點但照樣能玩 */
  private fail() { if (this.dead) return; this.dead = true; this.w = null; const l = [...this.left]; this.left.clear(); for (const [i, j] of l) this.own(i, j) }
  private own(i: number, j: Job) { void import('./core').then((m) => m.run(j, (p, d) => wait.get(i)?.(p, d))).catch(bust) }
  send(job: Job, fn: Fn) { const i = ++id; wait.set(i, (p, d) => { if (job.op !== 'world' || p === 'flow') { this.left.delete(i); wait.delete(i) } /* 地圖分四包，最後一包到了才算完成 */ fn(p, d) }); if (!this.w && !this.dead) this.make(); if (this.dead) this.own(i, job); else { this.left.set(i, job); this.w!.postMessage({ id: i, job }) } }
  open() { if (!this.w && !this.dead) this.make() }
}
const land = new Line(), life = new Line(), one = <T>(l: Line, job: Job) => Promise.race([new Promise<T>((ok) => l.send(job, (_p, d) => ok(d as T))), broken])
interface Land { heights: Promise<Float32Array>; ground: Promise<Strip & { outer: Geo }>; parts: Promise<Part[]>; flow: Promise<Float32Array> }
let early: { k: string; w: Land } | null = null
const bodies = new Map<string, Promise<Body>>()
export const gen = {
  /** 一開頁就先把執行緒叫起來 */ open() { land.open(); life.open() },
  /** 還沒要用就先請背景開始算（開頁第一件事）；之後 world() 直接拿同一份 */
  ahead(map: MapId, mound: number, mound2: number) { early = { k: map + mound + '+' + mound2, w: gen.world(map, mound, mound2) } },
  world(map: MapId, mound: number, mound2: number): Land {
    if (early) { const e = early; early = null; if (e.k === map + mound + '+' + mound2) return e.w }
    const done: Record<string, (v: unknown) => void> = {}, p = <T>(k: string) => { const q = Promise.race([new Promise<T>((ok) => (done[k] = ok as (v: unknown) => void)), broken]); q.catch(() => {}); return q }, out = { heights: p<Float32Array>('heights'), ground: p<Strip & { outer: Geo }>('ground'), parts: p<Part[]>('parts'), flow: p<Float32Array>('flow') }
    land.send({ op: 'world', map, mound, mound2 }, (k, d) => done[k](d)); return out
  },
  flow(R: number, bridges: { ax: number; az: number; bx: number; bz: number }[], fn: (d: Float32Array) => void) { land.send({ op: 'flow', R, bridges }, (_p, d) => fn(d as Float32Array)) },
  /** 同一種模型只算一次（鬼影與蟻巢會重複用到） */
  body(key: string) { let p = bodies.get(key); if (!p) bodies.set(key, (p = one<Body>(life, { op: 'model', key }))); return p },
  food(key: string) { return one<{ geo: Geo; m: string }>(life, { op: 'model', key }) },
  nest(open: number[]) { return one<Geo>(life, { op: 'nest', open: open.slice() }) },
}
