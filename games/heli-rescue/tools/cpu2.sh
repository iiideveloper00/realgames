# 建沒壓縮版＋剖析開場：python ../_shared/heavy.py -- bash tools/cpu2.sh <wip|wipb> [關卡編號]
D=.tmp/dist_cpu; npx vite build .tmp/${1:-wipb} --minify false --outDir "$PWD/$D" --emptyOutDir 2>&1 | grep -iE "error|built"; node tools/cpu.mjs $D 14 $2 | cut -c1-120 | head -${CUT:-60}
