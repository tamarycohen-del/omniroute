"""Curry sprites from the owner's Gemini sheets (assets/ref). Background removed with rembg isnet-general-use.
Writes head sprites cut at the chin (g_ Warriors Curry / k_ teen Curry: neu, hap, sad) + sprites.json
(rig sprite format: w, h, cx, eye, chin, faceW) for the animated rig."""
import os, json, numpy as np, cv2
from rembg import remove, new_session
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); REF = os.path.join(HERE, '..', 'assets', 'ref')
ses = new_session('isnet-general-use')
def fillholes(k):
    """Fill enclosed holes; pads first so the outside flood always starts on background."""
    ff = np.pad((1 - k).astype(np.uint8), 1, constant_values=1); cv2.floodFill(ff, np.zeros((ff.shape[0] + 2, ff.shape[1] + 2), np.uint8), (0, 0), 2)
    return np.where(ff[1:-1, 1:-1] == 1, 1, k).astype(np.uint8)
def cut(sheet, box, trim=0, fill=True):
    cr = Image.open(os.path.join(REF, sheet)).convert('RGB').crop(box)
    m = np.array(remove(cr, session=ses, only_mask=True)); k = (m > 110).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(k)
    if n > 1: k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    if fill:  # fill enclosed holes (the model drops the light forehead on the crying face)
        k = fillholes(k)
    ys, xs = np.where(k > 0); a = np.array(cr); k = k[ys.min():ys.max() + 1 - trim, xs.min():xs.max() + 1]; a = a[ys.min():ys.max() + 1 - trim, xs.min():xs.max() + 1]
    cut.top = int(ys.min())
    return a, k
def chin(a, k, start=0.45):
    """Bottom of the goatee on the face's centre column (first dark run followed by 16+ non-dark rows)."""
    h, w = k.shape; top = np.where(k.any(1))[0][0]; rows = k[top:top + max(8, h // 20)]
    cx = int(np.mean(np.where(rows.any(0))[0])); lum = a[:, cx - 6:cx + 7].astype(int).mean((1, 2))
    y = int(h * start)
    while y < h and lum[y] >= 75: y += 1
    last = y
    while y < h and y - last < 16:
        if lum[y] < 75: last = y
        y += 1
    return cx, last + 2
def save(name, a, k, meta):
    alpha = cv2.GaussianBlur(k.astype(np.float32) * 255, (3, 3), 0).astype(np.uint8)
    Image.fromarray(np.dstack([a, alpha])).save(os.path.join(HERE, name + '.png')); meta['w'], meta['h'] = int(k.shape[1]), int(k.shape[0]); meta['eye'] = int(meta['chin'] * 0.47); row = np.where(k[meta['eye']] > 0)[0]; meta['faceW'] = int((row.max() - row.min()) * 0.86); SP[name] = meta
SP = {}
FIXA = {'g_hap': 172, 'g_sad': 184, 'k_neu': 143, 'k_hap': 147, 'k_sad': 157}  # chin y inside the crop box, read off a grid by eye (smile / sad mouth / beardless teen break the goatee scan)
for sheet, pre in (('curry_gsw_sheet.png', 'g'), ('curry_kid_sheet.png', 'k')):
    for nm, box in (('neu', (520, 80, 820, 375)), ('hap', (520, 425, 820, 720)), ('sad', (520, 768, 820, 1065))):
        a, k = cut(sheet, box, 6); cx, c = chin(a, k); c = FIXA[f'{pre}_{nm}'] - cut.top if f'{pre}_{nm}' in FIXA else c
        cb = c + 22 if pre == 'k' else c   # beardless teen: keep the jaw and a bit of neck
        k[cb:] = 0
        ai = a.astype(int); k[(ai[:, :, 2] > ai[:, :, 0] + 8) | (ai[:, :, 0] - ai[:, :, 1] > 110) | ((ai[:, :, 0] > ai[:, :, 1] + 55) & (ai[:, :, 2] > ai[:, :, 1] + 4))] = 0  # purple / red bokeh
        k[(ai[:, :, 2] > ai[:, :, 1] + 15)] = 0  # light lavender bokeh
        if nm == 'sad': k[(ai[:, :, 1] - ai[:, :, 2] > (54 if pre == 'k' else 58)) & (ai[:, :, 0] > 220)] = 0  # orange court behind the sad teen (skin has g-b ~48)
        k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); k = fillholes(k); n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
        er = np.where(k[int(c * 0.5)] > 0)[0]; m0, hw = (er.min() + er.max()) / 2, (er.max() - er.min()) / 2 * 1.06; r0 = int(c * 0.5); k[r0:, :max(0, int(m0 - hw))] = 0; k[r0:, int(m0 + hw) + 1:] = 0  # clamp only below the eyes (hair keeps its round shape) to the ear-to-ear span: drops bokeh / court touching the jaw
        if f'{pre}_{nm}' == 'k_sad': lo = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)); k[int(c * 0.5):] = lo[int(c * 0.5):]  # thin court strips next to the jaw
        if f'{pre}_{nm}' == 'k_sad': k = cv2.erode(k, np.ones((5, 5), np.uint8))  # orange court halo around the sad teen
        if pre == 'k': nw = (er.max() - er.min()) * 0.27; k[c:, :max(0, int(m0 - nw))] = 0; k[c:, int(m0 + nw) + 1:] = 0  # teen: below the chin keep only a neck-wide strip
        ys, xs = np.where(k[:c] > 0); a, k = a[:, xs.min():xs.max() + 1], k[:, xs.min():xs.max() + 1]; cx = int(np.mean(np.where(k[:max(8, c // 12)].any(0))[0]))
        save(f'{pre}_{nm}', a[:cb], k[:cb], {'cx': cx, 'chin': c, 'headH': c})
for n, f in (('c18_neu', 'curry_face.json'), ('c18_hap', 'curry_face_smile.json')): SP[n] = json.load(open(os.path.join(HERE, '..', '..', 'curry-cantmiss', 'source_code', f)))  # the 2018 faces (copied PNGs)
json.dump(SP, open(os.path.join(HERE, 'sprites.json'), 'w'), indent=1); print(json.dumps(SP))
