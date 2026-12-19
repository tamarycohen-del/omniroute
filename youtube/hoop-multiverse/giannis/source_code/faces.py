"""Giannis head sprites from the user's Gemini image.
The image is already flat cartoon, so only the head is cut out (GrabCut + jaw oval, cut under the chin).
Writes <name>.png/json (w, h, cx, eye, chin, faceW) for the rig."""
import cv2, numpy as np, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
import sys
SRC = os.path.join(HERE, '..', 'assets', 'ref', sys.argv[1] if len(sys.argv) > 1 else 'faces.png')
src = cv2.imread(SRC); H0, W0 = src.shape[:2]
# name: (head rect x0,y0,x1,y1, centre x, eye y, chin y, jaw oval centre y, rx, ry)
HEADS = {
    'giannis_sheet.png': {'gi_face': (592, 78, 746, 292, 668, 185, 286, 196, 64, 98),
                          'gi_happy': (596, 436, 742, 640, 668, 525, 634, 532, 64, 100),
                          'gi_sad': (596, 790, 742, 986, 668, 900, 980, 886, 64, 96)},
}[os.path.basename(SRC)]
yy, xx = np.mgrid[0:H0, 0:W0]
for name, (x0, y0, x1, y1, cx, eye, chin, jcy, rx, ry) in HEADS.items():
    mask = np.zeros((H0, W0), np.uint8); bg = np.zeros((1, 65)); fg = np.zeros((1, 65))
    cv2.grabCut(src, mask, (x0, y0, x1 - x0, y1 - y0), bg, fg, 8, cv2.GC_INIT_WITH_RECT)
    head = np.where((mask == 1) | (mask == 3), 1, 0).astype(np.uint8)
    jaw = ((xx - cx) / rx) ** 2 + ((yy - jcy) / ry) ** 2 <= 1.0
    head = head & (jaw | (yy < eye)).astype(np.uint8); head[chin:] = 0
    dome = (((xx - cx) / (rx + 1)) ** 2 + ((yy - eye + 10) / (ry + 2)) ** 2 <= 1.0) & (yy < eye)
    hair = (src[:, :, 0] < 50) & (src[:, :, 2] < 70)  # dark hair (bg is purple: high blue)
    head = head | (dome & hair).astype(np.uint8)
    head = cv2.morphologyEx(head, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(head)
    if n > 1: head = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    inv = (1 - head).astype(np.uint8); ff = inv.copy(); m2 = np.zeros((H0 + 2, W0 + 2), np.uint8); cv2.floodFill(ff, m2, (0, 0), 2)
    head = np.where(ff == 1, 1, head).astype(np.uint8)  # fill holes (eye whites)
    alpha = cv2.GaussianBlur(head.astype(np.float32) * 255, (3, 3), 0).astype(np.uint8)
    out = np.dstack([src, alpha])
    ys, xs = np.where(head > 0); a0, a1, b0, b1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cv2.imwrite(os.path.join(HERE, name + '.png'), out[b0:b1, a0:a1])
    json.dump({'w': int(a1 - a0), 'h': int(b1 - b0), 'cx': int(cx - a0), 'eye': int(eye - b0),
               'chin': int(chin - b0), 'faceW': int(2 * rx)}, open(os.path.join(HERE, name + '.json'), 'w'))
    print(name, a0, a1, b0, b1)
