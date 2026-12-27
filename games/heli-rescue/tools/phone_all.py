"""一次搶到內顯鎖與一個名額，連續跑幾種 phone.py 量法（少排好幾次隊）。
  python -X utf8 tools/igpu.py -- python -X utf8 tools/phone_all.py <dist夾>[:--max|:--hz] ... [node:t_gpu的參數]"""
import msvcrt, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; H = R / "heli-rescue"; run0 = subprocess.run; msvcrt.locking = lambda *a: None
def run(a, **k):
    a = list(a)
    if any("heavy.py" in str(x) for x in a): a = a[a.index("--") + 1:]
    return run0(a, **k)
subprocess.run = run
jobs = sys.argv[1:]; ex = H / ".tmp/phone_extra"      # 排隊時想多量幾種：一行一件寫進 .tmp/phone_extra；「夾:選項|場景檔」用自己的場景檔
if ex.exists(): jobs += [q for q in ex.read_text(encoding="utf-8").split() if q]; ex.unlink()
for i, j in enumerate(jobs):
    j, _, sc = j.partition("|"); d, _, f = j.partition(":"); print(f"## {j}", flush=True)
    if d == "gpu": run0(["node", "tools/t_gpu.mjs", *f.split(",")[:1], ",".join(f.split(",")[1:])], cwd=H); continue
    sys.argv = ["phone.py", "heli-rescue", str((H / d).resolve()), str(H / f".tmp/phone{i}"), *([f] if f else [])]
    P = R / "_shared/review/tools/phone.py"; src = P.read_text(encoding="utf-8")
    if sc: assert 'steps = T / f"phone_{s}.json"' in src; src = src.replace('steps = T / f"phone_{s}.json"', f'steps = Path(r"{H / sc}")')
    try: exec(compile(src, str(P), "exec"), {"__name__": "__main__", "__file__": str(P)})
    except SystemExit: pass
    except Exception as e: print("ERR", e)
    sys.stdout.flush()
