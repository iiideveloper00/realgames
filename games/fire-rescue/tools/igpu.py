"""在 Intel 內顯上跑自己的分層量測；和 _shared/review/tools/phone.py 用同一把鎖，不會互相干擾。  python tools/igpu.py <gpu.mjs 的參數…>；第一個參數是 .mjs 就改跑那一支"""
import msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).parents[1]; f = (R.parent / "_shared/.locks/igpu").open("a+b"); said = False
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError:
        if not said: print("別款正在量，排隊中", flush=True); said = True
        time.sleep(1)
sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R.parent / "_shared/heavy.py"), "--", "node", *(sys.argv[1:] if sys.argv[1].endswith(".mjs") else [str(R / "tools/gpu.mjs"), *sys.argv[1:]])], cwd=R).returncode)
