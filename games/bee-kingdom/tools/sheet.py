"""python tools/sheet.py 輸出.jpg 夾或圖… [--c=2]：拼成一張看"""
import sys; from pathlib import Path; from PIL import Image, ImageDraw
A=[a for a in sys.argv[1:] if not a.startswith('--')]; c=int(next((a[4:] for a in sys.argv if a.startswith('--c=')),2)); L=[]
for a in A[1:]: L+=sorted(Path(a).glob('*.png'),key=lambda p:p.stat().st_mtime) if Path(a).is_dir() else [Path(a)]
w=1960//c; h=int(w*412/915)+15; W=Image.new('RGB',(c*w,-(-len(L)//c)*h)); D=ImageDraw.Draw(W)
for i,f in enumerate(L): W.paste(Image.open(f).convert('RGB').resize((w-4,h-17)),(i%c*w,i//c*h+15)); D.text((i%c*w+3,i//c*h+2),f.stem,fill='white')
W.save(A[0],quality=88)
