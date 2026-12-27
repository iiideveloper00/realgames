"""和 phone.py --hz 同一支探針、同一把內顯鎖、同樣條件，只差一處：開車後不點第二下（那一下會點開左上小地圖，之後有三秒停在大地圖）。
python -X utf8 tools/hzphone.py <dist 夾>"""
import json, msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; T = R / "_shared/review/tools"; o = Path(__file__).resolve().parents[1] / ".phone/hz"; o.mkdir(parents=True, exist_ok=True); f = (R / "_shared/.locks/igpu").open("a+b")
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError: time.sleep(1)
s = o / "_hz.json"; s.write_text(json.dumps({"tag": "phone", "phone": 1, "uncap": 1, "w": 915, "h": 412, "dpr": 2.625, "cpu": 1, "max": 90, "do": [["big"], ["wait", 6000], ["mark"], ["wander", 8, 99, "x"], ["fps", "高刷"], ["shot", "高刷"]]}), encoding="utf-8")
r = subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", "node", str(T / "probe.mjs"), "mountain-rail", sys.argv[1], str(o), f"play:{s.as_posix()}"], stdout=subprocess.DEVNULL)
v = json.loads((o / "mountain-rail_phone.json").read_text(encoding="utf-8"))["fps"]["高刷"]; m = v["ph"]
print(f"不點地圖：瀏覽器每秒 {v['avg']} 次，遊戲實際畫 {m['實際畫面每秒']} 格 →", "通過" if 50 <= m["實際畫面每秒"] <= 66 else "沒過", f"｜最長一格 {v['max']}｜離開碼 {r.returncode}")
