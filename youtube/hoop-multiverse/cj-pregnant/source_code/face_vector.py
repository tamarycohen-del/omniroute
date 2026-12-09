"""CJ's head translated into the channel's flat cartoon style: the headshot is reduced to a few smooth flat shapes
(hair/brows/beard, three skin tones, lips, teeth, eye whites) painted with the rig's palette -> cj_face.png (+ cj_face.json)."""
import cv2, numpy as np, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = cv2.imread('/root/.claude/uploads/15d9757d-ec8c-501a-9cf6-046c47f37ef5/71534e00-image.jpg'); H0, W0 = src.shape[:2]
w = cv2.inRange(src, (200, 200, 200), (255, 255, 255)); ff = w.copy(); fm = np.zeros((H0 + 2, W0 + 2), np.uint8)
for sx, sy in [(2, 20), (W0 - 3, 20), (2, H0 // 2), (W0 - 3, H0 // 2), (2, H0 - 200), (W0 - 3, H0 - 200)]:
    if ff[sy, sx] == 255: cv2.floodFill(ff, fm, (sx, sy), 128)
fg = (ff != 128).astype(np.uint8); CHIN = 950; fg[CHIN:] = 0; fg[:16] = 0
fg = cv2.erode(fg, np.ones((5, 5), np.uint8))
s = src.copy()
for _ in range(12): s = cv2.bilateralFilter(s, 9, 90, 90)
s = cv2.GaussianBlur(s, (0, 0), 3)
hsv = cv2.cvtColor(s, cv2.COLOR_BGR2HSV); L = cv2.cvtColor(s, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32); H, S_ = hsv[..., 0], hsv[..., 1]
def smooth(m, sig=5):
    return (cv2.GaussianBlur(m.astype(np.float32), (0, 0), sig) > 0.5).astype(np.uint8)
dark = smooth((L < 62) & (fg > 0), 3)
teeth = smooth((L > 185) & (S_ < 60) & (fg > 0), 2)
lips = smooth((H < 12) & (S_ > 95) & (L > 85) & (L < 170) & (fg > 0) & (np.arange(H0)[:, None] > 650), 3)
shad = smooth((L < 120) & (fg > 0), 6); mid = smooth((L < 158) & (fg > 0), 6)
PAL = {'base': (0xc9, 0x8a, 0x64), 'mid': (0xb0, 0x73, 0x52), 'shad': (0x7d, 0x4f, 0x37), 'dark': (0x14, 0x0c, 0x08), 'lips': (0x8a, 0x48, 0x38), 'teeth': (0xfb, 0xf8, 0xf2)}
out = np.zeros((H0, W0, 4), np.uint8)
def paint(m, c):
    out[m > 0, :3] = c[::-1]; out[m > 0, 3] = 255
paint(fg, PAL['base']); paint(mid & fg, PAL['mid']); paint(shad & fg, PAL['shad']); paint(lips, PAL['lips']); paint(teeth, PAL['teeth']); paint(dark, PAL['dark'])
a = cv2.GaussianBlur(out[..., 3], (3, 3), 0); out[..., 3] = a
x0, x1, y0, y1 = 180, 800, 16, CHIN + 4
cv2.imwrite(os.path.join(HERE, 'cj_face.png'), out[y0:y1, x0:x1])
json.dump({'w': x1 - x0, 'h': y1 - y0, 'cx': 490 - x0, 'chin': CHIN - y0}, open(os.path.join(HERE, 'cj_face.json'), 'w'))
print('ok')
