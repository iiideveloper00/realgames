# 交付：開發版同步回 src/ → 型別檢查 → 重建 dist/ → 對 dist/ 做健全檢查。python ../_shared/heavy.py -- bash tools/final.sh
# 可以先排隊：輪到時沒有 .tmp/go（表示還沒看過測試結果），就改跑 .tmp/plan 裡的測試，不會交付
# .tmp/gate 有內容時，先對開發版跑那幾項，有任何 FAIL／ERR 就停下來、不交付
if [ ! -f .tmp/go ]; then echo "還沒核可，改跑測試"; [ -s .tmp/plan ] && { mapfile -t J < .tmp/plan; bash tools/batch.sh "${J[@]}"; }; exit 3; fi
mv .tmp/go .tmp/went
if [ -s .tmp/gate ]; then mapfile -t J < .tmp/gate; bash tools/batch.sh "${J[@]}" | tee .tmp/gate_out; if grep -qE "^(FAIL|ERR)|error TS|error during" .tmp/gate_out || grep -v '^OK' .tmp/gate_out | grep -q '"aboard":0' || [ "$(grep -c '^== ' .tmp/gate_out)" != "${#J[@]}" ]; then echo "把關沒過，不交付"; exit 4; fi; fi
set -e
if [ -d .tmp/wip/src ]; then cp -r .tmp/wip/src/. src/; cp .tmp/wip/index.html index.html; for f in tsconfig.json vite.config.ts; do cmp -s .tmp/wip/$f $f || echo "注意：.tmp/wip/$f 和 $f 不同"; done; fi
npx tsc --noEmit -p . && npx vite build 2>&1 | grep -iE "error|built"; node tools/srchash.mjs write; du -sh dist | cut -f1; echo "已交付到 dist/"; touch .tmp/delivered
set +e; BASE=dist bash tools/batch.sh "X=1 t_smoke" "X=1 t_title" "W=640 H=360 X=1 t_two" "W=640 H=360 X=1 t_open" "W=640 H=360 X=1 t_early" "X=1 t_grip"
