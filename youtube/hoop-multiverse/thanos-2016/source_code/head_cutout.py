"""Cut a head out of an illustrated image (flat backdrop) -> RGBA sprite + json {w,h,cx,eye,faceW} for the rig's sprite hook.
usage: head_cutout.py <crop.jpg> <lm.json> <out.png> [thr] [jawGrow]"""
import cv2, numpy as np, json, sys
src = cv2.imread(sys.argv[1]); P = np.array(json.load(open(sys.argv[2]))); OUT = sys.argv[3]; THR = float(sys.argv[4]) if len(sys.argv) > 4 else 16; JG = float(sys.argv[5]) if len(sys.argv) > 5 else 0.06
H, W = src.shape[:2]; fw = np.linalg.norm(P[234] - P[454])
lab = cv2.cvtColor(src, cv2.COLOR_BGR2Lab).astype(np.float32)
pt = lambda x, y: np.median(lab[y:y + 14, x:x + 14].reshape(-1, 3), 0)
bg = np.mean([pt(4, 4), pt(W - 18, 4), pt(4, 20), pt(W - 18, 20)], 0)
fgm = (np.linalg.norm(lab - bg, axis=2) > THR).astype(np.uint8)
fgm = cv2.morphologyEx(fgm, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
n, lb, st, _ = cv2.connectedComponentsWithStats(fgm); c = lb[int(P[1][1]), int(P[1][0])]; fgm = (lb == c).astype(np.uint8)
cnt, _ = cv2.findContours(fgm, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); fgm = np.zeros_like(fgm); cv2.drawContours(fgm, cnt, -1, 1, -1)   # fill holes
oval = np.zeros((H, W), np.uint8); OV = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
cv2.fillPoly(oval, [P[OV].astype(np.int32)], 1); k = int(fw * JG); jawk = cv2.dilate(oval, np.ones((2 * k + 1, 2 * k + 1), np.uint8))
yy = np.mgrid[0:H, 0:W][0]; earZone = yy < P[2][1] + fw * 0.08
xx = np.mgrid[0:H, 0:W][1]; cxm = P[[234, 454]].mean(0)[0]
head = ((fgm > 0) & ((earZone) | (jawk > 0)) & (np.abs(xx - cxm) < fw * 0.6)) | (oval > 0)
BEXT = float(sys.argv[6]) if len(sys.argv) > 6 else 0
if BEXT:   # hanging beard: dark pixels below the chin that belong to the beard (neck skin stays out)
    Lg = cv2.cvtColor(src, cv2.COLOR_BGR2GRAY); lo = P[2][1] + fw * 0.05; hi = P[152][1] + fw * BEXT
    bm = (fgm > 0) & (Lg < float(sys.argv[7]) if len(sys.argv) > 7 else 80) & (yy > lo) & (yy < hi) & (np.abs(xx - cxm) < fw * 0.62) & (src[..., 2].astype(int) >= src[..., 0].astype(int) - 2) & (Lg < 72)
    bm = cv2.morphologyEx(bm.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); bm = cv2.morphologyEx(bm, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)) > 0
    head = head | bm
head = head.astype(np.uint8) if BEXT else cv2.erode(head.astype(np.uint8), np.ones((3, 3), np.uint8))
head = cv2.morphologyEx(head.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
a = cv2.GaussianBlur(head.astype(np.float32), (0, 0), 1.0)
rgba = np.dstack([src, (np.clip(a, 0, 1) * 255).astype(np.uint8)])
ys, xs = np.where(rgba[..., 3] > 10); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
cv2.imwrite(OUT, rgba[y0:y1, x0:x1]); ec = (P[468] + P[473]) / 2
cm = np.zeros((H, W), np.uint8)
for cc in (P[[50, 101, 118, 205]].mean(0), P[[280, 330, 347, 425]].mean(0)): cv2.circle(cm, tuple(cc.astype(int)), int(fw * 0.06), 1, -1)
sk = np.median(src[cm > 0], 0)[::-1]
json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': float(ec[0] - x0), 'eye': float(ec[1] - y0), 'faceW': float(fw), 'skin': '#%02x%02x%02x' % tuple(int(v) for v in sk), 'skinD': '#%02x%02x%02x' % tuple(int(v * 0.68) for v in sk)}, open(OUT[:-4] + '.json', 'w'))
