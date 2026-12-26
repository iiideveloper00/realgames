#!/usr/bin/env bash
# 新舊版載入時間對照：bash tools/ab.sh <舊提交>。先把舊版打包到 shots/old，再和 dist 輪流各量兩次（電腦忙不忙都一起承受）
cd "$(dirname "$0")/.."; R=${1:-76c84f3}; rm -rf shots/old_src shots/old; mkdir -p shots/old_src
git -c safe.directory='*' archive "$R" src public index.html vite.config.ts package.json tsconfig.json 2>/dev/null | tar -x -C shots/old_src
(cd shots/old_src && node ../../node_modules/vite/bin/vite.js build --outDir ../old --emptyOutDir) > shots/old.log 2>&1 || { tail -5 shots/old.log; exit 1; }
node node_modules/vite/bin/vite.js preview --outDir shots/old --port 5318 --strictPort --bypass-lock > /dev/null 2>&1 & V=$!; trap 'kill $V' EXIT; sleep 2
for n in 1 2; do for q in "舊 5318" "新 5316"; do set -- $q; echo "── $1"; timeout 70 node tools/stall.mjs "http://localhost:$2/?slow=4" 900 3 < /dev/null | grep -E "^(按出發|等進度|卡頓|標記)" | sed -E 's/p0\.(6[3-9]|7[1-9]|8[1-9])@[0-9]+ //g'; done; done
