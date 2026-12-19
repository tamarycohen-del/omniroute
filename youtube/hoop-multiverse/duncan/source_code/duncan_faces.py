"""Tim Duncan head sprites from the user's Gemini image (left = rookie, right = veteran).
The image is already flat cartoon, so only the head is cut out (GrabCut + jaw oval, cut under the chin).
Writes dn_rookie_face.png/json and dn_vet_face.png/json (w, h, cx, eye, chin, faceW) for the rig."""
import cv2, numpy as np, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'assets', 'ref', 'duncan_rookie_vet.png')
src = cv2.imread(SRC); H0, W0 = src.shape[:2]
# name: (head rect x0,y0,x1,y1, centre x, eye y, chin y, jaw oval centre y, rx, ry)
HEADS = {
    'dn_rookie_face': (148, 130, 272, 300, 210, 208, 292, 215, 62, 80),
    'dn_vet_face': (506, 130, 632, 300, 568, 208, 294, 215, 63, 82),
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
    alpha = cv2.GaussianBlur(head.astype(np.float32) * 255, (3, 3), 0).astype(np.uint8)
    out = np.dstack([src, alpha])
    ys, xs = np.where(head > 0); a0, a1, b0, b1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    cv2.imwrite(os.path.join(HERE, name + '.png'), out[b0:b1, a0:a1])
    json.dump({'w': int(a1 - a0), 'h': int(b1 - b0), 'cx': int(cx - a0), 'eye': int(eye - b0),
               'chin': int(chin - b0), 'faceW': int(2 * rx)}, open(os.path.join(HERE, name + '.json'), 'w'))
    print(name, a0, a1, b0, b1)
