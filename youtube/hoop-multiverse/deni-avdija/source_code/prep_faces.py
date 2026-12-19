"""HD head sprites for the Deni Avdija video from the owner's Gemini sheets (assets/ref/*_sheet.png, 864x1152).
Lin's faces looked pixelated: the face crops were ~100 px wide and the rig stretched them. Here each crop is first
upscaled x4 with OpenCV EDSR super-resolution (free model EDSR_x4.pb, path in $EDSR), then cut the Lin way:
rembg isnet-general-use matte, cut at the chin read by eye on a grid (beards/goatees must not be cut flat),
neck-wide strip below the chin, faceW = ear width * 0.85. Writes <pre>_neu/hap/sad.png + sprites.json."""
import os, json, numpy as np, cv2
from rembg import remove, new_session
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); REF = os.path.join(HERE, '..', 'assets', 'ref'); X = 4
sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel(os.environ.get('EDSR', 'EDSR_x4.pb')); sr.setModel('edsr', X)
ses = new_session('isnet-general-use')
def fillholes(k):
    ff = np.pad((1 - k).astype(np.uint8), 1, constant_values=1); cv2.floodFill(ff, np.zeros((ff.shape[0] + 2, ff.shape[1] + 2), np.uint8), (0, 0), 2)
    return np.where(ff[1:-1, 1:-1] == 1, 1, k).astype(np.uint8)
BOX = {'neu': (600, 90, 830, 380), 'hap': (600, 430, 830, 720), 'sad': (600, 770, 830, 1060)}
# (sheet, prefix, chin row per mood inside the crop box at sheet scale)
SHEETS = [('deni_wiz_sheet.png', 'dw', {'neu': 145, 'hap': 145, 'sad': 145}),   # Deni rookie, Wizards #9 (stubble bottom)
          ('deni_por_sheet.png', 'dp', {'neu': 148, 'hap': 149, 'sad': 148}),   # Deni now, Blazers #8 (goatee bottom)
          ('lebron_sheet.png', 'lb', {'neu': 158, 'hap': 158, 'sad': 158})]     # LeBron, Lakers #23 (full beard bottom)
K3 = np.ones((3 * X // 2 + 1, 3 * X // 2 + 1), np.uint8)
SP = {}
for sheet, pre, CHIN in SHEETS:
  for nm, box in BOX.items():
    small = cv2.cvtColor(np.array(Image.open(os.path.join(REF, sheet)).convert('RGB').crop(box)), cv2.COLOR_RGB2BGR)
    a = cv2.cvtColor(sr.upsample(small), cv2.COLOR_BGR2RGB); cr = Image.fromarray(a)
    k = (np.array(remove(cr, session=ses, only_mask=True)) > 110).astype(np.uint8)
    ai = a.astype(int); gb = (np.abs(ai[:, :, 0] - ai[:, :, 2]) < 14) & (ai[:, :, 0] > 200)  # grey background left at the edges
    if pre == 'lb': gb[:int(CHIN[nm] * X * 0.55)] = False  # keep LeBron's white headband (it is as light as the background)
    k[gb] = 0
    c = CHIN[nm] * X; k[c + 12 * X:] = 0
    k = cv2.morphologyEx(k, cv2.MORPH_OPEN, K3); k = fillholes(k)
    n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    ear = np.where(k[int(c * 0.6)] > 0)[0]; m0, ew = (ear.min() + ear.max()) / 2, ear.max() - ear.min()
    nw = ew * 0.24; k[c:, :max(0, int(m0 - nw))] = 0; k[c:, int(m0 + nw) + 1:] = 0   # below the chin keep only a neck-wide strip
    ys, xs = np.where(k > 0); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    a, k = a[y0:y1, x0:x1], k[y0:y1, x0:x1]; ch = c - y0
    k = cv2.erode(k, K3)  # drop the light-grey halo
    alpha = cv2.GaussianBlur(k.astype(np.float32) * 255, (5, 5), 0).astype(np.uint8)
    Image.fromarray(np.dstack([a, alpha])).save(os.path.join(HERE, f'{pre}_{nm}.png'))
    SP[f'{pre}_{nm}'] = {'cx': int(m0 - x0), 'chin': int(ch), 'headH': int(ch), 'w': int(k.shape[1]), 'h': int(k.shape[0]), 'eye': int(ch * 0.5), 'faceW': int(ew * 0.85)}
    print(pre, nm, SP[f'{pre}_{nm}'], flush=True)
json.dump(SP, open(os.path.join(HERE, 'sprites.json'), 'w'), indent=1)
