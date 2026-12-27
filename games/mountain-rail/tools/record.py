"""產生 tutorial/record.json（教學影片腳本）。改這支，不要手改 json。"""
import json
W = lambda c, ms=30000: ["js", "(async()=>{const g=__game.g,t=performance.now();while(!(" + c + ")&&performance.now()-t<" + str(ms) + ")await new Promise(r=>setTimeout(r,25));return [Math.round(g.sim.s),+g.sim.v.toFixed(1),Math.round(performance.now()-t)]})()"]
def cap(s, at="bottom:30%"):  # 字幕放在不擋按鈕、儀表的地方
    k, v = at.split(":"); o = "bottom" if k == "top" else "top"
    return [["cap", s], ["js", f"(()=>{{const c=document.getElementById('__cap').style;c.{o}='auto';c.{k}='{v}'}})()"]]
def pull(x, y0, y1, shot=None, hold=500, n=8, ms=45):
    L = [["down", 1, x, y0], ["wait", 220]] + [z for i in range(1, n + 1) for z in (["move", 1, x, round(y0 + (y1 - y0) * i / n)], ["wait", ms])]
    return L + ([["wait", 120], ["shot", shot]] if shot else []) + [["wait", hold], ["up", 1]]
def press(x, y, shot=None, hold=350): return [["down", 1, x, y], ["wait", hold]] + ([["shot", shot]] if shot else []) + [["up", 1]]
KNOW = "g.save.seen=[...new Set([...g.save.seen,'x:regUp','x:regDown','x:brkUp','x:brkDown','x:cord','x:look','x:cam','x:mini','x:coal','x:water','x:sand'])];"  # 第一段教完以後，影片裡就不再停下來等
run = lambda c: ["js", "(()=>{const G=__game,g=G.g;" + KNOW + "g.auto=true;G.run(400," + json.dumps(c) + ");g.auto=false;const I=g.ui.inp;return [Math.round(g.sim.s),+g.sim.v.toFixed(1),I.reg,I.brake,g.st]})()"]
lever = lambda r, b: ["js", f"(()=>{{const g=__game.g,I=g.ui.inp;I.reg={r};I.brake={b};g.sim.brake={b};g.sim.bc.fill({b});g.ui.sync();return g.sim.v}})()"]
do = [["wait", 1200], ["js", "(()=>{__game.g.auto=false;return innerWidth+'x'+innerHeight})()"],
 ["rec"], *cap("按「出發」"), ["wait", 1500], *press(110, 362), ["wait", 700], ["cap", ""], ["wait", 2900],
 *cap("往上推：開車"), ["wait", 900], *press(92, 404, "01", 200), *pull(92, 404, 212, None, 600), ["wait", 900], ["cap", ""],
 W("g.ghostK==='cord'||g.sim.s>165", 14000), ["wait", 400], *cap("往下拉：鳴笛"), ["wait", 600], *pull(787, 215, 300, None, 900), ["wait", 700], ["cap", ""],
 W("g.ghostK==='look'", 7000), *cap("左右滑：看風景"), ["wait", 700], ["down", 1, 400, 205], *[z for x in (440, 490, 540, 590, 620, 580, 530, 480, 440) for z in (["move", 1, x, 205], ["wait", 90])], ["up", 1], ["wait", 500], ["cap", ""],
 W("g.sim.s>236"), *cap("有水牛！拉汽笛"), ["wait", 800], *pull(787, 215, 300, "02", 900), ["wait", 2600], ["cap", ""], ["rec", 0],
 run("g.sim.s>747"), lever(0, 0), ["wait", 350],
 ["rec"], *cap("到站：拉煞車", "top:17%"), W("g.sim.s>760", 9000), *pull(900, 404, 262, "03", 10, 8, 40)[:-1], W("g.sim.v<.25", 14000), ["js", "(()=>{const g=__game.g;return ['停站',Math.round(g.sim.s),!!g.dw]})()"], ["wait", 300], ["up", 1], ["wait", 400], *cap("停好，客人上車", "top:17%"), ["wait", 3600], ["cap", ""], ["rec", 0],
 run("g.sim.s>1010"), lever(.5, 0), ["wait", 400], ["rec"], ["wait", 1800], *cap("想休息：按暫停"), ["wait", 900], *press(924, 37), ["wait", 1300], ["shot", "05"], ["wait", 900], ["text", "繼續開"], ["cap", ""], ["wait", 1600], ["rec", 0],
 run("g.st!=='drive'"), ["wait", 600], ["rec"], *cap("到站，拿星星", "bottom:1%"), ["wait", 3900], ["cap", ""], ["text", "車站"], ["wait", 2600],
 *cap("每天三班新的車"), ["wait", 900], *press(218, 362, None, 220), ["cap", ""], ["wait", 1700], ["shot", "06"], ["wait", 1500], ["rec", 0],
 # 雪山線：真的用手指按住雪人（雪人在畫面上的位置：原速從 474 公尺開始量過）
 ["js", "(()=>{const G=__game,g=G.g;Object.assign(g.save.stars,{m1:3,m2:3,m3:3,m4:3});g.save.seen=g.save.seen.filter(k=>k!=='aim');g.auto=true;G.go(4);G.run(400,'g.sim.s>474');g.auto=false;const I=g.ui.inp;I.reg=.45;I.brake=0;g.sim.brake=0;g.sim.bc.fill(0);g.ui.sync();return g.sim.s})()"], ["wait", 500],
 ["rec"], *cap("新路線：雪山線"), ["wait", 1700], *cap("按住雪人，噴雪"), ["wait", 300], ["down", 1, 524, 178], *[z for x, y in ((545, 172), (580, 166), (620, 158), (655, 152), (685, 146)) for z in (["wait", 480], ["move", 1, x, y])], ["wait", 500], ["up", 1],
 W("g.sim.s>540", 9000), ["wait", 200], ["down", 1, 452, 186], ["wait", 1300], ["shot", "04"], ["move", 1, 440, 190], ["wait", 1500], ["up", 1], ["cap", ""], ["wait", 1700], ["rec", 0]]
json.dump({"tag": "tut", "rec": 1, "w": 960, "h": 444, "dpr": 1.3334, "max": 190, "crf": 20, "music": "E:/1000_claude/realgames/mountain-rail/public/audio/ride.m4a", "vol": 0.55, "do": do}, open("tutorial/record.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
print(len(do), "步")
