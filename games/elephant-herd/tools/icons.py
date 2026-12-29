# 用遊戲實際畫面做圖示、啟動畫面與封面：python tools/icons.py 封面.png 圖示.png
import sys,glob,os
from PIL import Image,ImageDraw,ImageEnhance
cov,ic=[Image.open(f).convert('RGB') for f in sys.argv[1:3]]
c=ImageEnhance.Brightness(cov.resize((1280,720),Image.LANCZOS)).enhance(1.12);c=ImageEnhance.Contrast(c).enhance(1.05)
q=90
while True:
    c.save('tutorial/cover.jpg',quality=q,optimize=True)
    if os.path.getsize('tutorial/cover.jpg')<260000:break
    q-=3
ic=ImageEnhance.Brightness(ic).enhance(1.25);w=ic.width;m=int(w*.14);tight=ic.crop((m,m,w-m,w-m))
R='android/app/src/main/res/'
for f in glob.glob(R+'mipmap-*/*.png'):
    n=Image.open(f).size[0]
    if 'foreground' in f:ic.resize((n,n),Image.LANCZOS).save(f);continue
    k=Image.new('L',(n*4,n*4),0);d=ImageDraw.Draw(k);b=(0,0,n*4-1,n*4-1)
    d.ellipse(b,fill=255) if 'round' in f else d.rounded_rectangle(b,n*.8,fill=255)
    o=tight.resize((n,n),Image.LANCZOS).convert('RGBA');o.putalpha(k.resize((n,n),Image.LANCZOS));o.save(f)
# 啟動畫面：深色底＋圓形小象，檔案小
for f in glob.glob(R+'drawable*/splash.png'):
    a,b=Image.open(f).size;n=int(min(a,b)*.42);k=Image.new('L',(n*4,n*4),0);ImageDraw.Draw(k).ellipse((0,0,n*4-1,n*4-1),fill=255)
    o=Image.new('RGB',(a,b),'#1a130b');o.paste(tight.resize((n,n),Image.LANCZOS),((a-n)//2,(b-n)//2),k.resize((n,n),Image.LANCZOS));o.quantize(200).save(f,optimize=True)
