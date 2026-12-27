# 顯示晶片拆帳：bash tools/gpu.sh <dist 夾>
cd /e/1000_claude/realgames/mars-base; node node_modules/vite/bin/vite.js preview --port 5414 --strictPort --bypass-lock --outDir "$1" > /dev/null 2>&1 & A=$!; sleep 1.5
URL_=http://localhost:5414/?uncap=1 IGPU=1 UNCAP=1 TOUCH=1 W=915 H=412 D=2.625 AT=${AT:-solar,drive} SHOT=g1 timeout 170 node tools/shot.mjs tests/play/gpu.mjs; kill $A
