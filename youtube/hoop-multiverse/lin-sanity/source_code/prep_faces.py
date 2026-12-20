"""Jeremy Lin head sprites from the owner's clean Gemini sheet (assets/ref/lin_knicks_sheet_clean.png, plain grey background).
The first sheet (bokeh / court background) cut badly and the head drew too big. Background removed with rembg isnet-general-use,
cut at the chin + a short neck strip. faceW = ear-to-ear width * 0.85 (same ratio as the Curry/Durant sprites, so the rig sizes the head right).
Writes l_neu / l_hap / l_sad .png + sprites.json (rig sprite format: w, h, cx, eye, chin, faceW)."""
import os, json, numpy as np, cv2
from rembg import remove, new_session
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); REF = os.path.join(HERE, '..', 'assets', 'ref')
ses = new_session('isnet-general-use')
def fillholes(k):
    ff = np.pad((1 - k).astype(np.uint8), 1, constant_values=1); cv2.floodFill(ff, np.zeros((ff.shape[0] + 2, ff.shape[1] + 2), np.uint8), (0, 0), 2)
    return np.where(ff[1:-1, 1:-1] == 1, 1, k).astype(np.uint8)
BOX = {'neu': (600, 90, 830, 380), 'hap': (600, 430, 830, 720), 'sad': (600, 770, 830, 1060)}
# (sheet, sprite prefix, jaw bottom per mood inside the crop box read off a grid by eye, extra rows kept full width under the jaw for a bob haircut)
SHEETS = [('lin_knicks_sheet_clean.png', 'l', {'neu': 145, 'hap': 145, 'sad': 147}, 0),
        ('josh_sheet.png', 'jo', {'neu': 138, 'hap': 139, 'sad': 140}, 0),       # brother Josh
        ('shirley_sheet.png', 'sh', {'neu': 138, 'hap': 139, 'sad': 139}, 14),   # mom Shirley (bob haircut below the jaw)
        ('dantoni_sheet.png', 'da', {'neu': 144, 'hap': 143, 'sad': 145}, 0),    # coach Mike D'Antoni
        ('kobe_sheet.png', 'kb', {'neu': 152, 'hap': 153, 'sad': 150}, 0),       # Kobe Bryant (goatee bottom)
        ('calderon_sheet.png', 'jc', {'neu': 145, 'hap': 146, 'sad': 147}, 0)]   # Jose Calderon (Toronto, beard bottom)
SP = {}
for sheet, pre, CHIN, keep in SHEETS:
  for nm, box in BOX.items():
    cr = Image.open(os.path.join(REF, sheet)).convert('RGB').crop(box); a = np.array(cr)
    k = (np.array(remove(cr, session=ses, only_mask=True)) > 110).astype(np.uint8)
    ai = a.astype(int); k[(np.abs(ai[:, :, 0] - ai[:, :, 2]) < 14) & (ai[:, :, 0] > 200)] = 0  # grey background left at the edges
    c = CHIN[nm]; k[c + 12 + keep:] = 0
    k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); k = fillholes(k)
    n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    ear = np.where(k[int(c * 0.6)] > 0)[0]; m0, ew = (ear.min() + ear.max()) / 2, ear.max() - ear.min()
    nw = ew * 0.24; k[c + keep:, :max(0, int(m0 - nw))] = 0; k[c + keep:, int(m0 + nw) + 1:] = 0   # below the chin keep only a neck-wide strip
    ys, xs = np.where(k > 0); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    a, k = a[y0:y1, x0:x1], k[y0:y1, x0:x1]; ch = c - y0
    if pre in ('kb', 'jc'): k = cv2.erode(k, np.ones((3, 3), np.uint8))  # drop the light-grey halo around Kobe / Calderon
    alpha = cv2.GaussianBlur(k.astype(np.float32) * 255, (3, 3), 0).astype(np.uint8)
    Image.fromarray(np.dstack([a, alpha])).save(os.path.join(HERE, f'{pre}_{nm}.png'))
    cx = int(m0 - x0)
    SP[f'{pre}_{nm}'] = {'cx': cx, 'chin': int(ch), 'headH': int(ch), 'w': int(k.shape[1]), 'h': int(k.shape[0]), 'eye': int(ch * 0.5), 'faceW': int(ew * 0.85)}
json.dump(SP, open(os.path.join(HERE, 'sprites.json'), 'w'), indent=1); print(json.dumps(SP))
