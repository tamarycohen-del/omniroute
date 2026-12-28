# two more moods for the boy, small warps of the owner's own drawings (same method as Deni's "worried"): sad, ouch
import cv2, numpy as np
def warp(a, D):
    a = a.astype(np.float32); al = a[..., 3:] / 255; p = np.dstack([a[..., :3] * al, a[..., 3:]]); h, w = p.shape[:2]; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); mx, my = xx.copy(), yy.copy()
    for x, y, dx, dy, s in D: k = np.exp(-((xx - x) ** 2 + (yy - y) ** 2) / (2 * s * s)); mx -= dx * k; my -= dy * k
    o = cv2.remap(p, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); A = np.clip(o[..., 3:], 0, 255); return np.dstack([np.clip(o[..., :3] / np.maximum(A / 255, 1e-3), 0, 255), A]).round().astype(np.uint8)
R = lambda n: cv2.imread(f'faces/hb_{n}.png', -1)
cv2.imwrite('faces/hb_sad.png', warp(R('face'), [(322, 492, 0, -26, 38), (440, 492, 0, -26, 38), (150, 492, 0, 15, 36), (612, 492, 0, 15, 36), (258, 815, 0, 24, 30), (504, 815, 0, 24, 30), (381, 815, 0, -9, 40)]))
cv2.imwrite('faces/hb_ouch.png', warp(R('chew'), [(322, 485, 0, -20, 36), (440, 485, 0, -20, 36), (150, 480, 0, 20, 36), (612, 480, 0, 20, 36), (250, 805, 0, 30, 32), (512, 805, 0, 30, 32), (381, 815, 0, -14, 42)]))
