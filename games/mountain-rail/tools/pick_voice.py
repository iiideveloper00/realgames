"""從 accent.json 挑版並輸出小樣：同一個角色用同一版（聲音才一致）。
python tools/pick_voice.py <lines.json> <音檔資料夾> <輸出資料夾> [s1=3 ...手動指定]
分數：字對不對 > 語速接近 4.5 字/秒 > 捲舌輕（擦音重心高）> 音量"""
import json, re, subprocess, sys
from pathlib import Path
L = json.loads(Path(sys.argv[1]).read_text(encoding="utf8")); D = Path(sys.argv[2]); O = Path(sys.argv[3]); O.mkdir(parents=True, exist_ok=True); R = json.loads((D / "accent.json").read_text(encoding="utf8")); F = dict(a.split("=") for a in sys.argv[4:]); base = lambda w: w.rstrip("!")
def score(r):
    z = r["捲舌重心"] or 6500; return 3 * r["sim"] - .35 * abs(r["cps"] - 4.5) + .25 * min(2.5, (z - 5000) / 1000) - .03 * max(0, -27 - r["db"])
takes = sorted({k.split("_")[1] for k in R}, key=int); who = {}
for w in {base(q[1]) for q in L}:
    T = {}
    for t in takes:
        rs = [R.get(f"{q[0]}_{t}") for q in L if base(q[1]) == w]
        if all(rs): S = [score(r) for r in rs]; T[t] = sum(S) / len(S) + .5 * min(S)
    who[w] = max(T, key=T.get); print(w, "選第", who[w], "版", {k: round(v, 2) for k, v in sorted(T.items(), key=lambda q: -q[1])})
for i, w, text in L:
    t = F.get(i, who[base(w)]); src = D / f"{i}_{t}.wav"; out = O / f"{i}.m4a"
    af = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,highpass=f=70,loudnorm=I=-18:TP=-2:LRA=9,aresample=24000"
    # 句中停頓最長留 0.28 秒；仍然慢的稍微加快（不變調，最多 1.18 倍）
    tight = "silenceremove=stop_periods=-1:stop_duration=0.34:stop_silence=0.28:stop_threshold=-40dB"; w0 = subprocess.run(["ffmpeg", "-v", "error", "-i", str(src), "-af", af + "," + tight, "-ac", "1", "-f", "s16le", "-"], capture_output=True, check=True).stdout; rate = len(re.findall(r"[\u4e00-\u9fff]", text)) / (len(w0) / 2 / 24000); k = min(1.18, max(1, 4.4 / rate)); af += f",{tight},atempo={k:.3f}"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), "-af", af, "-ac", "1", "-c:a", "aac", "-b:a", "56k", str(out)], check=True)
    v = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(out), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True, encoding="utf8", errors="replace").stderr; m = re.search(r"mean_volume: (\S+)", v)[1]; d = re.search(r"Duration: 00:00:(\S+?),", v)[1]; print(i, w, "版", t, "秒", d, "平均音量", m, "字/秒", round(len(re.sub(r"[^\u4e00-\u9fff]", "", text)) / float(d), 1), R[f"{i}_{t}"]["text"])
