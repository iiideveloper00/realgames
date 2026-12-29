# 建置＋一般檢視：bash tools/see.sh <標籤> [步驟 json]
cd E:/1000_claude/realgames/termite-city; npx tsc --noEmit | head -20; npm run build 2>&1 | grep -iE "error|built"
D='[["wait",500],["shot","h0"],["js","window.__game.home(6,1)"],["wait",900],["shot","h6"],["js","window.__game.home(60,4)"],["wait",1200],["shot","h60"],["js","window.__game.home(300,6)"],["wait",1300],["shot","h300"],["js","window.__game.zoo()"],["wait",700],["shot","zoo"],["js","window.__game.level(1,0)"],["wait",1800],["shot","s2"],["js","window.__game.level(1,3)"],["wait",1800],["shot","l3"],["js","window.__game.stats()"]]'
bash tools/shot.sh $1 "${2:-$D}" 2>&1 | grep -E "錯誤|calls|Error"; python tools/sheet.py $1 2 900
