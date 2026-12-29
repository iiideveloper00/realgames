// 產生錄影腳本：node tutorial/make_record.mjs → tutorial/record.json（改版後改這裡再重錄）
// 錄影：python -X utf8 E:/1000_claude/realgames/_shared/heavy.py -- node E:/1000_claude/realgames/_shared/review/tools/probe.mjs bee-kingdom E:/1000_claude/realgames/bee-kingdom/dist E:/1000_claude/realgames/bee-kingdom/tutorial/out play:E:/1000_claude/realgames/bee-kingdom/tutorial/record.json
// 圖與影片是真的遊戲畫面；手指是自動駕駛送出的真觸控事件，走的是玩家同一條輸入路徑。
import fs from 'node:fs'
const W = 960, H = 444
const js = s => ['js', '(async()=>{' + s + '})()'], wait = n => ['wait', n], shot = s => ['shot', s], cap = s => ['cap', s] /* 放下方，不擋上面的三步圖示 */, rec = ['rec'], end = ['rec', 0]
const until = (s, sec = 14) => js(`await T.wait(()=>${s},${sec})`)
const clip = (level, part, words, ready, ...rest) => [js(`T.off();await G.go('${level}','${part}');T.on()`), ...(ready ? [until(ready, 30)] : [wait(500)]), cap(words), wait(60), rec, ...rest, end]
const out = [
  js(`Element.prototype.requestFullscreen=()=>Promise.resolve()
    const G=window.G=window.__game,W=innerWidth,H=innerHeight,A={x:86,y:H-76},B={x:W-76,y:H-67},live=new Map()
    const send=(type,id,q)=>{const el=document.elementFromPoint(q.x,q.y)||document.body
      if(type==='up')live.delete(id);else live.set(id,q)
      el.dispatchEvent(new PointerEvent('pointer'+type,{pointerId:id,pointerType:'touch',button:type==='move'?-1:0,clientX:q.x,clientY:q.y,bubbles:true,cancelable:true}))
      const ts=[...live].map(([i,p])=>new Touch({identifier:i,target:document.body,clientX:p.x,clientY:p.y}))
      document.body.dispatchEvent(new TouchEvent(type==='up'?'touchend':type==='move'?'touchmove':'touchstart',{touches:ts,changedTouches:ts,bubbles:true}))}
    let run=false,hold=false,cool=0,down=0,kx=0,ky=0
    const tick=()=>{requestAnimationFrame(tick);const s=G.state,c=s.coach,d=s.dance
      const mv=run&&s.phase==='play'&&!s.actionReady&&(!d.on||d.phase==='aim')&&!s.beat.on&&Math.hypot(c.x,c.y)>.05
      if(mv){kx+=(c.x-kx)*.12;ky+=(c.y-ky)*.12;const q={x:A.x+kx*46,y:A.y-ky*46};if(!hold){hold=true;send('down',11,{...A})}send('move',11,q)}
      else if(hold){hold=false;send('up',11,{x:A.x+kx*46,y:A.y-ky*46})}
      if(down&&--down===0)send('up',12,B)
      if(run&&s.actionReady&&--cool<0&&(!s.beat.on||s.beat.ring<.14)&&(!d.on||d.ring<.14)){send('down',12,B);down=7;cool=24}}
    window.T={on(){run=true},off(){run=false;if(hold){hold=false;send('up',11,{...A})}},wait:async(f,sec)=>{for(let j=0;j<sec*20;j++){if(f(G.state))return;await new Promise(r=>setTimeout(r,50))}throw Error('等待逾時 '+G.stats().stage)}}
    tick()`),
  wait(300), rec, cap('點玩就出發'), wait(1500), shot('01'), wait(500), ['text', '^玩'], wait(900), end,
  ...clip('first', 'orient', '左邊推，跟著光飛', '', wait(700), shot('02'), wait(4000)),
  ...clip('first', 'collect', '停在花上，沾花粉', '', wait(2800), shot('03'), wait(1500)),
  ...clip('dance', 'run', '跳舞，告訴大家', '', wait(2600), shot('04'), wait(2600)),
  ...clip('dance', 'parade', '帶同伴去採蜜', '', wait(2200), shot('05'), wait(2600)),
  ...clip('hornet', 'ball', '抱成球，熱退大黃蜂', '', wait(3000), shot('06'), wait(3000)),
  ...clip('swarm', 'pour', '春天，全家出發', '', wait(3600)),
  ...clip('swarm', 'migration', '帶大家找新家', '', wait(3000), shot('07'), wait(4000)),
]
fs.writeFileSync(new URL('./record.json', import.meta.url), JSON.stringify({ tag: 'tut', rec: 1, w: W, h: H, dpr: 1.3334, max: 240, music: 'E:/1000_claude/realgames/bee-kingdom/public/audio/meadow.mp3', vol: 0.8, crf: 27, do: out }, null, 1))
