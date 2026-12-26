import sys
from PIL import Image
o,cols=sys.argv[1],int(sys.argv[2]);im=[Image.open(f'shots/{n}.png').convert('RGB') for n in sys.argv[3:]];w=int(1680/cols);im=[i.resize((w,int(i.height*w/i.width)),Image.LANCZOS) for i in im];h=max(i.height for i in im);r=-(-len(im)//cols);s=Image.new('RGB',(w*cols,h*r))
for k,i in enumerate(im): s.paste(i,(k%cols*w,k//cols*h))
s.save(f'shots/{o}.jpg',quality=88)
