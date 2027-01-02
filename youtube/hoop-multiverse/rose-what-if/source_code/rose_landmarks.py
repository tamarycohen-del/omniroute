import mediapipe as mp, numpy as np, cv2, json, sys
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
S = sys.argv[1]
opts = vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=S + '/face_landmarker.task'), num_faces=1)
det = vision.FaceLandmarker.create_from_options(opts)
img = mp.Image.create_from_file(S + '/r3/ref.jpg'); r = det.detect(img)
h, w = img.height, img.width
pts = [[p.x * w, p.y * h] for p in r.face_landmarks[0]]
json.dump(pts, open(S + '/r3/lm.json', 'w')); print(len(pts))
im = cv2.imread(S + '/r3/ref.jpg')
for i, (x, y) in enumerate(pts): cv2.circle(im, (int(x), int(y)), 1, (0, 255, 0), -1)
cv2.imwrite(S + '/r3/lm.jpg', im)
