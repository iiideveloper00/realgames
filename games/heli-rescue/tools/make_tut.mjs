// 產生教學錄影腳本 tutorial/record.json：node tools/make_tut.mjs [b]（b＝加上「山與洪水」的新動作）
import { readFileSync, writeFileSync } from 'node:fs'
const NEW = process.argv[2] === 'b', drive = readFileSync('tools/tut_drive.js', 'utf8').replace(/^\/\/.*\n/, ''), js = (s) => ['js', s], w = (n) => ['wait', n], cap = (s) => ['cap', s], shot = (n) => ['shot', n], on = ['rec'], off = ['rec', 0]
const until = (f, s = 20) => js(`TD.until(()=>{const g=__game,d=()=>{const a=g.goalAt?.();return a?Math.hypot(a.x-g.fl.pos.x,a.z-g.fl.pos.z):999};return ${f}},${s})`)
const D = [w(1200), js(drive),
  // 1 出發
  on, cap('按一下就出發'), w(1300), js("TD.hold('.menu [data-a=go]')"), w(350), shot('01'), js('TD.free()'), w(500), off, cap(''), js("window.dispatchEvent(new TouchEvent('touchend',{touches:[]}))") /* 把起飛那一下的圓點收掉 */, until("g.mode==='play'&&!g.blind", 20), w(500), on,
  cap('左手推向光圈'),until('g.pilot.demo'),shot('02'),w(900),js('TD.on()'),until('g.pilot.ready'),
  js('TD.stop()'),cap('按一次吊鉤'),w(900),shot('03'),js("TD.tap('#b-act')"),until('g.aboard===1'),
  cap('點標記，飛過去'),w(1700),shot('04'),js("TD.tap('#badge')"),until('g.pilot.ready'),
  cap('再點一次接人'),w(900),js("TD.tap('#badge')"),until('g.aboard===2'),
  cap('自動回家'),until("g.mode==='result'",30),w(1800),off,
  ...(NEW ? NEWSTEPS() : []),
  // 6 每天
  js("(async()=>{__save.resume=null;__save.done={m1:__save.done.m1??{stars:3,best:140}};for(const m of ['m2','m3'])__save.done[m]={stars:3,best:140};__save.saved=9;__save.money=1400;__store();await __game.toTitle();return 1})()"), w(1800), on, cap('海圖看今日出勤'), js("TD.tap('.menu [data-a=set]')"), w(500), js("TD.tap('.menu [data-a=map]')"),
  w(800), js("TD.hold('.menu [data-a=day]')"), w(300), shot('06'), w(1600), off]
function NEWSTEPS() { return [
  js('window.__game.play(window.__game.missions()[8]).then(()=>1)'),w(3200),on,cap('靠近岩壁，自動停'),
  js("TD.tap('#badge')"),until('g.wall?.on'),shot('05'),cap('等人上機'),w(1900),off,cap('')] }
writeFileSync('tutorial/record.json', JSON.stringify({ tag: 'tut', rec: 1, w: 960, h: 444, dpr: 1.3334, max: 240, crf: 19, music: 'E:/1000_claude/realgames/heli-rescue/public/audio/flight.m4a', vol: 0.5, do: D }, null, 1)); console.log(D.length)
