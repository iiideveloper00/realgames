"""拿到「內建顯示晶片」的鎖（和 phone.py 同一把，同時間只有一款在量），再排 heavy.py 的隊跑指令：python -X utf8 tools/igpu.py -- bash 腳本.sh
自己這一款已經有重工作在排的時候（tools/hv.py 的牌子）先不搶，避免同時佔兩個名額。"""
import msvcrt, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; f = (R / "_shared/.locks/igpu").open("a+b"); h = (R / "mars-base/.tmp/heavy.lock").open("a+b"); said = False
def take(x):
    x.seek(0)
    try: msvcrt.locking(x.fileno(), msvcrt.LK_NBLCK, 1); return True
    except OSError: return False
def drop(x): x.seek(0); msvcrt.locking(x.fileno(), msvcrt.LK_UNLCK, 1)
while True:
    if take(h):
        if take(f): break
        drop(h)
    if not said: print("別款正在量，排隊中", flush=True); said = True
    time.sleep(1)
sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", *sys.argv[sys.argv.index("--") + 1:]]).returncode)
