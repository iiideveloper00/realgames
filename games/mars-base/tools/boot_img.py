"""把 .tmp/boot.png 轉成載入畫面用的 public/boot.webp"""
from PIL import Image
import os
i = Image.open('.tmp/boot.png').convert('RGB'); i.save('public/boot.webp', quality=72, method=6); print(i.size, round(os.path.getsize('public/boot.webp') / 1024), 'KB')
