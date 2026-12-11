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
}
sheet = sys.argv[1]
src = cv2.imread(os.path.join(HERE, '..', 'assets', 'ref', sheet)); H0, W0 = src.shape[:2]
b, g, r = [src[:, :, i].astype(int) for i in range(3)]
fg = (b < r + 12)
yy, xx = np.mgrid[0:H0, 0:W0]
for name, (cx, top, eye, mouth, chin, hw, rx) in SHEETS[sheet].items():
    box = (xx >= cx - hw) & (xx <= cx + hw) & (yy >= top) & (yy <= chin)
    ry = chin - mouth + 40
    jaw = ((xx - cx) / rx) ** 2 + ((yy - (chin - ry)) / ry) ** 2 <= 1.0
    m = (fg & box & ((yy < mouth) | jaw)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    m = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    ff = (1 - m).astype(np.uint8); cv2.floodFill(ff, np.zeros((H0 + 2, W0 + 2), np.uint8), (0, 0), 2)
    m = np.where(ff == 1, 1, m).astype(np.uint8)
    m = cv2.erode(m, np.ones((3, 3), np.uint8))  # drop the 1px purple fringe
    alpha = cv2.GaussianBlur(m.astype(np.float32) * 255, (3, 3), 0).astype(np.uint8)
    ys, xs = np.where(m > 0); a0, a1, b0, b1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cv2.imwrite(os.path.join(HERE, name + '.png'), np.dstack([src, alpha])[b0:b1, a0:a1])
    json.dump({'w': int(a1 - a0), 'h': int(b1 - b0), 'cx': int(cx - a0), 'eye': int(eye - b0),
               'chin': int(chin - b0), 'faceW': int(2 * rx)}, open(os.path.join(HERE, name + '.json'), 'w'))
    print(name, a0, a1, b0, b1)
