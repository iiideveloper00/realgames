#!/bin/bash
# 自動玩家跑指定關卡（一個瀏覽器行程，走限流器）：tools/bots.sh 0 1 2
export PYTHONUTF8=1 Q=${Q:-low}; T=$(echo "$*" | tr ' ' _); A=(); for i in "$@"; do A+=("js=return await botRun($i,${MAX:-200})"); done
TAG=b$T python ../_shared/heavy.py -- node tools/play.mjs .shots/b$T.jpg 640 300 2 "${A[@]}" 2>&1 | grep -o '"v":.*\|PAGEERR.*\|waited.*\|Error.*'
