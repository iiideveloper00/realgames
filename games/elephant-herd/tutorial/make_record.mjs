// 產生錄影腳本：node tutorial/make_record.mjs → tutorial/record.json（改版後改這裡再重錄）
// 錄影（在 E:/1000_claude/realgames 執行）：python -X utf8 _shared/heavy.py -- node _shared/review/tools/probe.mjs elephant-herd elephant-herd/dist elephant-herd/tutorial/out play:elephant-herd/tutorial/record.json
import fs from 'node:fs'
const W=960,H=444
const js=s=>['js','(async()=>{'+s+'})()'],wait=n=>['wait',n],shot=s=>['shot',s],cap=s=>['cap',s],rec=['rec'],end=['rec',0]
const until=(s,ms=9000)=>js('await T.wait(()=>'+s+','+ms+')')
// 進某一段：先不錄，等鏡頭就位再開始
const scene=(level,step,lead,text)=>[end,js(`T.on=false;T.up();G.play(${level});G.step(${step});T.on=true`),wait(lead),cap(text),rec]
const out=[
  js(`Element.prototype.requestFullscreen=()=>Promise.resolve();Element.prototype.setPointerCapture=()=>{}
    const G=window.G=window.__game,g=G.g,c=document.getElementById('c'),dot=(x,y)=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:46px;height:46px;margin:-23px;border-radius:50%;border:3px solid #fff;background:rgba(255,255,255,.38);box-shadow:0 0 0 2px rgba(0,0,0,.4);z-index:2147483646;pointer-events:none;display:none';document.body.appendChild(d);return d}
    const L=dot(),R=dot(),at=(d,x,y)=>{d.style.display='block';d.style.transform='translate('+x+'px,'+y+'px)'},X=101,Y=${H}-88
    const fire=(e,t,id,x,y)=>e.dispatchEvent(new PointerEvent(t,{pointerId:id,pointerType:'touch',clientX:x,clientY:y,bubbles:true,cancelable:true}))
    let held=false,hx=0,hy=0,next=0
    const T=window.T={g,on:false,wait:async(f,ms)=>{const e=Date.now()+ms;while(Date.now()<e){if(f())return;await new Promise(r=>setTimeout(r,40))}throw Error('等待逾時 '+g.level+'/'+g.index)},
      up(){if(held){fire(c,'pointerup',7,X+hx,Y+hy);held=false}L.style.display='none';hx=hy=0},
      press(){const b=document.getElementById('action'),r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;at(R,x,y);fire(b,'pointerdown',8,x,y);fire(b,'pointerup',8,x,y);setTimeout(()=>R.style.display='none',260)}}
    const f=t=>{requestAnimationFrame(f);if(!T.on||g.pause)return
      if(g.mode!=='play'||g.acting||g.growth>0){T.up();return}
      if(g.mainReady){T.up();if(t>next){next=t+1100;setTimeout(()=>T.press(),260)}return}
      const wx=g.guide.path[2]-g.p.x,wz=g.guide.path[3]-g.p.z,d=Math.hypot(wx,wz)||1,s=Math.sin(g.camera.yaw),o=Math.cos(g.camera.yaw),tx=(-wx*o+wz*s)/d*44,ty=(-wx*s-wz*o)/d*44
      if(!held){held=true;hx=hy=0;fire(c,'pointerdown',7,X,Y)}
      hx+=(tx-hx)*.14;hy+=(ty-hy)*.14;fire(c,'pointermove',7,X+hx,Y+hy);at(L,X+hx,Y+hy)}
    requestAnimationFrame(f)`),
  wait(1500),shot('01'),rec,wait(700),['down',1,480,222],wait(120),['up',1],
  until("T.g.mode==='play'"),js('T.on=true'),wait(300),cap('站起來'),wait(2400),
  ...scene(1,3,900,'撿樹枝玩'),wait(3400),
  ...scene(2,1,1200,'牽緊尾巴'),until('T.g.guide.part>.1'),wait(1500),shot('03'),wait(2000),
  ...scene(2,3,900,'吸水、噴水'),until('T.g.acting'),wait(1300),shot('04'),wait(2000),
  ...scene(3,2,700,'揚沙嚇獅子'),until('T.g.acting'),wait(1800),until('T.g.guide.part>.3&&!T.g.acting'),cap('跟著光圈走'),wait(3000),shot('02'),until('T.g.acting'),cap('揚沙嚇獅子'),wait(700),shot('05'),wait(1500),
  ...scene(4,3,900,'用鼻子挖井'),until('T.g.acting'),wait(6500),
  ...scene(5,3,900,'推弟弟上岸'),until('T.g.acting'),wait(2400),wait(1200),
  end,js('T.on=false;T.up();G.big(6)'),wait(4600),cap('雨來了'),rec,wait(4600),shot('06'),wait(2200),end,
]
fs.writeFileSync('tutorial/record.json',JSON.stringify({tag:'tut',rec:1,w:W,h:H,dpr:1.3334,max:290,crf:33,do:out},null,1))
