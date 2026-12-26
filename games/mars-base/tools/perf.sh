#!/usr/bin/env bash
# 效能：四個場景依序單獨量，最後印出 README 用的表格
cd "$(dirname "$0")/.."; mkdir -p shots/log; rm -f shots/log/perf*.txt
for i in 1 2; do f=$([ $i = 1 ] && echo perf || echo perf2); timeout 150 node tools/shot.mjs tests/play/$f.mjs > shots/log/perf$i.txt 2>&1; done
python tools/perf_table.py; grep -hE "FAIL|pageerror|\[error\]" shots/log/perf*.txt; true
