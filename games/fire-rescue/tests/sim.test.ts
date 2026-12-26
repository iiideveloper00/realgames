import test from 'node:test'
import assert from 'node:assert/strict'
import { MISSIONS, M1, M3 } from '../src/missions.ts'
import { Level, C } from '../src/sim/level.ts'
import { FireSim } from '../src/sim/fire.ts'
const run = (s: FireSim, sec: number, f?: (t: number) => void) => { for (let i = 0; i < sec * 10; i++) { s.step(0.1); f?.(i / 10) } }
test('每關都走得通：出生點能到每位受困者與出口（門視為可開）', () => {
  for (const m of MISSIONS) {
    const L = new Level(m.level), s = L.idx(m.level.spawn.x, m.level.spawn.z), seen = new Uint8Array(L.n), q = [s]; seen[s] = 1
    const free = (k: number) => !L.solid[k] && L.obst[k] <= 0.35
    assert.ok(free(s), m.id + ' spawn')
    const wide = (k: number) => free(k) && ((free(k + 1) && free(k + 1 + L.nx) && free(k + L.nx)) || (free(k - 1) && free(k - 1 - L.nx) && free(k - L.nx)))
    while (q.length) { const k = q.pop()!; for (const o of [1, -1, L.nx, -L.nx]) if (!seen[k + o] && wide(k + o)) { seen[k + o] = 1; q.push(k + o) } }
    for (const v of m.level.victims) { let ok = false; const c = L.idx(v.x, v.z); for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (seen[c + i + j * L.nx]) ok = true; assert.ok(ok, `${m.id} ${v.id} 到不了`); assert.ok(!L.solid[c], v.id + ' 在牆裡') }
    for (const d of L.doors) assert.ok((d.a >= 0 || d.b >= 0) && (d.out || (d.a >= 0 && d.b >= 0)), `${m.id} 門 ${d.id} ${d.a} ${d.b}`)
    for (const w of L.wins) assert.ok(w.room >= 0, m.id + ' win')
  }
})
test('開門後不管它：廚房會愈燒愈大、煙層下降，最後閃燃', () => {
  const s = new FireSim(new Level(M1.level)), k = s.L.roomId('kitchen'); let fl = 0; const log: string[] = []
  s.L.doors.find((d) => d.id === 'kit')!.target = 1
  run(s, 330, (t) => { if (s.z[k].flashed && !fl) fl = t; if (t % 30 === 0) { const z = s.z[k], d = s.z[s.L.roomId('dining')]; log.push(`${t}s burn=${s.list.length} Q=${z.Q | 0} T=${z.T | 0} s=${z.s.toFixed(2)} o2=${z.o2.toFixed(2)} roll=${z.roll.toFixed(2)} | dining T=${d.T | 0} s=${d.s.toFixed(2)} n=${d.burning}`) } })
  console.log(log.join('\n'), 'flash@', fl); assert.ok(fl > 60 && fl < 300, 'flashover ' + fl)
})
for (const m of MISSIONS.slice(1)) test('觀察 ' + m.id, () => {
  const s = new FireSim(new Level(m.level)), log: string[] = []; const ev: string[] = []
  run(s, 400, (t) => { for (const e of s.drain()) ev.push(`${t | 0}:${e.t}${e.room !== undefined ? '@' + s.L.rooms[e.room].id : ''}`); if (t % 50 === 0) log.push(`${t}s n=${s.list.length} ` + s.z.map((z, i) => `${s.L.rooms[i].id}:${z.T | 0}/${z.s.toFixed(1)}/${z.o2.toFixed(1)}/${z.burning}`).join(' ')) })
  console.log(log.join('\n') + '\n' + ev.join(' ')); assert.ok(s.list.length > 0)
})
test('水柱能滅火、水霧能降低上層溫度', () => {
  const s = new FireSim(new Level(M1.level)), k = s.L.roomId('kitchen'); run(s, 45); const a = s.totalBurn(), T = s.z[k].T
  for (let i = 0; i < 80; i++) { s.cool(6, 2.4, 3.5, 0.5); s.step(0.1) } assert.ok(s.z[k].T < T * 0.8, `T ${T}→${s.z[k].T}`)
  for (let i = 0; i < 400; i++) { const l = s.list; if (l.length) { const c = l[(i * 7) % l.length]; s.splash((c % s.L.nx + .5) * C, 1, ((c / s.L.nx | 0) + .5) * C, 0.5, true) } s.step(0.1) }
  assert.ok(s.totalBurn() < a * 0.35, `${a}→${s.totalBurn()}`)
})
test('缺氧庫房直接開門會爆燃，先降溫就不會', () => {
  const go = (cool: boolean) => { const s = new FireSim(new Level(M3.level)), d = s.L.doors.find((x) => x.id === 'st')!, r = s.L.roomId('store'); run(s, 90); if (cool) { d.target = 0.25; for (let i = 0; i < 130; i++) { s.cool(24.5, 2.6, 6.5, 0.5); s.step(0.1) } } const risk = s.backdraftRisk(r); d.target = 1; let bd = false; run(s, 5, () => { if (s.drain().some((e) => e.t === 'backdraft')) bd = true }); return [bd, risk] }
  const a = go(false), b = go(true); console.log(a, b); assert.equal(a[0], true); assert.equal(b[0], false)
})
test('出口標記：從每位受困者的位置一扇門一扇門走，一定走得到出口（含 60 天每日任務）', async () => {
  const { daily, shiftDay } = await import('../src/daily.ts'); const all = MISSIONS.filter((m) => !m.tower && !m.crash); for (let i = 0; i < 60; i++) { const m = daily(shiftDay('2026-12-25', i)); if (!m.tower && !m.crash) all.push(m) }
  for (const m of all) {
    const L = new Level(m.level), par = L.rooms.map((_, i) => i), f = (i: number): number => (par[i] === i ? i : f(par[i])); for (const k of L.links) if (k.door < 0 && k.win < 0) par[f(k.a)] = f(k.b)
    const ends = m.level.exits.map((e) => f(L.roomAt(e.x + e.w / 2, e.z + e.d / 2)))
    for (const v of m.level.victims) {
      const w = L.route(v.x, v.z), who = `${m.id} ${m.title} ${v.name}`; let at = f(L.roomAt(v.x, v.z)); assert.ok(w.length > 0 || ends.includes(at), who + ' 沒有路線')
      for (const d of w) { const a = d.a >= 0 ? f(d.a) : -1, b = d.b >= 0 ? f(d.b) : -1; assert.ok(a === at || b === at, `${who} 門 ${d.id} 不在這一區`); at = a === at ? b : a }
      assert.ok(ends.includes(at), who + ' 最後沒到出口')
    }
  }
})
test('找人標記：從起點一扇門一扇門走，一定走得到每位受困者（含 60 天每日任務）', async () => {
  const { daily, shiftDay } = await import('../src/daily.ts'); const all = MISSIONS.filter((m) => !m.tower && !m.crash); for (let i = 0; i < 60; i++) { const m = daily(shiftDay('2026-12-25', i)); if (!m.tower && !m.crash) all.push(m) }
  for (const m of all) {
    const L = new Level(m.level), par = L.rooms.map((_, i) => i), f = (i: number): number => (par[i] === i ? i : f(par[i])); for (const k of L.links) if (k.door < 0 && k.win < 0) par[f(k.a)] = f(k.b)
    for (const v of m.level.victims) {
      let at = f(L.roomAt(m.level.spawn.x, m.level.spawn.z)); const w = L.route(m.level.spawn.x, m.level.spawn.z, undefined, v), end = f(L.roomAt(v.x, v.z)), who = `${m.id} ${m.title} ${v.name}`
      for (const d of w) { const a = d.a >= 0 ? f(d.a) : -1, b = d.b >= 0 ? f(d.b) : -1; assert.ok(a === at || b === at, `${who} 門 ${d.id} 不在這一區`); at = a === at ? b : a }
      assert.equal(at, end, who + ' 標記沒有帶到')
    }
  }
})
