"""Word timings for the ElevenLabs take with faster-whisper -> assets/el/v0_words.json ([word, start, end])."""
# fix-ups: whisper splits "D .C." and "All -Star"; tokens starting with . or - are merged into the previous word (done once on v0_words.json)
import json, os, sys, subprocess
import numpy as np
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); EL = os.path.join(HERE, '..', 'assets', 'el')
m = WhisperModel('small.en', device='cpu', compute_type='int8')
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(EL, 'v0.mp3'), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
segs, _ = m.transcribe(pcm, word_timestamps=True, language='en')
W = [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for s in segs for w in s.words]
json.dump(W, open(os.path.join(EL, 'v0_words.json'), 'w')); print(len(W)); print(' '.join(w for w, _, _ in W))
