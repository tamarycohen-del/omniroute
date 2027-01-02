"""Jordan head sprites from the user's Gemini image.
The image is already flat cartoon, so only the head is cut out (GrabCut + jaw oval, cut under the chin).
Writes <name>.png/json (w, h, cx, eye, chin, faceW) for the rig."""
import cv2, numpy as np, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
import sys
SRC = os.path.join(HERE, '..', 'assets', 'ref', sys.argv[1] if len(sys.argv) > 1 else 'faces.png')
src = cv2.imread(SRC); H0, W0 = src.shape[:2]
# name: (head rect x0,y0,x1,y1, centre x, eye y, chin y, jaw oval centre y, rx, ry)
HEADS = {
    'jordan_sheet.png': {
        'mj_face': (1863, 286, 2031, 506, 1947, 390, 498, 400, 78, 106),
        'mj_happy': (2121, 286, 2289, 505, 2205, 390, 497, 400, 78, 105),
        'mj_sad': (2381, 286, 2549, 508, 2465, 395, 500, 405, 78, 103),
        'mjy_face': (549, 286, 717, 500, 633, 392, 492, 402, 78, 98),
        'mjy_happy': (808, 286, 976, 500, 892, 390, 492, 400, 78, 100),
        'mjy_sad': (1068, 286, 1236, 503, 1152, 395, 495, 405, 78, 98),
    },
    'tatum_sheet2x.png': {
        'jtt_face': (95, 125, 315, 428, 205, 270, 422, 292, 96, 132),
        'jtt_happy': (340, 125, 560, 428, 450, 270, 422, 292, 96, 132),
        'jtt_sad': (590, 125, 810, 428, 700, 272, 422, 294, 96, 130),
        'jt_face': (920, 120, 1140, 440, 1030, 270, 436, 300, 98, 138),
        'jt_happy': (1170, 120, 1390, 440, 1280, 270, 436, 300, 98, 138),
        'jt_sad': (1420, 120, 1640, 440, 1530, 272, 436, 300, 98, 138),
    },
    'dw_sheet2x.png': {
        'dw_face': (408, 160, 680, 478, 544, 304, 474, 312, 122, 164),
        'dw_happy': (728, 160, 1000, 478, 864, 304, 474, 312, 122, 164),
        'dw_sad': (1048, 160, 1320, 478, 1184, 306, 474, 312, 122, 164),
    },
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
