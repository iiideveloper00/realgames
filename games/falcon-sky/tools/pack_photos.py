"""產圖後處理：岩壁無縫化＋由亮度估高度與法線；鳥照片去背＋由輪廓充氣出浮雕深度"""
import cv2, numpy as np
from pathlib import Path
R = Path(__file__).resolve().parent.parent; OUT = R / "public/tex"; RAW = R / "art/raw"
G = lambda a, s: cv2.GaussianBlur(a, (0, 0), s, borderType=cv2.BORDER_REFLECT)
rng = np.random.default_rng(3)
def tile(a, w=190):
    """把四邊和半格位移後的自己用雜訊邊界交疊"""
    n = a.shape[0]; b = np.roll(a, (n // 2, n // 2), (0, 1)); y, x = np.mgrid[:n, :n]
    e = np.minimum.reduce([x, y, n - 1 - x, n - 1 - y]).astype(np.float32) + G(rng.normal(size=(n, n)).astype(np.float32), 14) * 700
    # b 的中央十字有接縫，只在邊緣使用 b；邊緣正中的接縫再用 a 的四分之一位移補
    m = np.clip((e - w * .35) / (w * .5), 0, 1); m = (m * m * (3 - 2 * m))[..., None]
    c = np.roll(a, n // 4, 1); d2 = np.minimum(np.abs(x - n // 2), np.abs(y - n // 2)).astype(np.float32); k = np.clip(1 - d2 / 70, 0, 1)[..., None]
    edge = b * (1 - k) + np.roll(np.roll(a, n // 2, 0), n // 4, 1) * k
    return a * m + edge * (1 - m)
def flat(a, s=150, k=.8):
    L = G(a.mean(2), s)[..., None]; return a * (1 - k + k * a.mean() / L)
def save(name, a, gain, amp):
    L = a.mean(2); h = np.clip(.5 + (G(L, 1.2) - G(L, 60)) * 1.15 + (G(L, 9) - G(L, 60)) * .8, 0, 1)
    A = np.dstack([a[..., ::-1] * 0 + a, .12 + .88 * h]); cv2.imwrite(str(OUT / f"{name}.webp"), (np.clip(A, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
    s = np.roll(G(L, .8) + 1.6 * G(L, 3) + 2.2 * G(L, 9), 0) * amp; gx = np.roll(s, -1, 1) - np.roll(s, 1, 1); gy = np.roll(s, -1, 0) - np.roll(s, 1, 0)
    n = np.dstack([-gx, -gy, np.ones_like(gx)]); n /= np.linalg.norm(n, axis=2, keepdims=True); n = n * .5 + .5
    D = cv2.resize(np.dstack([h, n[..., 1], n[..., 0]]).astype(np.float32), (512, 512), interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(OUT / f"{name}_n.webp"), (np.clip(D, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86])
prev = []
for name, pre, tgt in (("rock", 0, .50), ("rock2", 1.5, .50)):
    a = cv2.imread(str(RAW / f"{name}.png")).astype(np.float32) / 255
    if pre: a = G(a, pre)
    a = tile(flat(a)); a *= tgt / a.mean(); save(name, a, 1, 5.0); prev.append(cv2.resize(np.tile(a, (2, 2, 1)), (600, 600)))
# 鳥
def cut(name, erode, lo, hi, band):
    a = cv2.imread(str(RAW / f"{name}.png")); h, w = a.shape[:2]
    lab = cv2.cvtColor(a, cv2.COLOR_BGR2LAB).astype(np.float32); bg = np.median(np.concatenate([lab[:60].reshape(-1, 3), lab[:, :60].reshape(-1, 3), lab[:, -60:].reshape(-1, 3)]), 0)
    d = np.linalg.norm(lab - bg, axis=2); g = np.abs(cv2.Laplacian(G(lab[..., 0], 1.0), cv2.CV_32F)); score = d + G(g, 5) * 9
    m = np.full((h, w), cv2.GC_PR_BGD, np.uint8); m[score > 9] = cv2.GC_PR_FGD; m[score > 26] = cv2.GC_FGD; m[:20] = m[:, :14] = m[:, -14:] = m[-14:] = cv2.GC_BGD
    cv2.grabCut(a, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK); f = np.isin(m, (1, 3)).astype(np.uint8)
    n, lb, st, _ = cv2.connectedComponentsWithStats(f); f = (lb == 1 + np.argmax(st[1:, 4])).astype(np.uint8); f = cv2.morphologyEx(f, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    inv = 1 - f; n, lb, st, _ = cv2.connectedComponentsWithStats(inv)      # 填掉身體內的小洞
    for i in range(1, n):
        if st[i, 4] < 2500: f[lb == i] = 1
    f = cv2.erode(f, np.ones((3, 3), np.uint8), iterations=erode); inner = cv2.distanceTransform(f, cv2.DIST_L2, 5)
    dd = G(d.astype(np.float32), 1.2) + G(g, 2.5) * 3; soft = np.clip((dd - lo) / (hi - lo), 0, 1); k = np.clip((inner - band * .5) / (band * .5), 0, 1)   # 靠近邊緣才用色差去背，內部一律保留
    al = G(f.astype(np.float32), 1.4) * (soft * (1 - k) + k); f = (al > .5).astype(np.uint8)
    n, lb, st, _ = cv2.connectedComponentsWithStats(f); f = (lb == 1 + np.argmax(st[1:, 4])).astype(np.uint8); al *= cv2.dilate(f, np.ones((7, 7), np.uint8))
    ys, xs = np.where(f > 0); y0, y1, x0, x1 = ys.min() - 8, ys.max() + 9, xs.min() - 8, xs.max() + 9; s = max(y1 - y0, x1 - x0); cx = (x0 + x1) // 2
    P = 600; A = cv2.copyMakeBorder(np.dstack([a.astype(np.float32) / 255, al]), P, P, P, P, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)); q = A[y1 - s + P:y1 + P, cx - s // 2 + P:cx - s // 2 + s + P]
    col = q[..., :3]; W = (q[..., 3] > .8).astype(np.float32); acc, ww = col * W[..., None], W.copy()   # 邊緣往外填色，避免灰邊
    for sg in (2, 5, 14, 40): acc += G(col * W[..., None], sg) * .02; ww += G(W, sg) * .02
    col = np.where((W > 0)[..., None], col, acc / np.maximum(ww, 1e-5)[..., None])
    dt = cv2.distanceTransform((q[..., 3] > .5).astype(np.uint8), cv2.DIST_L2, 5) / s; z = np.sqrt(np.maximum(0, 1 - (1 - np.clip(dt / .17, 0, 1)) ** 2)); z = G(z.astype(np.float32), s * .012)
    im = cv2.resize(np.dstack([col, q[..., 3]]), (768, 768), interpolation=cv2.INTER_AREA); cv2.imwrite(str(OUT / f"{name}.webp"), (np.clip(im, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
    cv2.imwrite(str(OUT / f"{name}_z.webp"), (cv2.resize(z, (96, 96), interpolation=cv2.INTER_AREA) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 95])
    b = np.full((768, 768, 3), (.35, .45, .3)); return cv2.resize(b * (1 - im[..., 3:]) + im[..., :3] * im[..., 3:], (400, 400)).astype(np.float32)
def blue(names):
    """藍底去背；同一組共用裁切框，才能互相切換表情"""
    L = []
    for n in names:
        a = cv2.imread(str(RAW / f"{n}.png")).astype(np.float32) / 255; bg = np.median(a[:40].reshape(-1, 3), 0); al = 1 - np.clip((a[..., 0] - np.maximum(a[..., 1], a[..., 2])) / (bg[0] - max(bg[1], bg[2])), 0, 1)
        al = np.clip((al - .30) / .62, 0, 1); f = (al > .5).astype(np.uint8); k, lb, st, _ = cv2.connectedComponentsWithStats(f); f = (lb == 1 + np.argmax(st[1:, 4])).astype(np.uint8); al *= cv2.dilate(f, np.ones((15, 15), np.uint8))
        inn = np.clip((cv2.distanceTransform(cv2.morphologyEx(f, cv2.MORPH_CLOSE, np.ones((21, 21), np.uint8)), cv2.DIST_L2, 5) - 10) / 8, 0, 1); al = np.maximum(al, inn)
        col = a.copy(); col[..., 0] = np.minimum(col[..., 0], np.maximum(col[..., 1], col[..., 2]) * (.99 + .25 * inn * np.clip((.78 - col.max(2)) / .2, 0, 1))); L.append((n, col, al))
    m = np.max([l[2] for l in L], 0); ys, xs = np.where(m > .5); y0, y1, x0, x1 = ys.min() - 8, ys.max() + 6, xs.min() - 8, xs.max() + 9; s = max(y1 - y0, x1 - x0); cx = (x0 + x1) // 2; out = []
    for n, col, al in L:
        P = 300; q = cv2.copyMakeBorder(np.dstack([col, al]), P, P, P, P, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))[y1 - s + P:y1 + P, cx - s // 2 + P:cx - s // 2 + s + P]; W = (q[..., 3] > .9).astype(np.float32); acc, ww = q[..., :3] * W[..., None], W.copy()
        for sg in (2, 5, 14, 40): acc += G(q[..., :3] * W[..., None], sg) * .02; ww += G(W, sg) * .02
        c = np.where((W > 0)[..., None], q[..., :3], acc / np.maximum(ww, 1e-5)[..., None]); dt = cv2.distanceTransform((q[..., 3] > .5).astype(np.uint8), cv2.DIST_L2, 5) / s; z = np.sqrt(np.maximum(0, 1 - (1 - np.clip(dt / .17, 0, 1)) ** 2)); z = G(z.astype(np.float32), s * .012)
        im = cv2.resize(np.dstack([c, q[..., 3]]), (640, 640), interpolation=cv2.INTER_AREA); cv2.imwrite(str(OUT / f"{n}.webp"), (np.clip(im, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88]); cv2.imwrite(str(OUT / f"{n}_z.webp"), (cv2.resize(z, (96, 96), interpolation=cv2.INTER_AREA) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 95])
        out.append(cv2.resize(np.full((640, 640, 3), (.35, .45, .3)) * (1 - im[..., 3:]) + im[..., :3] * im[..., 3:], (400, 400)).astype(np.float32))
    return out
birds = blue(["chick", "chickopen"]) + blue(["chick2"])
cut("adult", 1, 9, 22, 26)
top = np.hstack(prev); cv2.imwrite(str(R / "art/_s.png"), (np.vstack([top, np.hstack(birds)]) * 255).astype(np.uint8))
