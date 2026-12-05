import cv2, numpy as np, vtracer, sys
S = sys.argv[1]
src = cv2.imread(S + '/r3/ref.jpg'); H, W = src.shape[:2]
poly = np.array([(80,240),(85,230),(100,230),(112,240),(110,230),(112,180),(118,130),(130,95),(160,60),(200,32),(250,20),(300,22),(350,40),(390,70),(415,110),(425,160),(428,200),(430,230),(432,280),(430,320),(425,350),(418,380),(410,410),(400,440),(385,470),(370,490),(345,505),(320,512),(290,512),(265,505),(245,495),(225,475),(205,450),(185,420),(165,390),(145,370),(130,350),(115,345),(100,320),(90,290),(82,260)], np.int32)
mask = np.zeros((H, W), np.uint8); cv2.fillPoly(mask, [poly], 255); mask = cv2.GaussianBlur(mask, (0, 0), 1.5); mask = (mask > 127).astype(np.uint8)
s = src.copy()
for _ in range(12): s = cv2.bilateralFilter(s, 9, 60, 60)
s = cv2.GaussianBlur(s, (0, 0), 1.2)
L = cv2.cvtColor(s, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32)
# ---- B: tonal shapes in the rig palette (hand-picked flat tones) ----
lv = np.digitize(L, [70, 115, 150, 182])          # 0 dark .. 4 highlight
PAL = {0: (0x18, 0x0f, 0x0a), 1: (0x6e, 0x45, 0x2e), 2: (0x95, 0x62, 0x44), 3: (0xb4, 0x7d, 0x57), 4: (0xcf, 0x9c, 0x74)}
outB = np.zeros((H, W, 4), np.uint8)
for k in range(5):
    m = ((lv == k) & (mask > 0)).astype(np.float32)
    m = (cv2.GaussianBlur(m, (0, 0), 2.6 if k else 1.6) > 0.5)
    outB[m, :3] = PAL[k][::-1]; outB[m, 3] = 255
# fill holes left by smoothing with the base tone, then re-paint in order (light first so darks stay on top)
outB2 = np.zeros_like(outB); outB2[mask > 0, :3] = PAL[2][::-1]; outB2[mask > 0, 3] = 255
for k in (3, 4, 1, 0):
    m = ((lv == k) & (mask > 0)).astype(np.float32); m = cv2.GaussianBlur(m, (0, 0), 2.6 if k else 1.4) > 0.5
    # drop specks
    n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > (25 if k == 0 else 120): keep |= (lab == i)
    outB2[keep, :3] = PAL[k][::-1]
cv2.imwrite(S + '/r3/B.png', outB2)
# ---- A: vtracer on a posterized crop ----
Z = s[mask > 0].reshape(-1, 3).astype(np.float32); _, lab, cen = cv2.kmeans(Z, 6, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 1.0), 4, cv2.KMEANS_PP_CENTERS)
post = np.full_like(s, (140, 40, 110)); post[mask > 0] = cen.astype(np.uint8)[lab.flatten()]
post = cv2.medianBlur(post, 7); cv2.imwrite(S + '/r3/post.png', post)
vtracer.convert_image_to_svg_py(S + '/r3/post.png', S + '/r3/A.svg', colormode='color', hierarchical='stacked', mode='spline', filter_speckle=12, color_precision=6, layer_difference=24, corner_threshold=60, length_threshold=6.0, splice_threshold=45, path_precision=2)
print('ok')
