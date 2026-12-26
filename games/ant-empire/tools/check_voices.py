r"""配音檢查：還沒錄的先錄；量長度與音量、用 Whisper 聽寫對照原文、量捲舌輕重，同一個角色挑同一版，壓成單聲道 mp3。
  python E:/1000_claude/realgames/_shared/gpu_run.py ant-empire "配音檢查" --cwd <本資料夾> -- D:/ComfyUI_windows_portable_nvidia_test/python_embeded/python.exe tools/check_voices.py [sample|all]
  加 --dry 只檢查套件與檔案，不碰顯卡。沒有人聽過的檔案，這支程式的結果只能說「字沒念錯、音量正常」，不能說好聽。"""
import json, sys, subprocess, difflib, re
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
R = Path(__file__).resolve().parent.parent; RAW = R / "assets_src/raw/voice"; arg = [a for a in sys.argv[1:] if a != "--dry"]; which = arg[0] if arg else "sample"
OUT = R / ("artifacts/voice_sample" if which == "sample" else "public/audio"); OUT.mkdir(parents=True, exist_ok=True); LINES = json.loads((R / "tools/voice_lines.json").read_text("utf-8"))[which]
from faster_whisper import WhisperModel
import opencc; cc = opencc.OpenCC("s2t")
sys.path.insert(0, str(R / "tools")); import accent
sys.path.append("D:/ClaudeTemp/claude/d959a2a3ae4dad8c/adafbbaf-0c10-4d13-af1a-9814f370be0b/scratchpad/pylib")  # pypinyin 借用既有的一份；沒有就改比對字形
try:
    from pypinyin import lazy_pinyin
except ImportError:
    lazy_pinyin = None
han = lambda t: "".join(c for c in cc.convert(t) if "\u4e00" <= c <= "\u9fff")
py = lambda t: [x.rstrip("g") for x in lazy_pinyin(t)] if lazy_pinyin else list(t)
def vol(f):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    d = re.search(r"Duration: (\d+):(\d+):([\d.]+)", e); g = lambda k: float(re.search(k + r": (-?[\d.]+|-inf) dB", e).group(1))
    return int(d[1]) * 3600 + int(d[2]) * 60 + float(d[3]), g("mean_volume"), g("max_volume")
if "--dry" in sys.argv:
    print("拼音", bool(lazy_pinyin), "台詞", len(LINES)); print([(f.name, vol(f), len(accent.load(f))) for f in sorted(RAW.glob("*.flac"))[:2]]); sys.exit()
if any(len(list(RAW.glob(f"{l[0]}_*.flac"))) < 5 for l in LINES):  # 錄完 ComfyUI 會關掉
    if subprocess.run([sys.executable, str(R / "tools/gen_voices.py"), which]).returncode: sys.exit("錄音沒有全部成功")
m = WhisperModel("large-v3", device="cuda", compute_type="float16"); T = {}
for vid, who, text in LINES:
    for f in sorted(RAW.glob(f"{vid}_*.flac")):
        L, mean, mx = vol(f); W = [w for s in m.transcribe(str(f), language="zh", beam_size=5, word_timestamps=True)[0] for w in s.words]; heard = han("".join(w.word for w in W)); want = han(text)
        a = difflib.SequenceMatcher(None, py(heard), py(want), autojunk=False).ratio(); talk = max(.4, W[-1].end - W[0].start) if W else 99; cps = len(want) / talk; bad = mean < -40 or cps > 7.5 or cps < 1.8 or L > 12
        z = accent.curl(accent.load(f), W); s = 3 * a - .3 * abs(cps - 4.3) + .25 * min(2.5, ((z or 6500) - 5000) / 1000) - 5 * bad; T[vid, f.stem.split("_")[1]] = dict(f=f, a=a, bad=bad, s=s, heard=heard)
        print(f"{f.name} 讀音 {a:.2f}  {L:.1f}s {cps:.1f}字/秒 平均 {mean:.0f} dB 捲舌重心 {z and round(z)} 分數 {s:.2f}{'  ✗音量或長度不對' if bad else ''}\n    原文 {want}\n    聽到 {heard}", flush=True)
rep = []
for who in dict.fromkeys(l[1] for l in LINES):
    ids = [l[0] for l in LINES if l[1] == who]; ks = sorted({k for v, k in T if v in ids}); sc = {k: sum(T[v, k]["s"] for v in ids) / len(ids) + .5 * min(T[v, k]["s"] for v in ids) for k in ks if all((v, k) in T for v in ids)}; best = max(sc, key=sc.get)
    for v in ids:
        k = best if T[v, best]["a"] >= .93 and not T[v, best]["bad"] else max((k for k in ks if (v, k) in T), key=lambda k: T[v, k]["s"]); t = T[v, k]; out = OUT / (f"{v}_{who}.mp3" if which == "sample" else f"v_{v}.mp3")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(t["f"]), "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,highpass=f=70,loudnorm=I=-18:TP=-2:LRA=9", "-ac", "1", "-ar", "24000", "-b:a", "96k" if which == "sample" else "48k", str(out)], check=True)
        print(f"→ {v} 用第 {k} 版，{out.name} {out.stat().st_size // 1024} KB {'OK' if not t['bad'] and t['a'] >= .93 else '要重做'}", flush=True); rep.append([v, t["f"].name, round(t["a"], 3), t["heard"]])
(OUT / "check.json" if which == "sample" else R / "artifacts/voice_check.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1), "utf-8")
