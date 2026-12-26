"""揮手的手肘位置：python tools/arm.py 名稱 x1 y1 x2 y2（640 格圖上的手肘、手掌）→ people.ts 的 FINE 用的四個數字（公尺）。沒給座標就讀 relief.py 標註裡的 arm。"""
import sys, numpy as np
from PIL import Image
from relief import D, SRC, OUT, cut
def arm(n, a):
    im = Image.open(SRC / f"{n}.png").convert("RGB"); k = 640 / max(im.size); ys, xs = np.nonzero(cut(np.asarray(im), D[n].get("strict", False))); v = np.load(OUT / f"{n}.npz")["v"]; x0, x1, y1 = xs.min() * k, xs.max() * k, ys.max() * k
    sc = np.ptp(v[:, 0]) / (x1 - x0); c = np.cos(np.radians(D[n]["tilt"])); f = lambda x, y: ((x - (x0 + x1) / 2) * sc, (y1 - y) * sc * c); e, h = f(*a[:2]), f(*a[2:]); return [round(float(q), 3) for q in (*e, h[0] - e[0], h[1] - e[1])]
if __name__ == "__main__":
    if len(sys.argv) > 5: print(sys.argv[1], arm(sys.argv[1], list(map(float, sys.argv[2:6]))))
    else:
        for n in sys.argv[1:] or [q for q in D if "arm" in D[q]]: print(n, arm(n, D[n]["arm"]))
