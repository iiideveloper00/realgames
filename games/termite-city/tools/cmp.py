"""不限格數比較幾個 dist 的顯示晶片時間（約一分鐘一個）：python tools/cmp.py <步驟json> <dist> [<dist>…]　與 phone.py 用同一把內顯鎖"""
import sys, json, subprocess, msvcrt, time
from pathlib import Path
R = Path("E:/1000_claude/realgames"); T = R / "_shared/review/tools"; O = Path("D:/ClaudeTemp/cmp"); O.mkdir(parents=True, exist_ok=True)
f = (R / "_shared/.locks/igpu").open("a+b")
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError: time.sleep(1)
import psutil
for d in sys.argv[2:]:
    psutil.cpu_percent(); subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", "node", str(T / "probe.mjs"), "termite-city", d, str(O), "play:" + sys.argv[1]], stdout=subprocess.DEVNULL)
    j = json.loads((O / "termite-city_cmp.json").read_text(encoding="utf-8")); print("==", d, "負載", psutil.cpu_percent(), j["errors"][:2])
    for n, v in j["fps"].items(): p = v["ph"]; print(f"  {n}: {p['實際畫面每秒']} 格 晶片 {p['顯示晶片毫秒']} 畫布 {p['畫布']} 三角 {(p['每格三角形'] or 0)/1e4:.1f}萬")
