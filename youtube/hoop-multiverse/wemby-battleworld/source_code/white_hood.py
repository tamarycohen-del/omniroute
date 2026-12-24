"""Victor in white: heads cut from the owner's own sheet (Dec 24, white hood, 3 moods, flat blue background).
Owner: the sheet is only for the HEAD; jersey and body stay as they were, only what was green cloth becomes white.
The general tool (tools/face_cut.py) tears a white hood, so the flat background is keyed by colour here and the hood stays whole.
Green while he is still conquering, white once he rules Battleworld, green again in flashbacks.
usage: EDSR=EDSR_x4.pb FACE_TASK=face_landmarker.task python3 white_hood.py <sheet.png>   -> wbx_neu/hap/sad.png + sprites.json"""
import json, os, sys, cv2, numpy as np, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
H = os.path.dirname(os.path.abspath(__file__)); X = 4; im = cv2.imread(sys.argv[1]); J = json.load(open(H + '/sprites.json'))
sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel(os.environ['EDSR']); sr.setModel('edsr', X)
lm = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=os.environ['FACE_TASK']), num_faces=1))
for nm, y0, cut in (('neu', 90, 285), ('hap', 437, 632), ('sad', 784, 991)):
    x0, x1, y1 = 565, 771, cut + 18; a = im[y0:y1, x0:x1]; h, w = a.shape[:2]; u = np.zeros((h * X, w * X, 3), np.uint8); P = 10
    for y in range(0, h, 104):
        for x in range(0, w, 104):
            p, q = max(0, y - P), max(0, x - P); t = sr.upsample(a[p:min(h, y + 104 + P), q:min(w, x + 104 + P)]); hh, ww = min(104, h - y) * X, min(104, w - x) * X; u[y * X:y * X + hh, x * X:x * X + ww] = t[(y - p) * X:(y - p) * X + hh, (x - q) * X:(x - q) * X + ww]
    c = u.astype(np.float32); bg = np.median(im[y0:y0 + 8, x0:x1].reshape(-1, 3), 0); d = c[..., 0] - c[..., 2]; db = bg[0] - bg[2]   # blue minus red: ~105 on the background, ~5 on white cloth
    al = np.clip((.86 - d / db) / .62, 0, 1); hard = (al < .5).astype(np.uint8); n, L = cv2.connectedComponents(hard); outside = np.isin(L, np.unique(np.concatenate([L[0], L[:, 0], L[:, -1]]))) & (hard > 0)
    near = cv2.dilate(outside.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0; al = np.where(near, al, 1.0)
    f = np.clip((c - (1 - al[..., None]) * bg) / np.maximum(al[..., None], .15), 0, 255); k = near & (al < 1); f[k] = np.minimum(f[k], f[k][:, 2:3] + 8)   # remove the blue from the edge
    yy = np.arange(h * X); fade = np.clip(((cut - y0 + 14) * X - yy) / (14. * X), 0, 1); al = al * fade[:, None]
    r = lm.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(u, cv2.COLOR_BGR2RGB))).face_landmarks[0]; pt = lambda i: np.array([r[i].x * w * X, r[i].y * h * X])
    fw = 1.065 * float(np.linalg.norm(pt(454) - pt(234))); eye = float((pt(33)[1] + pt(133)[1] + pt(263)[1] + pt(362)[1]) / 4); cx = float((pt(454)[0] + pt(234)[0]) / 2)
    b = cv2.GaussianBlur(f, (0, 0), 1.6); f = np.clip(f * 1.35 - b * .35, 0, 255); cv2.imwrite(f'{H}/wbx_{nm}.png', np.dstack([f, al * 255]).astype(np.uint8))
    J['wbx_' + nm] = dict(w=w * X, h=h * X, cx=round(cx), eye=round(eye), chin=round(float(pt(152)[1])), headH=round(float(pt(152)[1])), faceW=round(fw), skin='#c67f4c'); print(nm, J['wbx_' + nm])
J.pop('wbx_stare', None); json.dump(J, open(H + '/sprites.json', 'w'), indent=1)
