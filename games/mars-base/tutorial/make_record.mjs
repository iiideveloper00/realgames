// 產生 record.json（教學影片的操作腳本）。node tutorial/make_record.mjs
// 教的動作全部是真的手指觸控；__game 只用來跳到下一個場景。座標是 960×444 畫面的比例。
import fs from 'node:fs'
const do_ = [], add = (...a) => do_.push(...a), w = ms => add(['wait', ms]), cap = (s, at = 'top') => add(s ? at ? ['cap', s, at] : ['cap', s] : ['cap', '']), js = s => add(['js', s]), until = (f, ms) => js(`T.until(()=>${f},${ms})`)
// 步驟圖編號：最多 6 張。加了觀星以後，「按開始」併進「走一走」
const B_ = !!process.env.B, N = B_ ? { go: '00', walk: '01', build: '02', air: '03', drive: '04', star: '05', day: '06' } : { go: '01', walk: '02', build: '03', air: '04', drive: '05', star: '', day: '06' }
const J = [.1225, .745], B = [.9325, .852], rec = f => { add(['rec']); f(); w(250); cap(''); w(250); add(['rec', 0]) }
const stick = (dx, dy, n = 6) => { add(['down', 1, ...J]); for (let i = 1; i <= n; i++) { add(['move', 1, J[0] + dx * i / n, J[1] + dy * i / n]); w(24) } }, press = (ms = 160) => { add(['down', 2, ...B]); w(ms); add(['up', 2]) }
const look = (dx, dy, n = 14) => { add(['down', 2, .66, .42]); for (let i = 1; i <= n; i++) { add(['move', 2, .66 + dx * i / n, .42 + dy * i / n]); w(34) } add(['up', 2]) }
js(`(()=>{const G=__game;Element.prototype.requestFullscreen=()=>Promise.resolve();G.g.gov.auto=false;window.T={until:(f,ms)=>new Promise(r=>{const t=performance.now(),h=setInterval(()=>{let v=0;try{v=f()}catch(e){}if(v||performance.now()-t>ms){clearInterval(h);r(v?'ok '+Math.round(performance.now()-t):'逾時')}},30)}),skip:()=>{for(let i=0;i<4;i++){G.g.busy=0;G.g.skip()}return G.g.step.id},walk:(x,z,yaw,pitch)=>{const g=G.g;g.hero.teleport(g.hero.pos.clone().set(x,g.w.terrain.height(x,z),z),yaw);g.yaw=yaw;if(pitch!==undefined)g.pitch=pitch;return 'ok'}};return 'ok'})()`)
// 1 怎麼開始
w(700); rec(() => { cap('按一下，就開始'); w(1900); add(['down', 1, .1286, .864]); w(240); add(['shot', N.go]); w(160); add(['up', 1]); cap(''); w(1500); cap('不想看，按略過', ''); w(1700); add(['down', 1, .945, .808]); w(160); add(['up', 1]); w(250); cap(''); w(900) })
// 2 移動
until(`__game.g.mode==='walk'&&!__game.g.frozen`, 6000); rec(() => { cap('左手推著，往前走', ''); w(700); stick(0, -.115); w(1500); add(['shot', N.walk]); w(1700); cap('右手滑，轉頭看', ''); w(300); look(-.16, .02); w(600); look(.17, -.02); w(900); add(['up', 1]); w(300) })
// 3 最主要的動作：蓋東西
js(`(async()=>{__game.jump('solar');await T.until(()=>__game.g.step.id==='solar'&&!__game.g.frozen,20000);T.skip();return 'ok'})()`); w(900); rec(() => { cap('按亮的按鈕，放下去'); w(1500); add(['down', 2, ...B]); w(130); add(['shot', N.build]); w(120); add(['up', 2]); w(2500); cap('放好了，再接電線'); w(1300) })
// 4 第一個目標：氧氣
js(`(async()=>{__game.jump('valve');await T.until(()=>__game.g.step.id==='valve'&&!__game.g.frozen,20000);T.skip();const g=__game.g,p=g.step.at(g),o=g.view('oxy');const q=o.world(-.9,0,-1.5);T.walk(q.x,q.z,Math.atan2(p.x-q.x,p.z-q.z),.12);return 'ok'})()`); w(900); rec(() => { cap('靠近，按下去修'); w(1300); press(220); until('__game.g.mini', 3000); w(300); cap('看手指：到綠色就放開'); w(2300); add(['shot', N.air]); w(500); add(['down', 2, ...B]); until('!__game.g.mini||__game.g.mini.v>.6', 4000); add(['up', 2]); until('!__game.g.mini', 5000); w(600); cap('氧氣回來了'); w(1500) })
// 5 開車
js(`(async()=>{__game.jump('board');await T.until(()=>__game.g.step.id==='board'&&!__game.g.frozen,20000);T.skip();const g=__game.g,r=g.rover,p=r.root.absolutePosition;T.walk(p.x+2.6,p.z-1.2,-1.4,.14);return 'ok'})()`); w(900); rec(() => { cap('走到車邊，上車'); w(1300); press(200); cap(''); until(`__game.g.mode==='drive'`, 3000); w(900); cap('左手推，開去找冰', ''); stick(0, -.12); w(1700); add(['shot', N.drive]); w(2600); stick(.05, -.10, 3); w(1200); add(['up', 1]) })
// 5b 看星星找路（第三階段 B 的新動作）：B=1 才錄。連線的座標是實際量到的（tests/play/far.mjs 加 PTS=1 會印出來）
const STAR = process.env.B ? JSON.parse(fs.readFileSync('tutorial/star.json', 'utf8')) : null
if (STAR) {
  const drag = (a, b, n = 16, ms = 30) => { add(['down', 1, ...a]); w(90); for (let i = 1; i <= n; i++) { add(['move', 1, +(a[0] + (b[0] - a[0]) * i / n).toFixed(4), +(a[1] + (b[1] - a[1]) * i / n).toFixed(4)]); w(ms) } w(140) }
  js(`(async()=>{__game.jump('stars');await T.until(()=>__game.g.step.id==='stars'&&!__game.g.frozen&&__game.g.trip.on,40000);T.skip();const g=__game.g,q=g.trip.porch();T.walk(q.x,q.z,0,-.05);return 'ok'})()`); w(900)
  rec(() => { cap('晚上迷路，就看星星'); w(1300); press(200); until(`__game.g.mini&&__game.g.mini.ph==='link'`, 5000); w(700); cap('照著手，把星星連起來'); STAR.link.forEach(([a, b], i) => { drag(a, b); if (i === 1) add(['shot', N.star]); add(['up', 1]); w(120) }); until(`__game.g.mini&&__game.g.mini.ph==='ext'`, 8000); w(500); cap('往外拉，找到北邊'); drag(...STAR.ext, 22, 36); add(['up', 1]); until(`__game.g.mini&&__game.g.mini.ph==='drop'`, 9000); w(900); cap('拉到地上，就是方向'); drag(...STAR.drop, 22, 40); w(500); add(['up', 1]); w(2200) })
}
// 6 每天新的任務、隨時休息
js(`(async()=>{__game.jump('free');await T.until(()=>__game.g.step.id==='free'&&!__game.g.frozen,20000);T.skip();const g=__game.g;g.snapshot(true);g.toTitle();return 'ok'})()`); w(2600); rec(() => { cap('每天一個新任務'); w(1700); add(['down', 1, .80, .16]); w(170); add(['up', 1]); w(1900); add(['shot', N.day]); w(900); cap('按下去，馬上出發'); w(700); add(['down', 1, .502, .497]); w(200); add(['up', 1]); cap(''); w(1500) })
fs.writeFileSync('tutorial/record.json', JSON.stringify({ tag: 'tut', rec: 1, w: 960, h: 444, dpr: 1.3334, max: 200, music: 'E:/1000_claude/realgames/mars-base/public/audio/explore.m4a', vol: .5, crf: 28, do: do_ }, null, 0)); console.log(do_.length)
