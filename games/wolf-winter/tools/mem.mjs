// 記憶體體檢：node tools/mem.mjs [dist]
//  1 貼圖／緩衝實際開了多少（在 WebGL 呼叫上掛勾算，含陰影圖與畫布以外的渲染目標）
//  2 遊玩 20 秒，程式每秒配置多少記憶體、誰配最多（取樣）
//  3 連換十關回到同一個地方，貼圖、幾何、著色器、記憶體有沒有越積越多
import { lab } from './lib.mjs'
if (process.argv[2]) process.env.DIST = process.argv[2]
const L = await lab(), HOOK = () => {
  const P = WebGL2RenderingContext.prototype, B = new Map(), T = (window.__tex = { live: new Map(), n: 0, made: 0 }); const bpp = { 0x8058: 4, 0x8c43: 4, 0x8051: 3, 0x822b: 2, 0x8229: 1, 0x822e: 4, 0x8814: 16, 0x881a: 8, 0x81a5: 2, 0x81a6: 4, 0x8cac: 4, 0x8056: 2, 0x8d62: 2, 0x8057: 2, 0x822d: 2, 0x822f: 4, 0x8cad: 8, 0x88f0: 4 }
  const cur = (gl) => gl.getParameter(gl.TEXTURE_BINDING_2D), put = (gl, w, h, b, lv, mip) => { const t = cur(gl); if (!t) return; const r = T.live.get(t) || { b: {}, w, h }; r.b[lv] = Math.round(w * h * b * (mip ? 4 / 3 : 1)); T.live.set(t, r) }
  const w = (n, f) => { const o = P[n]; P[n] = function (...a) { const r = o.apply(this, a); f(this, a, r); return r } }
  w('createTexture', () => { T.made++; (T.who ||= []).push(Math.round(performance.now()) + ' ' + (window.__game?.g?.state || "") + ' ' + new Error().stack.split('\n').slice(3, 12).map((s) => (s.match(/at (\S+)/) || [])[1]).join('<')) }); w('deleteTexture', (gl, [t]) => T.live.delete(t)); w('texStorage2D', (gl, [t, lv, f, W, H]) => { if (t === gl.TEXTURE_2D) put(gl, W, H, f >= 0x8e8c && f <= 0x8e8f || f >= 0x93b0 && f <= 0x93dd || f === 0x9278 || f === 0x9279 || f === 0x83f3 || f === 0x8c4f ? 1 : f === 0x9274 || f === 0x83f0 || f === 0x8c4c ? .5 : bpp[f] || 4, 0, lv > 1) })
  w('texImage2D', (gl, a) => { if (a[0] === gl.TEXTURE_2D && a.length > 6) put(gl, a[3], a[4], bpp[a[2]] || 4, a[1], false) })
  window.__texMB = () => { let s = 0; const l = []; for (const r of T.live.values()) { const b = Object.values(r.b).reduce((a, b) => a + b, 0); s += b; l.push([`${r.w}x${r.h}`, +(b / 1048576).toFixed(2)]) } return { MB: +(s / 1048576).toFixed(1), n: T.live.size, made: T.made, top: l.sort((a, b) => b[1] - a[1]).slice(0, 14).map((q) => q.join(' ')).join('、') } }
}
const pg = await L.open({ dpr: 2.625, tier: 'mid', hook: HOOK })
await pg.evaluate('__game.g.begin(0,0,false)'); await pg.waitForTimeout(9000); await pg.evaluate('__game.g.cineSkip=true;__game.bot()'); await pg.waitForTimeout(4000)
console.log('貼圖', JSON.stringify(await pg.evaluate('__texMB()'))); const m0 = await pg.evaluate('__tex.made')
const c = await pg.context().newCDPSession(pg), sec = 20; await c.send('HeapProfiler.enable')
const sample = async (label) => {
  await c.send('HeapProfiler.startSampling', { samplingInterval: 2048, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true }); await pg.waitForTimeout(sec * 1000); const { profile } = await c.send('HeapProfiler.stopSampling'), by = new Map(), w = new Map(); let all = 0
  const go = (n, p) => { const f = n.callFrame, own = f.url ? `${f.functionName || '(無名)'}@${f.url.split('/').pop().replace(/-[\w-]{8}\.js$/, '')}:${f.lineNumber + 1}` : p; all += n.selfSize; if (n.selfSize) { const k = f.url ? own : `${f.functionName} ← ${p}`; w.set(k, (w.get(k) || 0) + n.selfSize) } n.children.forEach((q) => go(q, own)) }; go(profile.head, '')
  console.log(`${label}：程式每秒配置 ${(all / sec / 1024).toFixed(0)} KB`); console.log([...w].sort((a, b) => b[1] - a[1]).slice(0, process.env.WHO ? 46 : 12).map(([k, v]) => `${(v / sec / 1024).toFixed(1).padStart(7)} KB/s  ${k}`).join('\n'))
}
await sample('剛開始玩'); if (process.env.LATE) { await pg.waitForTimeout(+process.env.LATE * 1000); await sample(`又玩了 ${process.env.LATE} 秒`) }
console.log('這段遊玩新開的貼圖', await pg.evaluate('__tex.made') - m0, await pg.evaluate((m) => __tex.who.slice(m), m0))
if (!process.env.QUICK) { const st = () => pg.evaluate('(()=>{const s=__game.stats(),t=__texMB();return {貼圖:s.textures,幾何:s.geos,著色器:s.programs,貼圖MB:t.MB,活貼圖:t.n}})()'); await pg.evaluate('(async()=>{const G=__game;G.g.onDebug=null;G.g.input.fake=false;G.S.den=true;G.S.m=4;await G.g.enterDen()})()'); await pg.waitForTimeout(2500); await c.send('HeapProfiler.collectGarbage'); const heap = async () => { await c.send('HeapProfiler.collectGarbage'); return +((await c.send('Runtime.getHeapUsage')).usedSize / 1048576).toFixed(1) }
  console.log('巢穴 第 0 次', JSON.stringify(await st()), await heap(), 'MB'); for (let i = 1; i <= 10; i++) { await pg.evaluate((i) => { const G = __game; return i % 5 < 4 ? G.trip(['hare', 'elk', 'musk', 'gorge', 'patrol'][i % 5], i) : G.g.begin(i % 4, 0) }, i); await pg.waitForTimeout(2600); await pg.evaluate('__game.g.enterDen()'); await pg.waitForTimeout(1800); if (i % 2 === 0 || i === 1) console.log(`巢穴 第 ${i} 次`, JSON.stringify(await st()), await heap(), 'MB') } }
await L.done()
