#!/usr/bin/env bash
# 用已經建好的 dist/ 跑完整回歸（預設 a b l：六個任務從頭到尾、成長、離開再回來、記憶體）
cd "$(dirname "$0")/.."; [ -f dist/index.html ] || { echo '先建置'; exit 1; }
stale() { [ ! -f dist/index.html ] || [ -n "$(find src public index.html -type f -newer dist/index.html | head -1)" ]; }
stale && { rm -rf .tmp/new; npm run build -- --outDir .tmp/new --emptyOutDir 2>&1 | grep -E "error|built"; [ -f .tmp/new/index.html ] || exit 1; rm -rf dist; mv .tmp/new dist; }   # dist 比原始檔舊就先重建
rm -rf .tmp/reg; mkdir -p .tmp; cp -r dist .tmp/reg   # 用副本跑，中途重新建置也不受影響
for t in 1 2 3; do   # 伺服器開不起來就再開一次，三次都不行就把原因印出來
  node node_modules/vite/bin/vite.js preview --outDir .tmp/reg --port 5414 --strictPort --bypass-lock > .tmp/srv.txt 2>&1 & A=$!
  for i in $(seq 1 30); do curl -sf -o /dev/null http://localhost:5414/ && break 2; kill -0 $A 2>/dev/null || break; sleep .5; done
  echo "伺服器第 $t 次沒開起來"; cat .tmp/srv.txt; kill $A 2>/dev/null; sleep 1
done
URL_=http://localhost:5414/ bash tools/batch.sh ${@:-a b l}; kill $A 2>/dev/null; true
