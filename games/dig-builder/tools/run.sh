#!/bin/bash
# 打包（不壓縮，方便看錯誤）後跑測試腳本：tools/run.sh tools/look.mjs [參數]
H="python E:/1000_claude/realgames/_shared/heavy.py --"
$H npx vite build --minify false 2>&1 | grep -iE "error|warn" | head; $H node "$@" 2>&1 | tail -45
