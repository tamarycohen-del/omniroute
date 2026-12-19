"""LeBron SMILING face (same pipeline) from his smiling Heat headshot (r6): MediaPipe landmarks for eyes/brows/nose/lips, photo shadow structure
smoothed into a few clean regions in a photo-matched skin palette, photo hair silhouette. V1 = 2 shadow tones, V2 = 1 soft tone."""
import cv2, numpy as np, json, sys
S = sys.argv[1]; R = S + '/r6/'
src = cv2.imread(R + 'ref.jpg'); H, W = src.shape[:2]; P = np.array(json.load(open(R + 'lm.json'))); U = 4
pts = lambda ids: (P[ids] * U).astype(np.int32)
OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
REYE = [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]; LEYE = [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
RB = [70,63,105,66,107,55,65,52,53,46]; LB = [300,293,334,296,336,285,295,282,283,276]
LIPO = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]; LIPI = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95]
UPPER = [61,185,40,39,37,0,267,269,270,409,291,308,415,310,311,312,13,82,81,80,191,78]
HOUT = [(118,205),(120,150),(135,100),(170,68),(220,52),(270,47),(320,52),(370,70),(400,100),(412,150),(412,200),(405,220)]
HIN = [(395,210),(385,170),(360,140),(320,122),(270,118),(220,122),(180,138),(155,160),(140,190),(132,212)]
EARL = [(135,215),(110,208),(100,230),(102,270),(110,300),(125,315),(138,310)]; EARR = [(402,220),(420,215),(430,240),(428,280),(420,310),(405,328),(398,320)]
SK, SH1, SH2, HL = (0x8e, 0x5e, 0x3c), (0x74, 0x4a, 0x2e), (0x58, 0x37, 0x22), (0xa2, 0x76, 0x50)
s = src.copy()
for _ in range(10): s = cv2.bilateralFilter(s, 9, 60, 60)
L = cv2.resize(cv2.GaussianBlur(cv2.cvtColor(s, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32), (0, 0), 3), (W * U, H * U), interpolation=cv2.INTER_CUBIC)
def render(tones, sig, mouth='closed'):
    cs = np.zeros((H * U, W * U, 4), np.uint8)
    def fill(poly, col, a=255):
        m = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(m, [np.asarray(poly, np.int32)], 255, cv2.LINE_AA); al = (m.astype(np.float32) / 255 * a / 255)[..., None]
        cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8); cs[..., 3] = np.maximum(cs[..., 3], (al[..., 0] * 255).astype(np.uint8))
    def fm(m, col, a=1.0):
        al = (m.astype(np.float32) * a)[..., None]; cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8)
    for e in (EARL, EARR): fill(np.array(e) * U, SH1)
    oval = pts(OVAL); skull = cv2.convexHull(np.vstack([oval, np.array(HOUT) * U]).astype(np.int32)); fill(skull, SK); fill(oval, SK)
    face = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(face, [oval], 1)
    for thr, col, a in tones:
        m = cv2.GaussianBlur(((L < thr) & (face > 0)).astype(np.float32), (0, 0), sig * U) > 0.5
        n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); keep = np.zeros_like(m)
        for i in range(1, n):
            if st[i, cv2.CC_STAT_AREA] > 900 * U * U: keep |= (lab == i)
        fm(keep, col, a)
    # photo hair silhouette, flat, faint texture
    hp = np.vstack([np.array(HOUT), np.array(HIN)]) * U; hm = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(hm, [hp.astype(np.int32)], 1, cv2.LINE_AA)
    hm = cv2.GaussianBlur(hm.astype(np.float32), (0, 0), 1.5 * U) > 0.5; fm(hm, (0xf2, 0xf2, 0xf2)); cs[hm, 3] = 255; hm = np.zeros_like(hm)
    rng = np.random.default_rng(4)
    for _ in range(700):
        y, x = rng.integers(0, H * U), rng.integers(0, W * U)
        if hm[y, x]: cv2.circle(cs, (int(x), int(y)), int(U * 1.6), (0x0e, 0x18, 0x26, 255), -1, cv2.LINE_AA)
    fill(pts(RB), (0x1a, 0x10, 0x0a)); fill(pts(LB), (0x1a, 0x10, 0x0a))
    for EYE, ic, ir in ((REYE, 468, 469), (LEYE, 473, 474)):
        e = pts(EYE); fill(e, (0xee, 0xe4, 0xd6)); c = (P[ic] * U).astype(int); r = int(np.linalg.norm(P[ir] - P[ic]) * U * 1.05)
        em = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(em, [e], 1); ir_ = np.zeros_like(em); cv2.circle(ir_, tuple(c), r, 1, -1, cv2.LINE_AA); fm((ir_ > 0) & (em > 0), (0x26, 0x12, 0x08))
        pu = np.zeros_like(em); cv2.circle(pu, tuple(c), int(r * 0.45), 1, -1, cv2.LINE_AA); fm((pu > 0) & (em > 0), (0x05, 0x02, 0x01))
        cv2.circle(cs, (int(c[0] - r * 0.3), int(c[1] - r * 0.35)), int(U * 1.6), (255, 255, 255, 255), -1, cv2.LINE_AA)
        cv2.polylines(cs, [e[: len(EYE) // 2 + 1]], False, (0x08, 0x0e, 0x18, 255), int(U * 2.6), cv2.LINE_AA)
    for ids in ([48, 64, 98, 97, 2], [278, 294, 327, 326, 2]): fill(pts(ids), SH2, 220)
    for c in (P[[64, 98, 240]].mean(0), P[[294, 327, 460]].mean(0)): cv2.ellipse(cs, tuple((c * U).astype(int)), (int(5 * U), int(2.6 * U)), 0, 0, 360, (0x0a, 0x12, 0x28, 255), -1, cv2.LINE_AA)
    up = pts([61,185,40,39,37,0,267,269,270,409,291]); band = np.vstack([up + np.array([0, -int(1.5 * U)]), (up + np.array([0, -int(7 * U)]))[::-1]]); band = np.vstack([up + np.array([0, -int(1 * U)]), (up + np.array([0, -int(8 * U)]))[::-1]]); fill(band, (0x10, 0x09, 0x05), 255)
    fill(pts(LIPO), (0x8c, 0x50, 0x3e)); fill(pts(UPPER), (0x6e, 0x3a, 0x2c))
    inn = pts(LIPI); fill(inn, (0x10, 0x14, 0x3a)); im = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(im, [inn], 1); teeth = np.zeros_like(im); y13 = int(P[13][1] * U); gap = int((P[14][1] - P[13][1]) * U); teeth[y13 - 2 * U: y13 + int(gap * 0.65)] = 1; fm((teeth > 0) & (im > 0), (0xf4, 0xf6, 0xfa))
    # LeBron: full short beard over jaw and chin, joined to the moustache
    yy, xx = np.mgrid[0:H * U, 0:W * U]; xa, ya, xb, yb, xc, yc = P[234][0] * U, P[234][1] * U + 62 * U, P[2][0] * U, P[2][1] * U - 4 * U, P[454][0] * U, P[454][1] * U + 62 * U
    t = np.clip((xx - xa) / (xc - xa), 0, 1); cheek = (1 - t) ** 2 * ya + 2 * (1 - t) * t * (yb + 10 * U) + t ** 2 * yc
    bm = ((yy > cheek) & (face > 0)).astype(np.float32); bm = cv2.GaussianBlur(bm, (0, 0), 2.5 * U) > 0.5; fm(bm, (0x16, 0x0d, 0x08), 0.72)
    fill(pts(LIPO), (0x7a, 0x48, 0x38)); fill(pts(UPPER), (0x58, 0x30, 0x24))
    inn = pts(LIPI); fill(inn, (0x10, 0x14, 0x3a)); im = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(im, [inn], 1); teeth = np.zeros_like(im); y13 = int(P[13][1] * U); gap = int((P[14][1] - P[13][1]) * U); teeth[y13 - 2 * U: y13 + int(gap * 0.75)] = 1; fm((teeth > 0) & (im > 0), (0xf4, 0xf6, 0xfa))
    if mouth == 'smile':
        cx = (P[61][0] + P[291][0]) / 2; ym = (P[13][1] + P[14][1]) / 2; hw = (P[291][0] - P[61][0]) * 0.62
        fill(cv2.convexHull(pts(LIPO)), (0x16, 0x0d, 0x08), 255)
        m = np.array([(cx - hw, ym - 9), (cx - hw * 0.5, ym - 4), (cx, ym - 3.5), (cx + hw * 0.5, ym - 4), (cx + hw, ym - 9), (cx + hw * 0.7, ym + 8), (cx, ym + 15), (cx - hw * 0.7, ym + 8)]) * U
        fill(m.astype(np.int32), (0x10, 0x14, 0x3a)); mm = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(mm, [m.astype(np.int32)], 1); tz = np.zeros_like(mm); tz[: int((ym + 5) * U)] = 1; fm((tz > 0) & (mm > 0), (0xf4, 0xf6, 0xfa))
        cv2.polylines(cs, [m[:5].astype(np.int32)], False, (0x2c, 0x34, 0x58, 255), int(2.4 * U), cv2.LINE_AA)
        lb = np.array([(cx - hw * 0.7, ym + 8), (cx, ym + 15), (cx + hw * 0.7, ym + 8), (cx + hw * 0.5, ym + 17), (cx, ym + 20), (cx - hw * 0.5, ym + 17)]) * U; fill(lb.astype(np.int32), (0x7a, 0x48, 0x38))
    out = cv2.resize(cs, (W, H), interpolation=cv2.INTER_AREA); return out
V1 = render([(80, SH1, 0.85), (58, SH2, 0.8)], 7); V2 = V1; VS = V1
for n, v in (('V1', V1), ('V2', V2)): cv2.imwrite(R + n + '.png', v)
import os
OUT = sys.argv[2] if len(sys.argv) > 2 else None
if OUT:
    ys, xs = np.where(V1[..., 3] > 10); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cv2.imwrite(os.path.join(OUT, 'lebron_face_smile.png'), V1[y0:y1, x0:x1]); ec = (P[468] + P[473]) / 2
    json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': float(ec[0] - x0), 'eye': float(ec[1] - y0), 'faceW': float(np.linalg.norm(P[234] - P[454]))}, open(os.path.join(OUT, 'lebron_face_smile.json'), 'w'))
print('ok')
