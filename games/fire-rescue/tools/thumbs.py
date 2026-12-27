"""關卡縮圖：遊戲內實景（隱藏介面）裁成直式 → public/thumb/*.webp。
  python tools/thumbs.py [廚房 公寓 倉庫 雲梯 車禍 停車場 民宿 隧道 八張截圖]；不給就用 .shots/u_th_*.png（node tools/ui.mjs thumb）"""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance
R = Path(__file__).resolve().parent.parent; O = R / "public/thumb"; O.mkdir(exist_ok=True); A = sys.argv[1:]
for i, (n, cx) in enumerate(dict(kitchen=.53, apartment=.4, warehouse=.62, tower=.6, crash=.57, park=.41, inn=.67, tunnel=.56).items()):
    if not A and not (R / f".shots/u_th_{n}.png").exists(): continue
    im = Image.open(A[i] if len(A) == 8 else R / f".shots/u_th_{n}.png").convert("RGB"); W, H = im.size; h = int(H * .88); w = int(h * .84); x = int(min(max(0, W * cx - w / 2), W - w)); im = im.crop((x, 0, x + w, h)).resize((370, 440), Image.LANCZOS)
    ImageEnhance.Brightness(im).enhance(1.12).save(O / f"{n}.webp", quality=80, method=6); print(n, (O / f"{n}.webp").stat().st_size // 1024, "KB")
