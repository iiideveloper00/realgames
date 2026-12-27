// 不開瀏覽器、不畫面的整局模擬：同一套 Run / FireSim / Player / Hose，加上自動遊玩。幾秒跑完一關，用來調難度與防回歸。
// node tools/sim.mjs 任務索引 "額外 JS" --- …
const G = globalThis, noop = () => {}
const el = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'style' ? (t.style ??= { setProperty: noop, removeProperty: noop }) : k === 'dataset' ? {} : k === 'getContext' ? () => el() : k === 'width' || k === 'height' ? 1 : k === 'length' ? 0 : k in t ? t[k] : el(), set: (t, k, v) => { t[k] = v; return true }, apply: () => el(), construct: () => el() })
G.window = G; G.document = { createElement: el, createElementNS: el, addEventListener: noop, hidden: false }; G.innerWidth = 844; G.innerHeight = 390; G.Image = class { async decode() {} addEventListener() {} removeEventListener() {} }; G.addEventListener = noop; G.self = G; G.fetch = async (u) => { const f = new URL('../public/' + String(u).replace(/^\.?\//, ''), import.meta.url); try { const d = await (await import('node:fs/promises')).readFile(f); return { ok: true, arrayBuffer: async () => d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength), json: async () => JSON.parse(d) } } catch { return { ok: false, arrayBuffer: async () => new ArrayBuffer(0), json: async () => null } } }
process.on('unhandledRejection', noop)
const THREE = await import('three'), { MISSIONS } = await import('../src/missions.ts'), { World } = await import('../src/game/world.ts'), { Run } = await import('../src/game/run.ts'), { fresh } = await import('../src/game/save.ts'), { TIERS } = await import('../src/quality.ts'), { autoplay } = await import('./autoplay.js')
const stub = (o = {}) => new Proxy(o, { get: (t, k) => (k in t ? t[k] : (t[k] = noop)) })
const uni = () => new Proxy({}, { get: (t, k) => (t[k] ??= { value: new THREE.Vector4() }) })
const pl = { smoke: { uniforms: uni() }, comp: { uniforms: uni() }, u: uni(), uniforms: uni(), render: noop, fxScene: new THREE.Scene(), stats: {} }
export function mk(over = {}) {
  const save = Object.assign(fresh(), over.save ?? {}); save.seen.tut = 1; const vm = { root: new THREE.Group(), hose: new THREE.Group(), axe: new THREE.Group(), hand: new THREE.Group(), carry: new THREE.Group(), tip: new THREE.Object3D(), tail: new THREE.Object3D(), bundle: null, swing: 0, touch01: 0, update: noop }; vm.tip.position.set(0.15, -0.2, -0.6); vm.root.add(vm.tip, vm.tail)
  const q = new Map(), input = { mx: 0, my: 0, spray: false, hold: false, touch: true, moved: 999, looked: 999, enabled: true, fire: (k) => q.set(k, 1), take: (k) => q.delete(k), ly: 0, look2: () => [0, 0], poll: noop, reset: () => q.clear() }
  return { save, vm, input, stub, pl, TIERS } }
export async function play(M, over = {}, sp = 10) {
  const { save, vm, input } = mk(over)
  const A = { input, t: 0, noRender: true, run: null, result: noop, start(m) { const w = new World(m, pl, TIERS[0], undefined); this.run = new Run(m, w, { hud: stub(), audio: stub(), input, save, vm, end: (r) => this.result(r) }) } }
  return autoplay(A, M, sp) }
if (process.argv[1]?.endsWith('sim.mjs')) { const jobs = [[]]; for (const a of process.argv.slice(2)) a === '---' ? jobs.push([]) : jobs.at(-1).push(a); for (const [i = '0', extra = ''] of jobs) { const T = performance.now(); if (extra) (0, eval)(extra); const r = await play((G.__missions ?? MISSIONS)[+i]); console.log(`[${i}]`, JSON.stringify(r), `${((performance.now() - T) / 1000).toFixed(1)}s`) } process.exit(0) }
