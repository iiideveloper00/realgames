"""配樂後製：讀 score.txt 選總分最高的版本 → 去頭尾靜音 → 尾端 3 秒交叉淡化接回開頭 → 響度對齊 → AAC 96k → public/audio/<名稱>.m4a
用法：python tools/post_music.py [名稱=版次 ...]   指定版次可蓋過評分；最後會把輸出檔解回來量響度、長度與接縫"""
import re, subprocess, sys, wave
from pathlib import Path
import numpy as np
R = Path(__file__).resolve().parent.parent; W = R / "art_src/raw/music"; O = R / "public/audio"; O.mkdir(parents=True, exist_ok=True); SR = 44100
def read(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout; return np.frombuffer(raw, "<f4").reshape(-1, 2).copy()
def scores():
    f = W / "score.txt"; S = {}
    if f.exists():
        for l in f.read_text(encoding="utf8", errors="ignore").splitlines():
            m = re.search(r"([a-z]+)_(\d)\.wav", l); v = [float(x) for x in re.findall(r"(?<![\w.])\d\.\d+", l.split(".wav")[-1])]
            if m and v: S.setdefault(m[1], {})[int(m[2])] = sum(v) / len(v)
    return S
def rms(x, n=int(SR * .4)):
    k = len(x) // n; return np.sqrt((x[:k * n].reshape(k, n, 2) ** 2).mean((1, 2)))
def main():
    S = scores(); force = dict(a.split("=") for a in sys.argv[1:]); only = force.pop("only", ""); names = [only] if only else sorted({p.stem.rsplit("_", 1)[0] for p in W.glob("*_?.wav")}); total = 0  # only=snow 只做一首
    for n in names:
        cand = {}
        for p in sorted(W.glob(f"{n}_?.wav")):
            t = int(p.stem[-1]); x = read(p); e = rms(x); loud = 20 * np.log10(e.mean() + 1e-9); dead = float((e < 10 ** (-50 / 20)).mean()); cand[t] = (S.get(n, {}).get(t, 0), loud, dead, len(x) / SR)
        good = {t: c for t, c in cand.items() if c[1] > -40 and c[2] < .15 and c[3] > 40} or cand; best = int(force.get(n, max(good, key=lambda t: good[t][0]))); print(n, {t: tuple(round(float(q), 2) for q in c) for t, c in cand.items()}, "→", best)
        x = read(W / f"{n}_{best}.wav"); e = rms(x, SR // 20); on = np.where(e > 10 ** (-42 / 20))[0]; x = x[on[0] * (SR // 20):(on[-1] + 1) * (SR // 20)]
        # 尾巴常漸弱：從最後往前找到音量還有平均一半的地方再接
        e = rms(x, SR // 4); m = np.median(e); k = len(e) - 1
        while k > len(e) * .6 and e[max(0, k - 3):k + 1].mean() < m * .55: k -= 1
        x = x[:(k + 1) * (SR // 4)]; f = 3 * SR; t = np.linspace(0, np.pi / 2, f)[:, None]; head = x[:f] * np.sin(t) + x[-f:] * np.cos(t); y = np.concatenate([head, x[f:-f]]); y *= .12 / np.sqrt((y ** 2).mean()); pk = np.abs(y).max()
        if pk > .97: y = np.tanh(y / .97) * .97
        out = O / f"{n}.m4a"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", str(out)], input=y.astype("<f4").tobytes(), check=True)
        z = read(out); a = rms(z[:SR * 2]).mean(); b = rms(z[-SR * 2:]).mean(); kb = out.stat().st_size / 1024; total += kb; print(f"   {len(z)/SR:.1f} 秒  平均 {20*np.log10(np.sqrt((z**2).mean())):.1f} dB  峰值 {20*np.log10(np.abs(z).max()):.1f} dB  頭尾音量差 {20*np.log10(a/b):+.1f} dB  {kb:.0f} KB", "  ※太小聲" if np.sqrt((z ** 2).mean()) < .01 else "")
    print(f"合計 {total/1024:.1f} MB")
main()
