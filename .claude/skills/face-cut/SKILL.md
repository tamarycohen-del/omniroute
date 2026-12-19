---
name: face-cut
description: Cut the owner's Gemini face sheets (3 moods) into smooth HD head sprites for the Multiverse Hoops animated rig. Use whenever the owner sends a new face sheet.
---
# Face cut (Multiverse Hoops)

Tool: `youtube/hoop-multiverse/tools/face_cut.py <sheet.png> <prefix> <source_code_dir> [boxes]`
(default boxes = the 3 heads of our sheets: neu / hap / sad). Writes `<prefix>_neu/hap/sad.png` + merges `sprites.json`.

AI steps (all free, local): EDSR x4 super-resolution -> rembg `isnet-general-use` matte (beat isnet-anime, BiRefNet-lite and
colour-key in a side-by-side: keeps white headbands, no holes in eyes/teeth) -> MediaPipe Face Landmarker jaw line (no hand-tuned
chin rows; beard kept; soft neck strip that fades into the rig neck, skin pixels only) -> edge re-colour from the solid inside
(no grey halo). `sprites.json` gets `"skin"` (measured on the cheeks): use it for the body's `skin` in the LOOK so face and body match.

Setup (once per container):
```bash
pip install mediapipe rembg && pip install --force-reinstall --no-deps "opencv-contrib-python-headless<5"   # OpenCV 5 breaks EDSR
apt-get install -y libegl1 libgles2
curl -L -o EDSR_x4.pb https://raw.githubusercontent.com/Saafke/EDSR_Tensorflow/master/models/EDSR_x4.pb
curl -L -o face_landmarker.task https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
export EDSR=$PWD/EDSR_x4.pb FACE_TASK=$PWD/face_landmarker.task
```
Check: render 2 frames old vs new side by side before using. Never change approved faces themselves; only the cut.
BiRefNet full/portrait models run out of memory here (8 GB): don't use them.
