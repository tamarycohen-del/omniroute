"""Face sprite v4 (precise): everything measured from the photo.
 - head silhouette (ears, jaw, skull) from GrabCut on the studio backdrop; hair and beard masks from photo darkness, smoothed into clean flat shapes
 - landmark-exact brows/eyes/nose wings/lips (LeBron recipe), mouth interior and teeth from the photo itself
 - 2 large soft shadow tones from the bilateral-smoothed photo luminance
usage: player_face4.py <crop.jpg> <lm.json> <out_dir> <name> '<json opts>'"""
import cv2, numpy as np, json, sys, os
src_p, lm_p, OUT, NAME = sys.argv[1:5]; O = json.loads(sys.argv[5]) if len(sys.argv) > 5 else {}
src = cv2.imread(src_p); H, W = src.shape[:2]; P = np.array(json.load(open(lm_p))); U = 3
pts = lambda ids: (P[ids] * U).astype(np.int32)
OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
REYE = [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]; LEYE = [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
RB = [70,63,105,66,107,55,65,52,53,46]; LB = [300,293,334,296,336,285,295,282,283,276]
LIPO = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]; LIPI = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95]
UPPER = [61,185,40,39,37,0,267,269,270,409,291,308,415,310,311,312,13,82,81,80,191,78]
fw = np.linalg.norm(P[234] - P[454]); cx = P[[234, 454]].mean(0)[0]
browY = min(P[RB][:, 1].min(), P[LB][:, 1].min()); eyeY = P[[468, 473]].mean(0)[1]; chinY = P[152][1]
# ---------- head silhouette (GrabCut) ----------
gm = np.full((H, W), cv2.GC_BGD, np.uint8)
x0, x1 = int(max(0, P[234][0] - fw * 0.30)), int(min(W, P[454][0] + fw * 0.30)); y0, y1 = int(max(0, P[10][1] - fw * 0.55)), int(min(H, chinY + fw * 0.35))
gm[y0:y1, x0:x1] = cv2.GC_PR_BGD
poly = np.zeros((H, W), np.uint8); cv2.fillPoly(poly, [P[OVAL].astype(np.int32)], 1)
gm[cv2.dilate(poly, np.ones((int(fw * 0.12),) * 2, np.uint8)) > 0] = cv2.GC_PR_FGD; gm[cv2.erode(poly, np.ones((int(fw * 0.2),) * 2, np.uint8)) > 0] = cv2.GC_FGD
bgd = np.zeros((1, 65)); fgd = np.zeros((1, 65)); cv2.grabCut(src, gm, None, bgd, fgd, 8, cv2.GC_INIT_WITH_MASK)
fg = ((gm == cv2.GC_FGD) | (gm == cv2.GC_PR_FGD)).astype(np.uint8)
fgU = cv2.resize(fg, (W * U, H * U), interpolation=cv2.INTER_LINEAR)
yy, xx = np.mgrid[0:H * U, 0:W * U]
cut = (chinY + fw * O.get('cutBelow', 0.03)) * U
head = (cv2.GaussianBlur(fgU.astype(np.float32), (0, 0), 1.5 * U) > 0.5)
oval = pts(OVAL); face = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(face, [oval], 1)
jawk = cv2.dilate(face, np.ones((int(fw * O.get('jawGrow', 0.05) * U),) * 2, np.uint8))
earZone = (yy < (P[2][1] + fw * 0.08) * U)
head = (head & (earZone | (jawk > 0))) | (face > 0)
head = cv2.morphologyEx(head.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((int(fw * 0.05 * U),) * 2, np.uint8)) > 0
n, lb, st, _ = cv2.connectedComponentsWithStats(head.astype(np.uint8)); head = lb == (1 + np.argmax(st[1:, cv2.CC_STAT_AREA]))
# ---------- colours ----------
s = src.copy()
for _ in range(8): s = cv2.bilateralFilter(s, 9, 50, 50)
lab = cv2.cvtColor(s, cv2.COLOR_BGR2LAB); L0 = lab[..., 0].astype(np.float32)
L = cv2.resize(cv2.GaussianBlur(L0, (0, 0), 2), (W * U, H * U), interpolation=cv2.INTER_CUBIC)
cm = np.zeros((H, W), np.uint8)
for c in (P[[50, 101, 118, 205]].mean(0), P[[280, 330, 347, 425]].mean(0)): cv2.circle(cm, tuple(c.astype(int)), int(fw * 0.07), 1, -1)
sk = np.clip(np.median(s[cm > 0], 0)[::-1] * O.get('skin', 0.9) * np.array(O.get('warm', [1, 1, 1])), 0, 255); f = lambda k: tuple(int(min(255, v * k)) for v in sk)
SK, SH1, SH2 = f(1.0), f(0.82), f(0.64); Ls = np.median(L0[cm > 0])
lm_ = np.zeros((H, W), np.uint8); cv2.fillPoly(lm_, [P[LIPO].astype(np.int32)], 1); cv2.fillPoly(lm_, [P[LIPI].astype(np.int32)], 0)
LIPC = tuple(int(v) for v in np.median(s[lm_ > 0], 0)[::-1] * O.get('skin', 0.9) * 0.92)
cs = np.zeros((H * U, W * U, 4), np.uint8)
def fill(poly, col, a=255):
    m = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(m, [np.asarray(poly, np.int32)], 255, cv2.LINE_AA); al = (m.astype(np.float32) / 255 * a / 255)[..., None]
    cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8); cs[..., 3] = np.maximum(cs[..., 3], (al[..., 0] * 255).astype(np.uint8))
def fm(m, col, a=1.0):
    al = (np.asarray(m, np.float32) * a)[..., None]; cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8)
def blob(m, sig, minA):
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), sig * U) > 0.5
    n, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > minA * U * U: keep |= (lb == i)
    return keep
# ---------- skin + ears + shadows ----------
fm(head, SK); cs[head, 3] = 255
faceG = cv2.dilate(face, np.ones((int(fw * 0.025 * U),) * 2, np.uint8)) > 0
earm = head & ~faceG & (yy < (P[2][1] + fw * 0.12) * U); fm(earm, SH1, 0.9)
fcl = head & ~earm
for q, col, a in ((O.get('t1', 34), SH1, 0.85), (O.get('t2', 13), SH2, 0.8)):
    thr = np.percentile(L[face > 0], q); fm(blob((L < thr) & fcl & (yy > browY * U), 7, 900), col, a)
HC = (0x14, 0x0e, 0x0b)
# ---------- hair + beard: 2-class colour projection (skin sample -> hair sample) in Lab, so shadowed dark skin is not mistaken for hair ----------
labf = cv2.cvtColor(s.astype(np.float32) / 255, cv2.COLOR_BGR2Lab)
def med(c, r): m = np.zeros((H, W), np.uint8); cv2.circle(m, tuple(np.asarray(c).astype(int)), max(2, int(r)), 1, -1); return np.median(labf[m > 0], 0)
browTop = (browY - fw * 0.035) * U
faceD = cv2.dilate(face, np.ones((int(fw * 0.03 * U),) * 2, np.uint8)) > 0
inner = cv2.erode(face, np.ones((int(fw * O.get('sideBand', 0.06) * U),) * 2, np.uint8)) > 0
side = faceD & ~inner & (yy < (eyeY + fw * O.get('sideLow', 0.08)) * U)
hairReg = (head & (yy < browTop)) | side
lowH = cv2.resize(labf[..., 0], (W * U, H * U), interpolation=cv2.INTER_CUBIC)
hv = lowH[head & (yy < browTop)]; hcol = np.median(labf[(cv2.resize(((head & (yy < browTop)) & (lowH < np.percentile(hv, O.get('hairPct', 22)))).astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST) > 0)], 0)
def proj(skin_c):
    v = hcol - skin_c; t = ((labf - skin_c) @ v) / (v @ v); return cv2.resize(t, (W * U, H * U), interpolation=cv2.INTER_CUBIC)
tF = proj(med(P[9], fw * 0.05)); tC = proj(med(P[[50, 101, 118, 205]].mean(0), fw * 0.06))
sf_ = lambda m: cv2.GaussianBlur(m.astype(np.float32), (0, 0), fw * O.get('soft', 0.035) * U)
hairRaw = (tF * sf_(hairReg) > O.get('hairT', 0.5)) & head
if O.get('noHair'): hairRaw[:] = False
rng = np.random.default_rng(4)
for _ in range(500):
    y, x = rng.integers(0, H * U), rng.integers(0, W * U)
    pass
lips = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(lips, [cv2.convexHull(pts(LIPO))], 1); lips = cv2.dilate(lips, np.ones((int(1.5 * U),) * 2, np.uint8))
reg = head & (yy > (P[2][1] - fw * 0.01) * U) & (lips == 0) & ~hairReg
reg &= ~((yy < (P[2][1] + fw * 0.02) * U) & (np.abs(xx - cx * U) < fw * 0.3 * U))   # nose
if O.get('beardX'): reg &= (np.abs(xx - P[17][0] * U) < fw * O['beardX'] * U)
if O.get('goateeX'): reg &= (yy < (P[17][1] + fw * 0.01) * U) | (np.abs(xx - P[17][0] * U) < fw * O['goateeX'] * U)
if O.get('faceX'): reg &= (np.abs(xx - cx * U) < fw * O['faceX'] * U)
beardRaw = (tC * sf_(reg) > O.get('beardT', 0.5)) & head & (lips == 0)
if O.get('noBeard'): beardRaw[:] = False
hb = blob(hairRaw | beardRaw, O.get('hairSig', 1.4), O.get('beardMin', 25)); fm(hb, HC, O.get('beardA', 0.93)); cs[hb, 3] = 255
hair = hb & (yy < browTop)
for _ in range(500):
    y, x = rng.integers(0, H * U), rng.integers(0, W * U)
    if hair[y, x]: cv2.circle(cs, (int(x), int(y)), int(U * 1.1), (0x2e, 0x24, 0x1e, 255), -1, cv2.LINE_AA)
# ---------- brows ----------
for B in (RB, LB): fill(pts(B), (0x1a, 0x10, 0x0a))
# ---------- eyes (iris colour from the photo) ----------
for EYE, ic, ir in ((REYE, 468, 469), (LEYE, 473, 474)):
    e = pts(EYE); fill(e, (0xee, 0xe4, 0xd6)); c = (P[ic] * U).astype(int); r = int(np.linalg.norm(P[ir] - P[ic]) * U * 1.08)
    ci = np.zeros((H, W), np.uint8); cv2.circle(ci, tuple(P[ic].astype(int)), max(2, int(r / U * 0.6)), 1, -1); ic_ = np.median(src[ci > 0], 0)[::-1]; ic_ = tuple(int(max(18, v * 0.85)) for v in ic_)
    em = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(em, [e], 1); ir_ = np.zeros_like(em); cv2.circle(ir_, tuple(c), r, 1, -1, cv2.LINE_AA); fm((ir_ > 0) & (em > 0), ic_)
    pu = np.zeros_like(em); cv2.circle(pu, tuple(c), int(r * 0.45), 1, -1, cv2.LINE_AA); fm((pu > 0) & (em > 0), (0x05, 0x02, 0x01))
    cv2.circle(cs, (int(c[0] - r * 0.3), int(c[1] - r * 0.35)), int(U * 1.4), (255, 255, 255, 255), -1, cv2.LINE_AA)
    cv2.polylines(cs, [e[: len(EYE) // 2 + 1]], False, (0x08, 0x0e, 0x18, 255), int(U * 2.4), cv2.LINE_AA)
# ---------- nose (LeBron recipe) ----------
for ids in ([48, 64, 98, 97, 2], [278, 294, 327, 326, 2]): fill(pts(ids), SH2, 220)
for ids in ([64, 98, 240], [294, 327, 460]): cv2.ellipse(cs, tuple((P[ids].mean(0) * U).astype(int)), (int(fw * 0.026 * U), int(fw * 0.013 * U)), 0, 0, 360, (0x0a, 0x08, 0x10, 255), -1, cv2.LINE_AA)
# ---------- mouth: lips from landmarks, interior + teeth from the photo ----------
fill(pts(LIPO), LIPC); fill(pts(UPPER), tuple(int(v * 0.8) for v in LIPC))
inn = pts(LIPI); gap = P[14][1] - P[13][1]
if gap > fw * 0.012:
    fill(inn, (0x20, 0x10, 0x14)); im = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(im, [inn], 1)
    Lraw = cv2.resize(L0, (W * U, H * U), interpolation=cv2.INTER_CUBIC); thr = np.percentile(Lraw[im > 0], 100 - O.get('teethPct', 55))
    teeth = (cv2.GaussianBlur(((Lraw > thr) & (im > 0)).astype(np.float32), (0, 0), 0.8 * U) > 0.5) & (im > 0); fm(teeth, (0xf2, 0xf2, 0xee))
    cv2.polylines(cs, [inn], True, (0x3a, 0x20, 0x20, 255), int(U * 1.0), cv2.LINE_AA)
else:
    cv2.polylines(cs, [pts([61, 78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 291])], False, (0x2a, 0x14, 0x10, 255), int(U * 1.6), cv2.LINE_AA)
if os.environ.get('PHOTO'):
    a_ = cv2.resize(cv2.GaussianBlur(head.astype(np.float32), (0, 0), 1.2 * U), (W, H), interpolation=cv2.INTER_AREA)
    cs = np.dstack([src, (np.clip(a_, 0, 1) * 255).astype(np.uint8)]); U = 1
out = cs if os.environ.get('PHOTO') else cv2.resize(cs, (W, H), interpolation=cv2.INTER_AREA)
ys_, xs_ = np.where(out[..., 3] > 10); X0, X1, Y0, Y1 = xs_.min(), xs_.max() + 1, ys_.min(), ys_.max() + 1
cv2.imwrite(os.path.join(OUT, NAME + '.png'), out[Y0:Y1, X0:X1]); ec = (P[468] + P[473]) / 2
json.dump({'w': int(X1 - X0), 'h': int(Y1 - Y0), 'cx': float(ec[0] - X0), 'eye': float(ec[1] - Y0), 'faceW': float(fw), 'skin': '#%02x%02x%02x' % SK, 'skinD': '#%02x%02x%02x' % SH2}, open(os.path.join(OUT, NAME + '.json'), 'w'))
# QA: sprite over the photo at 55 %
ov = src.copy().astype(np.float32); sp = out.astype(np.float32); a = sp[..., 3:] / 255 * 0.55; ov = ov * (1 - a) + sp[..., :3] * a; cv2.imwrite(os.path.join(OUT, NAME + '_overlay.jpg'), ov.astype(np.uint8))
cv2.imwrite(os.path.join(OUT, NAME + '_fg.jpg'), (fg * 255).astype(np.uint8))
print(NAME, 'skin', SK)
