#!/usr/bin/env bash
# 改模型或毛皮後看圖：tools/lab.sh [model] -- <名> "<查詢>" <寬x高> …
cd "$(dirname "$0")/.."; if [ "$1" = model ]; then shift; python tools/make_coat.py >/dev/null & (python tools/make_meerkat.py && node tools/pack_animals.mjs meerkat kit) | grep KB & wait; fi; shift
npx tsc --noEmit | head -20; npx vite build --mode lab --outDir dist-lab 2>&1 | grep -iE "error|built"; HEAVY_MIN_C_GB=2 python E:/1000_claude/realgames/_shared/heavy.py -- node tools/look.mjs "$@" | grep -av "X4000\|^ *$\|404"
