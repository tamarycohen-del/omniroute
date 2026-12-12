"""KD sprites from the owner's Gemini sheets (assets/ref). Background removed with rembg isnet-general-use.
Writes: kd_body.png (suit body, head removed above the chin), head sprites cut at the chin
(s_neu/s_hap/s_sad/cry_g/j_neu/j_hap/j_sad) + sprites.json."""
import os, json, numpy as np, cv2
from rembg import remove, new_session
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); REF = os.path.join(HERE, '..', 'assets', 'ref')
ses = new_session('isnet-general-use')
def cut(sheet, box, trim=0, fill=True):
    cr = Image.open(os.path.join(REF, sheet)).convert('RGB').crop(box)
    m = np.array(remove(cr, session=ses, only_mask=True)); k = (m > 110).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(k)
    if n > 1: k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    if fill:  # fill enclosed holes (the model drops the light forehead on the crying face)
        ff = (1 - k).astype(np.uint8); cv2.floodFill(ff, np.zeros((k.shape[0] + 2, k.shape[1] + 2), np.uint8), (0, 0), 2); k = np.where(ff == 1, 1, k).astype(np.uint8)
    ys, xs = np.where(k > 0); a = np.array(cr); k = k[ys.min():ys.max() + 1 - trim, xs.min():xs.max() + 1]; a = a[ys.min():ys.max() + 1 - trim, xs.min():xs.max() + 1]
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
    Image.fromarray(np.dstack([a, alpha])).save(os.path.join(HERE, name + '.png')); meta['w'], meta['h'] = int(k.shape[1]), int(k.shape[0]); SP[name] = meta
SP = {}
FIX = {'s_hap': 173, 'j_hap': 172, 'cry_g': 372}  # smiles / open mouth break the goatee scan; checked by eye
a, k = cut('kd_suit_sheet.png', (120, 90, 480, 1080), 0, False); cx, c = chin(a, k, 0.14); kb = k.copy(); kb[:c - 2] = 0
save('kd_body', a, kb, {'cx': cx, 'chin': c, 'headH': c})
for sheet, pre in (('kd_suit_sheet.png', 's'), ('kd_jersey_sheet.png', 'j')):
    for nm, box in (('neu', (530, 100, 810, 375)), ('hap', (530, 450, 810, 720)), ('sad', (530, 795, 810, 1065))):
        a, k = cut(sheet, box, 6); cx, c = chin(a, k); c = FIX.get(f'{pre}_{nm}', c); k[c:] = 0; save(f'{pre}_{nm}', a[:c], k[:c], {'cx': cx, 'chin': c, 'headH': c})
a, k = cut('kd_cry_sheet.png', (60, 60, 660, 640), 6); cx, c = chin(a, k); c = FIX['cry_g']; k[c:] = 0; save('cry_g', a[:c], k[:c], {'cx': cx, 'chin': c, 'headH': c})
json.dump(SP, open(os.path.join(HERE, 'sprites.json'), 'w'), indent=1); print(json.dumps(SP))
