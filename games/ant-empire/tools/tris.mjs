// 這一格的三角形花在哪：DIR=dist-test node tools/tris.mjs 名稱=程式 …（檔位 mid；影子是隔格更新，所以平均＝主畫面＋影子的一半）
import { lab } from './lab.mjs'
const L = await lab({ dpr: 1.6, dir: process.env.DIR ?? 'dist-test' }), { pg } = L; await L.boot(); await pg.evaluate(() => { __later.hurry(true); G.manual(true); P.mute(true); g.setQuality('mid'); g.save.workers = 18; g.save.soldiers = 3; g.colony.reset(18, 3) })
for (const s of process.argv.slice(2)) {
  const i = s.indexOf('='), r = await pg.evaluate(`(async()=>{ const r = await (async()=>{ ${s.slice(i + 1)} })(); P.mute(false); const E = g.engine, R = E.r, m = new Map(), tot = []; const f = R.renderBufferDirect.bind(R); let sh = false; const sm = R.shadowMap.render; R.shadowMap.render = function (...a) { sh = true; sm.apply(this, a); sh = false }
    R.renderBufferDirect = (cam, sc, geo, mat, o, gr) => { const b = R.info.render.triangles; f(cam, sc, geo, mat, o, gr); const n = R.info.render.triangles - b, k = (sh ? '影 ' : '') + (o.name || o.parent?.name || o.type); const e = m.get(k) ?? [0, 0]; e[0] += n; e[1]++; m.set(k, e) }
    for (let k = 0; k < 4; k++) { P.frame(); tot.push([R.info.render.triangles, R.info.render.calls]) } R.renderBufferDirect = f; R.shadowMap.render = sm; P.mute(true); return [r, tot, [...m].map(([k, v]) => [k, Math.round(v[0] / 4), v[1] / 4]).sort((a, b) => b[1] - a[1]).slice(0, 22)] })()`)
  console.log('■', s.slice(0, i), JSON.stringify(r[0]), '每格平均', Math.round(r[1].reduce((a, b) => a + b[0], 0) / r[1].length), JSON.stringify(r[1])); for (const x of r[2]) console.log(String(x[1]).padStart(8), String(x[2]).padStart(5), x[0])
}
if (L.errs.length) console.log('錯誤', [...new Set(L.errs)].slice(0, 5)); await L.close(); process.exit(0)
