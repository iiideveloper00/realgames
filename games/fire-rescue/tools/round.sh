#!/usr/bin/env bash
# 每輪修改後只排這一件（不獨佔、不打包 APK）：建正式版 → 小螢幕與小孩亂玩 → 這輪需要的其他工具，全部用打包好的檔案跑。
#   python ../_shared/heavy.py -- bash tools/round.sh                       只建置＋亂玩兩種
#   python ../_shared/heavy.py -- bash tools/round.sh "long.mjs http://localhost:5317/?fresh 4 stay" dist.mjs
R=/e/1000_claude/realgames/fire-rescue; W=E:/1000_claude/realgames; cd $R; O=.shots/round; rm -rf $O; mkdir -p $O
npm run build > $O/build.log 2>&1 || { tail -n 20 $O/build.log; exit 1; }
for m in small kid; do node $W/_shared/review/tools/probe.mjs fire-rescue $W/fire-rescue/dist $W/fire-rescue/$O $m > $O/$m.log 2>&1; tail -n 1 $O/$m.log; done
[ $# = 0 ] && exit 0
node node_modules/vite/bin/vite.js preview --port 5317 --strictPort --outDir dist > $O/preview.log 2>&1 & PV=$!; trap 'kill $PV 2>/dev/null' EXIT; sleep 3
for t in "$@"; do echo "== $t"; n=${t%%.*}; node tools/$t > $O/$n.log 2>&1; tail -n 5 $O/$n.log | cut -c1-300; done
