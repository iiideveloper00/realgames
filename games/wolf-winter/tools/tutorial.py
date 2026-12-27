"""產生教學錄影腳本 tutorial/record.json。之後改版：改這裡 → python tools/tutorial.py → 用共用錄影器重錄 → python tools/tutorial.py pick
錄：python -X utf8 ../_shared/heavy.py -- node ../_shared/review/tools/probe.mjs wolf-winter <dist> tutorial/out play:tutorial/record.json"""
import json, pathlib, shutil, sys
D = pathlib.Path(__file__).resolve().parent.parent / 'tutorial'; SPRING = 'spring' in sys.argv
GO, HIT, NOSE, CMD, PAUSE = (.106, .803), (.938, .869), (.843, .890), (.761, .782), (.957, .088)
do = []; js = lambda s: do.append(['js', s]); wait = lambda ms: do.append(['wait', ms]); cap = lambda s='', top=False: do.append(['cap', s] + (['top'] if top else [])); rec = lambda on=True: do.append(['rec'] if on else ['rec', 0]); shot = lambda n: do.append(['shot', n])
until = lambda c, ms=20000: js(f"T.until(()=>{c},{ms})")
def press(p, i=2, ms=120, pic=None):
    do.append(['down', i, *p]); wait(ms)
    if pic: shot(pic)
    do.append(['up', i])
def push(x=.15, y0=.74, y1=.56):   # 左手拇指慢慢往前推，按著不放
    do.append(['down', 1, x, y0])
    for k in range(1, 7): do.append(['move', 1, x + .004 * k, y0 + (y1 - y0) * k / 6]); wait(28)
lift = lambda: do.append(['up', 1])

# 小幫手：等到某個狀態、鏡頭慢慢對準目標（等於右手滑一下轉視角）、把測試用的自動操作關掉換真手指
js("""(()=>{const G=__game,g=G.g;window.T={g,S:G.S,h:0,
until:(f,ms)=>new Promise(r=>{const t=performance.now(),h=setInterval(()=>{let v=0;try{v=f()}catch(e){}if(v||performance.now()-t>ms){clearInterval(h);r(v?'ok '+Math.round(performance.now()-t):'逾時 '+(g.mission&&g.mission.step))}},16)}),
aim:(f,k=.05)=>{clearInterval(T.h);if(f)T.h=setInterval(()=>{const o=f(),p=g.player.pos;if(!o||g.inCine)return;const a=Math.atan2(o.x-p.x,o.z-p.z)-g.camYaw;g.camYaw+=Math.atan2(Math.sin(a),Math.cos(a))*k},16)},
hand:()=>{g.onDebug=null;g.input.fake=false;g.input.reset();g.lastOrder=null},
far:(o)=>Math.hypot(o.x-g.player.pos.x,o.z-g.player.pos.z),
lit:()=>g.state==='play'&&!g.inCine};return 'ok'})()""")
# 1 開始
rec(); cap('按一下就開始'); wait(1300); press(GO, 1, 260, '01'); wait(900); cap(); wait(300); rec(False)
until("T.lit()&&T.g.mission.step==='move'", 16000); wait(500)
# 2 移動
rec(); cap('左手往前推'); wait(500); push(); wait(1500); shot('02'); until("T.g.mission.step==='meet'", 14000); cap(); wait(2300); rec(False)
until("T.g.mission.step==='howl'&&T.lit()", 14000); wait(500)
# 3 嚎叫找家人
rec(); cap('嚎叫，家人會回應'); wait(900); press(HIT, 2, 160); wait(1500); shot('03'); wait(1700); cap(); wait(200); rec(False)
until("T.g.mission.step==='fir'&&T.lit()&&T.g.player.howlT<=0", 14000)
rec(); cap('按鼻子，氣味會帶路'); wait(600); press(NOSE, 2, 160); wait(2600); cap(); rec(False); lift()
# 4 獵鹿：包抄 → 撲
js("__game.until(1,0,'flank',0).then(()=>{T.hand();return 'ok'})"); wait(900)
rec(); cap('往左甩，家人去包抄'); wait(700); do.append(['down', 2, *CMD]); wait(260)
for k in range(1, 6): do.append(['move', 2, CMD[0] - .015 * k, CMD[1]]); wait(40)
wait(350); do.append(['up', 2]); wait(2000); cap(); rec(False)
js("__game.until(1,0,'bay',.2).then(()=>{T.hand();T.aim(()=>T.g.target&&T.g.target.pos,.08);return 'ok'})"); wait(500)
rec(); cap('繞到旁邊，靠近就撲'); push(); until("T.g.target&&T.far(T.g.target.pos)<3.6", 9000); press(HIT, 2, 130, '04'); wait(900); until("T.far(T.g.target.pos)<3.6", 3000); press(HIT, 2, 130); wait(1000); until("T.g.mission.step==='down'||T.far(T.g.target.pos)<3.6", 3000); press(HIT, 2, 130); lift(); cap(); wait(2600); rec(False)
# 5 春天：做給小狼看
js("__game.untilTrip('cub',7,{story:7},'leap',.1).then(()=>{T.hand();const l=T.g.mission.L;T.aim(()=>({x:l.p.x+Math.sin(l.yaw)*7,z:l.p.z+Math.cos(l.yaw)*7}),.09);return T.g.mission.step})"); until("T.lit()", 9000); wait(500)
rec(); cap('小狼會學你'); until("T.g.mission.eyes.length>=3", 9000); wait(900); cap('牠們看著你，就跳一次'); push(); until("Math.abs(T.g.mission.rel(T.g.player.pos).f)<3.1", 6000); press(HIT, 2, 130, '05'); js("T.aim(null)"); wait(500); lift(); wait(900); cap('牠們會跟著學'); wait(5400); cap(); wait(200); rec(False)
# 6 休息
js("(async()=>{T.aim(null);const S=T.S;Object.assign(S,{m:10,cp:0,den:true,done:true,run:null,food:.7});for(const k of ['home','pine','meadow','ford','east'])S.land[k]=Math.max(S.land[k]||0,3);await T.g.enterDen();return T.g.state})()"); wait(1500)
js("(async()=>{for(let i=0;i<8&&!document.querySelector('.dn nav');i++){const b=document.querySelector('.panel.on .card,.panel.on .btn.main');b&&b.click();await new Promise(r=>setTimeout(r,1300))}return !!document.querySelector('.dn nav')})()"); wait(900)
# 6 每天的新內容
rec(); cap('每天都有新的路', True); wait(2000); js("(()=>{const b=document.querySelector('[data-go=day]').getBoundingClientRect();return [(b.x+b.width/2)/innerWidth,(b.y+b.height/2)/innerHeight]})()"); press((.711, .501), 1, 240, '06'); wait(1500); cap(); rec(False)
until("T.lit()", 16000); wait(700)
rec(); push(); wait(1600); lift(); cap('想休息就按暫停'); wait(700); press(PAUSE, 1, 160); wait(1800); cap('進度會自己記住'); wait(2000); cap(); wait(200); rec(False)
# 封面：找回全家的那個傍晚，黑狼仰頭長嚎。不要介面
COVER = """(async()=>{const G=__game,g=G.g;G.S.tier='high';g.setTier('high');Object.assign(G.S,{den:true,done:true,run:null});await G.until(0,3,'howl',0).catch(()=>0);g.onDebug=null;g.input.fake=true;g.input.reset();g.mission.tick=()=>{};g.stage.sky.set('dusk');g.snowAmt=.5;
const P=g.player,X=-207,Z=-151,f=2.4,B=[[-1.75,-.9,.15],[.95,-1.35,-.25],[2.6,-3.0,-.35]];P.place(X,Z,f);P.pose({});[...g.mates,...g.pups].forEach((m,i)=>{const[a,b,t]=B[i%3];m.here=true;m.mind=()=>{};m.place(X+Math.cos(f)*a+Math.sin(f)*b,Z-Math.sin(f)*a+Math.cos(f)*b,f+t);m.pose({});m.look(null);if(i===1)m.howl(60)});
g.cine(999,(t,k,C)=>{const y=g.env.ground(X,Z),a=f+.5,r=a+Math.PI/2,s=Math.sin,c=Math.cos;C.pos.set(X+s(a)*2.9,y+.5,Z+c(a)*2.9);C.look.set(X+s(r)*.12,y+1.02,Z+c(r)*.12);C.fov=48;P.look({x:C.pos.x+s(r)*1.2,y:C.pos.y+.2,z:C.pos.z+c(r)*1.2})});g.hud.cine(false);document.getElementById('ui').style.visibility='hidden';return g.state+' '+g.mates.length})()"""
(D / 'cover.json').write_text(json.dumps({'tag': 'cover', 'w': 1280, 'h': 720, 'dpr': 1, 'max': 90, 'do': [['big'], ['wait', 4000], ['js', COVER], ['wait', 3500], ['shot', 'cover'], ['wait', 700], ['shot', 'cover2']]}, ensure_ascii=False, indent=0), encoding='utf-8')
D.mkdir(exist_ok=True)
if 'pick' in sys.argv:
    out = D / 'out'
    for f in out.glob('wolf-winter_tut_*_0?.jpg'): shutil.copy(f, D / (f.stem[-2:] + '.jpg'))
    shutil.copy(out / 'wolf-winter_tut.mp4', D / 'tutorial.mp4'); print('ok')
else:
    (D / 'record.json').write_text(json.dumps({'tag': 'tut', 'rec': 1, 'w': 960, 'h': 444, 'dpr': 1.3334, 'max': 280, 'crf': 31, 'music': 'E:/1000_claude/realgames/wolf-winter/public/audio/m_calm.mp3', 'vol': .55, 'do': do}, ensure_ascii=False, indent=0), encoding='utf-8'); print(len(do), '步')
