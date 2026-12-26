"""把 perf 的輸出（shots/log/perf*.txt）整理成 README 用的表格列。用法 python tools/perf_table.py"""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent; rows = {}
for f in sorted((R / "shots/log").glob("perf*.txt")):
    for m in re.finditer(r"(沙塵暴前的基地|全部擴建完|開車|熔岩管) (省電|標準|精緻) (\d)x 平均 ([\d.]+)ms\s+p95 ([\d.]+)ms\s+CPU ([\d.]+)ms\s+繪製 (\d+)\s+三角形 (\d+)\s+貼圖 (\d+)MB", f.read_text(encoding="utf8", errors="ignore")):
        rows.setdefault((m[1], m[2]), {})[int(m[3])] = (float(m[4]), float(m[5]), int(m[7]), int(m[8]), int(m[9]))
for (s, q), r in rows.items():
    a = r[1]; print(f"| {s} | {q} | {max(v[2] for v in r.values())} | {max(v[3] for v in r.values())/1e4:.1f} 萬 | {a[4]} MB | " + "／".join(f"{r[k][0]:.0f}" if k in r else "未測" for k in (1, 4, 6)) + " |")
if not rows: sys.exit("沒有資料")
print("最多繪製", max(v[2] for r in rows.values() for v in r.values()), "最多三角形", max(v[3] for r in rows.values() for v in r.values()))
