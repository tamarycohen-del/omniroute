"""Generic face sprite in our approved style (LeBron/Rose pipeline), fully from the photo: MediaPipe landmarks for brows/eyes/nose/lips,
skin palette sampled from the cheeks, 2 smoothed photo-shadow tones, hair and beard taken from the photo's dark regions (no hand tracing).
usage: player_face.py <crop.jpg> <landmarks.json> <out_dir> <name> [hair_k] [beard_k] [beard_a]"""
import cv2, numpy as np, json, sys, os
src_p, lm_p, OUT, NAME = sys.argv[1:5]; HK = float(sys.argv[5]) if len(sys.argv) > 5 else 0.62; BK = float(sys.argv[6]) if len(sys.argv) > 6 else 0.78; BA = float(sys.argv[7]) if len(sys.argv) > 7 else 0.85
src = cv2.imread(src_p); H, W = src.shape[:2]; P = np.array(json.load(open(lm_p))); U = 3
pts = lambda ids: (P[ids] * U).astype(np.int32)
OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
REYE = [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]; LEYE = [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
RB = [70,63,105,66,107,55,65,52,53,46]; LB = [300,293,334,296,336,285,295,282,283,276]
LIPO = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]; LIPI = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95]
UPPER = [61,185,40,39,37,0,267,269,270,409,291,308,415,310,311,312,13,82,81,80,191,78]
fw = np.linalg.norm(P[234] - P[454])
s = src.copy()
for _ in range(8): s = cv2.bilateralFilter(s, 9, 50, 50)
lab = cv2.cvtColor(s, cv2.COLOR_BGR2LAB); L0 = lab[..., 0].astype(np.float32)
L = cv2.resize(cv2.GaussianBlur(L0, (0, 0), 2), (W * U, H * U), interpolation=cv2.INTER_CUBIC)
# skin palette from the cheeks
cm = np.zeros((H, W), np.uint8)
for c in (P[[50, 101, 118, 205]].mean(0), P[[280, 330, 347, 425]].mean(0)): cv2.circle(cm, tuple(c.astype(int)), int(fw * 0.07), 1, -1)
sk = np.median(s[cm > 0], 0)[::-1] * (float(sys.argv[8]) if len(sys.argv) > 8 else 1.0); SK = tuple(int(v) for v in sk); f = lambda k: tuple(int(v * k) for v in sk)
SH1, SH2 = f(0.82), f(0.64); Ls = np.median(L0[cm > 0])
cs = np.zeros((H * U, W * U, 4), np.uint8)
def fill(poly, col, a=255):
    m = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(m, [np.asarray(poly, np.int32)], 255, cv2.LINE_AA); al = (m.astype(np.float32) / 255 * a / 255)[..., None]
    cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8); cs[..., 3] = np.maximum(cs[..., 3], (al[..., 0] * 255).astype(np.uint8))
def fm(m, col, a=1.0):
    al = (m.astype(np.float32) * a)[..., None]; cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8)
def blob(m, sig, minA):
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), sig * U) > 0.5
    n, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > minA * U * U: keep |= (lb == i)
    return keep
yy, xx = np.mgrid[0:H * U, 0:W * U]
oval = pts(OVAL)
# head region: the oval pushed up for the skull
up = P[OVAL].copy(); cy = P[[234, 454]].mean(0)[1]; up[:, 1] = np.where(up[:, 1] < cy, cy - (cy - up[:, 1]) * 1.75, up[:, 1]); up[:, 0] = P[OVAL][:, 0] + (P[OVAL][:, 0] - P[OVAL][:, 0].mean()) * 0.08
head = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(head, [(up * U).astype(np.int32)], 1)
browY = min(P[RB][:, 1].min(), P[LB][:, 1].min()) * U
# hair = dark pixels in the head region above the brows (the hairline comes from the photo)
hair = blob((L < Ls * HK) & (head > 0) & (yy < browY - 0.04 * fw * U), 2.0, 60)
# ears
for i, sd in ((234, -1), (454, 1)):
    c = P[i] + np.array([sd * fw * 0.03, fw * 0.08]); cv2.ellipse(cs, tuple((c * U).astype(int)), (int(fw * 0.075 * U), int(fw * 0.15 * U)), 0, 0, 360, (*SH1[::-1], 255), -1, cv2.LINE_AA)
skull = cv2.convexHull(np.vstack([oval, np.argwhere(hair)[:, ::-1]]).astype(np.int32)) if hair.any() else oval
fill(skull, SK); fill(oval, SK)
face = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(face, [oval], 1)
for q, col, a in ((28, SH1, 0.8), (10, SH2, 0.7)):
    thr = np.percentile(L[face > 0], q); fm(blob((L < thr) & (face > 0) & (yy > browY - 0.05 * fw * U) & (yy < P[152][1] * U - fw * 0.06 * U), 8, 600), col, a)
HC = (0x14, 0x0e, 0x0b)
fm(hair, HC); cs[hair, 3] = 255
rng = np.random.default_rng(4)
for _ in range(500):
    y, x = rng.integers(0, H * U), rng.integers(0, W * U)
    if hair[y, x]: cv2.circle(cs, (int(x), int(y)), int(U * 1.2), (0x30, 0x26, 0x20, 255), -1, cv2.LINE_AA)
# beard = dark pixels below the nose inside the (slightly grown) lower face, lips excluded
lips = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(lips, [cv2.convexHull(pts(LIPO))], 1); lips = cv2.dilate(lips, np.ones((int(2 * U), int(2 * U)), np.uint8))
fg = cv2.dilate(face, np.ones((int(fw * 0.02 * U), int(fw * 0.02 * U)), np.uint8))
beard = blob((L < Ls * BK) & (fg > 0) & (yy > P[2][1] * U + fw * 0.015 * U) & (yy < P[152][1] * U + fw * 0.02 * U) & (lips == 0), 1.6, 25)
fm(beard, HC, BA); cs[beard, 3] = np.maximum(cs[beard, 3], 255)
fill(pts(RB), (0x1a, 0x10, 0x0a)); fill(pts(LB), (0x1a, 0x10, 0x0a))
for EYE, ic, ir in ((REYE, 468, 469), (LEYE, 473, 474)):
    e = pts(EYE); fill(e, (0xee, 0xe4, 0xd6)); c = (P[ic] * U).astype(int); r = int(np.linalg.norm(P[ir] - P[ic]) * U * 1.05)
    em = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(em, [e], 1); ir_ = np.zeros_like(em); cv2.circle(ir_, tuple(c), r, 1, -1, cv2.LINE_AA); fm((ir_ > 0) & (em > 0), (0x3a, 0x22, 0x10))
    pu = np.zeros_like(em); cv2.circle(pu, tuple(c), int(r * 0.45), 1, -1, cv2.LINE_AA); fm((pu > 0) & (em > 0), (0x05, 0x02, 0x01))
    cv2.circle(cs, (int(c[0] - r * 0.3), int(c[1] - r * 0.35)), int(U * 1.2), (255, 255, 255, 255), -1, cv2.LINE_AA)
    cv2.polylines(cs, [e[: len(EYE) // 2 + 1]], False, (0x08, 0x0e, 0x18, 255), int(U * 2.0), cv2.LINE_AA)
for ids in ([48, 64, 98, 97, 2], [278, 294, 327, 326, 2]): fill(pts(ids), SH2, 220)
for c in (P[[64, 98, 240]].mean(0), P[[294, 327, 460]].mean(0)): cv2.ellipse(cs, tuple((c * U).astype(int)), (int(fw * 0.022 * U), int(fw * 0.012 * U)), 0, 0, 360, (0x0a, 0x12, 0x28, 255), -1, cv2.LINE_AA)
lipc = tuple(int(v * 0.72) for v in sk); fill(pts(LIPO), (lipc[0] + 10, lipc[1], lipc[2])); fill(pts(UPPER), tuple(int(v * 0.85) for v in lipc))
inn = pts(LIPI); gap = (P[14][1] - P[13][1])
if gap > fw * 0.012:
    fill(inn, (0x10, 0x14, 0x3a)); im = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(im, [inn], 1); fm(im > 0, (0xf4, 0xf6, 0xfa)); cv2.polylines(cs, [inn], True, (0x30, 0x20, 0x20, 255), int(U * 1.2), cv2.LINE_AA)
else:
    cv2.polylines(cs, [pts([61, 78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 291])], False, (0x2a, 0x14, 0x10, 255), int(U * 1.6), cv2.LINE_AA)
if os.environ.get('MASKS'):
    np.save(os.environ['MASKS'] + '_hair.npy', hair); np.save(os.environ['MASKS'] + '_beard.npy', beard)
out = cv2.resize(cs, (W, H), interpolation=cv2.INTER_AREA)
ys, xs = np.where(out[..., 3] > 10); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
cv2.imwrite(os.path.join(OUT, NAME + '.png'), out[y0:y1, x0:x1]); ec = (P[468] + P[473]) / 2
json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': float(ec[0] - x0), 'eye': float(ec[1] - y0), 'faceW': float(fw)}, open(os.path.join(OUT, NAME + '.json'), 'w'))
print(NAME, 'skin', SK)
