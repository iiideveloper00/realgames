"""獨占內建顯示晶片跑一件量測（和 _shared/review/tools/phone.py 用同一把鎖），再排 heavy.py。
  python -X utf8 tools/igpu.py -- node tools/t_gpu.mjs ..."""
import msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; f = (R / "_shared/.locks/igpu").open("a+b"); said = False
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError:
        if not said: print("別款正在量，排隊中", flush=True); said = True
        time.sleep(1)
sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", *sys.argv[sys.argv.index("--") + 1:]]).returncode)
