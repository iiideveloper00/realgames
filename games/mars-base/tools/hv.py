"""排一件重工作（_shared/heavy.py），排隊與執行期間掛個牌子；igpu.py 看到牌子就先不去搶顯示晶片，所以這一款隨時最多只有一件在重工作的隊伍裡。
用法：python -X utf8 tools/hv.py 紀錄檔 -- bash 腳本.sh"""
import msvcrt, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[1]; f = (R / ".tmp/heavy.lock").open("a+b"); f.seek(0)
try: msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)
except OSError: sys.exit("這一款已經有一件重工作在排，等它跑完再排")
i = sys.argv.index("--"); out = open(sys.argv[1], "w", encoding="utf-8") if i > 1 else None
sys.exit(subprocess.run([sys.executable, "-X", "utf8", str(R.parent / "_shared/heavy.py"), "--", *sys.argv[i + 1:]], stdout=out, stderr=subprocess.STDOUT if out else None).returncode)
