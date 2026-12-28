// 產生錄影腳本：node tutorial/make_record.mjs → tutorial/record.json（改版後改這裡再重錄）
// 錄影：python -X utf8 E:/1000_claude/realgames/_shared/heavy.py -- node E:/1000_claude/realgames/_shared/review/tools/probe.mjs ant-empire E:/1000_claude/realgames/ant-empire/dist ant-empire/tutorial/out play:ant-empire/tutorial/record.json
import fs from 'node:fs'
const W=960,H=444
const js=s=>['js','(async()=>{'+s+'})()'],wait=n=>['wait',n],shot=s=>['shot',s]
const cap=s=>['cap',s,'top'], rec=['rec'],end=['rec',0]
const until=s=>js('await T.wait(()=>'+s+')')
const press=[['down',2,W-72,H-72],wait(110),['up',2]]
const mark=js('T.tap()')
const out=[
  js(`Element.prototype.requestFullscreen=()=>Promise.resolve()
    const G=window.__game,g=G.g
    g.newGame();G.ui.home()
    window.T={g,G,wait:async f=>{for(let j=0;j<400;j++){if(f())return;await new Promise(r=>setTimeout(r,50))}throw Error('等待動作逾時 '+g.step)},
    tap:()=>{for(const type of ['pointerdown','pointerup'])document.body.dispatchEvent(new PointerEvent(type,{pointerId:7,pointerType:'touch',clientX:g.hud.x,clientY:g.hud.y,bubbles:true}))}}`),
  wait(750),rec,cap('點玩就出發'),wait(1000),shot('01'),js("T.G.ui.tap('go')"),end,
  until("T.g.mode==='play'"),rec,wait(3100),cap('左邊推搖桿，跟光走'),
  ['down',1,155,310],['move',1,155,260],wait(700),shot('02'),
  until('T.g.coach.ready'),['up',1],wait(300),cap('靠近食物，點一下'),shot('03'),...press,
  until('!!T.g.player.carry'),wait(1200),cap('點巢口，到了再放下'),mark,
  until("T.g.coach.ready&&T.g.coach.action==='home'"),...press,wait(1200),end,
  js('await T.G.play(0,1)'),wait(3000),rec,cap('太重就叫同伴'),mark,until('!!T.g.player.grip'),wait(1300),shot('04'),wait(1600),end,
  js('await T.G.play(2,1)'),wait(3100),mark,until("T.g.coach.action==='milk'&&T.g.coach.ready"),
  rec,cap('點一下就能採蜜'),...press,until('T.g.herd.fill>.38'),shot('05'),wait(1700),end,
  rec,cap('暫停會自動存檔'),js("document.querySelector('.pause').dispatchEvent(new PointerEvent('pointerdown',{pointerId:8,bubbles:true}));document.querySelector('.pause').dispatchEvent(new PointerEvent('pointerup',{pointerId:8,bubbles:true}))"),wait(1500),end,
  js("T.g.toTitle();T.G.ui.tap('chap')"),wait(500),rec,cap('地圖裡有每日遠征'),wait(1000),js("document.querySelector('.chap [data-a=daily]').click()"),wait(900),shot('06'),wait(1200),end
]
fs.writeFileSync(new URL('./record.json', import.meta.url), JSON.stringify({ tag: 'tut', rec: 1, w: W, h: H, dpr: 1.3334, max: 290, music: 'E:/1000_claude/realgames/ant-empire/public/audio/explore.mp3', vol: 0.5, crf: 31, do: out }, null, 1))
