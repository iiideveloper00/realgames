#!/usr/bin/env bash
# 改前改後：第一階段的舊版（OLD_ 指到它的資料夾）和現在的版本，都用建置後的檔案，在同一次排隊裡交替量，機器負載才一樣
# 用法 OLD_=/d/.../p1 bash tools/perf_ab.sh 1      每輪約 3 分鐘；檔案不存在才建置
cd "$(dirname "$0")/.."; mkdir -p shots/log; ME=$PWD; V="$ME/node_modules/vite/bin/vite.js"
[ -f "$OLD_/dist/index.html" ] || (cd "$OLD_" && node "$V" build > "$ME/shots/log/ab_build.txt" 2>&1) || tail -5 shots/log/ab_build.txt
(cd "$OLD_" && exec node "$V" preview --port 5391 --strictPort > /dev/null 2>&1) & A=$!
(exec node "$V" preview --port 5312 --strictPort > /dev/null 2>&1) & B=$!
sleep 2
for r in ${@:-1 2}; do for v in old new; do p=$([ $v = old ] && echo 5391 || echo 5312); URL_=http://localhost:$p/ KEYS=base,drive timeout 110 node tools/shot.mjs tests/play/perf.mjs > shots/log/ab_${v}_$r.txt 2>&1; done; done
kill $A $B 2>/dev/null
for r in ${@:-1 2}; do grep -H "平均" shots/log/ab_*_$r.txt | sed 's#shots/log/##'; grep -HE "FAIL|pageerror" shots/log/ab_*_$r.txt | head -4; done; true
