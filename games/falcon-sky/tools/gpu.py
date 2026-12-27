"""顯示晶片用時拆解：在 Intel 內顯上把同一個畫面連畫很多次，逐項拿掉看省多少。和 phone.py 共用同一把鎖，不會和別款搶。
  python -X utf8 tools/gpu.py [dist 夾] [場景,場景…] [--cuts]    --cuts＝逐項拿掉（天空、海、地形、樹…）；--shot＝順便存圖到 .phone/gpu"""
import msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[1]; f = (R.parent / "_shared/.locks/igpu").open("a+b"); said = False
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError:
        if not said: print("別款正在量，排隊中", flush=True); said = True
        time.sleep(1)
sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R.parent / "_shared/heavy.py"), "--", "node", str(R / "tools/gpu.mjs"), *sys.argv[1:]], cwd=R).returncode)
