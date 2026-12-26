#!/bin/bash
# 重工作名額很搶手：排到一次就把「打包＋幾件測試」依序做完。內層用，外面套 heavy.py。
# 用法：heavy.py -- bash tools/one.sh [-b] "指令1" "指令2" …（輸出在 shots/_1.txt…）
if [ "$1" = "-b" ]; then shift; npx vite build ${MIN:---minify false} 2>&1 | grep -iE "error" && exit 1; fi
i=0; for c in "$@"; do i=$((i+1)); timeout 170 bash -c "$c" > shots/_$i.txt 2>&1; done
for ((k=1;k<=i;k++)); do echo "== $k"; cut -c1-520 shots/_$k.txt; done
