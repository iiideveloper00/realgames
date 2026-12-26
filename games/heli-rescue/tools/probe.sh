# 用共用評測工具（只讀）對自己的版本跑「小孩亂按」「小手機＋弱手機」和指定步驟（BASE=資料夾 就不重建）：python ../_shared/heavy.py -- bash tools/probe.sh [輸出資料夾]
O=${1:-.tmp/probe}; D=${BASE:-.tmp/dist_probe_$(date +%H%M%S)}; R=.; [ -d .tmp/wip/src ] && R=.tmp/wip; [ -n "$BASE" ] || npx vite build $R --outDir "$PWD/$D" --emptyOutDir 2>&1 | grep -iE "error|built"
T=../_shared/review/tools; W=$(cygpath -m "$PWD"); mkdir -p "$O"; for m in kid small "play:$T/steps_heli-rescue.json"; do timeout 150 node $T/probe.mjs heli-rescue "$W/$D" "$W/$O" "$m"; echo "$m 結束 $?"; done
PYTHONIOENCODING=utf-8 python - "$O" <<'PY'
import json,sys,glob
for f in sorted(glob.glob(sys.argv[1]+'/*.json')):
    d=json.load(open(f,encoding='utf-8')); print('==',f.replace('\\','/').split('/')[-1],d['size'],'cpu',d['cpu'],'錯誤',len(d['errors']),d['errors'][:3]); print(' ',json.dumps(d['fps'],ensure_ascii=False)[:500])
    for n,a in d['audits'].items(): print('  ',n,{k:a[k] for k in('cjk','small','out','tiny','blocked','text')})
    print('  ',[e for e in d['ev'] if e[1] not in('shot','點')])
PY
