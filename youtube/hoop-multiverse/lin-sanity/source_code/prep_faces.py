"""Jeremy Lin head sprites from the owner's Gemini sheet (assets/ref/lin_knicks_sheet.png).
Background removed with rembg isnet-general-use, cut at the chin (+ a short neck strip).
Writes l_neu / l_hap / l_sad .png + sprites.json (rig sprite format: w, h, cx, eye, chin, faceW)."""
import os, json, sys, numpy as np, cv2
from rembg import remove, new_session
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); REF = os.path.join(HERE, '..', 'assets', 'ref')
ses = new_session('isnet-general-use')
def fillholes(k):
    ff = np.pad((1 - k).astype(np.uint8), 1, constant_values=1); cv2.floodFill(ff, np.zeros((ff.shape[0] + 2, ff.shape[1] + 2), np.uint8), (0, 0), 2)
    return np.where(ff[1:-1, 1:-1] == 1, 1, k).astype(np.uint8)
BOX = {'neu': (600, 90, 830, 380), 'hap': (600, 430, 830, 720), 'sad': (600, 770, 830, 1060)}
CHIN = {'neu': 150, 'hap': 150, 'sad': 151}   # chin row inside the crop box, read off a grid by eye
SP = {}
for nm, box in BOX.items():
    cr = Image.open(os.path.join(REF, 'lin_knicks_sheet.png')).convert('RGB').crop(box); a = np.array(cr)
    k = (np.array(remove(cr, session=ses, only_mask=True)) > 110).astype(np.uint8)
    ai = a.astype(int)
    k[(ai[:, :, 2] > ai[:, :, 0] + 8)] = 0                       # purple / lavender bokeh + jersey blue trim
    k[(ai[:, :, 0] - ai[:, :, 1] > 75)] = 0                      # red bokeh (skin r-g ~45)
    k[(ai[:, :, 1] - ai[:, :, 2] > 58) & (ai[:, :, 0] > 180)] = 0  # orange court behind the sad face (skin g-b ~42)
    k[(np.abs(ai[:, :, 0] - ai[:, :, 2]) < 22) & (np.abs(ai[:, :, 0] - ai[:, :, 1]) < 22) & (ai[:, :, 0] > 110)] = 0  # grey bokeh (teeth come back via fillholes)
    c = CHIN[nm]; k[c + 14:] = 0                                 # chin + a short neck strip
    k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); k = fillholes(k)
    n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    er = np.where(k[int(c * 0.62)] > 0)[0]; m0, hw = (er.min() + er.max()) / 2, (er.max() - er.min()) / 2 * 0.97
    k[int(c * 0.62):, :max(0, int(m0 - hw))] = 0; k[int(c * 0.62):, int(m0 + hw) + 1:] = 0
    nw = (er.max() - er.min()) * 0.26; k[c:, :max(0, int(m0 - nw))] = 0; k[c:, int(m0 + nw) + 1:] = 0
    r0 = int(c * 0.74); lo = k[r0:c + 14].copy(); cs, _ = cv2.findContours(lo, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    hull = np.zeros_like(lo); cv2.fillPoly(hull, [cv2.convexHull(np.vstack(cs))], 1); k[r0:c + 14] = hull if nm == 'sad' else k[r0:c + 14]  # smooth sad jaw: fills dents left by the colour rules
    ys, xs = np.where(k > 0); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    a, k = a[y0:y1, x0:x1], k[y0:y1, x0:x1]; ch = c - y0
    alpha = cv2.GaussianBlur(k.astype(np.float32) * 255, (3, 3), 0).astype(np.uint8)
    Image.fromarray(np.dstack([a, alpha])).save(os.path.join(HERE, f'l_{nm}.png'))
    cx = int(np.mean(np.where(k[:max(8, ch // 12)].any(0))[0])); eye = int(ch * 0.5); row = np.where(k[eye] > 0)[0]
    SP[f'l_{nm}'] = {'cx': cx, 'chin': int(ch), 'headH': int(ch), 'w': int(k.shape[1]), 'h': int(k.shape[0]), 'eye': eye, 'faceW': int((row.max() - row.min()) * 0.86)}
json.dump(SP, open(os.path.join(HERE, 'sprites.json'), 'w'), indent=1); print(json.dumps(SP))
