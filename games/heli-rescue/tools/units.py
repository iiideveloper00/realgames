"""貼圖插槽撞號檢查：用共用手機量測的同一套操作（獨立顯卡、降速 4 倍），每關數一次被丟掉的繪製。
  python ../_shared/heavy.py -- python -X utf8 tools/units.py <dist夾> [更多夾，同時跑]"""
import json, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parents[1]; T = H.parent / "_shared/review/tools"; d = json.loads((T / "phone_heli-rescue.json").read_text(encoding="utf-8"))
do = [["js", (H / "tools/u_hook.js").read_text(encoding="utf-8").split("\n", 1)[1]]]
for s in d["do"]: do += [s, ["js", f"'{s[1]} '+JSON.stringify(window.U)"]] if s[0] == "fps" else [s]
d.pop("phone", None); d.update(do=do, tag="unit"); (H / ".tmp/unit.json").write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
P = [(v, H / ".tmp" / ("unit_" + Path(v).name)) for v in sys.argv[1:] or ["dist"]]
for q in [subprocess.Popen(["node", str(T / "probe.mjs"), "heli-rescue", str((H / v).resolve()), str(o), "play:.tmp/unit.json"], cwd=H) for v, o in P]: q.wait()
for v, o in P:
    r = json.loads((o / "heli-rescue_unit.json").read_text(encoding="utf-8")); u = [e[2] for e in r["ev"] if e[1] == "js" and "繪製" in e[2]]
    print("PASS" if u and '被拒絕\\":0' in u[-1] and not r["errors"] else "FAIL", v, "主控台錯誤", len(r["errors"]), u[-1:] )
