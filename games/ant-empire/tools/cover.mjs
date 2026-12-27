// 封面候選：沒有介面的 1280×720。DIR=dist-test node tools/cover.mjs → artifacts/tmp/cv_*.jpg，挑一張放到 tutorial/cover.jpg
import { lab, sleep } from './lab.mjs'; import { SETUP } from './scenes.mjs'
const L = await lab({ dpr: 1, phone: false, dir: process.env.DIR ?? 'dist-test' }), { pg } = L; await pg.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1.5 }); await L.boot(); await pg.evaluate(SETUP); await pg.evaluate(() => { g.setQuality('high'); document.getElementById('ui').style.opacity = 0; __later.hurry(true)
  /** 鏡頭：以主角為中心，前 f、右 r、上 u 公分，看向再前 a、上 b；fov */
  window.CAM = (f, r, u, a, b, fov, ap = 1, who = g.player.b) => { const E = g.engine, B = who, c = B.c, F = B.f, R = { x: F.z, z: -F.x }, C = E.cam, x = c.x + F.x * f + R.x * r, z = c.z + F.z * f + R.z * r; C.up.set(0, 1, 0); C.position.set(x, c.y + u, z); C.fov = fov; C.lookAt(c.x + F.x * a, c.y + b, c.z + F.z * a); C.updateProjectionMatrix(); C.updateMatrixWorld(); E.post.focus = Math.hypot(f, r, u); E.post.aperture = ap; E.render() } })
const list = [
  ['haul', "await window.SC.haul(); for(let i=0;i<30;i++)P.frame(); return 1", 'CAM(30,17,6,-6,1.5,38)'],
  ['haul3', 'return 1', 'CAM(-34,22,9,30,3,44,.5)'],
  ['haul4', 'return 1', 'CAM(-15,11,3.2,12,6,48,.5)'],
  ['haul5', 'return 1', 'CAM(-9,-15,2.6,12,6,50,.45)'],
  ['haul6', 'return 1', 'CAM(-20,4,5,20,7,46,.5)'],
  ['haul2', "for(let i=0;i<20;i++)P.frame(); return 1", 'CAM(20,-20,3,-10,3,44)'],
  ['spider', "await window.SC.spider(); return 1", 'CAM(-26,12,5,30,7,42,.6)'],
  ['spider2', 'return 1', 'CAM(-15,9,3.4,40,9,50,.45)'],
  ['petal', "await G.play(2,0); return P.until(P.b1,()=>g.player.grip&&g.food.count(g.player.grip)>=5)", 'CAM(26,16,7,-10,1,42)'],
  ['petal2', 'return 1', 'CAM(-24,3,10,20,1,48,.4)'],
  ['petal3', 'return 1', 'CAM(6,-34,3.4,8,4,40,.4)'],
  ['fly', "await G.play(2,3); return P.until(P.b4,()=>g.pot.flight.got>=3)", 'CAM(20,-14,2,-20,1,46,.6)'],
]
for (const [n, js, cam] of list) { const r = await pg.evaluate(`(async()=>{ const r = await (async()=>{ ${js} })(); P.mute(false); ${cam}; return r })()`).catch((e) => String(e).slice(0, 300)); await sleep(200); await pg.screenshot({ path: `artifacts/tmp/cv_${n}.jpg`, type: 'jpeg', quality: 90 }); await pg.evaluate(() => P.mute(true)); console.log(n, r) }
if (L.errs.length) console.log('錯誤', [...new Set(L.errs)].slice(0, 5)); await L.close(); process.exit(0)
