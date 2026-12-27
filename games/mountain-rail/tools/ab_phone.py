"""新舊兩版在同一段時間交錯對跑：電腦忙的時候，單獨一次的數字不可靠，只有同時段的差才算數。
python -X utf8 tools/ab_phone.py <舊 dist> <新 dist> [來回幾次] [場景名,場景名]     場景取自 phone_mountain-rail.json，同一支探針、同一把內顯鎖"""
import json, msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; T = R / "_shared/review/tools"; O = Path(__file__).resolve().parents[1] / ".phone/ab"; O.mkdir(parents=True, exist_ok=True)
A, B = sys.argv[1:3]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 2; want = (sys.argv[4] if len(sys.argv) > 4 else "第一關行駛_慢4倍,雪山2齒軌_慢4倍").split(",")
q = json.loads((T / "phone_mountain-rail.json").read_text(encoding="utf-8")); D = q["do"]; do = [["big"], ["wait", 4500]]
for w in want:
    k = next(i for i, x in enumerate(D) if x[0] == "fps" and x[1] == w); j = max(i for i in range(k) if D[i][0] == "js" and i < k); do += [["cpu", 1], D[j], ["cpu", 4], ["wait", 1800], ["mark"], ["wander", 9, 99, "x"], ["fps", w]]
s = O / "_ab.json"; s.write_text(json.dumps({**q, "do": do}, ensure_ascii=False), encoding="utf-8")
if len(sys.argv) > 5:  # 排到隊以後真正在跑的部分
    for n in range(N):
        for t, d in (("舊", A), ("新", B)) if n % 2 == 0 else (("新", B), ("舊", A)):
            o = O / f"{t}{n}"; o.mkdir(exist_ok=True); subprocess.run(["node", str(T / "probe.mjs"), "mountain-rail", d, str(o), f"play:{s.as_posix()}"], stdout=subprocess.DEVNULL)
    sys.exit()
f = (R / "_shared/.locks/igpu").open("a+b")
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError: time.sleep(1)
t0 = time.time(); subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", sys.executable, "-X", "utf8", __file__, A, B, str(N), ",".join(want), "go"], stdout=subprocess.DEVNULL)
for w in want:
    for t in "舊新":
        L = []
        for n in range(N):
            p = O / f"{t}{n}/mountain-rail_phone.json"
            if p.stat().st_mtime < t0: continue
            v = json.loads(p.read_text(encoding="utf-8"))["fps"].get(w)
            if isinstance(v, dict): L.append(v)
        print(f"{w} {t}：格數 {'/'.join(str(v['avg']) for v in L)}｜最長 {'/'.join(str(v['max']) for v in L)}｜破百 {'/'.join(str(v['over100']) for v in L)}｜主執行緒 {'/'.join(format(v['主執行緒忙'], '.0%') for v in L)}｜程式 {'/'.join(format(v['程式'], '.0%') for v in L)}｜重排 {'/'.join(str(v['重排每秒']) for v in L)}｜樣式 {'/'.join(str(v['樣式每秒']) for v in L)}｜繪製 {'/'.join(str(v['ph'].get('每格繪製')) for v in L)}")
