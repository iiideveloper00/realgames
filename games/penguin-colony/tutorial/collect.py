"""錄完後收檔：python tutorial/collect.py（圖縮成 1280×592，影片搬過來；檢查大小與字數）"""
import json, shutil
from pathlib import Path
from PIL import Image
D = Path(__file__).parent; O = D / "out"
for n in range(1, 7):
    f = next(O.glob(f"penguin-colony_tut_*_{n:02d}.jpg")); im = Image.open(f).convert("RGB")
    im.resize((1280, 592), Image.LANCZOS).save(D / f"{n:02d}.jpg", quality=88); print(f.name, im.size)
shutil.copy(O / "penguin-colony_tut.mp4", D / "tutorial.mp4"); mb = (D / "tutorial.mp4").stat().st_size / 1e6
j = json.loads((D / "tutorial.json").read_text("utf-8")); w = lambda s: sum(c not in "，。、：" for c in s)
for s in [j["whatsnew"], *j["tips"], *[k for q in j["steps"] for k in (q["t"], q["d"])]]:
    if w(s) > 12: print("超過 12 字", w(s), s)
print(f"影片 {mb:.2f} MB", "通過" if mb <= 6 else "太大")
