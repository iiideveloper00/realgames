# 一格限流器裡依序跑多個「環境變數…:腳本」；開頭先把目前的程式建到自己的資料夾（約 1 秒），不同批互不干擾。結果寫 .tmp/b_名字.txt
# 用法：python ../_shared/heavy.py -- bash tools/batch.sh "SET=rig t_new" "WHAT=m5 t_play"
# 開發中的修改放 .tmp/wip/（有這個資料夾就建它），測過再同步回 src/，src/ 隨時是能玩的版本
# 特殊工作：build＝型別檢查；prof＝之後的測試改用沒壓縮的版本（看得到函式名稱）。BASE=資料夾 時不重建，直接測那份舊版（比較改前改後用）
# 自己的名額先跑比較急的：.tmp/swap 一行一件；被換掉的工作記到 .tmp/displaced，之後再補排
if [ -z "$BASE" ] && [ -s .tmp/swap ]; then printf '%s\n' "$@" >> .tmp/displaced; mv .tmp/swap .tmp/swap_ran; mapfile -t J < .tmp/swap_ran; set -- "${J[@]}"; echo "先跑：$*"; fi
# .tmp/extra 一行一件：搭下一個輪到的名額一起跑，不必另外排隊
if [ -z "$BASE" ] && [ -s .tmp/extra ]; then mv .tmp/extra .tmp/extra_ran; mapfile -t J < .tmp/extra_ran; set -- "$@" "${J[@]}"; fi
if [ -n "$BASE" ]; then export DIST="$BASE"; echo "用既有版本 $DIST"
else R=.; [ -d .tmp/wip/src ] && R=${TREE:-.tmp/wip}; export DIST=".tmp/dist_$(date +%H%M%S)_$$"; for n in 1 2 3 4 5 6; do npx vite build $R --outDir "$PWD/$DIST" --emptyOutDir 2>&1 | grep -iE "error|built"; [ -f "$DIST/index.html" ] && break; sleep 4; done # 兩批同時開工時 Vite 只准一個建置，等一下再試
  [ -f "$DIST/index.html" ] || { echo "ERR 建置失敗，後面都不跑"; exit 1; }; fi
for j in "$@"; do
  if [ "$j" = build ]; then npx tsc --noEmit -p ${R:-.} | head -5; continue; fi
  if [ "$j" = prof ]; then export DIST="${DIST}_full"; npx vite build ${R:-.} --minify false --outDir "$PWD/$DIST" --emptyOutDir 2>&1 | grep -iE "error|built"; continue; fi
  f=".tmp/b_$(echo "$j" | tr -c 'A-Za-z0-9\n' '_').txt"; env ${j% *} timeout ${TMO:-150} node tools/shot.mjs "tools/${j##* }.mjs" > "$f" 2>&1; echo "== $j"; grep -v "404 /favicon\|^ready" "$f" | cut -c1-${CUT:-1500}
done
