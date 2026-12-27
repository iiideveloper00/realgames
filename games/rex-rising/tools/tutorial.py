"""產生 tutorial/record.json（錄影腳本，共用 probe.mjs 執行）。時間點用 js 步驟等遊戲狀態，不寫死秒數；每個動作都是真的觸控。
python -X utf8 tools/tutorial.py"""
import json
UP, SX, SY = 0.50, 0.17, 0.74           # 左手拇指：按下的位置、往上推到哪
ACT, HUNT = (0.903, 0.769), (0.165, 0.865)  # 大按鈕、首頁「狩獵」
D = []
js = lambda c: D.append(["js", c])
wait = lambda ms: D.append(["wait", ms])
cap = lambda s, *a: D.append(["cap", s, *a])
until = lambda c, ms=9000: js(f"T.until(()=>{c},{ms})")
def push(x=SX, y=UP):                      # 左手推著走，手指留在畫面上
    D.append(["down", 1, SX, SY]); [D.append(["move", 1, SX + (x - SX) * i / 6, SY + (y - SY) * i / 6]) or wait(25) for i in range(1, 7)]
steer = lambda x, y=UP: D.append(["move", 1, x, y])
off = lambda f=1: D.append(["up", f])
def press(p, shot=None, ms=110):           # 右手按鈕；要拍步驟圖就按著拍
    D.append(["down", 2, *p]); wait(ms); shot and D.append(["shot", shot]); off(2)
REC = lambda on=True: D.append(["rec"] if on else ["rec", 0])

js("""(()=>{const G=window.__game,W=(a)=>Math.atan2(Math.sin(a),Math.cos(a));window.T={G,g:G.g,
until:(f,ms)=>new Promise(r=>{const t=performance.now(),h=setInterval(()=>{let v=0;try{v=f()}catch(e){}if(v||performance.now()-t>ms){clearInterval(h);r(v?'ok '+Math.round(performance.now()-t):'逾時')}},16)}),
aim:(f,k=0.07)=>{clearInterval(T.h);if(f)T.h=setInterval(()=>{const o=f(),p=G.g.player;if(o&&p&&!G.g.lock)G.g.cy+=W(Math.atan2(o.x-p.x,o.z-p.z)-G.g.cy)*k},16)},
play:()=>G.g.playing&&!G.g.lock&&!document.body.classList.contains('busy')};// 放開時圖示可能剛好被換掉，共用錄影器就收不到放開事件、圓點會留在畫面上：改看 pointerup 自己收
const dot=(x,y)=>[...document.querySelectorAll('html>div>div')].filter(d=>d.style.borderRadius==='50%'&&d.style.transform===`translate(${x}px, ${y}px)`);
addEventListener('pointerup',e=>{for(const d of [...document.querySelectorAll('html>div>div')])if(d.style.borderRadius==='50%'){const m=/translate\\(([-\\d.]+)px, ([-\\d.]+)px/.exec(d.style.transform);if(m&&Math.hypot(m[1]-e.clientX,m[2]-e.clientY)<4){d.style.transition='opacity .3s';d.style.opacity=0}}},true);
addEventListener('touchstart',e=>setTimeout(()=>{for(const t of e.changedTouches)for(const d of dot(t.clientX,t.clientY)){d.style.transition='none';d.style.opacity=1}}),true);return 'ok'})()""".replace('\\\\','\\'))
GO = lambda ms=25000: (wait(1500), until("T.play()", ms), wait(250))   # 換場真的結束才按，太早按會被換場清掉
# 1 開始、破殼
REC(); cap("按一下就開始"); wait(1300); D.append(["down", 1, 0.149, 0.847]); wait(260); off(); wait(500); cap(""); wait(900)
until("T.g.input.enabled&&T.g.noSkip", 8000); cap("點三下，敲開蛋殼"); wait(700)
for i in range(3):
    D.append(["down", 1, 0.52, 0.60]); wait(110)
    if i == 1: D.append(["shot", "01"])
    off(); wait(750)
wait(2600); cap(""); wait(200); REC(False); GO()
# 2 拖曳走路、第一口
REC(); cap("手指拖曳，往哪都能走"); wait(400); push(); wait(1500); D.append(["shot", "02"]); until("T.g.bug.on", 15000); wait(700)
cap("大按鈕：靠近就咬"); wait(500); press(ACT); wait(900); REC(False); until("T.g.eatable", 25000); REC(); wait(250); press(ACT, "03"); wait(1000); cap(""); wait(300); REC(False)
# 3 躲藏
until("T.g.nook", 30000); REC(); cap("跟著橘色標記，躲進草叢"); until("T.g.nook&&T.g.nook.in", 12000); wait(900); D.append(["shot", "04"]); off(); wait(1900); cap(""); wait(200); REC(False)
# 4 長大：閃開、咬
js("T.G.jump(6);'ok'"); GO(); js("T.aim(()=>T.g.focus??T.g.objective,0.06);'ok'"); push(); until("T.g.focus&&T.g.focus.dist(T.g.player)<26", 40000)
REC(); cap("長大了！地上變紅就閃開"); until("T.g.ctx==='dodge'&&T.g.actors.some(a=>a.danger&&a.danger.left<0.55)", 15000); press(ACT); wait(1000)
cap("趁牠喘氣，從側面咬"); until("T.g.ctx==='bite'&&T.g.focus&&T.g.focus.gap(T.g.player.x,T.g.player.z)<T.g.player.front+2.5", 7000); press(ACT); wait(600); press(ACT); wait(600); press(ACT); wait(1700); off(); cap(""); wait(200); REC(False)
# 5 大遷徙：叼
js("T.aim(null);T.G.jump(10);'ok'"); GO(); js("T.aim(()=>T.g.objective,0.05);'ok'"); push(); until("T.g.objective&&Math.hypot(T.g.objective.x-T.g.player.x,T.g.objective.z-T.g.player.z)<14", 30000)
REC(); cap("新動作：叼起孩子"); until("T.g.ctx==='lift'", 12000); wait(350); press(ACT); until("T.g.held", 3000); wait(1300)
cap("游過大河，送牠上岸"); until("T.g.player.afloat", 20000); wait(1800); D.append(["shot", "05"])
until("T.g.ctx==='dodge'&&([...T.g.hazards,...T.g.actors.map(a=>a.danger)].some(d=>d&&d.left<0.55))", 7000); press(ACT); wait(1200); cap("")
until("!T.g.held||T.g.ctx==='dodge'&&([...T.g.hazards,...T.g.actors.map(a=>a.danger)].some(d=>d&&d.left<0.55))", 9000); press(ACT); until("!T.g.held", 25000); wait(600); off(); wait(1200); REC(False)
# 6 每天的狩獵
js("(()=>{const s=T.G.save;T.aim(null);s.hatched=s.done=s.far=true;s.cp=13;s.h.relic={horn:1,claw:1,feather:1,ribs:1,scute:1};s.h.seen=['rex','raptor','edmonto','trike','anky','croc','titan'];s.h.sd=7;s.h.sf=10;s.h.fam.age=4;T.G.home();return 'ok'})()"); wait(2500)
REC(); cap("每天都有新的狩獵"); wait(1900); D.append(["down", 1, *HUNT]); wait(150); D.append(["shot", "06"]); off(); wait(1600); cap("選好就出發"); wait(1800); D.append(["big"]); wait(1500); cap(""); wait(200); REC(False)
json.dump({"tag": "tut", "rec": 1, "w": 960, "h": 444, "dpr": 1.3334, "max": 290, "query": "?q=mid", "music": "E:/1000_claude/realgames/rex-rising/public/audio/m_dawn.m4a", "vol": 0.5, "crf": 31, "do": D}, open("tutorial/record.json", "w", encoding="utf8", newline=""), ensure_ascii=False, indent=0)
print(len(D), "步")

# 封面：南方平原的日出，暴龍一家與長頸龍（沒有介面）
C = """(()=>{const g=window.__game.g,p=g.player,A=g.actors.filter(a=>a!==p),T=A.filter(a=>a.kind==='titan'),R=A.filter(a=>a.kind==='rex'),X=16,Z=247,h=2.35;g.lock=true;g.tick=null;g.focus=null;p.data.auto=true;for(const a of g.actors){a.brain=null;a.stop();a.threat(null)}for(const h of [...g.hazards])h.end();g.hazards.clear();p.place(X,Z,2.35);T[3].place(X-16,Z+18.5,2.05);T[2].place(X-62,Z+72,1.9);T[1].place(X+52,Z+66,1.9);T[0].place(X-110,Z+100,1.7);R[0].place(X-10,Z+3.5,2.3);R[1].place(X-22,Z+13,2.4);R[2].place(X+80,Z-60,0);p.roar(3.4,'roar',0);g.cineT=0;g.cine=(t,pos,look)=>{pos.set(X+0.4,h+1.5,Z-13.2);look.set(X-1.6,h+3.7,Z);return 47};for(const e of document.body.children)if(e.id!=='c'&&!e.querySelector('#c'))e.style.visibility='hidden';return A.length})()"""
json.dump({"tag": "cover", "w": 1280, "h": 720, "dpr": 1, "max": 90, "query": "?q=high", "do": [["js", "window.__game.jump(13);'ok'"], ["wait", 9000], ["js", C], ["wait", 1500], ["shot", "cover"], ["wait", 500], ["shot", "cover2"]]}, open("tutorial/cover.json", "w", encoding="utf8", newline=""), ensure_ascii=False, indent=0)
