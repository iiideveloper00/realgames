#!/usr/bin/env bash
# 重錄教學圖與影片：先 npm run build，再 bash tutorial/record.sh
cd /e/1000_claude/realgames/termite-city; node tutorial/make_record.mjs
python -X utf8 ../_shared/heavy.py -- node ../_shared/review/tools/probe.mjs termite-city E:/1000_claude/realgames/termite-city/dist tutorial/out play:tutorial/record.json
