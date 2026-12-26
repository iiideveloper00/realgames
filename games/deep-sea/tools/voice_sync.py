"""把 src/lines.ts 的台詞同步進 voice_lines.json（小樣 s1–s5 保留）。整批錄製要先得到使用者同意。
python tools/voice_sync.py；之後 gen_voice.py <編號...> → check_voice.py → pack_voice.py"""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parent; F = R / "voice_lines.json"; J = json.loads(F.read_text(encoding="utf-8"))
J["_designs"].setdefault("snow", ["三十歲左右的台灣女性潛艇駕駛，被困在冰底下，冷得有點發抖但努力保持冷靜，聲音輕、帶一點喘。台灣口音的國語，像透過無線電說話，不要播音腔。", 120581])
READ = {"殼": "殼", "蝠魟": "福紅", "載瓷器": "載磁器"}      # 容易唸錯的字換成同音常用字，字幕不變
for k, who, t in re.findall(r"^\s+(\w+): \['(\w+)', '(.+)'\],", (R.parent / "src/lines.ts").read_text(encoding="utf-8"), re.M):
    s = t
    for a, b in READ.items(): s = s.replace(a, b)
    J[k] = [who, t] + ([s] if s != t else [])
F.write_text("{\n" + ",\n".join(f' "{k}": {json.dumps(v, ensure_ascii=False)}' for k, v in J.items()) + "\n}\n", encoding="utf-8"); print(len(J) - 1, "句")
