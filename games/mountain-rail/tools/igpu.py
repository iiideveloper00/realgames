"""在內建顯示晶片上量東西：先拿 phone.py 同一把鎖（同時間只有一款在量），再排 heavy.py。
  python -X utf8 tools/igpu.py node tools/gpu.mjs ..."""
import msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; f = (R / "_shared/.locks/igpu").open("a+b")
while True:
    f.seek(0)
    try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1); break
    except OSError: time.sleep(1)
sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", *sys.argv[1:]]).returncode)
