"""Cut heads by colour (background is blue/purple: B well above R) instead of GrabCut.
Above mouth level everything that is not background is kept (ears, hair); below it an
ellipse rounds the jaw/beard and cuts the neck. Writes <name>.png/json like faces.py."""
import cv2, numpy as np, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SHEETS = {
    # name: (cx, top y, eye y, mouth y, chin y, half width, jaw rx)
    'tatum_sheet2x.png': {
        'jtt_face': (205, 125, 270, 352, 420, 112, 88), 'jtt_happy': (450, 125, 270, 352, 420, 112, 88),
        'jtt_sad': (700, 125, 272, 352, 420, 112, 88),
        'jt_face': (1030, 120, 270, 352, 430, 112, 100), 'jt_happy': (1280, 120, 270, 352, 430, 112, 100),
        'jt_sad': (1530, 120, 272, 352, 430, 112, 100),
    },
    'dw_sheet2x.png': {
        'dw_face': (544, 160, 304, 390, 476, 130, 112), 'dw_happy': (864, 160, 304, 390, 476, 130, 112),
        'dw_sad': (1184, 160, 306, 390, 476, 130, 112),
    },
    'family_sheet2x.png': {
        'ma_face': (1094, 120, 232, 296, 324, 80, 72), 'ma_happy': (1346, 120, 232, 296, 324, 80, 72),
        'ma_angry': (1594, 120, 232, 296, 324, 80, 72),
        'tch_face': (1936, 120, 236, 306, 324, 98, 62), 'tch_shock': (2190, 120, 236, 306, 326, 98, 62),
        'tch_smug': (2444, 120, 236, 306, 324, 98, 62),
    },
    'kid_sheet2x.png': {
        'jtk_face': (544, 160, 314, 396, 452, 130, 92), 'jtk_happy': (864, 160, 314, 396, 452, 130, 92),
        'jtk_sad': (1184, 160, 316, 396, 452, 130, 92),
    },
}
sheet = sys.argv[1]
src = cv2.imread(os.path.join(HERE, '..', 'assets', 'ref', sheet)); H0, W0 = src.shape[:2]
b, g, r = [src[:, :, i].astype(int) for i in range(3)]
fg_col = (b < r + 12)
yy, xx = np.mgrid[0:H0, 0:W0]
ML = os.environ.get('ML', '1') == '1'  # rembg isnet-general-use matte (rembg-ops skill); ML=0 -> colour rule only
if ML:
    from rembg import new_session, remove
    from PIL import Image
    SESSION = new_session('isnet-general-use')
def ml_mask(cx, top, chin):
    """rembg needs context: run it on a wide crop around the head (2x up), return a full-size bool mask."""
    x0, y0, x1, y1 = max(0, cx - 260), max(0, top - 60), min(W0, cx + 260), min(H0, chin + 180)
    crop = Image.fromarray(src[y0:y1, x0:x1, ::-1]); w, h = crop.size
    a = np.array(remove(crop.resize((w * 2, h * 2), Image.LANCZOS), session=SESSION).resize((w, h), Image.LANCZOS))[:, :, 3]
    out = np.zeros((H0, W0), bool); out[y0:y1, x0:x1] = a > 128
    return out
for name, (cx, top, eye, mouth, chin, hw, rx) in SHEETS[sheet].items():
    box = (xx >= cx - hw) & (xx <= cx + hw) & (yy >= top) & (yy <= chin)
    ry = chin - mouth + 40
    jaw = ((xx - cx) / rx) ** 2 + ((yy - (chin - ry)) / ry) ** 2 <= 1.0
    fg = ml_mask(cx, top, chin) if ML else fg_col
    m = (fg & box & ((yy < mouth) | jaw)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    m = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    ff = (1 - m).astype(np.uint8); cv2.floodFill(ff, np.zeros((H0 + 2, W0 + 2), np.uint8), (0, 0), 2)
    inner = ((xx - cx) / (rx * 0.85)) ** 2 + ((yy - eye) / (chin - eye)) ** 2 <= 1.0
    m = np.where((ff == 1) & (fg | inner), 1, m).astype(np.uint8)  # fill holes (eye whites) but keep background-coloured holes (earring loops) clear
    m = (m & (fg_col | inner)).astype(np.uint8)  # background-coloured pixels off the face core (earring loops, edge fringe) stay clear
    m = cv2.erode(m, np.ones((3, 3), np.uint8))  # drop the 1px purple fringe
    alpha = cv2.GaussianBlur(m.astype(np.float32) * 255, (3, 3), 0).astype(np.uint8)
    ys, xs = np.where(m > 0); a0, a1, b0, b1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cv2.imwrite(os.path.join(HERE, name + '.png'), np.dstack([src, alpha])[b0:b1, a0:a1])
    json.dump({'w': int(a1 - a0), 'h': int(b1 - b0), 'cx': int(cx - a0), 'eye': int(eye - b0),
               'chin': int(chin - b0), 'faceW': int(2 * rx)}, open(os.path.join(HERE, name + '.json'), 'w'))
    print(name, a0, a1, b0, b1)
