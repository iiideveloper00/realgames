// 不開瀏覽器的整關模擬：同一套遊戲規則與自動駕駛，只把畫面、聲音、DOM 換成空殼。跑得快，不佔測試名額。
// node tools/sim.mjs [--w=16] [--s=2] [--seed=1] 名稱=程式 …   程式裡可用 g、G、P（和 tools/play.mjs 相同）
import { readFileSync, unlinkSync } from 'node:fs'
import { rolldown } from 'rolldown'; import path from 'node:path'
const any = () => { const f = function () {}; const p = new Proxy(f, { get: (_t, k) => (k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? [][Symbol.iterator] : k === 'then' ? undefined : k === 'textContent' || k === 'className' || k === 'innerHTML' ? '' : k === 'offsetWidth' ? 80 : p), set: () => true, apply: () => p, construct: () => p, has: () => true }); return p }
const el = any(), store = new Map(); const def = (k, v) => Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true })
// 保留實際事件監聽器、HUD 狀態與各指標，只有繪圖及排版使用替身。
const listeners = new Map()
const listen = (type, fn) => { if (!listeners.has(type)) listeners.set(type, []); listeners.get(type).push(fn) }
def('removeEventListener',(type,fn)=>listeners.set(type,(listeners.get(type)??[]).filter(f=>f!==fn)))
const emit = (type, event = {}) => { for (const fn of listeners.get(type) ?? []) fn(event) }
const nodes = new Map()
function element(name = '') {
  const events = new Map(), classes = new Set(name.split('.').filter(Boolean))
  const node = {
    hidden:false, dataset: {}, style: { setProperty(k,v) { this[k] = v }, getPropertyValue(k) { return this[k] } },
    get className() { return [...classes].join(' ') },
    set className(v) { classes.clear(); for (const c of v.split(' ')) classes.add(c) },
    classList: { contains: k => classes.has(k), add: (...a) => a.forEach(k => classes.add(k)), remove: (...a) => a.forEach(k => classes.delete(k)), toggle: (k,v) => v ? classes.add(k) : classes.delete(k) },
    addEventListener(type, fn) { if (!events.has(type)) events.set(type, []); events.get(type).push(fn) },
    fire(type, event) { for (const fn of events.get(type) ?? []) fn(event) },
    closest(s) { return s === '[data-a]' ? this.dataset.a && this : s === '[data-h]' ? this.dataset.h && this : s.split(',').some(c => classes.has(c.slice(1))) ? this : null },
    querySelector, querySelectorAll: () => [], getBoundingClientRect: () => ({ x:0,y:0,width:80,height:80,left:0,right:80,top:0,bottom:80 })
  }
  return new Proxy(node, { get: (t,k) => k in t ? t[k] : el[k] })
}
function querySelector(s) { if (!nodes.has(s)) nodes.set(s, element(s)); return nodes.get(s) }
const body = element()
function touchAt(type,id,x,y,buttons) {
  const hit = buttons.find(b=>Math.hypot(x-b.x,y-b.y)<=b.r)
  pointer(type,id,hit?.node ?? body,x,y)
}
function pointer(type, id, target = body, x = 30, y = 30, receiver = target) {
  const e = { type, pointerType:'touch', pointerId:id, clientX:x, clientY:y, target, preventDefault() {}, stopPropagation() {} }
  if (type === 'pointerdown') emit(type,e)
  receiver.fire(type,e)
  if (type !== 'pointerdown') emit(type,e)
}
def('document', new Proxy({ addEventListener:listen, hidden:false, body, querySelector, getElementById: querySelector, createElement: () => element(), getAnimations: () => [] }, { get: (t, k) => (k in t ? t[k] : el) }))
def('window', globalThis); def('parent', {}); def('location',{origin:'https://test.local'}); def('innerWidth', 915); def('innerHeight', 412); def('addEventListener', listen); def('matchMedia', () => ({ matches: true })); def('localStorage', { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }); def('navigator', { hardwareConcurrency: 8 }); def('devicePixelRatio', 1)
const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, list = process.argv.slice(2).filter((a) => !a.startsWith('--')), R = process.cwd().replace(/\\/g, '/'), out = `artifacts/tmp/sim-${process.pid}.mjs`
const W0 = console.warn; console.warn = (...a) => { if (!/THREE.Material/.test(String(a[0]))) W0(...a) }
let seed = +arg('seed', 1); Math.random = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } // 固定亂數，結果可重現
const main = readFileSync('src/main.ts','utf8')
const pause = main.slice(main.indexOf('const hold ='), main.indexOf("// 不以玩家下一次觸控"))
const tick = main.slice(main.indexOf('const tick ='), main.indexOf('requestAnimationFrame(tick); { let n'))
const harness = `
  import { freeze } from '${R}/src/core/timers.ts'
  import { behind } from '${R}/src/save.ts'
  export function mainLoop(g,pace,ui) {
    const addEventListener = ui ? globalThis.addEventListener : () => {}
    ${pause}
    const manual = false, cover = null, requestAnimationFrame = () => {}, later = { tick() {} }
    let last = 0
    const drop = () => false
    ${tick}
    return tick
  }`
const b = await rolldown({ input: 'virtual', platform: 'node', logLevel: 'silent', plugins: [{ name: 'sim', resolveId(i, from) { if (i === 'virtual' || i === 'pause.ts') return i; if (from && i.endsWith('render/engine') && !i.includes('sim')) return R + '/tools/sim_engine.ts'; if (from && i.endsWith('/gen/gen')) return R + '/tools/sim_gen.ts'; return null }, load: (i) => i === 'pause.ts' ? harness : (i === 'virtual' ? `export { mainLoop } from 'pause.ts'; export { Raycaster, Vector3, Float32BufferAttribute, BufferGeometry, PerspectiveCamera, MeshBasicMaterial } from 'three'; export { bone } from '${R}/src/ants/render.ts'; export { StripMesh, EYE } from '${R}/src/render/strip.ts'; export { CHARTS } from '${R}/src/ui/maps.ts'; export { CH } from '${R}/src/game/missions.ts'; export { ALBUM } from '${R}/src/game/growth.ts'; export { Game } from '${R}/src/game/game.ts'; export { pilot } from '${R}/src/dev/pilot.ts'; export { makeDay, GOALS } from '${R}/src/game/daily.ts'; export { wet, obst, groundH } from '${R}/src/world/sdf.ts'; export { MAP, PITS } from '${R}/src/world/layout.ts'; export { gen } from '${R}/tools/sim_gen.ts'; export { Panels } from '${R}/src/ui/panels.ts'; export { take } from '${R}/src/game/snap.ts'; export { board, onPad } from '${R}/src/world/pot.ts'; export { load, store, migrate, isolateMeasurement } from '${R}/src/save.ts'; export { delay, freeze, cancel } from '${R}/src/core/timers.ts'; export { Pace } from '${R}/src/core/pace.ts'; export { flow, flowReady } from '${R}/src/game/flow.ts'` : null) }] })
await b.write({ file: out, codeSplitting:false })
const url = (await import('node:url')).pathToFileURL(path.resolve(out)).href
const api = {reseed:n=>{seed=n},pointer, touchAt, emit, element, ...await import(url), newPage: (label='page') => import(url+'?'+label)}
process.on('exit', () => unlinkSync(out))
const { Game, pilot, makeDay, flow, flowReady } = api
const g = new Game(el); await g.init(() => {}); await g.nest.prepare(true); const P = pilot(g), wrap = (r) => g.start(r); globalThis.setTimeout0 = setTimeout
const G = { g, ui: { hide() {} }, makeDay, play: (ch, i) => wrap({ kind: 'story', ch, i }), day: (k, team = 'worker') => wrap({ kind: 'day', day: makeDay(k), team }), free: (map) => wrap({ kind: 'free', map }), go: (i) => g.startMission(i), tp: (x, z, fx = 0, fz = 1) => g.player.spawn(x, z, fx, fz), manual() {} }
/** 找某個目標（可指定地圖、狀況）最近的一天 */
G.pick = (goal, map, cond, skip = 0) => { for (let i = 0; i < 900; i++) { const d = new Date(2026, 11, 25 + i), k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, D = makeDay(k); if (D.goal === goal && (!map || D.map === map) && (!cond || D.cond === cond) && skip-- <= 0) return k } }
/** 從某處沿搬運路線回巢的路（每 k 公分一點）；教學錄影照著走才不會爬上樹枝 */
G.route = (c, R = 7, k = 7) => { flowReady(R); let { x, z } = c, o = { x: 0, z: 0 }, a = [[x, z]]; for (let i = 0; i < 90 && Math.hypot(x, z) > 14 && flow(x, z, R, o) >= 0; i++) a.push([(x += o.x * k), (z += o.z * k)]); return a.map((p) => p.map((v) => Math.round(v))) }
Object.assign(globalThis, { g, G, P }); g.newGame(); g.setQuality('low'); let fail = 0
if (arg('novice',0)) await (await import('./novice.mjs')).novice(g,api)
else if (arg('march',0)) await (await import('./march.mjs')).checkMarch(g,api,(label,ok)=>{if(!ok)throw Error(label);console.log('PASS',label)})
else if (arg('living',0)) {
  const ui=new api.Panels(g,g.hud.root)
  api.mainLoop(g,new api.Pace(),ui)
  const count=()=>['resize','blur'].map(k=>listeners.get(k)?.length??0).join()
  const initial=count()
  await (await import('./living.mjs')).checkLiving(g,api,ui,(label,ok)=>{if(!ok)throw Error(label);console.log('PASS',label)})
  if(count()!==initial) throw Error('離場後殘留監聽器')
}
else if (arg('rain',0)) {
  const ui=new api.Panels(g,g.hud.root)
  api.mainLoop(g,new api.Pace(),ui)
  const initial=listeners.get('resize')?.length
  await (await import('./flood.mjs')).checkFlood(g,api,ui,(label,ok)=>{if(!ok)throw Error(label);console.log('PASS',label)})
  if(listeners.get('resize')?.length!==initial) throw Error('雨夜離場後殘留 resize 監聽')
}
else if (arg('weave',0)) await (await import('./slow.mjs')).weave(g,api,+arg('weave'))
else if (arg('slow', 0)) await (await import('./slow.mjs')).slow(g, api, +arg('slow'))
else if (!list.length) await (await import('./regression.mjs')).run(g, G, P, api)
for (const x of list) { const i = x.indexOf('='), n = x.slice(0, i), t = Date.now(); g.save.workers = +arg('w', 16); g.save.soldiers = +arg('s', 2); g.colony.reset(g.save.workers, g.save.soldiers); P.log.length = 0; try { const r = await eval(`(async()=>{ ${x.slice(i + 1)} })()`); console.log(`■ ${n} ${((Date.now() - t) / 1000).toFixed(1)}s ${JSON.stringify(r)}\n  ${P.log.slice(-14).join(' | ')} → ${g.mode}`) } catch (e) { fail = 1; console.log(`■ ${n} 失敗`, e.stack.split('\n').slice(0, 6).join('\n')) } if (g.mode === 'result') g.toTitle() }
process.exit(fail)
