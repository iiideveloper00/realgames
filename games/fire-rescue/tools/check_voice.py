r"""配音檢查：量長度與音量、Whisper 聽寫對照原文、從多版挑最準的一版，壓成單聲道。
  python E:/1000_claude/realgames/_shared/gpu_run.py fire-rescue "配音檢查" --cwd E:/1000_claude/realgames/fire-rescue -- D:/ComfyUI_windows_portable_nvidia_test/python_embeded/python.exe tools/check_voice.py [sample|all]
這支程式只能確認「字沒念錯、音量正常」，腔調與好不好聽要人聽。"""
import json, sys, subprocess, difflib, re
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
R = Path(__file__).resolve().parent.parent; RAW = R / "assets_src/voice"; which = sys.argv[1] if len(sys.argv) > 1 else "sample"; S = which == "sample"
OUT = R / ("release/voice_sample" if S else "public/voice"); OUT.mkdir(parents=True, exist_ok=True)
from faster_whisper import WhisperModel
from opencc import OpenCC; TW = OpenCC("s2twp")
sys.path.append(str(R / "assets_src/pylib")); from pypinyin import lazy_pinyin
def num(m):   # 聽寫常把數字寫成 27，先換回「二十七」再比
    n = int(m[0]); D = "零一二三四五六七八九"
    return "".join(D[int(c)] for c in m[0]) if n > 99 else (D[n // 10] if n > 19 else "") + "十" + (D[n % 10] if n % 10 else "") if n > 9 else D[n]
han = lambda t: "".join(c for c in TW.convert(re.sub(r"\d+", num, t)) if "\u4e00" <= c <= "\u9fff")
py = lambda t: [x.rstrip("g") for x in lazy_pinyin(t)]
def vol(f):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    d = re.search(r"Duration: (\d+):(\d+):([\d.]+)", e); g = lambda k: float(re.search(k + r": (-?[\d.]+|-inf) dB", e).group(1)); return int(d[1]) * 3600 + int(d[2]) * 60 + float(d[3]), g("mean_volume"), g("max_volume")
m = WhisperModel("large-v3", device="cuda", compute_type="float16"); rep = []
for k, line in json.loads((R / "tools/voice_lines.json").read_text("utf-8")).items():
    if k.startswith("s_") != S: continue
    text = line[1]; best = None
    for f in sorted(RAW.glob(f"{k}_[0-9].wav")) or sorted(RAW.glob(f"{k}.wav")):
        L, mean, mx = vol(f)
        if L > 25: print(f"{f.name} {L:.0f}s 沒停下來，不用"); continue
        heard = han("".join(s.text for s in m.transcribe(str(f), language="zh", beam_size=5)[0])); want = han(text)
        a = difflib.SequenceMatcher(None, py(heard), py(want)).ratio(); cps = len(want) / L; bad = mean < -40 or cps > 7.5 or cps < 1.3
        print(f"{f.name} 讀音 {a:.2f}  {L:.1f}s {cps:.1f}字/秒 平均 {mean:.0f} dB 峰值 {mx:.0f} dB{'  ✗音量或長度不對' if bad else ''}\n    聽到 {heard}", flush=True)
        q = (not bad, round(a, 2), -abs(cps - 4)); best = max(best, (q, f, a, heard), key=lambda x: x[0]) if best else (q, f, a, heard)
    if not best: print(k, "沒有檔案"); continue
    out = OUT / (f"{k[2:]}.mp3" if S else f"{k}.m4a")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(best[1]), "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,loudnorm=I=-17:TP=-1.5:LRA=9", "-ac", "1", "-ar", "44100" if S else "32000", "-b:a", "128k" if S else "40k", str(out)], check=True)
    print(f"→ {k} 用 {best[1].name}，{out.stat().st_size // 1024} KB {'OK' if best[0][0] and best[2] >= .93 else '要重做'}", flush=True); rep.append([k, best[1].name, round(best[2], 3), best[3]])
(R / f"assets_src/voice/check_{which}.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1), "utf-8")
