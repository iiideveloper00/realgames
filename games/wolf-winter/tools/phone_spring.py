"""把春天四章加進手機門檻量測的場景（phone_wolf-winter.json，自己這一份）。重跑不會重複加。
  python -X utf8 tools/phone_spring.py"""
import json
from pathlib import Path
P = Path(__file__).resolve().parents[2] / '_shared/review/tools/phone_wolf-winter.json'
q = json.loads(P.read_text(encoding='utf-8')); d = q['do']
i = next((n for n, x in enumerate(d) if x[0] == 'js' and 'untilTrip' in x[1]), None)
if i is not None: d = d[:i - 1]
js = "(async()=>{try{const G=window.__game;await G.untilTrip('%s',%d,{story:%d},'%s',1);const g=G.g;g.onDebug=null;g.input.fake=false;g.input.reset();return 'ok '+G.g.state+' '+(G.g.mission&&G.g.mission.step)}catch(e){return 'ERR '+e.message}})()"
for name, t, m, st in [('出門', 'cub', 7, 'leap'), ('浮冰', 'floe', 8, 'chase'), ('兩家人', 'sow', 9, 'sneak'), ('守領地', 'stand', 10, 'waves')]:
    d += [["cpu", 1], ["js", js % (t, m, m, st)], ["cpu", 4], ["wait", 2500], ["mark"], ["wander", 9, 99, "x"], ["fps", f"{name}_慢4倍"], ["shot", name]]
q['do'] = d; q['max'] = 460; P.write_text(json.dumps(q, ensure_ascii=False), encoding='utf-8'); print(len(d), '步')
