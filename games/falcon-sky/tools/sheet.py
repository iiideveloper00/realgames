"""把幾張截圖拼成一張看： sheet.py 輸出 欄數 寬 名稱..."""
import sys; from pathlib import Path; from PIL import Image
o, c, w, *n = sys.argv[1:]; c, w = int(c), int(w); S = Path(__file__).resolve().parent.parent / 'shots'; I = [Image.open(S / f'{x}.png').convert('RGB') for x in n if (S / f'{x}.png').exists()]
h = max(int(i.height * w / i.width) for i in I); s = Image.new('RGB', (c * w, -(-len(I) // c) * h))
for k, i in enumerate(I): s.paste(i.resize((w, int(i.height * w / i.width)), Image.LANCZOS), (k % c * w, k // c * h))
s.save(S / f'{o}.png')
