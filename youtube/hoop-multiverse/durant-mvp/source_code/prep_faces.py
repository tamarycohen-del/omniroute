"""KD sprites from the owner's Gemini sheets (assets/ref). Background removed with rembg isnet-general-use.
Writes head sprites cut at the chin (s_ suit / j_ jersey / k_ kid KD / w_ his mom Wanda: neu, hap, sad; cry_g) + sprites.json
(rig sprite format: w, h, cx, eye, chin, faceW) for our animated KD rig."""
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
FIXT = {'w_neu': 165, 'w_hap': 165, 'w_sad': 167}  # Wanda (no beard): chin y inside the 270-px tile, read off a grid
FIX = {'s_hap': 173, 'j_hap': 172, 'cry_g': 372, 'k_neu': 152, 'k_hap': 154, 'k_sad': 153}  # smiles, open mouth and the beardless kid break the goatee scan; read off a grid by eye
for sheet, pre in (('kd_suit_sheet.png', 's'), ('kd_jersey_sheet.png', 'j'), ('kd_kid_sheet.png', 'k'), ('wanda_sheet.png', 'w')):
    for nm, box in (('neu', (530, 100, 810, 375)), ('hap', (530, 450, 810, 720)), ('sad', (530, 795, 810, 1065))):
        a, k = cut(sheet, {'w_hap': (595, 450, 752, 720)}.get(f'{pre}_{nm}', box), 6); cx, c = chin(a, k); c = FIX.get(f'{pre}_{nm}', c); c = FIXT[f'{pre}_{nm}'] - cut.top if f'{pre}_{nm}' in FIXT else c
        cb = c + 34 if pre == 'w' else c + 22 if pre == 'k' else c   # Wanda / kid: keep the jaw and neck (Wanda: gold necklace too), so the chin is not sliced flat
        k[cb:] = 0
        if pre == 'w':  # the model keeps some purple / bokeh background next to her hair: drop bluish pixels, keep the largest blob
            ai = a.astype(int); k[(ai[:, :, 2] > ai[:, :, 0] + 8) | (ai[:, :, 0] - ai[:, :, 1] > 90) | ((ai.sum(2) < 110) & (ai[:, :, 2] >= ai[:, :, 0] - 2))] = 0; k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); k = fillholes(k); n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8); rw = a[int(c * 0.6)].astype(int); er = np.where((k[int(c * 0.6)] > 0) & (rw[:, 0] > rw[:, 2] + 30) & (rw[:, 0] > 80))[0]; m0, hw = (er.min() + er.max()) / 2, (er.max() - er.min()) / 2 * 1.04; k[:, :max(0, int(m0 - hw))] = 0; k[:, int(m0 + hw) + 1:] = 0; ys, xs = np.where(k[:c] > 0); a, k = a[:, xs.min():xs.max() + 1], k[:, xs.min():xs.max() + 1]; cx = int(np.mean(np.where(k[:max(8, c // 12)].any(0))[0]))
        if pre == 'k':  # kid: drop the red/purple bokeh next to his head (largest blob, columns clamped to the face span)
            ai = a.astype(int); k[(ai[:, :, 2] > ai[:, :, 0] + 8) | (ai[:, :, 0] - ai[:, :, 1] > 110) | ((ai[:, :, 0] > ai[:, :, 1] + 55) & (ai[:, :, 2] > ai[:, :, 1] + 4))] = 0; k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); k = fillholes(k); n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8); ys, xs = np.where(k[:c] > 0); a, k = a[:, xs.min():xs.max() + 1], k[:, xs.min():xs.max() + 1]; cx = int(np.mean(np.where(k[:max(8, c // 12)].any(0))[0]))
        save(f'{pre}_{nm}', a[:cb], k[:cb], {'cx': cx, 'chin': c, 'headH': c})
a, k = cut('kd_cry_sheet.png', (60, 60, 660, 640), 6); cx, c = chin(a, k); c = FIX['cry_g']; k[c:] = 0; save('cry_g', a[:c], k[:c], {'cx': cx, 'chin': c, 'headH': c})
json.dump(SP, open(os.path.join(HERE, 'sprites.json'), 'w'), indent=1); print(json.dumps(SP))
