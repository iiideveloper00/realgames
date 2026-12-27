#!/usr/bin/env bash
# 一次排隊跑多項：python ../_shared/heavy.py -- bash tools/batch.sh [build] auto fail "shot X" ...
# 結果寫到 shots/t_<名稱>.log；測的是 5316 埠的正式版檔案
cd "$(dirname "$0")/.."; # 排到隊時若有 shots/next.txt，就改跑裡面那一行（同一個位置，不必重排）
[ -f shots/next.txt ] && { eval "set -- $(cat shots/next.txt)"; mv shots/next.txt shots/next.done; }; U=http://localhost:5316/; SNAP=${SNAP:-/d/ClaudeTemp/claude/s/155029590937/scratchpad/snapA}
# 5316 沒有人在服務時，自己開正式版預覽，跑完就關
curl -sf -o /dev/null "$U" || { node node_modules/vite/bin/vite.js preview --port 5316 --strictPort --bypass-lock > /dev/null 2>&1 & PV=$!; trap 'kill $PV' EXIT; sleep 2; }
for t in "$@"; do
  case "$t" in
    build) npm run build > shots/build.log 2>&1 || { tail -20 shots/build.log; exit 1; }; rm -f shots/build.want; echo "build ok" ;;
    snap) (cd "$SNAP" && timeout 200 node node_modules/typescript/bin/tsc --noEmit && timeout 200 node node_modules/vite/bin/vite.js build --emptyOutDir --outDir "$OLDPWD/dist") > shots/build.log 2>&1 || { tail -20 shots/build.log; exit 1; }; echo "snap build ok" ;; # 從固定的一份原始碼打包，src 可以同時繼續改
    ready) for _ in $(seq 60); do [ -f shots/build.want ] || break; sleep 1; done; [ -f shots/build.want ] && { echo '打包沒完成'; exit 1; } ;; # 先 touch shots/build.want 再排隊，同時排的測試會等打包好才開始
    cards) node tools/cards.mjs http://localhost:5306/ > shots/cards.log 2>&1; cat shots/cards.log ;; # 要先開著開發伺服器
    looks) timeout 150 node tools/cards.mjs http://localhost:5306/ l-sakura l-maple l-snow l-sea l-stars l-snownight loco coach boiler brake sand view > shots/looks.log 2>&1; cat shots/looks.log ;;
    posters) timeout 100 node tools/cards.mjs http://localhost:5306/ morning dusk night sakura-day sakura-night maple-day maple-night snow-day snow-night > shots/posters.log 2>&1; cat shots/posters.log ;;
    sight) timeout 200 node tools/playtest.mjs sight http://localhost:5306/ > shots/t_sight.log 2>&1; echo "== sight exit $?"; cat shots/t_sight.log ;;
    trace) : > shots/trace.log; for q in shot shot x; do timeout 75 node tools/trace.mjs "$U" $q >> shots/trace.log 2>&1; done; cat shots/trace.log ;; # 停格是誰造成的
    trace1) for k in 1 2; do timeout 75 node tools/trace.mjs "$U" shot > shots/trace$k.log 2>&1; cut -c1-210 shots/trace$k.log | head -40; done ;;
    nights) timeout 60 node tools/cards.mjs http://localhost:5306/ night sakura-night maple-night snow-night > shots/nights.log 2>&1; cat shots/nights.log ;;
    go1) for k in 1 2; do timeout 60 node tools/stall.mjs "$U" 2000 14 > shots/go1_$k.log 2>&1; grep -E '^(按出發|首頁到|等進度|開車|卡頓|錯誤)' shots/go1_$k.log; done ;; # 正式版、慢四倍，首頁停兩秒就按出發
    probe\ *) m=${t#probe }; mkdir -p shots/probe; timeout 170 node ../_shared/review/tools/probe.mjs mountain-rail "$PWD/dist" "$PWD/shots/probe" "$m" > "shots/probe_$m.log" 2>&1; echo "== probe $m exit $?"; tail -c 1500 "shots/probe_$m.log" ;; # 用複測同一支程式量，只讀不改
    change) timeout 110 node tools/stall.mjs "$U" 2000 6 change > shots/change.log 2>&1; grep -E '^(按出發|等進度|開車|卡頓|換關|錯誤)' shots/change.log ;; # 慢四倍：按出發到能開、換關各要幾秒
    hz) timeout 90 node tools/hz.mjs "$U" > shots/hz.log 2>&1; cat shots/hz.log ;; # 高刷新率螢幕：開車和看地圖時每秒畫幾格
    oldr5) node node_modules/vite/bin/vite.js preview --port 5317 --strictPort --bypass-lock --outDir "$OLD" > /dev/null 2>&1 & O=$!; sleep 2; timeout 200 node tools/playtest.mjs r5 http://localhost:5317/ > shots/t_oldr5.log 2>&1; kill $O; echo "== 改之前的版本跑 r5"; grep -E '^(ok|BAD)' shots/t_oldr5.log | cut -c1-200 ;; # OLD=舊 dist 夾：新測試在舊版要抓得到問題
    late) timeout 80 node tools/stall.mjs "$U" 5000 5 > shots/late.log 2>&1; grep -E '^(按出發|等進度|開車 0)' shots/late.log ;; # 首頁看了五秒才按
    texmem) node tools/texmem.mjs dist > shots/texmem2.log 2>&1; cat shots/texmem2.log ;;
    prof2) for k in 1 2; do timeout 100 node tools/stall.mjs http://localhost:5306/ 2000 14 prof 45 > shots/prof2_$k.log 2>&1; done; echo prof2 done ;; # 和複測一樣：首頁停兩秒才按出發
    prof) timeout 100 node tools/stall.mjs http://localhost:5306/ 900 3 prof 90 > shots/prof.log 2>&1; cut -c1-300 shots/prof.log | head -80 ;; # 開發伺服器，看得到函式名
    scards) timeout 175 node tools/cards.mjs http://localhost:5306/ s1 s2 s3 s4 l-plow l-fair l-snow l-snownight rotor s1-day s1-night s2-day s2-night s3-day s3-night s4-day s4-night snow-day snow-night > shots/scards.log 2>&1; cat shots/scards.log ;; # 所有雪景的卡片與首頁定格圖
    mcards) timeout 60 node tools/cards.mjs http://localhost:5306/ m3 m4 > shots/mcards.log 2>&1; cat shots/mcards.log ;;
    raster) timeout 80 node tools/raster.mjs "$U" > shots/raster.log 2>&1; cat shots/raster.log ;; # 介面哪個元件第一次畫最慢
    first) timeout 110 node tools/firstshow.mjs "$U" > shots/first.log 2>&1; cat shots/first.log ;; # 每種畫面第一次出現會不會停格
    play\ *) set -- $t; timeout 220 node tools/firstplay.mjs "$U" "${@:2}" > "shots/play_$2$4.log" 2>&1; echo "== $t exit $?"; cut -c1-330 "shots/play_$2$4.log" ;; # 沒看說明的新玩家，只會照著手指做
    ab) bash tools/ab.sh > shots/ab.log 2>&1; cat shots/ab.log ;; # 新舊版載入時間對照
    stall) bash tools/stall.sh > shots/stall.log 2>&1; grep -E "^(──|按出發|首頁到|等進度|開車|卡頓|錯誤)" shots/stall.log ;;
    quality) timeout 100 node tools/quality.mjs > shots/quality.log 2>&1; echo "== quality exit $?"; cat shots/quality.log ;; # 慢四倍改畫質
    shot\ *) f=${t#shot }; timeout 170 node tools/shot.mjs "shots/$f.json" "$U" > "shots/$f.log" 2>&1; echo "shot $f done" ;;
    *) set -- $t; timeout 200 node tools/playtest.mjs "$1" "$U" "$2" > "shots/t_$1.log" 2>&1; echo "== $1 exit $?"; grep -E "BAD|ERR|REQ" "shots/t_$1.log" | cut -c1-420 ;;
  esac
done
