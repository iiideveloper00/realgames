"""人物貼圖補邊：用網格的貼圖座標找出真正用到的區域，外面的黑底改填最近的顏色，縮小貼圖時接縫才不會出現黑點。
python tools/pad_tex.py（原檔先備份到 assets_src/tex_raw/）"""
import json, shutil, struct
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt
R = Path(__file__).resolve().parent.parent; RAW = R / "assets_src/tex_raw"; RAW.mkdir(parents=True, exist_ok=True)
for f in sorted((R / "public/tex").glob("p_*.webp")):
    b = R / f"public/mesh/{f.stem[2:]}.bin"
    if not b.exists(): print(f.name, "沒有網格"); continue
    d = b.read_bytes(); hl = struct.unpack("<I", d[:4])[0]; h = json.loads(d[4:4 + hl]); o = 4 + hl; n = h["n"]
    if not h["uv"]: print(f.name, "沒有貼圖座標"); continue
    o += n * 8 + n * 4 + n * 4; uv = np.frombuffer(d, "<u2", n * 2, o).reshape(-1, 2) / 65535; ix = np.frombuffer(d, "<u2", h["i"], o + n * 4).reshape(-1, 3)
    raw = RAW / f.name
    if not raw.exists(): shutil.copy(f, raw)
    a = np.asarray(Image.open(raw).convert("RGB")).copy(); H, W = a.shape[:2]; best = None
    for flip in (0, 1):
        P = np.stack([uv[:, 0] * W, ((1 - uv[:, 1]) if flip else uv[:, 1]) * H], 1); m = np.zeros((H, W), np.uint8)
        for t in ix: cv2.fillConvexPoly(m, np.round(P[t] - .5).astype(np.int32), 1)
        k = (a.sum(2)[m > 0] < 30).mean()
        if best is None or k < best[0]: best = (k, m, flip)
    k, m, flip = best; core = cv2.erode(m, np.ones((3, 3), np.uint8)) if m.mean() < .98 else m; core[(a.sum(2) < 12)] = 0
    idx = distance_transform_edt(core == 0, return_distances=False, return_indices=True); out = a[idx[0], idx[1]]; Image.fromarray(out).save(f, quality=86, method=6)
    print(f"{f.name} 用到 {m.mean():.0%} 其中近黑 {k:.1%} 上下翻={flip} → {f.stat().st_size // 1024} KB（原 {raw.stat().st_size // 1024} KB）")
