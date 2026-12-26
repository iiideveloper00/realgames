"""把 shots/ 的截圖拼成一張總覽：python tools/contact.py out.jpg cols name1 name2 ..."""
import sys, cv2, numpy as np
out, cols, names = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
W = 1800 // cols; ims = []
for n in names:
    im = cv2.imread(f'shots/{n}.jpg'); im = cv2.resize(im, (W, int(im.shape[0] * W / im.shape[1])), interpolation=cv2.INTER_AREA)
    cv2.putText(im, n, (6, 18), 0, .55, (0, 0, 0), 3); cv2.putText(im, n, (6, 18), 0, .55, (255, 255, 255), 1); ims.append(im)
h = max(i.shape[0] for i in ims); ims = [cv2.copyMakeBorder(i, 0, h - i.shape[0], 0, 0, 0) for i in ims]
while len(ims) % cols: ims.append(np.zeros_like(ims[0]))
cv2.imwrite(out, np.vstack([np.hstack(ims[r:r + cols]) for r in range(0, len(ims), cols)]), [1, 88])
