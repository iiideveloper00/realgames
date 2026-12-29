// 產生錄影腳本：node tutorial/make_record.mjs → tutorial/record.json（改版後改這裡再重錄）
// 錄影：python -X utf8 E:/1000_claude/realgames/_shared/heavy.py -- node E:/1000_claude/realgames/_shared/review/tools/probe.mjs penguin-colony E:/1000_claude/realgames/penguin-colony/dist E:/1000_claude/realgames/penguin-colony/tutorial/out play:E:/1000_claude/realgames/penguin-colony/tutorial/record.json
// 收檔：python tutorial/collect.py
import fs from 'node:fs'
const W=960,H=444
const js=s=>['js','(async()=>{'+s+'})()'],wait=n=>['wait',n],shot=s=>['shot',s]
const cap=s=>['cap',s],rec=['rec'],end=['rec',0]
// 教學圖不要字幕：先停錄、清掉字幕再拍
const still=(n,...s)=>[end,['cap',''],...s,shot(n)]
const until=(s,n=400)=>js(`await T.wait(()=>${s},${n})`)
// 右手大鈕、左手搖桿：真的觸控，影片裡會畫出手指
const press=(n=130)=>[['down',2,W-76,H-76],wait(n),['up',2]]
// 手指照遊戲自己的引導方向推；btn＝同時按住右手大鈕的毫秒數
const follow=(ms,btn=0)=>js(`await T.follow(${ms},${btn})`)
// 錄影前先讓主角自己走到下一個要按鈕的地方（不進影片）
const go=(l,s,r=0)=>js(`await T.G.goto(${l},${s},${r})`)
const reach=js('T.drive(()=>T.a.act&&(T.a.near||T.a.locked)&&!T.g.film)')
const out=[
  js(`Element.prototype.requestFullscreen=()=>Promise.resolve();const G=window.__game,g=G.g
    window.T={g,G,get a(){return g.guide},wait:async(f,n)=>{for(let j=0;j<n;j++){if(f())return;await new Promise(r=>setTimeout(r,50))}throw Error('等待動作逾時 關'+g.level+' 步'+g.s.stage)},
    drive:f=>{G.manual(true);for(let i=0;i<1800&&!f();i++){const a=g.guide,k=a.near||a.locked?0:1;G.ui.input.mx=a.ux*k;G.ui.input.my=a.uy*k;G.run(1/30)}G.ui.input.mx=G.ui.input.my=0;G.manual(false);if(!f())throw Error('走不到 關'+g.level+' 步'+g.s.stage)},
    follow:async(ms,btn)=>{const X=150,Y=326,V=document.getElementById('view');let x=X,y=Y,on=true,hold=btn>0
      const touch=(type,list)=>window.dispatchEvent(new TouchEvent(type,{touches:list.map(([i,a,b])=>new Touch({identifier:i,target:V,clientX:a,clientY:b}))})),pts=()=>[[1,x,y],...(hold?[[2,W2,H2]]:[])],W2=${W-76},H2=${H-76}
      const ptr=(type,id,a,b,el=V)=>el.dispatchEvent(new PointerEvent(type,{pointerId:id,pointerType:'touch',clientX:a,clientY:b,button:type==='pointermove'?-1:0,bubbles:true}))
      ptr('pointerdown',1,X,Y);if(hold)ptr('pointerdown',2,W2,H2,document.getElementById('action'));touch('touchstart',pts())
      const t0=performance.now();while(performance.now()-t0<ms){const a=g.guide,k=a.near||a.locked?0:46;x+=(X+a.ux*k-x)*.25;y+=(Y-a.uy*k-y)*.25;ptr('pointermove',1,x,y);if(hold&&performance.now()-t0>btn){hold=false;ptr('pointerup',2,W2,H2,document.getElementById('action'))}touch('touchmove',pts());await new Promise(r=>setTimeout(r,33))}
      hold=false;ptr('pointerup',1,x,y);touch('touchend',[])}};await G.home()`),
  wait(900),shot('01'),rec,cap('點玩就出發'),wait(1000),['tap',235,226],wait(250),end,
  until("T.g.mode==='play'&&!T.G.stats().loading"),wait(300),...still('02',js('T.follow(1500)'),wait(1000)),wait(700),go(1,1),wait(300),rec,cap('左邊推搖桿，跟著走'),follow(3300),end,
  go(1,2),reach,rec,cap('按大鈕，趴下來滑'),wait(500),...press(),wait(350),follow(2300),end,
  go(2,2),reach,...still('03',js('T.G.manual(false)'),wait(900)),go(2,2),reach,rec,cap('接住蛋'),wait(900),...press(),wait(2600),end,
  go(3,1),reach,rec,cap('擠在一起擋風'),follow(1500),until('T.a.act&&T.a.near'),wait(350),...press(),wait(3400),...still('04',wait(150)),
  js('T.G.manual(true);await T.G.big(3);T.G.run(1.7);T.G.manual(false)'),rec,cap('一起撐過長夜'),wait(2900),shot('aurora'),wait(1100),end,
  go(4,2),reach,...still('05',wait(700)),rec,cap('餵第一口'),wait(700),...press(),wait(1800),end,
  go(5,1),js('T.drive(()=>T.g.frame.under&&!T.g.film)'),rec,cap('下海追魚'),follow(2300,1800),...still('06',js('T.follow(900,700)'),wait(350)),wait(700),rec,cap('下海追魚'),follow(1600,900),end,
  go(5,3),js('T.drive(()=>T.g.s.stage===3&&T.a.near&&!T.g.film)'),rec,cap('衝出冰洞'),wait(350),...press(250),wait(3000),shot('breach'),wait(200),end,
  go(6,3),reach,rec,cap('陪孩子跳進大海'),wait(600),shot('jump'),...press(),wait(4300),shot('sea'),wait(3300),end
]
fs.writeFileSync(new URL('./record.json',import.meta.url),JSON.stringify({tag:'tut',rec:1,w:W,h:H,dpr:1.3334,max:290,music:'E:/1000_claude/realgames/penguin-colony/public/audio/m_summer.mp3',vol:.5,crf:30,do:out},null,1))
