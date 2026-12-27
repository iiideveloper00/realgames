#!/bin/bash
# 對目前 dist 跑全部檢查（先 npm run build）。分六組，每組排一次重工作名額
H="python E:/1000_claude/realgames/_shared/heavy.py --"
grp() { n=$1; shift; $H bash -c 'n=$1; shift; i=0; for c in "$@"; do i=$((i+1)); eval "timeout 170 env $c" > shots/_f$n$i.txt 2>&1; done' _ "$n" "$@" > /dev/null 2>&1; i=0; for c in "$@"; do i=$((i+1)); echo "== $c"; grep -vE '^[0-9]+ \{' shots/_f$n$i.txt | cut -c1-260; done > shots/_g$n.txt; }
P="node tools/play.mjs"
grp a "node tools/touch.mjs" "node tools/touch2.mjs" "node tools/touch3.mjs" &
grp e "node tools/touch4.mjs" "node tools/touch5.mjs" "node tools/touch6.mjs" "node tools/patch.mjs" "node tools/scoop.mjs" "node tools/both.mjs" &
grp b "$P 1 420 900" "$P 2 460 900" "$P 3 300 900" "$P 4 300 900" "$P 6 460 900" &
grp c "$P 7 420 900" "$P 8 420 900" "$P 9 300 900" "JOB=pond,3,clear,3 $P 11 460 900" "JOB=fire,2,rain,-1 $P 11 460 900" &
grp d "node tools/tiers.mjs" "JOB=market,5,fog,-1 $P 11 460 900" "JOB=mill,4,gold,-1 $P 11 460 900" "JOB=green,7,rain,8 $P 11 460 900" &
grp f "node tools/port.mjs 21,22" "node tools/port.mjs 23,24,26,25" "node tools/pier.mjs" "node tools/resume.mjs" "node tools/allshader.mjs 1,9,21,22,23,24" "node tools/lock.mjs" "node tools/codex.mjs a" "node tools/codex.mjs b" "node tools/cull.mjs 5 10 9" "node tools/ctx.mjs 1 24 9" &
wait; cat shots/_ga.txt shots/_ge.txt shots/_gb.txt shots/_gc.txt shots/_gd.txt shots/_gf.txt
