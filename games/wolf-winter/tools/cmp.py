"""把 .phone/cmp 的改前（左）改後（右）拼成對照表：python tools/cmp.py 輸出.jpg 名稱 名稱…"""
import sys
from PIL import Image
R=[]
for n in sys.argv[2:]:
    a,b=[Image.open(f'.phone/cmp/{n}_{k}.png').convert('RGB') for k in 'ab']; w=915; h=round(a.height*w/a.width); R.append((a.resize((w,h)),b.resize((w,h))))
H=sum(a.height+6 for a,_ in R); S=Image.new('RGB',(1836,H)); y=0
for a,b in R: S.paste(a,(0,y)); S.paste(b,(921,y)); y+=a.height+6
S.save(sys.argv[1],quality=88)
