// Codex 第五輪：會卡關、會吃掉存檔的那幾條
import test from 'node:test'; import assert from 'node:assert/strict'
import * as S from '../src/game/save.ts'; import { oldKind } from '../src/daily.ts'; import { Coach, GIVE, hold, RETRY, tap, type Demo } from '../src/game/coach.ts'; import { Hud, spread, type Pin } from '../src/game/hud.ts'; import type { Input } from '../src/game/input.ts'
// @ts-expect-error 沒有型別的工具檔
import { play } from '../tools/hand.mjs'
const { mk } = await import('../tools/sim.mjs' as string) as { mk: (o?: object) => { save: S.Save; vm: object; input: object; stub: () => never; pl: never; TIERS: import('../src/quality.ts').Tier[] } }
const { MISSIONS } = await import('../src/missions.ts'), { World } = await import('../src/game/world.ts'), { Run } = await import('../src/game/run.ts')
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const open = (id: string, h: object = {}): { R: any; input: any; save: S.Save } => { const { save, vm, input, stub, pl, TIERS } = mk(), m = MISSIONS.find((q) => q.id === id)!, w = new World(m, pl, TIERS[0], undefined); return { R: new Run(m, w, { hud: stub(), audio: stub(), input, save, vm, end: () => {}, ...h } as never), input, save } }
type Pad = Input & { mx: number; my: number; looked: number; turned: number; aimed: number; spraying: boolean; spray: boolean; hold: boolean }
const pad = () => ({ mx: 0, my: 0, looked: 0, turned: 0, aimed: 0, dropped: 0, spraying: false, spray: false, hold: false, homeAt: () => [140, 300] }) as unknown as Pad
const run = (c: Coach, i: Pad, L: () => (Demo | false)[], s: number, f?: (t: number) => void) => { for (let t = 0; t < s; t += 0.05) { f?.(t); c.watch(0.05, i); c.teach(0.05, L()) } }
const box = (f: (b: Map<string, string>) => void) => { const b = new Map<string, string>(), g = globalThis as never as { localStorage?: object }; g.localStorage = { getItem: (k: string) => b.get(k) ?? null, setItem: (k: string, v: string) => void b.set(k, v), removeItem: (k: string) => void b.delete(k) }; try { f(b) } finally { delete g.localStorage } }

// ── 第 1、13 條：存檔 ──
test('舊頁把主檔還原成原值後，尚未收到通知的另一頁存檔也保住備份', () => box((b) => {
  const s = S.fresh(); s.pts = 6; S.store(s)
  const stale = S.load(), raw = b.get(S.KEY)!
  s.up.tow = 1; s.pts -= 2; s.seen.c_mv = 1; S.store(s)
  b.set(S.KEY, raw); stale.set.sfx = 0.3; S.store(stale)
  const z = S.load(); assert.equal(z.up.tow, 1); assert.equal(z.pts, 4); assert.equal(z.seen.c_mv, 1); assert.equal(z.set.sfx, 0.3)
}))
test('切換場景清除標記時，不快取上一關按鈕位置', () => {
  const hud = Object.create(Hud.prototype)
  hud.pinE = []; hud.boxes = () => assert.fail('還沒切換按鈕')
  hud.pins([])
})
test('隧道零星先給足氧氣，拿星後恢復原本容量', () => {
  const air = (stars: number) => play(MISSIONS[7], 'idle', { max: 1, over: { save: { best: { tunnel: { stars, time: 100, saved: 3 } } } } }).G.gear.air
  assert.equal(air(0), 600); assert.equal(air(1), 300)
})
test('緊急提示也先顯示按鈕，下一段才讓手指上去', () => {
  const events: string[] = [], c = new Coach({}, { show(d) { if (d) events.push('hand') } })
  c.reveal = () => events.push('button')
  const step = () => c.teach(0.05, [tap('fg', '.fogb')], true)
  step(); assert.deepEqual(events, ['button'])
  for (let i = 0; i < 6; i++) step()
  assert.ok(events.includes('hand'))
})
test('更新前就開著的舊分頁整份寫回來：買過的絞盤、星星、學過的都還在', () => box((b) => {
  const s = S.fresh(); s.xp = 300; s.pts = 6; s.best.park = { stars: 3, time: 100, saved: 2 }; s.seen.c_mv = 1; S.store(s); s.up.tow = 2; s.pts -= 5; S.store(s)
  /* 舊版不認得 tow，也沒有新的那份備份 */ const old = JSON.parse(b.get(S.KEY)!); delete old.up.tow; delete old.best.park; old.pts = 6; old.xp = 320; b.set(S.KEY, JSON.stringify(old))
  const z = S.load(); assert.equal(z.up.tow, 2); assert.equal(z.best.park.stars, 3); assert.equal(z.seen.c_mv, 1); assert.equal(z.xp, 320); assert.equal(z.pts, 1, '補回等級就把那幾點扣掉，不會多出來') }))
test('兩個新分頁：A 剛買、B 還沒收到通知就存，A 買的不會不見，點數不會重複', () => box(() => {
  const s = S.fresh(); s.pts = 9; s.xp = 50; S.store(s); const a = S.load(), b = S.load(); a.up.air = 1; a.pts -= S.cost(0); S.store(a); b.set.sfx = 0.2; b.best.kitchen = { stars: 1, time: 90, saved: 1 }; S.store(b); const z = S.load(); assert.equal(z.up.air, 1); assert.equal(z.pts, 9 - S.cost(0)); assert.equal(z.best.kitchen.stars, 1); assert.equal(z.set.sfx, 0.2); assert.equal(b.up.air, 1, '手上這份也跟著補上') }))
test('主存檔壞掉：從另一份接回來', () => box((b) => { const s = S.fresh(); s.xp = 88; S.store(s); b.set(S.KEY, '{壞掉'); assert.equal(S.load().xp, 88) }))
test('同一天、兩版不同題：不混在一起，留星多的那一份；沒記的照當時那一版補', () => {
  const a = S.fresh(), b = S.fresh(); a.days['2026-12-27'] = { stars: 3, time: 50, saved: 1, kind: 'park' }; b.days['2026-12-27'] = { stars: 1, time: 20, saved: 4, kind: 'tower' }; for (const m of [S.merge(a, b), S.merge(b, a)]) assert.deepEqual(m.days['2026-12-27'], a.days['2026-12-27'])
  assert.equal(S.migrate({ v: 2, days: { '2026-12-26': { stars: 2, time: 9, saved: 1 }, '2026-12-25': null } }).days['2026-12-26'].kind, oldKind('2026-12-26')); assert.equal(S.migrate({ v: 2, days: { '2026-12-25': null } }).days['2026-12-25'], undefined) })

// ── 第 12 條與「每一步都要有出口」 ──
test('按「？」重看：存檔裡學過的一條都沒少，換一場就照舊', () => { const seen: Record<string, number> = { c_go: 1, c_mv: 1, c_lk: 1, c_sp: 1, c_a_winch: 1, c_su: 1 }, keep = { ...seen }, c = new Coach(seen); c.again(); assert.deepEqual(seen, keep); assert.ok(!c.knows('mv') && !c.knows('a_winch') && c.knows('go')); c.scene(); assert.deepEqual(seen, keep); assert.ok(c.knows('mv') && c.knows('a_winch')) })
test('連錯兩次重教：也不動存檔', () => { const seen: Record<string, number> = { c_mv: 1, c_lk: 1, c_a_door: 1 }, c = new Coach(seen); c.oops('a_door'); assert.ok(c.knows('a_door')); c.oops('a_door'); assert.ok(!c.knows('a_door')); assert.equal(seen.c_a_door, 1) })
test('停住二十秒：手從頭再比一次；完全沒試過就不放行', () => { const c = new Coach({}), i = pad(); let gone = 0, on = false; run(c, i, () => [c.push(0, -1, i)], RETRY + 3, (t) => { if (on && !c.cur && t > 2) gone++; on = !!c.cur }); assert.equal(gone, 1); run(c, i, () => [c.push(0, -1, i)], 120); assert.ok(!c.knows('mv')) })
test('試了很久都不對：這一場先放他過，不寫進存檔，下一場再教', () => { const seen: Record<string, number> = { c_mv: 1, c_lk: 1 }, c = new Coach(seen), i = pad(); /* 一直輕點水柱，從沒按住 */ run(c, i, () => [hold('sp', '.spray')], 60, (t) => { i.spray = i.spraying = t % 1 < 0.6 && t % 1 > 0.05 }); assert.ok(c.knows('sp'), '放行'); assert.equal(seen.c_sp, undefined, '沒記成學會'); c.scene(); assert.ok(!c.knows('sp')); assert.ok(GIVE < RETRY) })
test('叫他鬆手、退開的那種示範不會被放行', () => { const seen: Record<string, number> = { c_mv: 1, c_lk: 1 }, c = new Coach(seen), i = pad(); i.hold = true; for (let t = 0; t < 90; t += 0.05) { c.watch(0.05, i); c.teach(0.05, [{ id: 'up', kind: 'lift', at: '.a1' }], true) } assert.equal(c.cur?.id, 'up'); assert.ok(!c.knows('up')) })

// ── 第 11、9 條：推到一半的不帶到下一場、下一種操作 ──
test('走路推半秒，換場或上車後再推一下，不會變成學會', () => { const c = new Coach({}), i = pad(); const L = () => [c.push(0, -1, i)]; run(c, i, L, 0.5); i.my = -1; run(c, i, L, 0.6); c.scene(); run(c, i, L, 0.5); assert.ok(!c.knows('mv')); c.scene(); for (let t = 0; t < 0.5; t += 0.05) c.watch(0.05, i, 'mv'); for (let t = 0; t < 0.5; t += 0.05) c.watch(0.05, i, 'mvt'); assert.ok(!c.knows('mv') && !c.knows('mvt')) })
test('開車時左右推不算學會轉頭；抱著人按水柱不算學會噴', () => { const c = new Coach({}), i = pad(); for (let t = 0; t < 3; t += 0.05) { i.turned += 9; i.looked += 9; c.watch(0.05, i, 'st') } assert.ok(!c.knows('lk')); i.spray = i.spraying = true; for (let t = 0; t < 3; t += 0.05) c.watch(0.05, i, 'mv', false); assert.ok(!c.knows('sp')); for (let t = 0; t < 1; t += 0.05) c.watch(0.05, i, 'mv', true); assert.ok(c.knows('sp')) })
test('往下瞄：照示範拖完就算會', () => { for (const p of [-0.9, -0.5, -0.25, 0.25, 0.7]) { const c = new Coach({ c_mv: 1, c_lk: 1, c_sp: 1 }), i = pad(); let d: Demo | null = null; const L = () => [(d = c.aim(0, p, i))]; run(c, i, L, 0.6); const v = d!.v!, l = Math.hypot(...v); i.spray = i.spraying = true; for (let k = 0; k < 14; k++) { i.looked += l / 14; i.aimed += l / 14; c.watch(0.05, i); c.teach(0.05, L()) } c.wet(true, true, 0.05); assert.ok(c.knows('sa'), '俯仰 ' + p + ' 拖 ' + v) } })

// ── 第 3 條：示範指著的鈕還藏著，要先叫出來 ──
test('示範蹲低、切水霧、開熱像：指到哪顆就叫哪顆出來', () => { const got: string[] = []; for (const [id, at, k] of [['cr', '.crb', 'cr'], ['fg', '.fogb', 'fog'], ['ti', '.ticb', 'tic']]) { const c = new Coach({ c_mv: 1, c_lk: 1 }), i = pad(); c.reveal = (q) => got.push(q); run(c, i, () => [tap(id, at)], 0.6); assert.ok(got.includes(k), k) } })

// ── 第 2、7 條：標記要站得到、點得到 ──
test('停車場鉤子：站到標記下面就有「拿鉤子」', () => { for (const id of ['park', 'tunnel']) { const { R } = open(id), o = R.op, t = o.tow; o.fanOn = 1; for (const v of R.vics) v.state = 'safe'; t.st = 'idle'; const L: { icon: string; wx: number; wz: number }[] = []; o.pins(L, R.w.cam); const p = L.find((q) => q.icon === 'hook'); assert.ok(p, id + ' 有鉤子標記'); R.p.x = p.wx; R.p.z = p.wz; assert.ok([...o.late(), ...(o.acts?.() ?? [])].some((a: { id: string }) => /hook/.test(a.id)), id + ' 站在標記下面拿得到：' + JSON.stringify([o.late().map((a: { id: string }) => a.id), p])) } })
test('標記不會壓在按鈕底下（各種畫面大小、標記多的時候）', () => { let bad = 0, n = 0; for (const [W, H] of [[568, 320], [667, 375], [844, 390], [932, 430], [1280, 800]]) { const B = [[W - 110, H - 120, W - 18, H - 28], [W - 188, H - 94, W - 124, H - 30], [W - 264, H - 94, W - 200, H - 30], [W - 172, H - 170, W - 112, H - 110], [W - 62, 10, W - 14, 58], [W - 144, H - 254, W - 18, H - 202]] as [number, number, number, number][]; for (let k = 0; k < 200; k++) { const L = Array.from({ length: 1 + (k % 6) }, (_, i) => ({ x: 30 + ((k * 97 + i * 131) % (W - 60)), y: 34 + ((k * 61 + i * 47) % (H - 68)) })) as never as Pin[]; spread(L, W, H, B); for (const p of L) { n++; if (B.some((b) => p.x > b[0] && p.x < b[2] && p.y > b[1] && p.y < b[3])) bad++ } } } assert.equal(bad, 0, bad + '/' + n) })

// ── 第 6 條：示範多快，照著做就要成 ──
test('民宿：照示範的速度滑、慢一半滑，拋水管和拉繩都成；慢慢看風景不算', () => { const T = (ms: number, px: number) => { const { R, input: I } = open('inn'), o = R.op; I.dropped = 0; o.p.at = 'bank'; o.p.dipped = false; o.p.on = false; o.fly = -1; let hit = 0; o.toss = () => { hit++; o.fly = 0 }; o.d = () => 1; const n = Math.round(ms / (1000 / 60)); for (let i = 0; i < n; i++) { I.dropped += px / n; R.update(1 / 60) } return hit }; assert.equal(T(670, -120), 1); assert.equal(T(1340, -120), 1); assert.equal(T(3000, -120), 0); assert.equal(T(670, 120), 0, '方向反了不算') })

// ── 第 14 條：最後一位隊友的水線 ──
test('隧道：四位隊友同時停下來，每條水線最後都接到人身上', () => { const { R } = open('tunnel'), o = R.op; for (let i = 0; i < 60; i++) R.update(1 / 60); for (const q of o.sq) q.path = [[q.x + 5, q.z]]; for (let i = 0; i < 60 * 9; i++) R.update(1 / 60); for (const q of o.sq) assert.ok(!q.line.late, '線還差一段') })

// ── 第 5 條：倉庫撤離 ──
test('倉庫：手要自己出來、照著做，倒數內出得去', () => { const K = Object.fromEntries(['mv', 'lk', 'sp', 'sa', 'pt', 'a_hand', 'a_door'].map((q) => ['c_' + q, 1])); for (const how of ['follow', 'slow']) { const r = play(MISSIONS[2], how, { max: 700, help: true, honest: true, seen: { ...K } }); assert.ok(r.ok, how + ' ' + r.why + ' ' + r.t); assert.equal(r.blind.length, 0) } })

// ── 第 10 條：鉤子彈掉再勾回去，不算學會一放一按 ──
test('拉車：繃緊時彈掉、走開，都不算做對；真的鬆手兩次才算', () => { const seen: Record<string, number> = { c_mv: 1, c_lk: 1 }, coach = new Coach(seen), { R, input } = open('park', { coach }), o = R.op, t = o.tow; o.fanOn = 1; for (const v of R.vics) v.state = 'safe'; const [x, z] = t.o.reel, step = t.w.step; t.w.step = () => ''; t.st = 'on'; t.w.on = true; input.homeAt = () => [140, 300]; const go = (ten: number, h: boolean, away = false) => { t.w.ten = ten; input.released = input.hold && !h; input.hold = h; R.p.x = x + (away ? 9 : 0); R.p.z = z; for (let i = 0; i < 6; i++) { t.w.ten = ten; R.update(1 / 60) } }
  go(0.9, true); assert.ok(R.pulled1, '繃緊了還按著'); go(0.9, true, true); go(0.2, false); assert.equal(R.winch, 0, '走開不算'); go(0.9, true); go(0.2, false); assert.equal(R.winch, 1); assert.equal(seen.c_a_winch, undefined); go(0.9, true); go(0.2, false); assert.equal(seen.c_a_winch, 1); t.w.step = step })

// ── 第 4 條：按住「重來」到一半被外面叫停 ──
test('長按鈕：好好按滿才觸發；按到一半被叫停、移開，都不觸發，手指還按著也一樣', async () => { const g = globalThis as never as { window?: object }, had = g.window; g.window ??= globalThis; const { holdPress } = await import('../src/game/hud.ts'), sl = (t: number) => new Promise((r) => setTimeout(r, t)); try {
  const go = async (mid?: (b: EventTarget) => void) => { let n = 0; const b = Object.assign(new EventTarget(), { classList: { add() {}, remove() {} }, isConnected: true, offsetWidth: 0 }); holdPress(b as never, () => n++); const ev = (k: string, o = {}) => b.dispatchEvent(Object.assign(new Event(k), { pointerId: 1, clientX: 10, clientY: 10, ...o })); ev('pointerdown'); await sl(250); mid?.(b); await sl(900); ev('pointerup'); return n }
  assert.equal(await go(), 1); assert.equal(await go((b) => b.dispatchEvent(new Event('cancelhold'))), 0); assert.equal(await go((b) => b.dispatchEvent(Object.assign(new Event('pointermove'), { pointerId: 1, clientX: 90, clientY: 10 }))), 0) } finally { if (!had) delete g.window } })
