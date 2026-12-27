// 產生教學錄影腳本 tutorial/record.json：node tools/make_tut.mjs [b]（b＝加上「山與洪水」的新動作）
import { readFileSync, writeFileSync } from 'node:fs'
const NEW = process.argv[2] === 'b', drive = readFileSync('tools/tut_drive.js', 'utf8').replace(/^\/\/.*\n/, ''), js = (s) => ['js', s], w = (n) => ['wait', n], cap = (s) => ['cap', s], shot = (n) => ['shot', n], on = ['rec'], off = ['rec', 0]
const until = (f, s = 20) => js(`TD.until(()=>{const g=__game,d=()=>{const a=g.goalAt?.();return a?Math.hypot(a.x-g.fl.pos.x,a.z-g.fl.pos.z):999};return ${f}},${s})`)
const D = [w(1200), js(drive),
  // 1 出發
  on, cap('按一下就出發'), w(1300), js("TD.hold('.menu [data-a=go]')"), w(350), shot('01'), js('TD.free()'), w(500), off, cap(''), js("window.dispatchEvent(new TouchEvent('touchend',{touches:[]}))") /* 把起飛那一下的圓點收掉 */, until("g.mode==='play'&&!g.blind", 20), w(500), on,
  // 2 往前推
  cap('跟著手指，右手往前推'), w(1100), shot('02'), w(500), js('TD.on()'), until("g.op==='lower'", 25), cap('按一下，放他下去'), w(1100), js("TD.tap('#b-lower',240)"), until('g.winch.riders.length>0', 30), w(300),
  // 3 吊上來
  cap('抱住了，按一下吊上來'), w(800), shot('03'), w(200), js("TD.tap('#b-raise',240)"), until('g.aboard>=1&&!g.winch.out', 30), cap(''), js('TD.stop()'), until('!g.closeup', 6), w(300),
  // 4 找下一個
  cap('左手轉方向'), w(1000), shot('04'), w(400), js('TD.on()'), until('Math.abs(g.fl.bearingTo(g.goalAt()))<0.12', 12), cap('對準橘色標記，往前推'), w(2600), off, until('d()<52', 30), on, cap('快到了就放手'), until("g.winch.out||g.op==='lower'", 14), cap('按一下，放他下去'), w(900), js("__game.winch.L>5?1:TD.tap('#b-lower',240)"), until('g.winch.L>9', 12), w(900), off, until('g.winch.riders.length>0', 40), on,
  cap('抱住了，吊上來'), w(800), js("TD.tap('#b-raise',240)"), w(1300), off, until('g.winch.L<5', 30), on, until('g.aboard>=2&&!g.winch.out', 30), w(500),
  // 5 自己回家
  cap(''), off, until('g.homing>0.9', 14), on, cap('救完會自己飛回家'), w(2600), ...(NEW ? [off] : []), until("g.mode==='result'||Math.hypot(38-g.fl.pos.x,-18-g.fl.pos.z)<20", 25), ...(NEW ? [on] : [shot('05')]), until("g.mode==='result'", 25), cap(''), w(NEW ? 1900 : 2600), off, js('TD.stop()'),
  ...(NEW ? NEWSTEPS() : []),
  // 6 每天
  js("(async()=>{__save.resume=null;__save.done={m1:__save.done.m1??{stars:3,best:140}};for(const m of ['m2','m3'])__save.done[m]={stars:3,best:140};__save.saved=9;__save.money=1400;__store();await __game.toTitle();return 1})()"), w(1800), on, cap('每天都有新任務'), w(1200), js("TD.hold('.menu [data-a=go]')"), w(300), shot('06'), w(1600), off]
// 新篇章的主要動作：貼住岩壁（用 __game 直接開第九關、擺到岩壁外 46 公尺；靠近、推住、離開都是手指推搖桿）
function NEWSTEPS() { return [js("(async()=>{const g=__game;__save.tips.map=1;for(let i=1;i<9;i++)__save.done['m'+i]={stars:2,best:300};await g.play(g.missions()[8]);await TD.until(()=>g.wall&&g.mode==='play'&&!g.blind,20);const W=g.wall;g.place(g.v3(W.tgt.x+W.nx*46,W.tgt.y+3,W.tgt.z+W.nz*46).clone(),Math.atan2(-W.nx,-W.nz));return 1})()"), w(1500), on, cap('有人困在峭壁上'), w(900), js('TD.on()'), until('g.wall?.cap', 20), js('TD.stop()'), cap('輕輕往岩壁推住'), w(1700), js('TD.on()'), until('g.wall?.on', 20), w(700), shot('05'), cap('人自己跑上來'), until('!g.wall||g.wall.done', 20), cap('往外推，離開'), w(2300), off, cap(''), js('TD.stop()'), w(300)] }
writeFileSync('tutorial/record.json', JSON.stringify({ tag: 'tut', rec: 1, w: 960, h: 444, dpr: 1.3334, max: 240, crf: 19, music: 'E:/1000_claude/realgames/heli-rescue/public/audio/flight.m4a', vol: 0.5, do: D }, null, 1)); console.log(D.length)
