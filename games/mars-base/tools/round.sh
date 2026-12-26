#!/usr/bin/env bash
# 一輪意見改完：建置正式版，用正式版跑「第一次玩＋慢手機」和「鏡頭、地圖、手勢、配音」，再檢查兩種螢幕的版面。同一件工作約 4 分鐘
cd "$(dirname "$0")/.."; mkdir -p shots/log; rm -rf .tmp/new; npm run build -- --outDir .tmp/new --emptyOutDir 2>&1 | grep -E "error|built" ; [ -f .tmp/new/index.html ] || exit 1; rm -rf dist; mv .tmp/new dist   # 建好才換掉，別人不會讀到一半
node node_modules/vite/bin/vite.js preview --port 5413 --strictPort --bypass-lock > /dev/null 2>&1 & A=$!; sleep 1.5; export URL_=http://localhost:5413/
if [ "$1" != fix ]; then
(CPU=4 TOUCH=1 W=640 H=360 D=1.5 timeout 100 node tools/shot.mjs tests/play/start.mjs; echo "start $?") & P1=$!
(TOUCH=1 W=844 H=390 D=1.5 timeout 120 node tools/shot.mjs tests/play/cam.mjs; echo "cam $?") & P2=$!
(TOUCH=1 W=640 H=360 D=1.5 timeout 120 node tools/shot.mjs tests/play/r2.mjs; echo "r2 $?") & P3=$!
wait $P1 $P2 $P3; (CPU=4 TOUCH=1 W=844 H=390 D=1 timeout 150 node tools/shot.mjs tests/play/kid.mjs; echo "kid $?") & P1=$!; (TOUCH=1 W=844 H=390 D=1.5 timeout 150 node tools/shot.mjs tests/play/r3.mjs; echo "r3 $?") & P2=$!; (TOUCH=1 W=844 H=390 D=1.5 timeout 260 node tools/shot.mjs tests/play/r4.mjs > shots/log/r4.txt 2>&1; echo "r4 $?"; cat shots/log/r4.txt) & P3=$!; wait $P1 $P2 $P3
[ "$1" = quick ] && { kill $A 2>/dev/null; exit 0; }
else (TOUCH=1 W=640 H=360 D=1.5 timeout 120 node tools/shot.mjs tests/play/r2.mjs; echo "r2 $?"); fi   # fix：只重跑 r2 和版面
(TOUCH=1 W=844 H=390 D=1.5 timeout 100 node tools/shot.mjs tests/play/less.mjs > shots/log/less.txt 2>&1; echo "less $?") & P1=$!
(TOUCH=1 W=640 H=360 D=1.5 NOTCH=1 TAG=n timeout 100 node tools/shot.mjs tests/play/less.mjs > shots/log/less_n.txt 2>&1; echo "small $?") & P2=$!
wait $P1 $P2; grep -hE "FAIL|版面|\[error" shots/log/less.txt shots/log/less_n.txt | cut -c1-500; kill $A 2>/dev/null; true
