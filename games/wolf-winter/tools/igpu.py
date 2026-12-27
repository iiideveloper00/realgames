"""在 Intel 內建顯示晶片上跑自己的量測：排同一把「量測鎖」（和 phone.py 共用，同時間只有一款在量），再排 heavy.py。
  python -X utf8 tools/igpu.py tools/gpu.mjs [參數…]"""
import msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; f = (R / "_shared/.locks/igpu").open("a+b"); said = False
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError:
        if not said: print("別款正在量，排隊中", flush=True); said = True
        time.sleep(1)
sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", "node", *sys.argv[1:]]).returncode)
