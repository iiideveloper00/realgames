"""把 .tmp/cut_{none,dark,litL,litR}.png 轉成電力頁用的 public/ui/base_*.webp。亮燈的左右各拍一張，在居住艙和製氧機中間接起來；背景山上的細小破面順手補掉。"""
import os
import cv2
import numpy as np
os.makedirs('public/ui', exist_ok=True)
I = {n: cv2.imread(f'.tmp/cut_{n}.png').astype(np.float32) for n in ('none', 'dark', 'litL', 'litR')}
H, W = I['none'].shape[:2]
x = np.arange(W) / W * 34 - 17; k = np.clip((x + 2.6) / 1.0, 0, 1)[None, :, None]
I['lit'] = I['litL'] * (1 - k) + I['litR'] * k
# 破面：山坡上比周圍亮很多的細長三角形，從「什麼都沒蓋」那張找出來，三張都補同一塊
g = cv2.cvtColor(I['none'].astype(np.uint8), cv2.COLOR_BGR2GRAY); m = ((g.astype(int) - cv2.medianBlur(g, 81).astype(int)) > 7).astype(np.uint8); m[:int(H * .26)] = 0; m[int(H * .435):] = 0
hab = (x > -11.9) & (x < -1.4); m[int(H * .44):, hab] = 0; m = cv2.dilate(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8)), np.ones((7, 7), np.uint8)); print('補了', int(m.sum()), '點')
tower = x > 12.0
for n in ('none', 'dark', 'lit'):
    im = np.clip(I[n], 0, 255).astype(np.uint8); mm = m.copy()
    if n != 'none': mm[:, tower] = 0
    im = cv2.inpaint(im, mm, 5, cv2.INPAINT_TELEA); im = cv2.resize(im, (1600, round(1600 * H / W)), interpolation=cv2.INTER_AREA); f = f'public/ui/base_{n}.webp'
    cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 76]); print(f, im.shape, os.path.getsize(f) // 1024, 'KB')
