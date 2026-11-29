import cv2, numpy as np
P = '/root/.claude/uploads/15d9757d-ec8c-501a-9cf6-046c47f37ef5/c92fc488-image.jpg'
im = cv2.imread(P); im = cv2.resize(im, (720, int(720 * im.shape[0] / im.shape[1])), interpolation=cv2.INTER_CUBIC)
def quant(img, k):
    Z = img.reshape(-1, 3).astype(np.float32); _, lab, cen = cv2.kmeans(Z, k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 3, cv2.KMEANS_PP_CENTERS)
    return cen.astype(np.uint8)[lab.flatten()].reshape(img.shape)
def edges(img, bs, c, w):
    gimg = cv2.medianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 7); e = cv2.adaptiveThreshold(gimg, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, bs, c)
    return cv2.erode(e, np.ones((w, w), np.uint8)) if w > 1 else e
def sat(img, f):
    h = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32); h[..., 1] = np.clip(h[..., 1] * f, 0, 255); return cv2.cvtColor(h.astype(np.uint8), cv2.COLOR_HSV2BGR)
def sm(img, n):
    for _ in range(n): img = cv2.bilateralFilter(img, 9, 70, 70)
    return img
a = sat(quant(sm(im, 6), 9), 1.15); a = cv2.bitwise_and(a, a, mask=edges(im, 13, 5, 1))
b = sat(quant(sm(im, 8), 6), 1.25); b = cv2.bitwise_and(b, b, mask=edges(im, 11, 3, 2))
c = sat(quant(sm(im, 10), 7), 1.2)
for n, x in (('1', a), ('2', b), ('3', c)): cv2.imwrite(n + '.jpg', x)
