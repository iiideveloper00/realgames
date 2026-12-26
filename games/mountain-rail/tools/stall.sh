#!/usr/bin/env bash
# 量慢手機開場：先做一份沒壓縮的版本（看得到函式名），再跑 shots/stall.txt 裡的每一行（stall.mjs 的參數）
# python ../_shared/heavy.py -- bash tools/stall.sh > shots/stall.log
cd "$(dirname "$0")/.."; npx vite build --minify false --outDir shots/plain --emptyOutDir > shots/plain.log 2>&1 || { tail -20 shots/plain.log; exit 1; }
node node_modules/vite/bin/vite.js preview --outDir shots/plain --port 5317 --strictPort --bypass-lock > /dev/null 2>&1 & V=$!; trap 'kill $V' EXIT; sleep 2
while read -r l; do [ -z "$l" ] && continue; echo "── $l"; timeout 140 node tools/stall.mjs $l < /dev/null; done < shots/stall.txt
