from PIL import Image
import os
a=Image.open('shots/cover.png').convert('RGB').resize((960,443),Image.LANCZOS); a.save('public/img/cover.webp',quality=58,method=6); print('cover KB',os.path.getsize('public/img/cover.webp')//1024)
