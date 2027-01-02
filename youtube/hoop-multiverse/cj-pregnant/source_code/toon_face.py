import cv2, numpy as np, sys
S = sys.argv[1]; HS = '/root/.claude/uploads/15d9757d-ec8c-501a-9cf6-046c47f37ef5/71534e00-image.jpg'; HK = '/root/.claude/uploads/15d9757d-ec8c-501a-9cf6-046c47f37ef5/143f55e5-image.jpg'
def quant(img, k):
    Z = img.reshape(-1, 3).astype(np.float32); crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0)
    _, lab, cen = cv2.kmeans(Z, k, None, crit, 3, cv2.KMEANS_PP_CENTERS); return cen.astype(np.uint8)[lab.flatten()].reshape(img.shape)
def edges(img, bs=9, c=4, w=1):
    g = cv2.medianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 7); e = cv2.adaptiveThreshold(g, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, bs, c)
    if w > 1: e = cv2.erode(e, np.ones((w, w), np.uint8))
    return e
def toon(img, k, bs, c, w, smooth=5):
    s = img.copy()
    for _ in range(smooth): s = cv2.bilateralFilter(s, 9, 60, 60)
    q = quant(s, k); e = edges(img, bs, c, w); return cv2.bitwise_and(q, q, mask=e)
def sat(img, f):
    h = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32); h[..., 1] = np.clip(h[..., 1] * f, 0, 255); return cv2.cvtColor(h.astype(np.uint8), cv2.COLOR_HSV2BGR)
hs = cv2.imread(HS); hs = cv2.resize(hs, (720, int(720 * hs.shape[0] / hs.shape[1])))
hk = cv2.imread(HK); hk = hk[250:760, 820:1220]; hk = cv2.resize(hk, (720, int(720 * hk.shape[0] / hk.shape[1])))
out = []
out.append(('1_flat_clean', sat(toon(hs, 9, 11, 5, 1, 6), 1.15)))
out.append(('2_comic_bold', sat(toon(hs, 6, 9, 3, 2, 8), 1.25)))
out.append(('3_hawks_photo', sat(toon(hk, 9, 11, 5, 1, 6), 1.2)))
# 4: posterized, no lines, purple channel background (replace near-white bg)
p = sat(quant(cv2.bilateralFilter(cv2.bilateralFilter(hs, 9, 70, 70), 9, 70, 70), 7), 1.2); w = cv2.inRange(hs, (205, 205, 205), (255, 255, 255)); ff = w.copy(); fm = np.zeros((w.shape[0] + 2, w.shape[1] + 2), np.uint8)
for sx, sy in [(2, 2), (w.shape[1] - 3, 2), (2, w.shape[0] // 2), (w.shape[1] - 3, w.shape[0] // 2)]:
    if ff[sy, sx] == 255: cv2.floodFill(ff, fm, (sx, sy), 128)
m = (ff == 128).astype(np.uint8) * 255; m = cv2.dilate(m, np.ones((3, 3), np.uint8))
bg = np.zeros_like(p); bg[:] = (90, 30, 60); grad = np.linspace(0, 1, p.shape[0])[:, None, None]; bg = (bg * (1 - grad) + np.array([140, 40, 90]) * grad).astype(np.uint8); p[m > 0] = bg[m > 0]
out.append(('4_vector_purple', p))
# 5: cel shade: 4 tones of luminance + skin tint, thick outline (cartoon look)
s = hs.copy()
for _ in range(8): s = cv2.bilateralFilter(s, 9, 75, 75)
q = sat(quant(s, 5), 1.3); e = edges(hs, 13, 6, 2); q = cv2.bitwise_and(q, q, mask=e); q[m > 0] = bg[m > 0]
out.append(('5_cel_purple', q))
for n, im in out: cv2.imwrite(f'{S}/cjv/{n}.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, 92])
print([n for n, _ in out])
