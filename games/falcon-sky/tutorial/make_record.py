"""建立入口網站的單指操作錄影腳本。只輸出 JSON，不啟動瀏覽器。"""
import json
from pathlib import Path

D = Path(__file__).parent
ROOT = D.parent.as_posix()
def js(s):
    return ['js', '(async()=>{const G=window.__game;' + s + ';return G.sim.phase})()']

def shot(n):
    return ['shot', '%02d' % n]

def wait(s):
    return js('await G.until(()=>'+s+')')

def fly(i):
    return js('G.start(%d);await G.until(()=>G.sim.mi===%d&&G.sim.phase==="fly"&&!document.querySelector("#hud.hide"))' % (i, i))

def press():
    return js('G.press("#tuck")')

ready = wait('G.sim.cruise.ready')
do = [js("""G.until=async f=>{for(let i=0;i<600;i++){if(f())return;await new Promise(r=>setTimeout(r,50))}throw Error('等待畫面逾時')};
G.press=q=>{const b=document.querySelector(q);if(!b||!b.getBoundingClientRect().width)throw Error(q);b.click()};
await G.until(()=>G.ready&&!G.hud.cover);G.set({mission:0,stage:0,pts:0,prey:0,done:false,stars:[],cnt:{},at:undefined});await G.toTitle()"""),
      ['wait',950], ['rec'], shot(1), js('G.press("#panel .main")'),
      wait('G.sim.phase==="fly"&&G.sim.cruise.ready'), shot(3), press(),
      wait('G.sim.cruise.nearNest'), shot(4), press(), ['wait',2700], ['rec',0],
      fly(1), ['rec'], ['wait',2250], shot(2), ready, press(), ['wait',800], ['rec',0],
      fly(2), ['rec'], ready, shot(5), press(), ['wait',1200], ['rec',0],
      fly(14), ['rec'], ready, shot(9), press(), ['wait',1400], ['rec',0],
      fly(12), js('await G.bot();G.step(45,1/60,s=>s.cur.id==="drop");await G.bot(false);G.manual(false)'),
      ['rec'], ready, shot(7), press(), ['wait',2000], ['rec',0],
      fly(13), ['rec'], ['wait',1800], shot(8), ['wait',1100], ['rec',0],
      js('G.set({mission:12,stage:12,done:true,pts:40});await G.toTitle();G.press("#panel .chapters")'),
      ['wait',700], ['rec'], shot(6), js('G.press("#panel button[aria-label=今日飛行]")'), ['wait',5500], ['rec',0]]
(D/'record.json').write_text(json.dumps(dict(tag='tut',rec=1,w=960,h=444,dpr=1.3334,max=200,
    music=ROOT+'/public/audio/soar.m4a',vol=.5,crf=30,do=do),ensure_ascii=False),encoding='utf8')
