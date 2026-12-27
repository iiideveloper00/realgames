# 走路修前修後並排：python tools/walk_sheet.py <舊夾> <新夾> <輸出夾>；每張上半修前、下半修後，各 10 格
import sys, os
from PIL import Image, ImageDraw, ImageFont
old, new, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); W, H = 330, 248; F = ImageFont.truetype('C:/Windows/Fonts/msjhbd.ttc', 22)
for k in ('baby', 'juv', 'adult'):
    for d in ('fwd', 'side', 'back'):
        if not os.path.exists(f'{old}/{k}_{d}_09.jpg') or not os.path.exists(f'{new}/{k}_{d}_09.jpg'): continue
        im = Image.new('RGB', (W * 5, H * 4 + 68), (18, 20, 18)); D = ImageDraw.Draw(im); y = 0
        for t, p in (('修前', old), ('修後', new)):
            D.text((10, y + 2), t, font=F, fill=(255, 170, 90) if t == '修前' else (170, 230, 130)); y += 34
            for i in range(10): im.paste(Image.open(f'{p}/{k}_{d}_{i:02d}.jpg').resize((W, H), Image.LANCZOS), (i % 5 * W, y + i // 5 * H))
            y += H * 2
        im.save(f'{out}/{k}_{d}.jpg', quality=84)
