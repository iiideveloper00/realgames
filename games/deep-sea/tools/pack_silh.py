"""把 tools/silh_page.js 拍到的單色背景圖變成透明剪影 → public/img/s_<id>.webp（圖鑑還沒見過的格子用）
做法：開 npm run dev，在頁面主控台 import('/tools/silh_page.js')，把 silh([...]) 回傳的圖存進 art_src/raw/silh/，再跑這支。"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
R = Path(__file__).resolve().parent.parent; W, H = 288, 180
for f in sorted((R / "art_src/raw/silh").glob("*.png")):
    a = np.asarray(Image.open(f).convert("RGB")).astype(float); d = np.abs(a - [255, 0, 255]).max(2); lo = 120 if f.stem == "angler" else 16; m = Image.fromarray((np.clip((d - lo) / 40, 0, 1) * 255).astype("uint8"))
    if f.stem == "siphonophore": m = m.filter(ImageFilter.MaxFilter(7))
    b = m.point(lambda v: 255 if v > 90 else 0).getbbox(); m = m.crop(b); k = min((W - 44) / m.width, (H - 34) / m.height); m = m.resize((max(1, round(m.width * k)), max(1, round(m.height * k))), Image.LANCZOS)
    if k > 1.05 and f.stem not in ("moonjelly", "atolla"): m = m.filter(ImageFilter.GaussianBlur(k * .8)).point(lambda v: max(0, min(255, int((v - 88) * 3.2))))      # 放大的邊緣磨平
    o = Image.new("L", (W, H)); o.paste(m, ((W - m.width) // 2, (H - m.height) // 2)); im = Image.new("RGBA", (W, H), (190, 234, 228, 0)); im.putalpha(o); p = R / f"public/img/s_{f.stem}.webp"; im.save(p, quality=60, alpha_quality=70, method=6); print(f.stem, p.stat().st_size)
