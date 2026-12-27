"""一次拿到內顯鎖就把 phone.py 的三種量測（一般、--max、--hz）量完，不用排三次隊。量法、場景、門檻全部直接用 _shared/review/tools/phone.py 的程式碼，只拿掉它自己的排隊。
  python -X utf8 tools/phone3.py <dist 夾> <輸出夾> [std --max --hz]"""
import msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; P = R / "_shared/review/tools/phone.py"; a = sys.argv[1:]
if a[0] == "inner":
    src = P.read_text(encoding="utf-8"); i, j = src.index("while True:\n    f.seek(0)"), src.index("steps = T /"); src = src[:i] + src[j:]; q = 'sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", "node"'; assert q in src; src = src.replace(q, '"node"')
    for m in a[3:]:
        print("####", m, flush=True); sys.argv = [str(P), "ant-empire", a[1], str(Path(a[2]) / m.strip("-"))] + ([m] if m != "std" else [])
        try: exec(compile(src, str(P), "exec"), {"__file__": str(P), "__name__": "__main__"})
        except Exception as e: print("量測失敗", m, repr(e))
        sys.stdout.flush()
    sys.exit(0)
f = (R / "_shared/.locks/igpu").open("a+b"); said = False
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError:
        if not said: print("別款正在量，排隊中", flush=True); said = True
        time.sleep(1)
print("拿到內顯", time.strftime("%H:%M:%S"), flush=True); sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", sys.executable, "-X", "utf8", __file__, "inner", a[0], a[1], *(a[2:] or ["std", "--max", "--hz"])]).returncode)
