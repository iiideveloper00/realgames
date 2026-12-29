# 清空存檔、按「玩」之後完全不操作 60 秒：3、10、20、40、60 秒各一張。bash tools/idle.sh
cd E:/1000_claude/realgames/termite-city
bash tools/shot.sh idle '[["big"],["wait",3000],["shot","03s"],["wait",7000],["shot","10s"],["wait",10000],["shot","20s"],["wait",20000],["shot","40s"],["wait",20000],["shot","60s"],["js","window.__game.state()"]]' | tail -4
python tools/sheet.py idle 2 900
