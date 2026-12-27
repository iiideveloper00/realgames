"""一次排隊、連量三種模式（一般、--hz、--max）加顯示晶片拆帳：
python -X utf8 tools/igpu.py -- python -X utf8 tools/phone_all.py .tmp/n1 [normal,hz,max,gpu]
外層 igpu.py 已經拿著 phone.py 的鎖和 heavy.py 的位子，所以這裡把 phone.py 內部的排隊拿掉，量法其他部分完全不動。"""
import re, subprocess, sys
from pathlib import Path
M = Path(__file__).resolve().parents[1]; T = M.parent / "_shared/review/tools"; s = (T / "phone.py").read_text(encoding="utf-8")
a = s.index("f = (R / "); b = s.index("steps = T / f"); s = s[:a] + s[b:]; s = s.replace('T = Path(__file__).parent', f'T = Path(r"{T}")').replace('sys.executable, "-X", "utf8", str(R / "_shared/heavy.py"), "--", ', '')
import os
if os.environ.get('STEPS'): s = s.replace('steps = T / f"phone_{s}.json"', 'steps = Path(r"' + str((M / os.environ['STEPS']).resolve()) + '")')   # 還沒交件的新場景先用自己的步驟檔量
q = M / ".tmp/_phone_nolock.py"; q.write_text(s, encoding="utf-8"); d = str((M / sys.argv[1]).resolve()); L = (sys.argv[2] if len(sys.argv) > 2 else "normal,hz,max").split(",")
for k in L:
    if k == "gpu": subprocess.run([r"C:\Program Files\Git\usr\bin\bash.exe", str(M / "tools/gpu.sh").replace("\\", "/"), d.replace("\\", "/")]); continue
    print(f"—— {k}", flush=True); subprocess.run([sys.executable, "-X", "utf8", str(q), "mars-base", d, str(M / ".phone"), *([] if k == "normal" else ["--" + k])])
