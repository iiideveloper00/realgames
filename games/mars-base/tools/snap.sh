#!/bin/bash
# 把現在的原始碼拍一份快照到 .tmp/snap，再從快照建置。排隊等建置的時候就能繼續改 src，不會互相影響。
# bash tools/snap.sh take            拍快照（不用排隊）
# bash tools/snap.sh build <輸出夾>   從快照建置（要包在 heavy.py 裡）
set -e; cd "$(dirname "$0")/.."; S=${SNAP:-.tmp/snap}
if [ "$1" = take ]; then rm -rf $S; mkdir -p $S; cp -r src index.html package.json tsconfig.json vite.config.ts $S/; cp -r public $S/public; npx tsc --noEmit -p $S; echo "snap ok"; exit 0; fi
O="$(pwd)/$2"; rm -rf "$O"; cd $S; node ../../node_modules/vite/bin/vite.js build --outDir "$O" --emptyOutDir ${BOPT:-} 2>&1 | grep -iE "error|built" ; test -f "$O/index.html"
