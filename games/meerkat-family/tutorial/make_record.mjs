// 產生錄影與封面腳本：node tutorial/make_record.mjs → record.json、cover.json（改版後改這裡再重錄）
// 錄影：python -X utf8 E:/1000_claude/realgames/_shared/heavy.py -- node E:/1000_claude/realgames/_shared/review/tools/probe.mjs meerkat-family E:/1000_claude/realgames/meerkat-family/dist E:/1000_claude/realgames/meerkat-family/tutorial/out play:E:/1000_claude/realgames/meerkat-family/tutorial/record.json
import fs from 'node:fs'
const W=960,H=444
const js=s=>['js','(async()=>{'+s+'})()'],wait=n=>['wait',n],shot=s=>['shot',s]
/** 字幕放最下面，才不會蓋到標題與步驟圖示；洞穴剖面下方有鈕，改放上面 */
const cap=(s,at='bottom:3%')=>js(`window.__cap(${JSON.stringify(s)});const c=document.getElementById('__cap');c.style.top=c.style.bottom='';const [k,v]='${at}'.split(':');c.style[k]=v`),rec=['rec'],end=['rec',0]
const ready="for(let i=0;i<600&&!window.__game;i++)await new Promise(r=>setTimeout(r,100))"
const scene=(l,k,t=0,r=0,d=0)=>js(`G.scene(${l},'${k}',${t},${r},${d})`)
const until=s=>js('await T.until(s=>'+s+')')
/** 像玩家一樣：點目標走過去，大鈕亮了就按，直到條件成立 */
const play=(s,ms=9000,late=0)=>js(`await T.play(s=>${s},${ms},${late})`)
const out=[
  js(`${ready}
    Element.prototype.requestFullscreen=()=>Promise.resolve()
    const G=window.G=window.__game;G.fresh()
    const nap=n=>new Promise(r=>setTimeout(r,n)),box=id=>{const r=document.getElementById(id).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}
    const touch=(id)=>{const el=document.getElementById(id),[clientX,clientY]=box(id),t=new Touch({identifier:9,target:el,clientX,clientY})
      el.dispatchEvent(new TouchEvent('touchstart',{touches:[t],bubbles:true}));el.click();setTimeout(()=>window.dispatchEvent(new TouchEvent('touchend',{touches:[]})),170)}
    window.T={touch,until:async f=>{for(let i=0;i<400;i++){if(f(G.stats()))return;await nap(40)}throw Error('等不到 '+JSON.stringify(G.stats()).slice(0,200))},
      play:async(f,ms,late=0)=>{const end=performance.now()+ms;let hit=0,go=0,step=-1,lit=0;while(performance.now()<end){const s=G.stats(),n=performance.now();if(f(s))return;
        if(s.step!==step){step=s.step;go=n+350}
        if(!s.action)lit=n;if(s.action){if(n-hit>620&&n-lit>=late){hit=n;touch('act')}}else if(n>go){go=n+4000;touch('mark')}
        await nap(40)}}}`),
  wait(900),rec,wait(1700),shot('01'),wait(300),js("T.touch('play')"),until("s.mode==='play'"),wait(1100),
  cap('推搖桿，跟光走'),['down',1,150,330],['move',1,150,300],['move',1,150,272],wait(1100),shot('02'),wait(900),['up',1],
  cap('到了就按大鈕挖'),play("s.step>=1",9000,450),wait(2300),end,
  scene(1,'dig',0,0),js("await T.play(s=>!!s.action,9000)"),wait(500),shot('03'),
  scene(2,'horizon',3.4),wait(200),rec,cap('站哨找老鷹'),js("T.touch('mark')"),until("!!s.action||s.kind==='sky'"),cap('看到就大喊'),wait(650),shot('04'),play("s.kind==='flight'",4000,300),wait(2600),end,
  scene(3,'pin',1.2),wait(200),rec,cap('尾巴放下就撲'),wait(1300),shot('05'),play("s.kind!=='pin'",5000),wait(1100),end,
  scene(4,'escape',1.2,3),wait(150),rec,cap('叼起弟弟，快跑'),play("s.kind==='sweep'",7000),wait(2100),end,
  scene(5,'counter',.3),wait(150),rec,cap('全家一起蹦'),play("s.kind!=='counter'",4200),end,
  scene(5,'highest',.15,5),rec,cap('嚇退眼鏡蛇'),wait(700),shot('06'),wait(1700),end,
  scene(4,'den',.3,0,0),wait(100),rec,cap('回家，挖新房間','top:13%'),play("s.digs>=3",4200),wait(3000),shot('07'),end,
]
fs.writeFileSync(new URL('./record.json',import.meta.url),JSON.stringify({tag:'tut',rec:1,w:W,h:H,dpr:1.3334,max:290,music:'E:/1000_claude/realgames/meerkat-family/tutorial/out/ambience.wav',vol:.8,crf:29,do:out},null,1))
const hide=js("document.getElementById('ui').style.opacity=document.getElementById('title').style.opacity='0';return 1")
fs.writeFileSync(new URL('./cover.json',import.meta.url),JSON.stringify({tag:'cover',w:1280,h:720,dpr:1,max:120,do:[
  js(ready+';window.G=window.__game;G.fresh()'),hide,wait(1500),shot('a'),wait(1800),shot('b'),wait(1600),shot('c'),
  scene(5,'highest',.88,5),shot('d'),scene(4,'sweep',.33,3),shot('e')]},null,1))
