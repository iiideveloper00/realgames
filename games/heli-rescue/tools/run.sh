# 重建＋跑一支截圖腳本： bash tools/run.sh tools/t_xxx.mjs
npx vite build 2>&1 | grep -iE "error|built" ; for f in "$@"; do node tools/shot.mjs $f; done
