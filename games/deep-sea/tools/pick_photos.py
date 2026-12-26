"""把 tools/photos.mjs 拍的照片挑好、裁好 → public/img/*.webp（圖鑑、任務頁用）。python tools/pick_photos.py [--sheet] 只排樣張"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
R = Path(__file__).resolve().parent.parent; W = R / "art_src/raw/photos"; O = R / "public/img"; O.mkdir(parents=True, exist_ok=True)
PICK = {"angler": 2, "atolla": 1, "manta": 2, "moonjelly": 3, "oarfish": (3, 1, .5, .5), "seal": 2, "siphonophore": 4, "sixgill": 4, "spermwhale": 4, "squatlobster": 2, "squid": 2, "tubeworm": 3, "turtle": 1, "mola": 2, "whaleshark": 3,
        "z_arch": 1, "z_ice": 1, "z_reef": 3, "z_relic": 2, "z_wreck": 2, "z_vent": 2, "dumbo": (1, 1.9, .5, .55), "penguin": (2, 1.25, .5, .52), "angelfish": 2, "fusilier": 4, "icefish": (2, 1.4, .55, .52), "lanternfish": (4, 1.35, .47, .52), "teapot": (1, 1.5, .49, .48), "lamp": (1, 1.3, .5, .48), "coins": (1, 1.5, .48, .44), "compass": (1, 1.3, .5, .48), "gong": (1, 1.2, .48, .47)}      # 對象: 第幾張（沒寫就用第 1 張）；裁切中心與倍率寫成 (張, 倍率, 左右, 上下)
if "--sheet" in sys.argv:
    fs = sorted(W.glob("*.png")); only = sys.argv[sys.argv.index("--sheet") + 1:]; fs = [f for f in fs if not only or f.stem.rsplit("_", 1)[0] in only]; n = 4; H = (len(fs) + n - 1) // n; S = Image.new("RGB", (n * 400, H * 250)); d = ImageDraw.Draw(S)
    for i, f in enumerate(fs): S.paste(Image.open(f).convert("RGB").resize((400, 250)), (i % n * 400, i // n * 250)); d.text((i % n * 400 + 4, i // n * 250 + 2), f.stem, fill=(255, 220, 90))
    S.save(R / ".tmp/photos.jpg", quality=85); print(len(fs)); sys.exit()
SRC = {"z_trench": ("spermwhale", 2)}      # 海溝太暗，用住在那裡的抹香鯨代表
tot = 0
for n in sorted({f.stem.rsplit("_", 1)[0] for f in W.glob("*.png")}):
    p = PICK.get(n, 1); k, z, cx, cy = p if isinstance(p, tuple) else (p, 1, .5, .5); m, k = SRC.get(n, (n, k)); im = Image.open(W / f"{m}_{k}.png").convert("RGB"); w, h = im.size; cw, ch = w / z, h / z; x, y = min(max(cx * w - cw / 2, 0), w - cw), min(max(cy * h - ch / 2, 0), h - ch)
    im = im.crop((int(x), int(y), int(x + cw), int(y + ch))).resize((560, 350) if n.startswith("z_") else (336, 210), Image.LANCZOS); f = O / f"{n}.webp"; im.save(f, quality=74, method=6); tot += f.stat().st_size
print(len(list(O.glob("*.webp"))), "張", tot // 1024, "KB")
