"""Rose's face: photo -> flat cartoon (smoothed shapes, few tones in the channel palette) -> transparent head sprite for the rig.
Writes rose_face.png + rose_face.json (eye line / centre for placement)."""
import cv2, numpy as np, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = cv2.imread('/root/.claude/uploads/15d9757d-ec8c-501a-9cf6-046c47f37ef5/c92fc488-image.jpg'); H0, W0 = src.shape[:2]
# head mask with GrabCut (hair + face + ears), cut under the chin
mask = np.zeros((H0, W0), np.uint8); rect = (60, 5, 400, 545); bg = np.zeros((1, 65), np.float64); fg = np.zeros((1, 65), np.float64)
cv2.grabCut(src, mask, rect, bg, fg, 6, cv2.GC_INIT_WITH_RECT); head = np.where((mask == 1) | (mask == 3), 1, 0).astype(np.uint8)
CHIN = 532; yy, xx = np.mgrid[0:H0, 0:W0]
jaw = ((xx - 300) / 175.0) ** 2 + ((yy - 300) / 235.0) ** 2 <= 1.0          # keep the face oval, drop shirt/neck
head = head & (jaw | (yy < 300)).astype(np.uint8); head[CHIN:] = 0
head = cv2.morphologyEx(head, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)); head = (cv2.GaussianBlur(head.astype(np.float32), (0, 0), 3) > 0.5).astype(np.uint8)
s = src.copy()
for _ in range(10): s = cv2.bilateralFilter(s, 9, 80, 80)
Z = s.reshape(-1, 3).astype(np.float32); _, lab, cen = cv2.kmeans(Z, 8, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 1.0), 4, cv2.KMEANS_PP_CENTERS)
q = cen.astype(np.uint8)[lab.flatten()].reshape(s.shape); q = cv2.medianBlur(q, 5)
hsv = cv2.cvtColor(q, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] = np.clip(hsv[..., 1] * 1.1, 0, 255); q = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
out = np.dstack([q, (head * 255).astype(np.uint8)]); out[..., 3] = cv2.GaussianBlur(out[..., 3], (3, 3), 0)
ys, xs = np.where(head > 0); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
cv2.imwrite(os.path.join(HERE, 'rose_face.png'), out[y0:y1, x0:x1])
json.dump({'w': int(x1 - x0), 'h': int(y1 - y0), 'cx': 308 - int(x0), 'eye': 270 - int(y0), 'chin': CHIN - int(y0), 'faceW': 295}, open(os.path.join(HERE, 'rose_face.json'), 'w'))
cv2.imwrite('/tmp/claude-0/-home-user-omniroute/15d9757d-ec8c-501a-9cf6-046c47f37ef5/scratchpad/rose_sprite_prev.png', cv2.resize(out[y0:y1, x0:x1], None, fx=0.7, fy=0.7))
print('ok', x0, x1, y0, y1)
