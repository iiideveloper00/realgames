// 產生錄影腳本：node tutorial/make_record.mjs → tutorial/record.json（改版後改這裡再重錄）
// 錄影：python -X utf8 E:/1000_claude/realgames/_shared/heavy.py -- node E:/1000_claude/realgames/_shared/review/tools/probe.mjs ant-empire E:/1000_claude/realgames/ant-empire/dist ant-empire/tutorial/out play:ant-empire/tutorial/record.json
import fs from 'node:fs'
const W = 960, H = 444, BITE = [W - 65, H - 77], PHERO = [W - 158, H - 64], PAUSE = [W - 45, 36], STICK = [160, 318]
const js = (s) => ['js', `(async()=>{${s}})()`], until = (f, ms = 15000) => ['js', `T.until(()=>${f},${ms})`], cap = (s, top) => ['cap', s, ...(top ? ['top'] : [])], wait = (ms) => ['wait', ms]
const tap = (p, ms = 130, shot) => [['down', 2, ...p], wait(ms), ...(shot ? [['shot', shot]] : []), ['up', 2]]
const push = (dx = 0, dy = -46) => [['down', 1, ...STICK], ...[0.35, 0.7, 1].flatMap((k) => [['move', 1, STICK[0] + dx * k, STICK[1] + dy * k], wait(30)])], let1 = ['up', 1]
const ready = until("T.g.mode==='play'&&T.g.engine.post.fade<0.05", 25000)
const setup = `Element.prototype.requestFullscreen=()=>Promise.resolve();/* 進全螢幕會讓錄影畫面被裁掉 */const G=window.__game,g=G.g;window.T={G,g,h:0,until:(f,ms)=>new Promise(r=>{const t=performance.now(),h=setInterval(()=>{let v=0;try{v=f()}catch(e){}if(v||performance.now()-t>ms){clearInterval(h);r(v?'ok '+Math.round(performance.now()-t):'逾時')}},16)}),
road:(P,s)=>{const q=g.player.b.c;let n=0,b=1e9;P.forEach((p,i)=>{const d=Math.hypot(p[0]-q.x,p[1]-q.z);if(d<b){b=d;n=i}});const p=P[Math.max(0,Math.min(P.length-1,n+3*s))];return{x:p[0],z:p[1]}},
near:(o,r)=>!!o&&Math.hypot(o.x-g.player.b.c.x,o.z-g.player.b.c.z)<r,
aim:(f,k=0.06)=>{clearInterval(T.h);if(f)T.h=setInterval(()=>{const t=f(),p=g.player,F=p.camF;if(!t||g.mode!=='play'||p.b.fly)return;const o=t;const d=Math.atan2(o.x-p.b.c.x,o.z-p.b.c.z)-Math.atan2(F.x,F.z),a=Math.atan2(Math.sin(d),Math.cos(d))*k,c=Math.cos(a),s=Math.sin(a),x=F.x*c+F.z*s,z=F.z*c-F.x*s;F.x=x;F.z=z},16)}};return 'ok'`
/* 搬運路線（node tools/sim.mjs 的 G.route 算出來的）：照著走就不會爬上樹枝和落葉 */
const SEED = '[[52,-74],[49,-68],[48,-61],[48,-54],[44,-48],[39,-43],[34,-38],[29,-33],[24,-28],[19,-23],[14,-18],[9,-14],[5,-9]]', LEG = '[[168,112],[161,113],[154,113],[153,119],[147,124],[142,129],[137,134],[132,139],[127,144],[121,143],[114,144],[107,143],[100,143],[93,143],[86,143],[79,143],[72,143],[65,143],[58,143],[51,143],[44,143],[38,138],[31,138],[24,138],[17,138],[10,138],[5,134],[-1,129],[-2,123],[-2,116],[-2,109],[-2,102],[-2,95],[-2,88],[-2,81],[-2,74],[-2,67],[-2,60],[-2,53],[-2,46],[-2,39],[-2,32],[-2,25],[-2,18],[-2,11],[0,0]]', way = (pts, home) => `T.aim(()=>T.road(${pts},${home ? 1 : -1}),0.09)`, goal = '{x:52,z:-74}'
const d = [
  js(setup),
  // 一、開始
  ['rec'], cap('按一下就開始', 1), wait(1500), ['down', 1, 149, H - 52], wait(200), ['shot', '01'], wait(120), let1, wait(350), cap(''), wait(500), ['rec', 0], ready, wait(300),
  // 二、走路
  js(way(SEED) + ";return 'ok'"), ['rec'], wait(500), cap('左手推搖桿走路', 1), wait(500), ...push(), wait(1100), ['shot', '02'], wait(1500), ['rec', 0], until(`T.near(${goal},40)`, 9000), ['rec'], until(`T.near(${goal},15)`, 4000), let1, wait(500), cap(''),
  // 三、咬與送回巢
  cap('按大按鈕，咬起來', 1), wait(900), ...tap(BITE, 200, '03'), until('T.g.player.carry', 4000), wait(900), cap('再按一下，送回巢', 1), wait(700), ...tap(BITE, 200), wait(1900), ['rec', 0], ...push(), js(way(SEED, 1) + ";return 'ok'"), until('T.near({x:0,z:0},30)', 9000), let1, ['rec'], ...tap(BITE, 200), until('!T.g.player.carry', 6000), wait(1500), cap(''), wait(200), ['rec', 0],
  // 四、畫路，找同伴一起扛
  js("T.aim(null);await T.G.play(0,1);return 'ok'"), ready, wait(300), js(way(LEG) + ";return 'ok'"), ...push(), until("T.near(T.g.food.byTag('leg')?.c,46)", 20000), ['rec'], cap('太大了，一隻搬不動', 1), until("T.g.step>0||T.near(T.g.food.byTag('leg')?.c,22)", 8000), let1, wait(900),
  cap('按住這裡，畫路回巢', 1), wait(300), js(way(LEG, 1) + ";return 'ok'"), ['down', 2, ...PHERO], wait(900), ...push(), wait(1900), ['shot', '04'], wait(1200), ['rec', 0], until('T.near({x:0,z:0},50)', 16000), ['rec'], until('T.near({x:0,z:0},14)', 6000), wait(500), ['up', 2], let1, wait(500), cap('同伴會沿著路來幫忙', 1), wait(1700), ['rec', 0],
  js(way(LEG) + ";return 'ok'"), ...push(), until("T.near(T.g.food.byTag('leg')?.c,30)", 20000), let1, until("T.g.food.count(T.g.food.byTag('leg'))>=5", 20000), ['rec'], wait(5200), ['shot', '04b'], cap(''), wait(150), ['rec', 0],
  // 五、大蟲
  js("T.aim(null);await T.G.play(0,3);return 'ok'"), ready, wait(300), js("T.aim(()=>T.g.spider.active&&T.g.spider.st!=='hide'?T.g.spider.c:T.g.food.byTag('berry')?.c,0.08);return 'ok'"), ...push(), until("T.g.spider.active&&!['hide','prowl'].includes(T.g.spider.st)", 26000), let1, ['rec'], cap('大蟲來了！按大按鈕一起上', 1), wait(900), ...tap(BITE), wait(800), ...tap(BITE), wait(700), ...tap(BITE), wait(700), ...tap(BITE, 200, '04c'), wait(700), ...tap(BITE), wait(700), ...tap(BITE), wait(900), ...tap(BITE), wait(1400), cap(''), wait(150), ['rec', 0],
  // 新動作：撫摸蚜蟲（按住、亮了放手）
  js("T.aim(null);await T.G.play(2,1);return 'ok'"), ready, wait(200), js("T.G.tp(236,32,1,0);T.bug=()=>T.g.pot.herd.near(T.g.player.b.c,200,(x)=>x.milk>=1&&x.pad>=0)?.p;T.aim(T.bug,0.12);return 'ok'"), wait(500), ...push(), until('T.near(T.bug(),6)', 6000), let1, wait(300), ['rec'], cap('按住撫摸，亮了就放手', 1), wait(700),
  ...[0, 1, 2].flatMap((k) => [...(k ? [...push(), until('T.near(T.bug(),6)', 2500), let1, wait(150)] : []), ['down', 2, ...BITE], ...(k === 1 ? [until('T.g.pot.herd.fill>0.7', 2500), ['shot', '05']] : []), until('T.g.pot.herd.fill>0.9', 2500), ['up', 2], wait(700)]), wait(700), cap(''), wait(150), ['rec', 0],
  // 六、休息
  ['rec'], cap('想休息就暫停，自動存檔', 1), wait(700), ...tap(PAUSE, 200), wait(1700), cap(''), wait(100), ['rec', 0],
  // 七、每天的遠征
  js("T.aim(null);const s=T.g.save;s.delivered=30;s.mission=4;s.ch2=3;s.ch3=4;s.chap=0;T.G.ui.hide();T.g.toTitle();s.snap=null;T.g.onTitle?.();return 'ok'"), wait(2200), ['rec'], cap('每天都有新的遠征', 1), wait(1500), js("const r=document.querySelector('.title .card button').getBoundingClientRect();window.__c=[r.x+r.width/2,r.y+r.height/2];return __c"), ['tapcard'], wait(700), ['rec', 0], ready, wait(200), ['rec'], wait(2600), cap(''), wait(1400), ['rec', 0],
]
const CARD = [336, 318], out = d.flatMap((x) => (x[0] === 'tapcard' ? tap(CARD, 220, '06') : [x]))
fs.writeFileSync(new URL('./record.json', import.meta.url), JSON.stringify({ tag: 'tut', rec: 1, w: W, h: H, dpr: 1.3334, max: 290, music: 'E:/1000_claude/realgames/ant-empire/public/audio/explore.mp3', vol: 0.5, crf: 31, do: out }, null, 1))
