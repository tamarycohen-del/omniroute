"""AI head cut for the owner's Gemini face sheets (3 moods per sheet) -> HD head sprites for our animated rig.
Owner (Dec 16): the cut was not smooth -> made with AI tools, all free and local:
  1. OpenCV EDSR x4 super-resolution (no pixelation on the 1440x2560 canvas)   [$EDSR = EDSR_x4.pb]
  2. rembg isnet-general-use matte (won a side-by-side vs isnet-anime / BiRefNet-lite / colour-key: keeps headbands, no holes)
  3. MediaPipe Face Landmarker (478 face points) [$FACE_TASK = face_landmarker.task] -> the exact jaw line, eyes, face width.
     No more hand-tuned chin rows: the head is cut ALONG the jaw curve; a beard below the jaw is kept (dark, not skin);
     the neck is a soft-edged strip that fades out at the bottom, so it melts into the rig's drawn neck.
  4. Edge clean-up: half-transparent edge pixels are re-coloured from the inside (cv2.inpaint) -> no grey halo.
  5. The skin colour is measured on the neck and written to sprites.json ("skin") so the body can match the face.
usage: python face_cut.py <sheet.png> <prefix> <out_dir> [x0,y0,x1,y1 ...]   (default boxes = the 3 heads of our sheets)"""
import os, sys, json, numpy as np, cv2
from PIL import Image
from rembg import remove, new_session
import mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
X = 4
OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]
JAW = [234, 93, 132, 58, 172, 136, 150, 149, 176, 148, 152, 377, 400, 378, 379, 365, 397, 288, 361, 323, 454]
def main(sheet, pre, out, boxes):
    sr = cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel(os.environ.get('EDSR', 'EDSR_x4.pb')); sr.setModel('edsr', X)
    ses = new_session('isnet-general-use')
    lm = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=os.environ.get('FACE_TASK', 'face_landmarker.task')), num_faces=1))
    im = Image.open(sheet).convert('RGB'); SP = {}
    for nm, box in zip(os.environ.get('NAMES', 'neu,hap,sad').split(','), boxes):
        a = cv2.cvtColor(sr.upsample(cv2.cvtColor(np.array(im.crop(box)), cv2.COLOR_RGB2BGR)), cv2.COLOR_BGR2RGB); h, w = a.shape[:2]
        al = np.array(remove(Image.fromarray(a), session=ses, only_mask=True)).astype(np.float32) / 255
        # white sheets: eye whites / teeth can be matted out as "background" -> fill every hole inside the silhouette
        sil = (al > 0.5).astype(np.uint8); ff = sil.copy(); cv2.floodFill(ff, np.zeros((h + 2, w + 2), np.uint8), (0, 0), 1)
        al = np.maximum(al, (ff == 0).astype(np.float32))
        r = lm.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(a)))
        if not r.face_landmarks: sys.exit(f'no face found in {sheet} {nm}')
        P = np.array([[p.x * w, p.y * h] for p in r.face_landmarks[0]])
        faceW = np.linalg.norm(P[454] - P[234]); chin = P[152]; eye = (P[159][1] + P[386][1]) / 2; cx = P[1][0]
        # head = everything above the jaw curve (hair, ears, headband) + the face oval
        jaw = P[JAW]; xs = np.arange(w); jy = np.interp(xs, jaw[:, 0], jaw[:, 1], left=-1, right=-1)
        head = np.zeros((h, w), np.uint8); yy = np.arange(h)[:, None]
        head[(yy <= jy[None, :]) | (jy[None, :] < 0) & (yy < chin[1] - 0.15 * faceW)] = 1
        cv2.fillPoly(head, [P[OVAL].astype(np.int32)], 1)
        ov = np.zeros((h, w), np.uint8); cv2.fillPoly(ov, [P[OVAL].astype(np.int32)], 1); al = np.maximum(al, ov.astype(np.float32))  # face oval is never background
        # skin colour from the cheeks; beard = dark, non-skin matte pixels just below the jaw that touch the head
        ch = np.vstack([P[50], P[280]]).astype(int); skin = np.median(np.vstack([a[y - 8:y + 8, x - 8:x + 8].reshape(-1, 3) for x, y in ch]), 0)
        lab = cv2.cvtColor(a, cv2.COLOR_RGB2LAB).astype(np.float32); sl = cv2.cvtColor(np.uint8([[skin]]), cv2.COLOR_RGB2LAB)[0, 0].astype(np.float32)
        dark = (np.linalg.norm(lab - sl, axis=2) > 28) & (lab[:, :, 0] < sl[0] - 12) & (al > 0.5)
        below = (yy > jy[None, :]) & (yy < chin[1] + 0.45 * faceW)
        beard = (dark & below).astype(np.uint8); n, cc = cv2.connectedComponents(beard | head)
        keep = np.isin(cc, np.unique(cc[head > 0])) & (beard > 0)
        mask = ((head > 0) | keep).astype(np.float32)
        # neck: a soft strip under the chin, fading to transparent at the bottom (the rig's neck shows through)
        nw = 0.30 * faceW; n0 = chin[1] - 0.05 * faceW; n1 = chin[1] + 0.32 * faceW
        side = np.clip((nw - np.abs(xs[None, :] - cx)) / (0.06 * faceW), 0, 1)
        fade = np.clip((n1 - yy) / (n1 - n0), 0, 1) ** 1.3 * (yy > n0)
        skinish = np.clip((40 - np.linalg.norm(lab - sl, axis=2)) / 14, 0, 1)  # the neck strip keeps skin only (no jersey collar)
        if os.environ.get('SOLID_NECK'):
            # owner (Dec 18): no fading neck. Keep the sheet's real neck, fully opaque, from the jaw down to the
            # jersey collar (first row where the neck band stops being skin) and cut it there.
            nw = float(os.environ.get('NECK_W', 0.34)) * faceW; band = np.abs(xs - cx) < 0.22 * faceW; sk = skinish > 0.5; col = int(chin[1] + 0.1 * faceW)
            while col < h - 1 and sk[col, band].mean() > 0.85: col += 1
            side = np.clip((nw - np.abs(xs[None, :] - cx)) / (0.03 * faceW), 0, 1)
            mask = np.maximum(mask, side * skinish * ((yy > chin[1] - 0.3 * faceW) & (yy < col)))
        else:
            mask = np.maximum(mask, side * fade * skinish)
        A = np.clip(al * mask, 0, 1)
        # sheet-background colour (e.g. light blue) trapped between ear/hair and head: key it out, never inside the face oval
        bgl = cv2.cvtColor(np.uint8([[a[3, 3]]]), cv2.COLOR_RGB2LAB)[0, 0].astype(np.float32)
        bgk = (np.linalg.norm(lab - bgl, axis=2) < 26) & (ov == 0); A[bgk] = 0
        A = cv2.GaussianBlur(A, (3, 3), 0) * (A > 0) if bgk.any() else A
        A[A < 0.04] = 0
        # edge colour clean-up (no grey halo): refill half-transparent pixels from the solid inside
        inner = (A > 0.95).astype(np.uint8); edge = ((A > 0) & (A <= 0.95)).astype(np.uint8)
        a2 = cv2.inpaint(a, (1 - inner).astype(np.uint8), 7, cv2.INPAINT_TELEA) if edge.any() else a  # only solid-inside colours spread out
        ys, xs2 = np.where(A > 0); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs2.min(), xs2.max() + 1
        Image.fromarray(np.dstack([a2[y0:y1, x0:x1], (A[y0:y1, x0:x1] * 255).astype(np.uint8)])).save(os.path.join(out, f'{pre}_{nm}.png'))
        SP[f'{pre}_{nm}'] = {'cx': int(cx - x0), 'chin': int(chin[1] - y0), 'headH': int(chin[1] - y0), 'w': int(x1 - x0), 'h': int(y1 - y0), 'eye': int(eye - y0), 'faceW': int(faceW * 1.065), 'skin': '#%02x%02x%02x' % tuple(int(v) for v in skin)}
        print(pre, nm, SP[f'{pre}_{nm}'], flush=True)
    p = os.path.join(out, 'sprites.json'); old = json.load(open(p)) if os.path.exists(p) else {}; old.update(SP); json.dump(old, open(p, 'w'), indent=1)
if __name__ == '__main__':
    b = [tuple(map(int, s.split(','))) for s in sys.argv[4:]] or [(600, 90, 830, 380), (600, 430, 830, 720), (600, 770, 830, 1060)]
    main(sys.argv[1], sys.argv[2], sys.argv[3], b)
