"""HD head sprites. Tatum (jt) and Derrick White (dw) come from tatum-teacher (already cut, ~210 px): upscaled x4 with
OpenCV EDSR ($EDSR = EDSR_x4.pb) so they are not pixelated on the 1440x2560 canvas. Jaylen Brown's own sheet (owner, Gemini)
is still to come; until then the rig draws a plain cartoon head for him. Writes <pre>_neu/hap/sad.png + sprites.json."""
import os, json, numpy as np, cv2
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); TT = os.path.join(HERE, '..', '..', 'tatum-teacher', 'source_code'); X = 4
sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel(os.environ.get('EDSR', 'EDSR_x4.pb')); sr.setModel('edsr', X)
SRC = {'jt': {'neu': 'jt_face', 'hap': 'jt_happy', 'sad': 'jt_sad'}, 'dw': {'neu': 'dw_face', 'hap': 'dw_happy', 'sad': 'dw_sad'}}
SP = {}
for pre, ms in SRC.items():
  for nm, f in ms.items():
    im = np.array(Image.open(os.path.join(TT, f + '.png')).convert('RGBA')); m = json.load(open(os.path.join(TT, f + '.json')))
    rgb = cv2.cvtColor(sr.upsample(cv2.cvtColor(im[:, :, :3], cv2.COLOR_RGB2BGR)), cv2.COLOR_BGR2RGB)
    al = cv2.resize(im[:, :, 3], (rgb.shape[1], rgb.shape[0]), interpolation=cv2.INTER_CUBIC)
    Image.fromarray(np.dstack([rgb, al])).save(os.path.join(HERE, f'{pre}_{nm}.png'))
    SP[f'{pre}_{nm}'] = {k: int(v * X) for k, v in m.items()}
    print(pre, nm, SP[f'{pre}_{nm}'], flush=True)
json.dump(SP, open(os.path.join(HERE, 'sprites.json'), 'w'), indent=1)
