# 平行跑任務驗證： bash tools/ms.sh 0 1 2 3
for m in "$@"; do (M=$m timeout 170 python ../_shared/heavy.py -- node tools/shot.mjs tools/t_m.mjs | grep -v 404 > $TEMP/m$m.txt 2>&1) & done; wait; for m in "$@"; do echo "== M$((m+1))"; cat $TEMP/m$m.txt; done
