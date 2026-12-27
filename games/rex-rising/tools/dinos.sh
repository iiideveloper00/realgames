#!/usr/bin/env bash
# 並行重建模型：tools/dinos.sh [-q] 名稱...
export PYTHONUTF8=1; cd "$(dirname "$0")/.."; Q=; [ "$1" = -q ] && { Q=-q; shift; }
for n in "$@"; do f=others; case $n in rex_*|raptor|ornitho) f=rex;; mosa|croc) f=sea;; esac; python tools/$f.py $n $Q & done | grep -E "Error|error|File|line|components [2-9]|atlas"; wait; node tools/pack.mjs "$@"
