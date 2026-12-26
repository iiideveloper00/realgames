#!/usr/bin/env bash
# 一次排隊跑完整套回歸，分批跑、每批幾個頁面同時跑（一次只開一個瀏覽器），輸出各自的記錄檔到 shots/log/
cd "$(dirname "$0")/.."; mkdir -p shots/log; T=tests/play
run() { local n=$1 s=$2; shift 2; timeout "$s" node tools/shot.mjs "$@" > "shots/log/$n.txt" 2>&1; echo "$n 結束碼 $?"; }
for b in ${@:-a b c d}; do case $b in
  a) run a 300 $T/play1.mjs $T/play2.mjs $T/play3.mjs $T/play4.mjs & ;;
  b) run b 300 $T/play5.mjs $T/play6.mjs $T/grow.mjs $T/quit.mjs & ;;
  c) TYPES_=${TYPES_:-shower,rally,meteor} run c 320 $T/daily.mjs $T/daily2.mjs $T/daily3.mjs $T/daily4.mjs & ;;
  d) TOUCH=1 W=844 H=390 D=2 run d 200 $T/phone.mjs $T/phone2.mjs & ;;
  l) (node node_modules/vite/bin/vite.js --port 5416 --strictPort > .tmp/dev.txt 2>&1 & A=$!; for i in $(seq 1 40); do curl -sf -o /dev/null http://localhost:5416/ && break; sleep .5; done; URL_=http://localhost:5416/ run l 200 $T/leak.mjs; kill $A) & ;;   # 要直接讀原始檔，正式版沒有，所以另開開發伺服器
  e) run e 200 $T/sys.mjs $T/sci.mjs $T/pit.mjs $T/neat.mjs & ;;
esac; [ "$(jobs -rp | wc -l)" -ge 1 ] && wait -n; done; wait
grep -hE "FAIL|pageerror|\[error\]" shots/log/*.txt | head -30
