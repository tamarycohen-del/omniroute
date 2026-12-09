import mediapipe as mp, numpy as np, json, sys
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
S = sys.argv[1]
det = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=S + '/face_landmarker.task'), num_faces=1, output_facial_transformation_matrixes=True))
img = mp.Image.create_from_file(S + '/r3/ref.jpg'); r = det.detect(img); w, h = img.width, img.height
P = np.array([[p.x * w, p.y * h, p.z * w] for p in r.face_landmarks[0]]); c = P.mean(0)
M = np.array(r.facial_transformation_matrixes[0]); R = M[:3, :3]; R = R / np.cbrt(np.linalg.det(R))
def score(Q):  # symmetry: nose tip x relative to cheeks, eye heights
    return abs((Q[4,0]-Q[234,0]) - (Q[454,0]-Q[4,0])) + abs(Q[468,1]-Q[473,1])
best=None
F=np.diag([1,-1,-1])
for name, Rm in [('R', R), ('RT', R.T), ('FRF', F @ R @ F), ('FRTF', F @ R.T @ F)]:
    Q = (P - c) @ Rm
    s = score(Q); print(name, round(s,1))
    if best is None or s < best[0]: best = (s, name, Q)
Q = best[2]
if Q[33,0] > Q[263,0]: Q[:,0] *= -1
if Q[10,1] > Q[152,1]: Q[:,1] *= -1
fw = np.linalg.norm(Q[234,:2]-Q[454,:2]); eye=(Q[468,:2]+Q[473,:2])/2
N=(Q[:,:2]-eye)*(92/fw)+np.array([4,-8]); json.dump(N.round(2).tolist(), open(S+'/r3/lm_front.json','w')); print('best', best[1], 'nose', N[4].round(1), 'cheeks', N[234].round(1), N[454].round(1))
