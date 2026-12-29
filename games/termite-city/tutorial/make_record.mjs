// 產生錄影腳本：node tutorial/make_record.mjs → tutorial/record.json（改版後改這裡再重錄）
// 錄影：bash tutorial/record.sh（會排 heavy.py 的隊，並把圖與影片放到 tutorial/）
import fs from 'node:fs'
const W=960,H=444
const js=s=>['js','(async()=>{'+s+'})()'],wait=n=>['wait',n],shot=s=>['shot',s]
const cap=s=>['cap',s,'top'],rec=['rec'],end=['rec',0]
const until=s=>js('await T.wait(()=>'+s+')')
const press=[['down',2,W-72,H-72],wait(110),['up',2]]
const mark=js("document.getElementById('goal').onpointerdown()")
const out=[
  js(`Element.prototype.requestFullscreen=()=>Promise.resolve()
    const G=window.__game
    window.T={G,wait:async f=>{for(let j=0;j<400;j++){if(f(G.state()))return;await new Promise(r=>setTimeout(r,50))}throw Error('等待動作逾時 '+JSON.stringify(G.state()).slice(0,200))}}`),
  wait(900),rec,cap('點玩就出發'),wait(700),shot('01'),wait(500),['tap',735,287],end,
  until("T.G.state().mode==='play'"),wait(500),rec,cap('左邊推搖桿，跟光走'),
  ['down',1,155,330],['move',1,155,285],wait(900),shot('02'),
  until("T.G.state().near"),['up',1],cap('走到了，點一下啣泥'),wait(650),shot('03'),...press,
  until("T.G.state().carry"),wait(250),cap('到亮的地方黏上'),mark,wait(1800),end,until("T.G.state().near"),rec,wait(300),...press,wait(1300),shot('03b'),end,
  js("T.G.level(1,5);T.G.auto()"),until("T.G.state().ready&&T.G.state().workers>0"),wait(300),rec,cap('同伴跟著往上疊'),wait(1500),shot('04'),wait(1700),end,
  js("T.G.level(2,2);T.G.auto()"),wait(4200),rec,cap('種菌圃'),wait(2600),end,
  js("T.G.scene('chimney')"),wait(2600),rec,cap('塔會呼吸'),wait(3400),end,
  js("T.G.level(5,0)"),until("T.G.state().ready"),wait(5200),rec,cap('敲頭，叫大家快退'),wait(500),shot('05'),...press,wait(3700),end,
  js("T.G.scene('plug')"),wait(2300),rec,cap('兵蟻用大頭堵洞'),wait(2600),shot('05b'),end,
  js("T.G.scene('flight')"),wait(2300),rec,['cap','雨後，一起飛出去'],wait(5000),shot('06'),wait(2300),end,
  js("T.G.home(300,6)"),wait(1800),rec,cap('塔越蓋越高'),wait(2200),shot('06b'),end
]
fs.writeFileSync(new URL('./record.json',import.meta.url),JSON.stringify({tag:'tut',rec:1,w:W,h:H,dpr:1.3334,max:290,
  music:'E:/1000_claude/realgames/termite-city/assets_src/raw/music/m_flight_0.wav',vol:.5,crf:31,do:out},null,1))
