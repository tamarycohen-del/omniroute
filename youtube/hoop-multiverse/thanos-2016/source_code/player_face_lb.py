"""Player face sprite on the approved LeBron recipe (lebron_face.py): landmark features, flat photo-sampled skin, LeBron nose-wing fills,
hair either from an approved photo mask or a clean hairline drawn from landmark-relative points, beard from an approved mask or LeBron's
cheek-curve method. usage: player_face_lb.py <crop.jpg> <lm.json> <out.png> '<json opts>'   (also writes <out>.json)"""
import cv2, numpy as np, json, sys
src_p, lm_p, OUTP = sys.argv[1:4]; O = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
src = cv2.imread(src_p); H, W = src.shape[:2]; P = np.array(json.load(open(lm_p))).copy(); U = 3
fw = np.linalg.norm(P[234] - P[454]); ctr = P[[234, 454]].mean(0)
if O.get('jawK'):   # narrower lower face (below the eyes), e.g. Curry
    ey = P[[468, 473]].mean(0)[1]; k = np.clip((P[:, 1] - ey) / (P[152][1] - ey), 0, 1); P[:, 0] = ctr[0] + (P[:, 0] - ctr[0]) * (1 - (1 - O['jawK']) * k)
pts = lambda ids: (P[ids] * U).astype(np.int32)
OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
REYE = [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]; LEYE = [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
RB = [70,63,105,66,107,55,65,52,53,46]; LB = [300,293,334,296,336,285,295,282,283,276]
LIPO = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]; LIPI = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95]
UPPER = [61,185,40,39,37,0,267,269,270,409,291,308,415,310,311,312,13,82,81,80,191,78]
s = src.copy()
for _ in range(8): s = cv2.bilateralFilter(s, 9, 50, 50)
L = cv2.resize(cv2.GaussianBlur(cv2.cvtColor(s, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32), (0, 0), 3), (W * U, H * U), interpolation=cv2.INTER_CUBIC)
P0 = np.array(json.load(open(lm_p)))
cm = np.zeros((H, W), np.uint8)
for c in (P0[[50, 101, 118, 205]].mean(0), P0[[280, 330, 347, 425]].mean(0)): cv2.circle(cm, tuple(c.astype(int)), int(fw * 0.07), 1, -1)
sk = np.median(s[cm > 0], 0)[::-1] * O.get('skin', 1.0); f = lambda k: tuple(int(min(255, v * k)) for v in sk)
SK, SH1, SH2 = f(1.0), f(0.82), f(0.64)
lm_ = np.zeros((H, W), np.uint8); cv2.fillPoly(lm_, [P0[LIPO].astype(np.int32)], 1); cv2.fillPoly(lm_, [P0[LIPI].astype(np.int32)], 0)
LIPC = tuple(int(v) for v in np.median(s[lm_ > 0], 0)[::-1] * O.get('skin', 1.0) * 0.9)
cs = np.zeros((H * U, W * U, 4), np.uint8)
def fill(poly, col, a=255):
    m = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(m, [np.asarray(poly, np.int32)], 255, cv2.LINE_AA); al = (m.astype(np.float32) / 255 * a / 255)[..., None]
    cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8); cs[..., 3] = np.maximum(cs[..., 3], (al[..., 0] * 255).astype(np.uint8))
def fm(m, col, a=1.0):
    al = (m.astype(np.float32) * a)[..., None]; cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8)
yy, xx = np.mgrid[0:H * U, 0:W * U]
oval = pts(OVAL); face = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(face, [oval], 1)
cx = P[[10, 152]].mean(0)[0]; browY = min(P[RB][:, 1].min(), P[LB][:, 1].min()); tw = np.linalg.norm(P[127] - P[356])
HC = (0x14, 0x0e, 0x0b)
# ---- hair ----
if O.get('hairMask'):
    hair = np.load(O['hairMask'])
else:
    hl = O['hairline']   # landmark-relative hairline: top of skull, centre line, temple recession, sideburn length (fractions of face width)
    top = P[10][1] - fw * hl.get('top', 0.2); a_ = tw / 2 * hl.get('w', 0.97)
    cr = np.zeros((H * U, W * U), np.uint8); cv2.ellipse(cr, (int(cx * U), int(browY * U)), (int(a_ * U), int((browY - top) * U)), 0, 180, 360, 1, -1, cv2.LINE_AA)
    cy0 = P[10][1] + fw * hl.get('line', 0.0)
    xs = np.array([-1.3, -1.02, -0.86, -0.6, -0.3, 0, 0.3, 0.6, 0.86, 1.02, 1.3]) * a_ + cx
    ys = np.array([browY + fw * hl.get('burn', 0.05)] * 2 + [cy0 - fw * hl.get('recede', 0.04) + fw * hl.get('corner', 0.0), cy0 - fw * hl.get('recede', 0.04), cy0 - fw * hl.get('peak', 0.0) * 0.5, cy0 - fw * hl.get('peak', 0.0) * 0] + [cy0 - fw * hl.get('peak', 0.0) * 0.5, cy0 - fw * hl.get('recede', 0.04), cy0 - fw * hl.get('recede', 0.04) + fw * hl.get('corner', 0.0)] + [browY + fw * hl.get('burn', 0.05)] * 2)
    ys[2] = ys[8] = browY - fw * hl.get('temple', 0.06)   # temple corner sits just above the brow tails
    yl = np.interp(xx / U, xs, ys); yl = cv2.GaussianBlur(yl.astype(np.float32), (0, 0), fw * 0.07 * U)
    hair = (cr > 0) & (yy < yl * U)
# ---- skull + face ----
for i, sd in ((234, -1), (454, 1)):
    c = P[i] + np.array([sd * fw * 0.02, fw * 0.06]); cv2.ellipse(cs, tuple((c * U).astype(int)), (int(fw * 0.07 * U), int(fw * 0.15 * U)), 0, 0, 360, (*SH1[::-1], 255), -1, cv2.LINE_AA)
    cv2.ellipse(cs, tuple(((c + [sd * fw * 0.012, 0]) * U).astype(int)), (int(fw * 0.028 * U), int(fw * 0.08 * U)), 0, 0, 360, (*SH2[::-1], 255), -1, cv2.LINE_AA)
skull = cv2.convexHull(np.vstack([oval[[i for i in range(len(OVAL)) if P[OVAL[i]][1] < P[234][1]]], np.argwhere(hair)[:, ::-1]]).astype(np.int32))
fill(skull, SK); fill(oval, SK)
if O.get('tone'):
    thr = np.percentile(L[face > 0], O['tone']); m = cv2.GaussianBlur(((L < thr) & (face > 0)).astype(np.float32), (0, 0), 9 * U) > 0.5
    n, lb, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 1500 * U * U: keep |= (lb == i)
    fm(keep & (yy > browY * U), SH1, 0.7)
fm(hair, HC); cs[hair, 3] = 255
rng = np.random.default_rng(4)
for _ in range(500):
    y, x = rng.integers(0, H * U), rng.integers(0, W * U)
    if hair[y, x]: cv2.circle(cs, (int(x), int(y)), int(U * 1.1), (0x2e, 0x24, 0x1e, 255), -1, cv2.LINE_AA)
# ---- beard ----
if O.get('beardMask'):
    beard = np.load(O['beardMask']); fm(beard, HC, O.get('beardA', 0.85)); cs[beard, 3] = 255
if O.get('jawBeard'):   # LeBron cheek-curve method: beard below an arch from the cheeks to just under the nose
    jb = O['jawBeard']; xa, ya, xb, yb, xc, yc = P[234][0], P[234][1] + fw * jb['side'], P[2][0], P[2][1] + fw * jb.get('mid', 0.03), P[454][0], P[454][1] + fw * jb['side']
    t = np.clip((xx / U - xa) / (xc - xa), 0, 1); arch = ((1 - t) ** 2 * ya + 2 * (1 - t) * t * yb + t ** 2 * yc) * U
    bm = ((yy > arch) & (face > 0)).astype(np.float32)
    if jb.get('cheekGap'):   # bare cheek between moustache and the jaw beard
        gap = np.zeros((H * U, W * U), np.uint8)
        for sd, (i_m, i_j) in ((-1, (61, 172)), (1, (291, 397))):
            q = np.array([P[i_m] + [sd * fw * 0.03, -fw * 0.02], P[i_m] + [sd * fw * 0.03, fw * 0.08], P[i_j] + [-sd * fw * jb['cheekGap'], -fw * 0.02], P[i_j] + [-sd * fw * jb['cheekGap'], -fw * 0.25]]) * U
            cv2.fillPoly(gap, [q.astype(np.int32)], 1, cv2.LINE_AA)
        bm *= (1 - cv2.GaussianBlur(gap.astype(np.float32), (0, 0), 3 * U))
    bm = cv2.GaussianBlur(bm, (0, 0), 2.0 * U) > 0.5; fm(bm, HC, jb.get('a', 0.82)); cs[bm, 3] = 255
if O.get('jawBand'):   # boxed beard that follows the jaw: band inside the face outline + chin, cheeks stay bare
    jb = O['jawBand']; t_ = int(fw * jb['t'] * U); er = cv2.erode(face, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * t_ + 1, 2 * t_ + 1)))
    band = (face > 0) & (er == 0) & (yy > (P[234][1] + fw * jb.get('from', 0.12)) * U)
    chin = (face > 0) & (yy > (P[17][1] + fw * jb.get('chin', 0.0)) * U)
    corner = np.zeros((H * U, W * U), np.uint8)
    for i_ in (61, 291):
        if jb.get('corner'): cv2.circle(corner, tuple((P[i_] * U).astype(int)), int(fw * jb['corner'] * U), 1, -1)
    bm = cv2.GaussianBlur((band | chin | ((corner > 0) & (yy > P[0][1] * U))).astype(np.float32), (0, 0), 2.0 * U) > 0.5; fm(bm, HC, jb.get('a', 0.85)); cs[bm, 3] = 255
if O.get('stache'):   # moustache band over the upper lip
    up = pts([61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291]); band = np.vstack([up + [0, -int(1 * U)], (up + [0, -int(fw * O.get('stacheH', 0.07) * U)])[::-1]]); fill(band, HC, int(255 * O['stache']))
if O.get('goatee'):
    g0, g1 = O['goatee']; a_, b_ = P[17] + (P[152] - P[17]) * 0.15, P[17] + (P[152] - P[17]) * 0.9
    gp = np.array([a_ + [-fw * g0 * 0.4, 0], a_ + [fw * g0 * 0.4, 0], b_ + [fw * g1, -fw * 0.04], b_ + [fw * g1 * 0.5, 0], b_ + [-fw * g1 * 0.5, 0], b_ + [-fw * g1, -fw * 0.04]]) * U
    gm = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(gm, [gp.astype(np.int32)], 1, cv2.LINE_AA); gm = cv2.GaussianBlur(gm.astype(np.float32), (0, 0), 1.2 * U) > 0.5; fm(gm, HC, 0.85); cs[gm, 3] = 255
# ---- brows, eyes (LeBron recipe, optional enlarge) ----
bw = O.get('browW', 1.0)
for B in (RB, LB):
    b = P[B].copy(); c = b.mean(0); b[:, 1] = c[1] + (b[:, 1] - c[1]) * bw; fill((b * U).astype(np.int32), (0x1a, 0x10, 0x0a))
ES = O.get('eyeScale', 1.08)
for EYE, ic, ir in ((REYE, 468, 469), (LEYE, 473, 474)):
    c0 = P[EYE].mean(0); e = ((c0 + (P[EYE] - c0) * ES) * U).astype(np.int32); fill(e, (0xee, 0xe4, 0xd6)); c = ((c0 + (P[ic] - c0) * ES) * U).astype(int); r = int(np.linalg.norm(P[ir] - P[ic]) * U * 1.08 * ES)
    em = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(em, [e], 1); ir_ = np.zeros_like(em); cv2.circle(ir_, tuple(c), r, 1, -1, cv2.LINE_AA); fm((ir_ > 0) & (em > 0), tuple(O.get('iris', (0x26, 0x12, 0x08))))
    pu = np.zeros_like(em); cv2.circle(pu, tuple(c), int(r * 0.45), 1, -1, cv2.LINE_AA); fm((pu > 0) & (em > 0), (0x05, 0x02, 0x01))
    cv2.circle(cs, (int(c[0] - r * 0.3), int(c[1] - r * 0.35)), int(U * 1.4), (255, 255, 255, 255), -1, cv2.LINE_AA)
    cv2.polylines(cs, [e[: len(EYE) // 2 + 1]], False, (0x08, 0x0e, 0x18, 255), int(U * 2.4), cv2.LINE_AA)
    if O.get('lid'): cv2.polylines(cs, [e[: len(EYE) // 2 + 1] + [0, -int(fw * O['lid'] * U)]], False, (*SH2[::-1], 255), int(U * 1.2), cv2.LINE_AA)
# ---- nose: LeBron wing fills, widened around the tip ----
NW = O.get('noseW', 1.0); nc = P[2]
def nz(ids): q = P[ids].copy(); q[:, 0] = nc[0] + (q[:, 0] - nc[0]) * NW; return (q * U).astype(np.int32)
for ids in ([48, 64, 98, 97, 2], [278, 294, 327, 326, 2]): fill(nz(ids), SH2, 220)
for ids in ([64, 98, 240], [294, 327, 460]):
    c = P[ids].mean(0); c[0] = nc[0] + (c[0] - nc[0]) * NW; cv2.ellipse(cs, tuple((c * U).astype(int)), (int(fw * 0.026 * NW * U), int(fw * 0.013 * U)), 0, 0, 360, (0x0a, 0x08, 0x10, 255), -1, cv2.LINE_AA)
# ---- mouth ----
fill(pts(LIPO), LIPC); fill(pts(UPPER), tuple(int(v * 0.8) for v in LIPC))
inn = pts(LIPI); gap = P[14][1] - P[13][1]
if gap > fw * 0.012:
    fill(inn, (0x18, 0x10, 0x14)); im = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(im, [inn], 1); fm((im > 0) & (yy < (P[13][1] + gap * 0.8) * U), (0xf4, 0xf4, 0xf0))
else:
    cv2.polylines(cs, [pts([61, 78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 291])], False, (0x2a, 0x14, 0x10, 255), int(U * 1.6), cv2.LINE_AA)
out = cv2.resize(cs, (W, H), interpolation=cv2.INTER_AREA)
ys_, xs_ = np.where(out[..., 3] > 10); x0, x1, y0, y1 = xs_.min(), xs_.max() + 1, ys_.min(), ys_.max() + 1
cv2.imwrite(OUTP, out[y0:y1, x0:x1]); ec = (P[468] + P[473]) / 2
json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': float(ec[0] - x0), 'eye': float(ec[1] - y0), 'faceW': float(fw)}, open(OUTP[:-4] + '.json', 'w'))
