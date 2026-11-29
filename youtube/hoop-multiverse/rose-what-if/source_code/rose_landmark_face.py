"""Rose's face in the channel's flat style, driven by MediaPipe face-mesh landmarks (478 points) on his photo:
landmark-exact eyes, brows, nostrils, lips and face oval as crisp flat shapes + 2 smoothed shadow tones from the photo + buzz-cut hair
from a hand-traced outline and the photo's dark hair region + thin moustache / chin beard. Output: rose_face.png + rose_face.json (sprite for the rig)."""
import cv2, numpy as np, json, sys, os
S, OUT = sys.argv[1], sys.argv[2]
src = cv2.imread(S + '/r3/ref.jpg'); H, W = src.shape[:2]; P = np.array(json.load(open(S + '/r3/lm.json')))
U = 4                                                                    # supersample for clean edges
def pts(ids): return (P[ids] * U).astype(np.int32)
OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
REYE = [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7]; LEYE = [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
RBROW = [70,63,105,66,107,55,65,52,53,46]; LBROW = [300,293,334,296,336,285,295,282,283,276]
LIPO = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]; LIPI = [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95]
UPPER = [61,185,40,39,37,0,267,269,270,409,291,308,415,310,311,312,13,82,81,80,191,78]
HAIR = [(104,330),(103,250),(110,200),(118,130),(130,95),(160,60),(200,32),(250,20),(300,22),(350,40),(390,70),(415,110),(425,160),(430,210),(432,250),(424,240),(420,200),(410,160),(395,140),(370,125),(330,118),(290,116),(250,118),(210,125),(180,140),(160,165),(140,200),(128,250),(126,330)]
EAR = [(126,250),(100,232),(84,238),(80,262),(86,292),(96,320),(108,340),(124,350)]
cs = np.zeros((H * U, W * U, 4), np.uint8)
def fill(poly, col, a=255):
    m = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(m, [poly], 255, cv2.LINE_AA); al = (m.astype(np.float32) / 255 * a / 255)[..., None]
    cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8); cs[..., 3] = np.maximum(cs[..., 3], (al[..., 0] * 255).astype(np.uint8))
def fillmask(m, col, a=1.0):
    al = (m.astype(np.float32) * a)[..., None]; cs[..., :3] = (cs[..., :3] * (1 - al) + np.array(col[::-1]) * al).astype(np.uint8)
SK, SK1, SK2, SKL = (0xb7, 0x80, 0x5a), (0x9b, 0x66, 0x45), (0x7c, 0x4f, 0x35), (0xcb, 0x96, 0x6e)
# head = face oval extended up under the hair + ear
oval = pts(OVAL); fill(np.array(EAR) * U, SK1)
skull = cv2.convexHull(np.vstack([oval, np.array(HAIR[:15]) * U, np.array([(118, 250), (116, 330)]) * U]).astype(np.int32)); fill(skull, SK); fill(oval, SK)
headmask = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(headmask, [skull], 1, cv2.LINE_AA)
# shadow tones from the photo, smoothed hard, inside the face only
s = src.copy()
for _ in range(10): s = cv2.bilateralFilter(s, 9, 60, 60)
L = cv2.GaussianBlur(cv2.cvtColor(s, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32), (0, 0), 3)
L = cv2.resize(L, (W * U, H * U), interpolation=cv2.INTER_CUBIC)
for thr, col, a in ((150, SK1, 0.85), (118, SK2, 0.8)):
    m = cv2.GaussianBlur(((L < thr) & (headmask > 0)).astype(np.float32), (0, 0), 6 * U / 2) > 0.5
    fillmask(m, col, a)
m = cv2.GaussianBlur(((L > 178) & (headmask > 0)).astype(np.float32), (0, 0), 6 * U / 2) > 0.5; fillmask(m, SKL, 0.7)
# hair: outline + dark pixels of the photo above the brow line
hp = np.array(HAIR) * U; hm = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(hm, [hp], 1, cv2.LINE_AA)
dark = cv2.GaussianBlur((L < 92).astype(np.float32), (0, 0), 2.5 * U) > 0.5
top = np.zeros_like(hm); top[: int(P[105][1] - 18) * U] = 1
hairm = (hm > 0) | (dark & (top > 0) & (cv2.dilate(hm, np.ones((9 * U, 9 * U), np.uint8)) > 0))
fillmask(hairm, (0x14, 0x0c, 0x07)); cs[hairm, 3] = 255
rng = np.random.default_rng(3)
for _ in range(900):
    y, x = rng.integers(0, H * U), rng.integers(0, W * U)
    if hairm[y, x]: cv2.circle(cs, (int(x), int(y)), int(U * 1.2), (0x10, 0x1a, 0x2a, 255), -1, cv2.LINE_AA)
# brows
fill(pts(RBROW), (0x1a, 0x10, 0x0a)); fill(pts(LBROW), (0x1a, 0x10, 0x0a))
# eyes: white almond, iris (468/473 centres), thick upper lid line, lower lid hint
for EYE, ic, ir in ((REYE, 468, 469), (LEYE, 473, 474)):
    e = pts(EYE); fill(e, (0xee, 0xe4, 0xd6)); c = (P[ic] * U).astype(int); r = int(np.linalg.norm(P[ir] - P[ic]) * U * 1.05)
    m = np.zeros((H * U, W * U), np.uint8); cv2.fillPoly(m, [e], 1); iris = np.zeros_like(m); cv2.circle(iris, tuple(c), r, 1, -1, cv2.LINE_AA)
    fillmask((iris > 0) & (m > 0), (0x26, 0x12, 0x08)); pup = np.zeros_like(m); cv2.circle(pup, tuple(c), int(r * 0.45), 1, -1, cv2.LINE_AA); fillmask((pup > 0) & (m > 0), (0x05, 0x02, 0x01))
    cv2.circle(cs, (int(c[0] - r * 0.3), int(c[1] - r * 0.35)), int(U * 1.6), (255, 255, 255, 255), -1, cv2.LINE_AA)
    upper = e[: len(EYE) // 2 + 1]; cv2.polylines(cs, [upper], False, (0x08, 0x0e, 0x18, 255), int(U * 2.6), cv2.LINE_AA)
    lower = e[len(EYE) // 2:]; cv2.polylines(cs, [lower], False, (0x30, 0x48, 0x60, 255), int(U * 1.0), cv2.LINE_AA)
# nose: nostrils + wing shadows
for ids in ([48, 64, 98, 97, 2], [278, 294, 327, 326, 2]): fill(pts(ids), SK2, 230)
fill(pts([4, 45, 220, 115, 48, 64, 98, 97, 2, 326, 327, 294, 278, 344, 440, 275]), SKL, 120)
for c in (P[[64, 98, 240]].mean(0), P[[294, 327, 460]].mean(0)): cv2.ellipse(cs, tuple((c * U).astype(int)), (int(5 * U), int(2.6 * U)), 0, 0, 360, (0x0a, 0x12, 0x28, 255), -1, cv2.LINE_AA)
# moustache: band just above the upper lip
up = pts([61,185,40,39,37,0,267,269,270,409,291]); band = np.vstack([up + np.array([0, -int(1.5 * U)]), (up + np.array([0, -int(7 * U)]))[::-1]]); fill(band, (0x1a, 0x10, 0x0a), 215)
# lips: outer shape, darker upper lip, mouth line
fill(pts(LIPO), (0x8c, 0x50, 0x3e)); fill(pts(UPPER), (0x6e, 0x3a, 0x2c)); cv2.polylines(cs, [pts([78,191,80,81,82,13,312,311,310,415,308])], False, (0x16, 0x20, 0x3a, 255), int(U * 1.6), cv2.LINE_AA)
# chin beard: soul patch + sparse goatee arc from the mouth corners round the chin
cv2.ellipse(cs, tuple((P[[17, 18, 200]].mean(0) * U).astype(int)), (int(9 * U), int(3.2 * U)), 0, 0, 360, (0x0a, 0x10, 0x1a, 200), -1, cv2.LINE_AA)
lipb = pts([146,91,181,84,17,314,405,321,375]) + np.array([0, int(3 * U)]); chin = pts([150,149,176,148,152,377,400,378,379]) + np.array([0, -int(2 * U)])
gm = np.zeros((H * U, W * U), np.float32); cv2.fillPoly(gm, [np.vstack([lipb, chin[::-1]]).astype(np.int32)], 1.0, cv2.LINE_AA); gm = cv2.GaussianBlur(gm, (0, 0), 3 * U)
side = np.zeros_like(gm); cv2.fillPoly(side, [np.vstack([lipb, chin[::-1]]).astype(np.int32)], 1.0); dist = cv2.distanceTransform((side > 0).astype(np.uint8), cv2.DIST_L2, 5)
fillmask(gm > 0.5, (0x16, 0x0e, 0x09), 0.62)
# downsample + crop
out = cv2.resize(cs, (W, H), interpolation=cv2.INTER_AREA)
ys, xs = np.where(out[..., 3] > 10); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
cv2.imwrite(os.path.join(OUT, 'rose_face.png'), out[y0:y1, x0:x1])
ec = (P[468] + P[473]) / 2; fw = float(np.linalg.norm(P[234] - P[454]))
json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': float(ec[0] - x0), 'eye': float(ec[1] - y0), 'faceW': fw}, open(os.path.join(OUT, 'rose_face.json'), 'w'))
prev = out.copy(); bg = np.zeros_like(prev); bg[..., :3] = (140, 52, 96); a = prev[..., 3:4] / 255.0; comp = (prev[..., :3] * a + bg[..., :3] * (1 - a)).astype(np.uint8); cv2.imwrite(S + '/r3/lmface.jpg', np.hstack([src, comp]))
print('ok', fw)
