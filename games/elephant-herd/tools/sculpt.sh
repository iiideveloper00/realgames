#!/usr/bin/env bash
# tools/sculpt.sh [-q] 名稱...：平行重建模型與貼圖（-q 小貼圖試看）
export PYTHONUTF8=1; cd "$(dirname "$0")/.."; Q=; [ "$1" = -q ] && { Q=-q; shift; }
for n in "$@"; do f=beasts; case $n in adult|juv|calf) f=elephant;; esac; python tools/$f.py $n $Q 2>&1 | grep -E "Error|error|line|components [2-9]|done" & done; wait; node tools/pack.mjs "$@"
