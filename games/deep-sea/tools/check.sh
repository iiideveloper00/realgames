#!/bin/bash
# 正式版（dist）總檢查：觸控流程、三任務連玩、三檔畫質。bash tools/check.sh [埠]
P=${1:-5392}; U=http://localhost:$P/; node node_modules/vite/bin/vite.js preview --port $P --strictPort > shots/preview.log 2>&1 & V=$!
for i in $(seq 40); do curl -s -o /dev/null $U && break; sleep .5; done
node tools/touch.mjs --url=$U > shots/touch.log 2>&1 &  A=$!
node tools/play.mjs --url=$U --m=0,1,2 --tag=f > shots/pf.log 2>&1 & B=$!
wait $A $B
for q in 0 1; do node tools/shot.mjs shots/q.json --url=$U --q=$q --out=shots/q$q --dpr=1.5 > shots/q$q.log 2>&1 & W="$W $!"; done; wait $W
kill $V 2>/dev/null
cat shots/touch.log; grep "==\|買\|error" shots/pf.log; cat shots/q0.log shots/q1.log | grep -v PCF
