#!/bin/bash
# 兩份清單同時截圖：bash tools/shots.sh a.json b.json
for f in "$@"; do python ../_shared/heavy.py -- node tools/shot.mjs $f --dpr=1.1 2>&1 | grep -v "X4122\|404\|PCF\|載入" & done; wait
