#!/bin/bash
# Shaq Jupiter 2011: build -> mix (free sfx + music, no voice) -> render (6 chunks) -> encode.
set -e
S=${S:-/tmp/claude-0/-home-user-omniroute/15d9757d-ec8c-501a-9cf6-046c47f37ef5/scratchpad}
D=$(cd "$(dirname "$0")/.." && pwd)
cd $D && python3 source_code/build.py && python3 source_code/mix.py source_code/lines.json source_code/words.json assets/mix.wav | tail -1
TOT=$(python3 -c "import json;print(int((json.load(open('source_code/lines.json'))[-1]['e']+0.25)*30)+1)")
mkdir -p $S/rsq && cd $S/town && C=$(( (TOT+5)/6 ))
for k in 0 1 2 3 4 5; do a=$((k*C)); b=$((a+C-1)); [ $b -ge $TOT ] && b=$((TOT-1)); ROOT=$D/source_code node r2d.mjs shaq.html $S/rsq $a $b > $S/rsq_$k.log 2>&1 & done; wait
cd $D && ffmpeg -y -v error -framerate 30 -i $S/rsq/f%04d.jpg -i assets/mix.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart shaq_jupiter.mp4
echo done $TOT frames
