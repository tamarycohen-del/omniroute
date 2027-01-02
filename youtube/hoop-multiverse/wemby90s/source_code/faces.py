"""Wemby + Bad Boys head sprites from the user's Gemini image.
The image is already flat cartoon, so only the head is cut out (GrabCut + jaw oval, cut under the chin).
Writes <name>.png/json (w, h, cx, eye, chin, faceW) for the rig."""
import cv2, numpy as np, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'assets', 'ref', 'faces.png')
src = cv2.imread(SRC); H0, W0 = src.shape[:2]
# name: (head rect x0,y0,x1,y1, centre x, eye y, chin y, jaw oval centre y, rx, ry)
HEADS = {
    'wb_face': (80, 80, 345, 420, 212, 245, 412, 250, 118, 165),
    'it_face': (420, 180, 650, 460, 535, 315, 452, 325, 102, 130),
    'lb_face': (730, 130, 990, 475, 860, 300, 466, 310, 110, 158),
    'dr_face': (1055, 150, 1305, 480, 1180, 312, 472, 318, 108, 155),
}
yy, xx = np.mgrid[0:H0, 0:W0]
for name, (x0, y0, x1, y1, cx, eye, chin, jcy, rx, ry) in HEADS.items():
    mask = np.zeros((H0, W0), np.uint8); bg = np.zeros((1, 65)); fg = np.zeros((1, 65))
    cv2.grabCut(src, mask, (x0, y0, x1 - x0, y1 - y0), bg, fg, 8, cv2.GC_INIT_WITH_RECT)
    head = np.where((mask == 1) | (mask == 3), 1, 0).astype(np.uint8)
    jaw = ((xx - cx) / rx) ** 2 + ((yy - jcy) / ry) ** 2 <= 1.0
    head = head & (jaw | (yy < eye)).astype(np.uint8); head[chin:] = 0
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
