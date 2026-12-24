"""Victor in white (owner, Dec 24): green while he is still conquering, white once he rules Battleworld (as in the Secret Wars comics), green again in flashbacks.
Recolours only the green cloth of his approved heads: soft mask on "greener than red", so skin, hair and the gold trim stay untouched. Writes wbx_*.png + sprites.json."""
import json, os, cv2, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(H, '..', '..', 'wemby-doom', 'source_code'); M = json.load(open(D + '/sprites.json')); J = json.load(open(H + '/sprites.json'))
for a, b in (('wb_neu', 'wbx_neu'), ('wb_hap', 'wbx_hap'), ('wb_sad', 'wbx_sad'), ('wbs_neu', 'wbx_stare')):
    im = cv2.imread(f'{D}/{a}.png', -1).astype(np.float32); c = im[..., :3]; s = cv2.bilateralFilter(c, 7, 18, 4); B, G, R = s[..., 0], s[..., 1], s[..., 2]
    m = np.clip(((G - R) / (np.maximum(G, 12)) - .06) / .22, 0, 1); m = m * m * (3 - 2 * m)
    lum = .11 * B + .59 * G + .3 * R; v = np.clip(112 + lum * 2.15, 0, 246); w = np.dstack([v * 1.0, v * .992, v * .978])
    t = np.clip(1.6 - np.abs(G - R) / 12, 0, 1) * np.clip((np.minimum(G, R) - B - 12) / 18, 0, 1) * (1 - m); t[int(M[a]['chin']):] *= .0; gd = np.clip(lum / 120, .55, 1.25)[..., None] * np.float32([70, 168, 214]); c = c * (1 - t[..., None]) + gd * t[..., None]   # olive trim -> gold
    out = c * (1 - m[..., None]) + w * m[..., None]; cv2.imwrite(f'{H}/{b}.png', np.dstack([np.clip(out, 0, 255), im[..., 3]]).astype(np.uint8)); J[b] = M[a]
json.dump(J, open(H + '/sprites.json', 'w'), indent=1)
