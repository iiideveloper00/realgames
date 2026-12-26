"""從程式裡收集所有固定台詞 → art/voice/lines.json（[[角色, 台詞], …]）。帶數字的句子不配音，只留字幕。"""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parent.parent; NAME = {"阿塔": "ata", "若海": "ruohai", "地球": "earth", "休士頓": "earth"}; out, skip, unk = [], [], set()
for f in sorted((R / "src").rglob("*.ts")):
    s = f.read_text(encoding="utf8"); al = {m[1]: m[2] for m in re.finditer(r"\b([A-Z])\s*=\s*'([\u4e00-\u9fff]{2,4})'", s)}
    for m in re.finditer(r"(?:\.say|\btell)\((?:'[a-z]+'(?:\s*\+\s*[^,]+)?,\s*.{1,90}?,\s*)?('[\u4e00-\u9fff]+'|[A-Z])\s*,\s*(['`])(.+?)\2", s):
        w = m[1].strip("'") if m[1][0] == "'" else al.get(m[1], "?" + m[1]); t = m[3]
        if w not in NAME: unk.add((f.name, w)); continue
        (skip if "${" in t else out).append([NAME[w], t])
    for m in re.finditer(r"\['([\u4e00-\u9fff]+)',\s*'([^']{6,})'\]", s):
        if m[1] in NAME: out.append([NAME[m[1]], m[2]])
    for m in re.finditer(r"const TALK = \[(.+?)\]\n", s): out += [["ruohai", t] for t in re.findall(r"'([^']+)'", m[1])]
    for m in re.finditer(r"\bsetup\([^\[]+\[(.+?)\],", s): out += [["ata", t] for t in re.findall(r"'([^']+)'", m[1])]
seen = set(); out = [x for x in out if not (tuple(x) in seen or seen.add(tuple(x)))]
(R / "art/voice").mkdir(parents=True, exist_ok=True); (R / "art/voice/lines.json").write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf8")
n = sum(len(re.sub(r"[^\u4e00-\u9fff]", "", t)) for _, t in out); print(len(out), "句", n, "字，約", round(n / 4.4 / 60, 1), "分鐘，32 kbps 單聲道約", round(n / 4.4 * 4 / 1024, 1), "MB；帶變數略過", len(skip), "；不認得", unk)
print({k: sum(1 for w, _ in out if w == k) for k in set(NAME.values())})
