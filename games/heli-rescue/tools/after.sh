# 接在 final.sh 後面排隊：先對開發版跑兩個玩家模擬，等 dist/ 交付好（最多 2 分鐘）再跑共用評測；沒交付就評測開發版
bash tools/batch.sh "WHO=kid WHAT=m2 CAP=35 t_people" "WHO=kid WHAT=m5 CAP=35 t_people"
for i in $(seq 60); do [ -f .tmp/delivered ] && break; sleep 2; done
if [ -f .tmp/delivered ]; then sleep 1; echo "評測 dist/"; BASE=dist bash tools/probe.sh .tmp/probe_final; else echo "還沒交付，評測開發版"; bash tools/probe.sh .tmp/probe_final; fi
