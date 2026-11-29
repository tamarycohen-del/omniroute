"""Head sprite for the rig, in the channel's flat style: CJ's headshot -> heavy smoothing -> few flat colours -> transparent background,
cropped from the top of the hair to just under the chin goatee. Writes cj_face.png + cj_face.json (crop box, chin/centre for placement)."""
import cv2, numpy as np, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = cv2.imread('/root/.claude/uploads/15d9757d-ec8c-501a-9cf6-046c47f37ef5/71534e00-image.jpg')
H0, W0 = src.shape[:2]
# background mask: near-white connected to the border
w = cv2.inRange(src, (200, 200, 200), (255, 255, 255)); ff = w.copy(); fm = np.zeros((H0 + 2, W0 + 2), np.uint8)
for sx, sy in [(2, 2), (W0 - 3, 2), (2, H0 // 2), (W0 - 3, H0 // 2), (2, H0 - 200), (W0 - 3, H0 - 200)]:
    if ff[sy, sx] == 255: cv2.floodFill(ff, fm, (sx, sy), 128)
bgm = (ff == 128).astype(np.uint8)
# flat colours
s = src.copy()
for _ in range(10): s = cv2.bilateralFilter(s, 9, 80, 80)
Z = s.reshape(-1, 3).astype(np.float32); _, lab, cen = cv2.kmeans(Z, 7, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 1.0), 4, cv2.KMEANS_PP_CENTERS)
q = cen.astype(np.uint8)[lab.flatten()].reshape(s.shape); q = cv2.medianBlur(q, 7)
hsv = cv2.cvtColor(q, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] = np.clip(hsv[..., 1] * 1.15, 0, 255); q = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
# alpha: not background, and cut below the chin with a soft jaw-shaped curve (neck comes from the rig)
alpha = (1 - bgm) * 255
CHIN = 950; yy, xx = np.mgrid[0:H0, 0:W0]; cx = 490
neck_cut = yy > CHIN - 0.0008 * (xx - cx) ** 2 * 0 + 0
alpha[yy > CHIN] = 0
alpha = cv2.erode(alpha.astype(np.uint8), np.ones((5, 5), np.uint8)); alpha = cv2.GaussianBlur(alpha, (5, 5), 0)
rgba = np.dstack([q, alpha])
x0, x1, y0, y1 = 180, 800, 16, CHIN + 4
sp = rgba[y0:y1, x0:x1]
cv2.imwrite(os.path.join(HERE, 'cj_face.png'), sp)
# skin tone for the rig body (cheek sample)
cheek = cv2.cvtColor(q[600:640, 300:340].reshape(-1, 1, 3), cv2.COLOR_BGR2RGB).reshape(-1, 3).mean(0).astype(int)
json.dump({'w': x1 - x0, 'h': y1 - y0, 'cx': cx - x0, 'chin': CHIN - y0, 'skin': '#%02x%02x%02x' % tuple(cheek)}, open(os.path.join(HERE, 'cj_face.json'), 'w'))
print('sprite', sp.shape, 'skin', '#%02x%02x%02x' % tuple(cheek))
