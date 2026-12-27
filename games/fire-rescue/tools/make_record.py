"""產生教學影片的錄影腳本 tutorial/record.json。手指都是真的觸控（座標按下去），只有「跳到要示範的地方」用 js。
  python tools/make_record.py
  python -X utf8 ../_shared/heavy.py -- node ../_shared/review/tools/probe.mjs fire-rescue E:/1000_claude/realgames/fire-rescue/dist fire-rescue/tutorial/out play:fire-rescue/tutorial/record.json"""
import json
from pathlib import Path
R = Path(__file__).resolve().parent.parent; D = []; W, H = 960, 444
STICK = (0.17, 0.76); SPRAY = (1 - 66 / W, 1 - 74 / H); ACT = (1 - 69 / W, 0.45)
def js(s): D.append(["js", s])
def wait(ms): D.append(["wait", ms])
def cap(s, top=True): D.append(["cap", s, "top"] if top and s else ["cap", s])
def rec(on=True): D.append(["rec"] if on else ["rec", 0])
def shot(n): D.append(["shot", n])
def press(i, p, ms, name=None):
    D.append(["down", i, *p]); wait(ms // 2)
    if name: shot(name)
    wait(ms - ms // 2); D.append(["up", i])
def push(dy=0.2, dx=0.0):
    D.append(["down", 1, *STICK])
    for k in range(1, 7): D.append(["move", 1, STICK[0] + dx * k / 6, STICK[1] - dy * k / 6]); wait(25)
def until(f, ms): js(f"T.until(()=>{f},{ms})")
# 小工具：等到某件事、站到某處、眼睛慢慢看向某點
# 錄影器在全螢幕之後會變成 800×600，錄的時候不要進全螢幕
js("""(()=>{Element.prototype.requestFullscreen=()=>Promise.resolve();const W=(a)=>Math.atan2(Math.sin(a),Math.cos(a));window.T={until:(f,ms)=>new Promise(r=>{const t=performance.now(),h=setInterval(()=>{let v=0;try{v=f()}catch(e){}if(v||performance.now()-t>ms){clearInterval(h);r(v?'ok '+Math.round(performance.now()-t):'逾時')}},30)}),
at:(x,z,yaw,pitch=0)=>{const p=__game.run.p;Object.assign(p,{x,z,yaw,pitch,vx:0,vz:0,heat:0,air:1});return 'ok'},
look:(x,z,pitch=0,k=.06)=>{clearInterval(T.h);if(x!==undefined)T.h=setInterval(()=>{const p=__game.run?.p;if(!p)return;p.yaw+=W(Math.atan2(-(x-p.x),-(z-p.z))-p.yaw)*k;p.pitch+=(pitch-p.pitch)*k},16);return 'ok'},
to:(id)=>{const e=document.querySelector(id);if(!e)return null;const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2].map(Math.round)},
play:()=>__game.mode==='play'&&!__game.paused};// 按鈕按下後換掉時收不到放開，圓點會留在畫面上：改看 pointerup 收
const D=()=>[...document.querySelectorAll('html>div>div')].filter(d=>d.style.borderRadius==='50%');addEventListener('pointerup',e=>{for(const d of D()){const m=/translate\\(([-\\d.]+)px, ([-\\d.]+)px/.exec(d.style.transform);if(m&&Math.hypot(m[1]-e.clientX,m[2]-e.clientY)<6){d.style.transition='opacity .3s';d.style.opacity=0}}},true);
addEventListener('touchstart',()=>setTimeout(()=>{for(const d of D())if(d.style.transition==='none'||!d.style.transition)d.style.opacity=1}),true);return 'ok'})()""")
wait(900); rec(); cap("按一下，出動", False); wait(2000); press(1, (0.09, 0.865), 420, "01"); wait(300); cap(""); wait(4200); rec(False)
until("T.play()", 30000); wait(500); js("T.look(5.0,16,-.05)"); rec(); cap("左手拖曳，往前走"); wait(900); push(); wait(1100); shot("02"); until("__game.run.p.z<20.3", 5000); D.append(["up", 1]); wait(500); cap(""); wait(200)
js("T.look(6.95,18.1,-.16)"); wait(700); cap("右手按住，噴水"); wait(700); D.append(["down", 2, *SPRAY]); wait(700); shot("03"); wait(5000); D.append(["up", 2]); wait(700); cap(""); rec(False)
js("T.look();T.at(5.1,17.6,0.02,-.05);T.look(5.0,10,-.05,.2)"); wait(700); rec(); cap("靠近門，按開門"); wait(1200); press(2, ACT, 200); wait(1300); press(2, ACT, 200); wait(900); push(0.2); wait(1900); D.append(["up", 1]); wait(300); cap(""); rec(False)
js("(()=>{const R=__game.run,v=R.vics.find(q=>q.d.id==='ama');T.at(v.x-1.35,v.z+.35,-1.3,-.18);T.look(v.x,v.z,-.2);return [v.x,v.z]})()"); wait(700); rec(); cap("找到人，按住救人"); wait(1300); D.append(["down", 2, *ACT]); wait(60); shot("04"); wait(900); D.append(["up", 2]); until("__game.run.carry", 3000); wait(1700); cap(""); rec(False)
js("T.at(5.3,14.6,Math.PI,-.12);T.look(5,24,-.12)"); wait(600); rec(); cap("跟著腳印，走出門外"); wait(800); push(0.2); wait(1500); until("__game.run.people>0", 9000); wait(500); D.append(["up", 1]); js("T.look(5.6,22,-.1)"); wait(3000); cap(""); wait(300); rec(False)
# 城外篇的新動作：拉線，變紅就放手
js("""(async()=>{const G=__game;for(const m of __MS)G.save.best[m.id]={stars:3,time:99,saved:2};G.save.xp=700;G.save.met=['ama','agong','kid','guard'];G.start(__MS.find(m=>m.id==='park'),true);await T.until(()=>T.play(),20000);const R=G.run,O=R.op;for(const v of R.vics)if(!v.bonus){v.state='safe'}R.people=R.m.need;O.tow.acts((x,z)=>0)[0].run();O.tow.clip();O.tow.w.pos=O.tow.w.len*.42;O.tow.w.ten=0;O.flareT=99;O.tow.place();T.at(9.3,13.2,-1.35,-.06);T.look(18.6,11.4,-.06);return 'ok'})()"""); wait(900); rec(); cap("新任務：按住，把車拖出來"); wait(1000)
for k in range(4):
    D.append(["down", 2, ACT[0] - 0.03, ACT[1]])
    if k == 1: wait(500); shot("05")
    until("__game.run.op.tow.w.ten>.7", 2500); D.append(["up", 2])
    if k == 0: cap("線變紅就先放手")
    wait(1100)
js("T.look()"); wait(300); cap(""); rec(False)
js("(async()=>{const G=__game;for(const m of __MS)G.save.best[m.id]={stars:3,time:99,saved:2};G.save.met=['ama','agong','kid','guard'];G.title();return 'ok'})()"); wait(6500); rec(); cap("每天一場新火警"); wait(1800); press(1, (0.255, 0.47), 300); wait(2200); shot("06"); wait(1600); cap(""); wait(300); rec(False)
(R / "tutorial/record.json").write_text(json.dumps({"tag": "tut", "rec": 1, "w": W, "h": H, "dpr": 1.3334, "max": 250, "query": "?fresh", "music": "E:/1000_claude/realgames/fire-rescue/public/music/respond.m4a", "vol": 0.5, "crf": 28, "do": D}, ensure_ascii=False, indent=1), encoding="utf-8"); print(len(D), "步")
