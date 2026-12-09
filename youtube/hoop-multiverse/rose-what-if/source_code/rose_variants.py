"""Rose face variants from the front-on smiling photo (r4): MediaPipe landmarks for eyes/brows/nose/lips, photo shadow structure
smoothed into a few clean regions in a photo-matched skin palette, photo hair silhouette. V1 = 2 shadow tones, V2 = 1 soft tone."""
import cv2, numpy as np, json, sys
S = sys.argv[1]; R = S + '/r4/'
src = cv2.imread(R + 'ref.jpg'); H, W = src.shape[:2]; P = np.array(json.load(open(R + 'lm.json'))); U = 4
pts = lambda ids: (P[ids] * U).astype(np.int32)
OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
REYE = [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]; LEYE = [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
RB = [70,63,105,66,107,55,65,52,53,46]; LB = [300,293,334,296,336,285,295,282,283,276]
LIPO = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]; LIPI = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95]
UPPER = [61,185,40,39,37,0,267,269,270,409,291,308,415,310,311,312,13,82,81,80,191,78]
HOUT = [(104,318),(100,250),(108,180),(124,130),(160,86),(220,54),(300,42),(370,50),(430,82),(470,130),(488,190),(494,250),(492,318)]
HIN = [(480,312),(478,240),(470,195),(452,150),(420,118),(360,104),(300,102),(240,104),(190,116),(160,140),(142,180),(130,240),(124,312)]
EARL = [(126,330),(98,322),(80,340),(84,385),(94,425),(110,450),(128,455)]; EARR = [(482,320),(500,310),(514,325),(512,370),(504,410),(492,435),(480,440)]
SK, SH1, SH2, HL = (0xb0, 0x7a, 0x52), (0x99, 0x63, 0x40), (0x80, 0x50, 0x33), (0xc6, 0x93, 0x68)
s = src.copy()
for _ in range(10): s = cv2.bilateralFilter(s, 9, 60, 60)
L = cv2.resize(cv2.GaussianBlur(cv2.cvtColor(s, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32), (0, 0), 3), (W * U, H * U), interpolation=cv2.INTER_CUBIC)
def render(tones, sig, mouth='smile'):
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
    hm = cv2.GaussianBlur(hm.astype(np.float32), (0, 0), 1.5 * U) > 0.5; fm(hm, (0x16, 0x0e, 0x09)); cs[hm, 3] = 255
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
    if mouth == 'smile':
        inn = pts(LIPI); fill(inn, (0x10, 0x14, 0x3a)); im = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(im, [inn], 1); teeth = np.zeros_like(im); y13 = int(P[13][1] * U); gap = int((P[14][1] - P[13][1]) * U); teeth[y13 - 2 * U: y13 + int(gap * 0.65)] = 1; fm((teeth > 0) & (im > 0), (0xf4, 0xf6, 0xfa))
    else:
        cover = cv2.dilate(np.zeros((H * U, W * U), np.uint8), None); lo = pts(LIPO); fill(cv2.convexHull(lo), SK); fill(cv2.convexHull(lo), (0x14, 0x0c, 0x08), 40)
        up = pts([61,185,40,39,37,0,267,269,270,409,291]); fill(np.vstack([up + np.array([0, -int(1 * U)]), (up + np.array([0, -int(8 * U)]))[::-1]]), (0x10, 0x09, 0x05), 255)
        cx = (P[61][0] + P[291][0]) / 2; ym = (P[13][1] + P[14][1]) / 2 - 1; hw = (P[291][0] - P[61][0]) * 0.42
        lipT = np.array([(cx - hw, ym + 1), (cx - hw * 0.5, ym - 5), (cx, ym - 4), (cx + hw * 0.5, ym - 5), (cx + hw, ym + 1), (cx, ym + 0.5)]) * U; fill(lipT.astype(np.int32), (0x6e, 0x3a, 0x2c))
        lipB = np.array([(cx - hw * 0.9, ym + 1.5), (cx, ym + 1), (cx + hw * 0.9, ym + 1.5), (cx + hw * 0.5, ym + 9), (cx, ym + 10), (cx - hw * 0.5, ym + 9)]) * U; fill(lipB.astype(np.int32), (0x8c, 0x50, 0x3e))
        cv2.line(cs, (int((cx - hw) * U), int((ym + 1) * U)), (int((cx + hw) * U), int((ym + 1) * U)), (0x12, 0x1c, 0x3c, 255), int(1.6 * U), cv2.LINE_AA)
    # beard shaped like an upside-down ח: two legs from the mouth corners down the chin sides + a thick bar along the bottom of the chin, soul patch, light stubble between
    col = (0x14, 0x0c, 0x08)
    stub = np.zeros((H * U, W * U), np.float32); cv2.fillPoly(stub, [np.vstack([pts([146,91,181,84,17,314,405,321,375]) + np.array([0, int(2 * U)]), (pts([150,149,176,148,152,377,400,378,379]))[::-1]]).astype(np.int32)], 1.0, cv2.LINE_AA); fm(cv2.GaussianBlur(stub, (0, 0), 3 * U) > 0.5, col, 0.22)
    legL = pts([61, 146, 91]); legL = np.array([P[61] * U + np.array([-1 * U, 2 * U]), P[150] * U + np.array([3 * U, -3 * U])]).astype(np.int32)
    legR = np.array([P[291] * U + np.array([1 * U, 2 * U]), P[379] * U + np.array([-3 * U, -3 * U])]).astype(np.int32)
    bar = np.vstack([(P[[150,149,176,148,152,377,400,378,379]] * U + np.array([0, -4 * U])).astype(np.int32)])
    ov = cs.copy()
    for seg, wid in ((legL, 9), (legR, 9)): cv2.polylines(ov, [seg], False, (col[2], col[1], col[0], 255), int(wid * U), cv2.LINE_AA)
    cv2.polylines(ov, [bar], False, (col[2], col[1], col[0], 255), int(13 * U), cv2.LINE_AA)
    cs[...] = (cs * 0.15 + ov * 0.85).astype(np.uint8)
    cv2.ellipse(cs, tuple((P[[17, 18, 200]].mean(0) * U + np.array([0, 2 * U])).astype(int)), (int(7 * U), int(4 * U)), 0, 0, 360, (col[2], col[1], col[0], 235), -1, cv2.LINE_AA)
    out = cv2.resize(cs, (W, H), interpolation=cv2.INTER_AREA); return out
V1 = render([(150, SH1, 0.9), (118, SH2, 0.85)], 7); V2 = V1; VS = render([(150, SH1, 0.9), (118, SH2, 0.85)], 7, 'closed')
for n, v in (('V1', V1), ('V2', V2)): cv2.imwrite(R + n + '.png', v)
import os
OUT = sys.argv[2] if len(sys.argv) > 2 else None
if OUT:
    ys, xs = np.where(V1[..., 3] > 10); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cv2.imwrite(os.path.join(OUT, 'rose_face.png'), V1[y0:y1, x0:x1]); cv2.imwrite(os.path.join(OUT, 'rose_face_serious.png'), VS[y0:y1, x0:x1]); ec = (P[468] + P[473]) / 2
    json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': float(ec[0] - x0), 'eye': float(ec[1] - y0), 'faceW': float(np.linalg.norm(P[234] - P[454]))}, open(os.path.join(OUT, 'rose_face.json'), 'w'))
print('ok')
