// 教學錄影用：第 23 關的橋墩在 960×444 畫面上的位置（比例）。node tools/pts.mjs
import { open, wait } from './lib.mjs'; const g = await open({ w: 960, h: 444, dpr: 1 });
const r = await g.p.evaluate(async () => { const A = __game, G = A.game; G.save.done = 23; await A.goto(23); A.manual(true); A.step(120, 1 / 30); A.step(1, 1 / 30, true); const H = G.harbor, f = x => { const V = G.cam.position.clone(); V.set(x, 3, 20); const p = G.screen(V); return [p.x / innerWidth, p.y / innerHeight]; }; let P = H.answer(); let o; try { o = P.map(x => [x, f(x)]); } catch (e) { o = String(e); } return { P, o, w: innerWidth, h: innerHeight }; });
console.log(JSON.stringify(r)); await g.shot('pts'); await g.close();
