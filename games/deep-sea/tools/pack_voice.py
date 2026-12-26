"""挑每句最好的一版（讀音吻合 > 語速自然），統一響度、加無線電頻寬，轉單聲道 m4a → public/audio/v/，更新 public/audio/index.json。
python tools/pack_voice.py [--samples 小樣輸出資料夾]"""
import json, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent; W = R / "art_src/raw/voice"; C = json.loads((W / "check.json").read_text(encoding="utf-8")); S = "--samples" in sys.argv
O = Path(sys.argv[sys.argv.index("--samples") + 1]) if S else R / "public/audio/v"; O.mkdir(parents=True, exist_ok=True); best = {}
SAME = {"s2": "m2a", "s3": "m2b", "s4": "m2e", "s5": "m2d"}      # 使用者試聽過的小樣直接用；台詞後來改短，就剪出留下的那一句（起點秒數在 CUT）
CUT = {"m2a": 3.93, "m2b": 9.2, "m2d": 4.0}
OKD = {"s1": "s1_3", "s2": "s2_2", "s3": "s3_1", "s5": "s5_3"}; bad = set()
PREF = {"m2c": 1, "m3a": 2, "m3d": 2, "m4c": 2, "m4d": 2, "m5a": 1}      # 拼音一樣但聲調不同（幾種／擊中、活著／活住）：看逐字稿指定
HOLD = {"m2e", "m5b", "m5e"}      # 使用者還沒聽過或還沒選版本：先只出字幕
for k, v in C.items():
    n = k.rsplit("_", 1)[0]; bad.add(n)
    if not S and n in SAME:
        if OKD.get(n, k) != k: continue
        n = SAME[n]; bad.add(n)
    elif not S and n[0] == "s" and n[1:].isdigit(): continue
    if S and not (n.startswith("s") and n[1:].isdigit()): continue
    if n in PREF and n not in SAME.values() and k != f"{n}_{PREF[n]}": continue
    if v["db"] < -40 or v["sim"] < .93: continue      # 0.89 的 s4 曾被放行，結果有字唸糊
    q = v["sim"] - abs(v["cps"] - 4.2) * .03
    if n not in best or q > best[n][0]: best[n] = (q, k)
V = {}
if not S: best = {n: v for n, v in best.items() if n not in HOLD}; bad -= HOLD; [(O / f"{n}.m4a").unlink(missing_ok=True) for n in HOLD]
for n, (_, k) in sorted(best.items()):
    f = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,highpass=f=170,lowpass=f=7200,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-17:TP=-1.5:LRA=7,aresample=24000"
    p = O / f"{n}.m4a"; subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(0 if S else CUT.get(n, 0)), "-i", str(W / f"{k}.flac"), "-ac", "1", "-af", f, "-c:a", "aac", "-b:a", "40k", "-movflags", "+faststart", str(p)], check=True)
    V[n] = round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2); print(n, k, C[k]["sim"], V[n], "s", p.stat().st_size // 1024, "KB")
if not S: print("沒有合格版本，要重錄：", sorted(x for x in bad if x not in best and not (x[0] == "s" and x[1:].isdigit())))
if not S: I = R / "public/audio/index.json"; J = json.loads(I.read_text(encoding="utf-8")); J["voice"] = V; I.write_text(json.dumps(J, ensure_ascii=False), encoding="utf-8")
