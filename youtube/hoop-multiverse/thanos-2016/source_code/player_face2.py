"""Face sprite v2 (our flat style, more likeness): landmark head shape (jaw oval + rounded cranium), photo hairline clipped to the cranium,
drawn nose (bridge shade, alar wings, nostrils), bigger eyes with lid + crease lines, photo lip colours, photo beard mask.
usage: player_face2.py <crop.jpg> <lm.json> <out_dir> <name> '<json opts>'"""
import cv2, numpy as np, json, sys, os
src_p, lm_p, OUT, NAME = sys.argv[1:5]; O = json.loads(sys.argv[5]) if len(sys.argv) > 5 else {}
HK, BK, BA, SKK = O.get('hair', 0.62), O.get('beard', 0.78), O.get('beardA', 0.85), O.get('skin', 1.0)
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
L0 = cv2.cvtColor(s, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32)
L = cv2.resize(cv2.GaussianBlur(L0, (0, 0), 2), (W * U, H * U), interpolation=cv2.INTER_CUBIC)
cm = np.zeros((H, W), np.uint8)
for c in (P[[50, 101, 118, 205]].mean(0), P[[280, 330, 347, 425]].mean(0)): cv2.circle(cm, tuple(c.astype(int)), int(fw * 0.07), 1, -1)
sk = np.median(s[cm > 0], 0)[::-1] * SKK; SK = tuple(int(min(255, v)) for v in sk); f = lambda k: tuple(int(min(255, v * k)) for v in sk)
SH1, SH2, SH3 = f(0.84), f(0.66), f(0.45); Ls = np.median(L0[cm > 0])
lm_ = np.zeros((H, W), np.uint8); cv2.fillPoly(lm_, [P[LIPO].astype(np.int32)], 1); cv2.fillPoly(lm_, [P[LIPI].astype(np.int32)], 0)
LIPC = tuple(int(v) for v in (np.median(s[lm_ > 0], 0)[::-1] * SKK * 0.92))
cs = np.zeros((H * U, W * U, 4), np.uint8)
def fill(poly, col, a=255):
    m = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(m, [np.asarray(poly, np.int32)], 255, cv2.LINE_AA); al = (m.astype(np.float32) / 255 * a / 255)[..., None]
    cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8); cs[..., 3] = np.maximum(cs[..., 3], (al[..., 0] * 255).astype(np.uint8))
def fm(m, col, a=1.0):
    al = (m.astype(np.float32) * a)[..., None]; cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8)
def line(ids_or_pts, col, w, closed=False):
    p = pts(ids_or_pts) if isinstance(ids_or_pts, list) else ids_or_pts.astype(np.int32)
    cv2.polylines(cs, [p], closed, (*col[::-1], 255), max(1, int(w * U)), cv2.LINE_AA)
def blob(m, sig, minA):
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), sig * U) > 0.5
    n, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > minA * U * U: keep |= (lb == i)
    return keep
yy, xx = np.mgrid[0:H * U, 0:W * U]
oval = pts(OVAL); eyeY = P[[468, 473]].mean(0)[1]; cx = P[[234, 454, 10, 152]].mean(0)[0]
tw = np.linalg.norm(P[127] - P[356]) * O.get('craniumW', 1.06)
face = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(face, [oval], 1)
browY = min(P[RB][:, 1].min(), P[LB][:, 1].min()) * U
# hair from the photo: dark pixels above the brows in a generous head region; the cranium is then fitted to the hair top
up = P[OVAL].copy(); cy = P[[234, 454]].mean(0)[1]; up[:, 1] = np.where(up[:, 1] < cy, cy - (cy - up[:, 1]) * 1.8, up[:, 1]); up[:, 0] = P[OVAL][:, 0] + (P[OVAL][:, 0] - P[OVAL][:, 0].mean()) * 0.06
reg = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(reg, [(up * U).astype(np.int32)], 1)
hair = blob((L < Ls * HK) & (reg > 0) & (yy < browY - 0.04 * fw * U), O.get('hairSig', 2.0), 60)
mid = hair[:, int((cx - 0.15 * fw) * U):int((cx + 0.15 * fw) * U)].any(1); hairTop = np.where(mid)[0].min() / U if mid.any() else P[10][1] - 0.15 * fw
hairTop = min(hairTop, P[10][1] - fw * 0.06)
bY = browY / U; ep = cv2.ellipse2Poly((int(cx * U), int(bY * U)), (int(tw / 2 * U), int((bY - hairTop) * U)), 0, 180, 360, 4); cran = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(cran, [cv2.convexHull(np.vstack([ep, oval[[i for i in range(len(OVAL)) if P[OVAL[i]][1] < eyeY]]]))], 1, cv2.LINE_AA)
hair &= (cran > 0)
if O.get('hairCap'):
    for x in range(W * U):
        c = np.where(hair[:, x])[0]
        if len(c): hair[int((eyeY - (eyeY - hairTop)) * U):c.max(), x] |= (cran[int((eyeY - (eyeY - hairTop)) * U):c.max(), x] > 0)
headm = (cran > 0) | (face > 0)
# ears from the photo landmarks
for i, sd in ((234, -1), (454, 1)):
    c = P[i] + np.array([sd * fw * 0.025, fw * 0.07]); cv2.ellipse(cs, tuple((c * U).astype(int)), (int(fw * 0.07 * U), int(fw * 0.15 * U)), 0, 0, 360, (*SH1[::-1], 255), -1, cv2.LINE_AA)
    cv2.ellipse(cs, tuple(((c + np.array([sd * fw * 0.012, 0])) * U).astype(int)), (int(fw * 0.03 * U), int(fw * 0.08 * U)), 0, 0, 360, (*SH2[::-1], 255), -1, cv2.LINE_AA)
fm(headm, SK); cs[headm, 3] = 255
# one soft photo shadow (sides of the face), clipped to the face
thr = np.percentile(L[face > 0], O.get('shadeQ', 24)); fm(blob((L < thr) & (face > 0) & (yy > browY) & (yy < P[152][1] * U - fw * 0.08 * U), 9, 700), SH1, 0.75)
# jaw contour
line(np.array([oval[i] for i in range(len(OVAL)) if P[OVAL[i]][1] > eyeY + fw * 0.05]), SH2, 1.2)
HC = (0x14, 0x0e, 0x0b)
fm(hair, HC); cs[hair, 3] = 255
rng = np.random.default_rng(4)
for _ in range(600):
    y, x = rng.integers(0, H * U), rng.integers(0, W * U)
    if hair[y, x]: cv2.circle(cs, (int(x), int(y)), int(U * 1.1), (0x2e, 0x24, 0x1e, 255), -1, cv2.LINE_AA)
# beard (photo), lips excluded; moustache can be weaker
lips = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(lips, [cv2.convexHull(pts(LIPO))], 1); lips = cv2.dilate(lips, np.ones((int(1.5 * U), int(1.5 * U)), np.uint8))
fg = cv2.dilate(face, np.ones((int(fw * 0.015 * U),) * 2, np.uint8))
lowY = P[152][1] * U + fw * 0.02 * U
beard = blob((L < Ls * BK) & (fg > 0) & (yy > P[2][1] * U + fw * 0.015 * U) & (yy < lowY) & (lips == 0), O.get('beardSig', 1.6), O.get('beardMin', 25))
if O.get('beardCenter'):   # goatee only: keep the blobs near the centre line
    beard &= (np.abs(xx - P[17][0] * U) < fw * O['beardCenter'] * U)
if O.get('goatee'):
    a_, b_ = P[17] + (P[152] - P[17]) * 0.2, P[17] + (P[152] - P[17]) * 0.92; gw, gw2 = fw * O['goatee'][0], fw * O['goatee'][1]
    gp = np.array([a_ + [-gw * 0.25, 0], a_ + [gw * 0.25, 0], b_ + [gw2, -fw * 0.03], b_ + [gw2 * 0.4, 0], b_ + [-gw2 * 0.4, 0], b_ + [-gw2, -fw * 0.03]]) * U
    gm = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(gm, [gp.astype(np.int32)], 1, cv2.LINE_AA); beard = (cv2.GaussianBlur(gm.astype(np.float32), (0, 0), 1.5 * U) > 0.5) | (beard & (yy < P[0][1] * U))
fm(beard & (yy < P[0][1] * U), HC, O.get('stacheA', BA)); fm(beard & (yy >= P[0][1] * U), HC, BA); cs[beard, 3] = 255
# brows
fill(pts(RB), (0x1a, 0x10, 0x0a)); fill(pts(LB), (0x1a, 0x10, 0x0a))
# eyes: enlarged 12 % around the centre, lid + crease
ES = O.get('eyeScale', 1.12)
for EYE, ic, ir in ((REYE, 468, 469), (LEYE, 473, 474)):
    c0 = P[EYE].mean(0); E = (c0 + (P[EYE] - c0) * ES) * U; e = E.astype(np.int32); fill(e, (0xf2, 0xea, 0xde))
    c = ((c0 + (P[ic] - c0) * ES) * U).astype(int); r = int(np.linalg.norm(P[ir] - P[ic]) * U * 1.12 * ES)
    em = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(em, [e], 1); ir_ = np.zeros_like(em); cv2.circle(ir_, tuple(c), r, 1, -1, cv2.LINE_AA); fm((ir_ > 0) & (em > 0), O.get('iris', (0x4a, 0x2c, 0x14)))
    pu = np.zeros_like(em); cv2.circle(pu, tuple(c), int(r * 0.45), 1, -1, cv2.LINE_AA); fm((pu > 0) & (em > 0), (0x05, 0x02, 0x01))
    cv2.circle(cs, (int(c[0] - r * 0.3), int(c[1] - r * 0.35)), int(U * 1.3), (255, 255, 255, 255), -1, cv2.LINE_AA)
    upper = e[: len(EYE) // 2 + 1]; cv2.polylines(cs, [upper], False, (0x0a, 0x08, 0x08, 255), int(U * 2.2), cv2.LINE_AA)
    cv2.polylines(cs, [upper + np.array([0, -int(fw * O.get('crease', 0.028) * U)])], False, (*SH3[::-1], 255), int(U * 1.0), cv2.LINE_AA)
    cv2.polylines(cs, [e[len(EYE) // 2:]], False, (*SH2[::-1], 255), int(U * 0.9), cv2.LINE_AA)
# nose: soft wing shape, dark bottom outline, nostrils, small tip light
fill(pts([129, 49, 64, 98, 97, 2, 326, 327, 294, 279, 358, 344, 5, 115]), SH1, 140)
line([6, 197, 195, 5], SH2, 1.0)
line([64, 98, 97, 2, 326, 327, 294], SH3, 2.0)
for ids in ([129, 49, 64], [358, 279, 294]): line(ids, SH2, 1.6)
for c in (P[[64, 98, 240]].mean(0), P[[294, 327, 460]].mean(0)): cv2.ellipse(cs, tuple((c * U).astype(int)), (int(fw * 0.03 * U), int(fw * 0.016 * U)), 0, 0, 360, (0x14, 0x0c, 0x0a, 255), -1, cv2.LINE_AA)
cv2.ellipse(cs, tuple((P[4] * U - np.array([fw * 0.012 * U, fw * 0.014 * U])).astype(int)), (int(fw * 0.028 * U), int(fw * 0.014 * U)), 0, 0, 360, (*f(1.1)[::-1], 200), -1, cv2.LINE_AA)
# mouth: photo lip colours, teeth when the photo mouth is open
fill(pts(LIPO), LIPC); fill(pts(UPPER), tuple(int(v * 0.82) for v in LIPC))
inn = pts(LIPI); gap = (P[14][1] - P[13][1])
if gap > fw * 0.012:
    fill(inn, (0x18, 0x10, 0x14)); im = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(im, [inn], 1); tz = (yy < (P[13][1] + gap * O.get('teethK', 0.8)) * U); fm((im > 0) & tz, (0xf4, 0xf4, 0xf0))
else:
    line([61, 78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 291], (0x2a, 0x14, 0x10), 1.6)
cv2.ellipse(cs, tuple((P[[17, 18]].mean(0) * U + np.array([0, fw * 0.01 * U])).astype(int)), (int(fw * 0.06 * U), int(fw * 0.01 * U)), 0, 0, 360, (*f(1.08)[::-1], 120), -1, cv2.LINE_AA) if not beard[int(P[17][1] * U + fw * 0.03 * U), int(P[17][0] * U)] else None
out = cv2.resize(cs, (W, H), interpolation=cv2.INTER_AREA)
ys, xs = np.where(out[..., 3] > 10); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
cv2.imwrite(os.path.join(OUT, NAME + '.png'), out[y0:y1, x0:x1]); ec = (P[468] + P[473]) / 2
json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': float(ec[0] - x0), 'eye': float(ec[1] - y0), 'faceW': float(fw)}, open(os.path.join(OUT, NAME + '.json'), 'w'))
print(NAME, 'skin', SK, 'lip', LIPC)
