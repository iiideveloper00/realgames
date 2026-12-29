# 截圖：bash tools/shot.sh <標籤> '<json 步驟陣列>' [w h dpr]。用正式版 dist，輸出 artifacts/shots/
D=E:/1000_claude/realgames; cd $D/termite-city; mkdir -p artifacts/shots; T=artifacts/shots/_$1.json
echo "{\"tag\":\"$1\",\"w\":${3:-915},\"h\":${4:-412},\"dpr\":${5:-1.75},\"cpu\":1,\"max\":150,\"do\":$2}" > $T
rm -f artifacts/shots/termite-city_$1_*.jpg; HEAVY_MIN_C_GB=3 python ../_shared/heavy.py -- node ../_shared/review/tools/probe.mjs termite-city dist artifacts/shots play:$T
python -c "
import json;j=json.load(open('artifacts/shots/termite-city_$1.json',encoding='utf-8'));print('錯誤',list(dict.fromkeys(j['errors']))[:8]);[print(e) for e in j['ev']];print({k:(v if not isinstance(v,dict) else {a:v[a] for a in ('avg','max') if a in v}) for k,v in j['fps'].items()})"
