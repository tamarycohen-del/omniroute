# head sheets on a flat grey background -> sprites. Colour key (the drawing itself is never touched), x2 Lanczos, neck cut along the jaw.
# usage: FACE_TASK=face_landmarker.task face_finish.py <sheet.png> <prefix> <names> [x0,y0,x1,y1 ...]
import sys, os, json, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
sheet, pre, names = cv2.imread(sys.argv[1]), sys.argv[2], sys.argv[3].split(",")
lm = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=os.environ['FACE_TASK']), num_faces=1))
SP = json.load(open('faces/sprites.json'))
for nm, b in zip(names, sys.argv[4:]):
    x0, y0, x1, y1 = map(int, b.split(',')); a = cv2.resize(sheet[y0:y1, x0:x1], None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4); h, w = a.shape[:2]
    lab = cv2.cvtColor(a, cv2.COLOR_BGR2LAB).astype(np.float32); bg = np.median(np.vstack([lab[:20].reshape(-1, 3), lab[:, :6].reshape(-1, 3)]), 0); d = np.linalg.norm(lab - bg, axis=2)
    out = (d < 22).astype(np.uint8); ff = out.copy(); m = np.zeros((h + 2, w + 2), np.uint8)
    for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (0, h // 2), (w - 1, h // 2)]:
        if ff[p[1], p[0]] == 1: cv2.floodFill(ff, m, p, 2)
    fg = (ff != 2).astype(np.uint8); n, L, st, _ = cv2.connectedComponentsWithStats(fg); fg = (L == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
    P = np.array([[p.x * w, p.y * h] for p in lm.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(a[..., ::-1]))).face_landmarks[0]])
    fw = np.linalg.norm(P[454] - P[234]); cx = float(P[1][0]); eye = (P[159][1] + P[386][1]) / 2; ys = np.arange(h)[:, None]; xs = np.arange(w)[None]
    dark = (lab[..., 0] < float(os.environ.get('DARK', 92))) & (fg > 0); bot = np.where(dark[:, int(cx - 20):int(cx + 20)].any(1))[0].max()          # lowest beard pixel = chin of the sprite
    # the sheet's neck: skin below a line that runs from the jaw corner to the side of the beard
    nk = fg[int(bot)]; q = np.where(nk)[0]; nl, nr = q.min(), q.max(); half = (nr - nl) / 2; mid = (nl + nr) / 2
    edge = (fg > 0).argmax(1); cy = next(y for y in range(int(P[152][1] - .5 * fw), int(bot)) if edge[y] >= nl - 12)   # where the jaw meets the neck
    u = np.clip((half - abs(xs - mid)) / (half * .32), 0, 1); line = cy + 4 + u ** .8 * (bot - cy) * .55
    neck = (ys > line) & ~cv2.dilate(dark.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
    if os.environ.get('OUTLINE'):   # no beard: the drawn jaw line is the edge, everything under it goes (neck lines too)
        X = np.array([x for x in range(int(nl) + 26, int(nr) - 26, 4) if dark[int(cy):bot + 1, x].any()]); Y = np.array([cy + np.where(dark[int(cy):bot + 1, x])[0].max() for x in X]); jw = np.interp(np.arange(w), np.r_[nl - 6, X, nr + 6], np.r_[cy, Y, cy]); neck = ys > jw[None] + 1
    n, L, st, _ = cv2.connectedComponentsWithStats((neck & (fg > 0)).astype(np.uint8), connectivity=4); keep = np.zeros(n, bool)
    for i in range(1, n): keep[i] = st[i, 1] + st[i, 3] > bot - 6          # only what is connected to the bottom, never the skin inside the beard
    cut = keep[L]; fg[cut] = 0; op = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((13, 13), np.uint8)); lo = np.arange(h)[:, None] > P[152][1] - .45 * fw; fg = np.where(lo, op, fg).astype(np.uint8)   # thin neck outlines go
    n, L, st, _ = cv2.connectedComponentsWithStats(fg); fg = (L == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
    er = cv2.erode(fg, np.ones((3, 3), np.uint8), iterations=2); al = cv2.GaussianBlur(cv2.erode(fg, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1.1)
    # edge colour from the inside: no grey halo
    dt, lb = cv2.distanceTransformWithLabels(1 - er, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); yy, xx = np.where(er > 0); T = np.zeros((lb.max() + 1, 3), np.uint8); T[lb[yy, xx]] = a[yy, xx]; c = np.where((er > 0)[..., None], a, T[lb])
    r, cc = np.where(al > .02); t, l = r.min(), cc.min(); c, al = c[t:r.max() + 1, l:cc.max() + 1], al[t:r.max() + 1, l:cc.max() + 1]
    sk = np.median(a[int(P[50][1]) - 8:int(P[50][1]) + 8, int(P[50][0]) - 8:int(P[50][0]) + 8].reshape(-1, 3), 0).astype(int)[::-1]; key = f'{pre}_{nm}'
    SP[key] = dict(cx=int(cx - l), chin=int(bot - t), headH=int(bot - t), eye=int(eye - t), faceW=int(fw), w=c.shape[1], h=c.shape[0], skin='#%02x%02x%02x' % tuple(sk)); cv2.imwrite(f'faces/{key}.png', np.dstack([c, (al * 255).astype(np.uint8)])); print(key, SP[key])
json.dump(SP, open('faces/sprites.json', 'w'), indent=1)
