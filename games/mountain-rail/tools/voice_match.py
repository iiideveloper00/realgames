"""逐句挑版：比較同一角色各句各版的音高與音色，找「唸得準、又像同一個人」的組合。
用法：python tools/voice_match.py <資料夾> s1 s2 s5   讀資料夾內 accent.json 的相似度"""
import itertools, json, subprocess, sys
import numpy as np
d, L = sys.argv[1], sys.argv[2:]; SR = 16000; A = json.load(open(f"{d}/accent.json", encoding="utf8")); A = A if isinstance(A, dict) else {r["id"]: r for r in A}
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, "<f4")
mel = lambda f: 2595 * np.log10(1 + f / 700)
def feat(x):
    n, h = 1024, 256; F = np.lib.stride_tricks.sliding_window_view(x, n)[::h]; e = np.sqrt((F ** 2).mean(1)); F = F[e > e.max() * .12] * np.hanning(n); P = np.abs(np.fft.rfft(F)) ** 2; f = np.fft.rfftfreq(n, 1 / SR)
    edges = np.interp(np.linspace(mel(80), mel(7000), 28), mel(f), f); B = np.stack([np.clip(np.minimum((f - a) / (b - a), (c - f) / (c - b)), 0, 1) for a, b, c in zip(edges, edges[1:], edges[2:])]); M = np.log(P @ B.T + 1e-9); D = np.cos(np.pi * np.outer(np.arange(1, 14), np.arange(26) + .5) / 26); C = (M @ D.T).mean(0)
    R = np.fft.irfft(P); lo, hi = SR // 380, SR // 65; k = R[:, lo:hi].argmax(1) + lo; v = R[np.arange(len(R)), k] / R[:, 0] > .45; f0 = SR / k[v]; return float(np.median(f0)), C
X = {(l, t): feat(load(f"{d}/{l}_{t}.wav")) for l in L for t in range(1, 7)}
for l in L: print(l, "音高", {t: round(X[l, t][0]) for t in range(1, 7)})
out = []
for c in itertools.product(range(1, 7), repeat=len(L)):
    v = [X[l, t] for l, t in zip(L, c)]; s = [A[f"{l}_{t}"]["sim"] for l, t in zip(L, c)]; r = [A[f"{l}_{t}"]["cps"] for l, t in zip(L, c)]; pd = max(abs(12 * np.log2(a[0] / b[0])) for a, b in itertools.combinations(v, 2)); td = max(np.linalg.norm(a[1] - b[1]) for a, b in itertools.combinations(v, 2)); out.append((np.mean(s) + min(s) + .08 * np.mean(r) - .05 * pd - .012 * td, c, min(s), round(pd, 1), round(td, 1), [round(q, 1) for q in r]))
for o in sorted(out, reverse=True)[:8]: print(round(o[0], 2), dict(zip(L, o[1])), "最低相似", o[2], "音高差半音", o[3], "音色差", o[4], "字/秒", o[5])
same = [o for o in out if len(set(o[1])) == 1]; print("同一版的組合："); [print(round(o[0], 2), o[1][0], "音高差", o[3], "音色差", o[4]) for o in sorted(same, reverse=True)]
