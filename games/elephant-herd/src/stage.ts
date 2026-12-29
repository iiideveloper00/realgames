import { Scene3 } from './render/scene'
import { Elephant } from './ele/elephant'
import { ground, LM } from './world/land'
import type { Actor, View, Kind, SkyName } from './game/types'
/** 不跑規則，只看畫面：?lm=birth&sky=dawn&cam=dx,dy,dz（相對主角）&at=dx,dy,dz&S=0.34&herd=1&green=0&rain=0&t=2 */
const Q = new URLSearchParams(location.search), q = (k: string, d: string) => Q.get(k) ?? d, N = (s: string) => s.split(',').map(Number)
const sc = new Scene3(document.getElementById('c') as HTMLCanvasElement); sc.r.setPixelRatio(1); sc.dpr = +q('dpr', '1'); await sc.load(); sc.resize()
const lm = Q.has('p') ? N(q('p', '0,0')) : LM[q('lm', 'birth') as keyof typeof LM], S = +q('S', '0.34'), yaw = +q('yaw', '0.6'), actors: Actor[] = []
const add = (name: Actor['name'], kind: Kind, S: number, x: number, z: number, yw: number) => { const el = new Elephant(sc.skels[kind], S, ground); el.place(x, z, yw); actors.push({ id: actors.length, name, kind, el, S, wet: 0, on: true, tint: 0 }) }
add('me', S < 0.5 ? 'calf' : S < 0.85 ? 'juv' : 'adult', S, lm[0], lm[1], yaw)
if (q('herd', '1') === '1') for (const [n, k, s, x, z, y] of [['mom', 'adult', .94, 2.6, 1.8, .4], ['gran', 'adult', 1, -3.2, 4.4, .9], ['sis', 'juv', .62, 1.2, 5.6, 2.5], ['aunt', 'adult', .9, 6.5, 6.5, -1.9], ['bro', 'calf', .3, 3.9, .4, 1.4]] as const) add(n, k, s, lm[0] + x, lm[1] + z, y)
const c = N(q('cam', '-1.4,0.95,-2.3')), a = N(q('at', '0.3,0.75,1.2')), me = actors[0].el, gy = ground(lm[0], lm[1]), cg = Math.max(gy, Q.has('abs') ? -9 : ground(lm[0] + c[0], lm[1] + c[2])), path = new Float32Array(48)
for (let i = 0; i < 24; i++) { path[i * 2] = lm[0] + 0.3 + i * 0.35; path[i * 2 + 1] = lm[1] + 0.5 + i * 0.4 }
const v: View = { actors, beasts: [], props: [{ kind: 'twig', x: lm[0] + 0.5, y: ground(lm[0] + 0.5, lm[1] + 1.1), z: lm[1] + 1.1, yaw: 0.4, lean: 0, held: -1, S: 1, on: true }], wells: [], fx: [], guide: { target: { x: lm[0] + 8, y: 0, z: lm[1] + 9, icon: 'mom', r: 1.2 }, path, n: 24, steps: ['walk', 'mom', 'twig'], step: 0, part: 0, parts: 1 }, cam: { x: lm[0] + c[0], y: cg + c[1], z: lm[1] + c[2], tx: lm[0] + a[0], ty: gy + a[1], tz: lm[1] + a[2], fov: +q('fov', '48'), shake: 0 }, mood: { sky: q('sky', 'dawn') as SkyName, green: +q('green', '0'), rain: +q('rain', '0'), bloom: [lm[0], lm[1], +q('bloom', '-1')], hush: +q('hush', '0') }, time: 0, dirty: null, button: null, me: actors[0], mode: 'play', level: 0 }
if (Q.has('wild')) { await sc.loadWild(); for (const w of q('wild', '').split(';')) { const [k, x, z, y, act] = w.split(','); v.beasts.push({ kind: k as never, x: lm[0] + +x, y: k === 'egret' ? gy + (act === 'fly' ? 2.5 : 0) : -99, z: lm[1] + +z, yaw: +y, speed: 0, act: (act ?? 'stand') as never, S: 1, t: Math.random() * 9, on: true }) } }
if (Q.has('bare')) { v.guide.target = null; v.guide.n = 0; v.props.length = 0 }
const step = (dt: number) => { for (const a of actors) a.el.update(dt); v.fx.length = 0; if (Q.has('dust') && Math.random() < 0.05) v.fx.push({ k: q('dust', 'dust') as never, x: lm[0] + 1, y: gy + 0.3, z: lm[1] + 2, p: 0.8, dx: 1, dy: 2, dz: 1 }); sc.update(v, dt) }
void me; if (Q.has('perf')) await sc.warm(); for (let i = 0; i < +q('t', '1.5') * 30; i++) step(1 / 30); await new Promise((r) => setTimeout(r, 700)); step(1 / 30); sc.render(); sc.render(); console.info('stats ' + JSON.stringify(sc.stats())); Object.assign(window, { S: { sc, v, step, actors } }); document.title = 'ready'
