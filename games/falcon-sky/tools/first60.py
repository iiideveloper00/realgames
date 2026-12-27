"""把 first60.mjs 的截圖拼成一張：每一輪一列，依序是首頁、第 3、10、20、40、60 秒。"""
import sys
from pathlib import Path
from PIL import Image
S = Path(__file__).resolve().parent.parent / 'shots'; who = (sys.argv[2] if len(sys.argv) > 2 else 'still,follow,ring').split(','); out = sys.argv[1] if len(sys.argv) > 1 else 'first60'
W, H, C = 760, 342, 3; T = ['00', '03', '10', '20', '40', '60']
for w in who:
    o = Image.new('RGB', (W * C + 8 * (C - 1), H * 2 + 8), '#fff')
    for i, t in enumerate(T): o.paste(Image.open(S / f'f60_{w}_{t}.jpg').resize((W, H), Image.LANCZOS), ((i % C) * (W + 8), (i // C) * (H + 8)))
    o.save(S / f'{out}_{w}.jpg', quality=86); print(S / f'{out}_{w}.jpg')
