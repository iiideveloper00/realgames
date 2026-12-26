#!/usr/bin/env bash
# 重做動物模型：tools/models.sh [wolf|deer|bear ...]
cd "$(dirname "$0")/.."; A=${@:-wolf deer bear}
for a in $A; do ( python tools/make_animals.py $a && node tools/pack_animals.mjs $a $([ $a = deer ] && echo stag; [ $a = wolf ] && echo pup) ) & done; wait
