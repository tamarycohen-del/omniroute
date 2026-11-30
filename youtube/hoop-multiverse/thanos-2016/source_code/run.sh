#!/bin/bash
# Thanos 2016: words -> build -> mix -> render (6 chunks) -> encode.  usage: run.sh <voice.wav> <lines.json>
set -e
S=${S:-/tmp/claude-0/-home-user-omniroute/15d9757d-ec8c-501a-9cf6-046c47f37ef5/scratchpad}
D=$(cd "$(dirname "$0")/.." && pwd); V=$(realpath ${1:-$D/assets/voice_free.wav}); N=$(basename ${V%.*})
cd $D/assets && HF_HOME=$S/hf HF_HUB_OFFLINE=1 python3 $D/../../you-experiment/kd-galactus/source_code/words.py $V > /dev/null
cd $D && python3 source_code/make_words.py assets/${N}_words.json source_code/words.json > /dev/null && cp assets/$N.lines.json source_code/lines.json
python3 source_code/build.py && python3 source_code/mix.py $V source_code/lines.json source_code/words.json assets/mix.wav | tail -1
TOT=$(python3 -c "import json;print(int((json.load(open('source_code/lines.json'))[-1]['e']+0.35)*30)+1)")
rm -rf $S/rsf && mkdir -p $S/rsf && cd $S/town && C=$(( (TOT+5)/6 ))
for k in 0 1 2 3 4 5; do a=$((k*C)); b=$((a+C-1)); [ $b -ge $TOT ] && b=$((TOT-1)); ROOT=$D/source_code node r2d.mjs thanos.html $S/rsf $a $b > $S/rsf_$k.log 2>&1 & done; wait
cd $D && ffmpeg -y -v error -framerate 30 -i $S/rsf/f%04d.jpg -i assets/mix.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart thanos_2016.mp4
echo done $TOT frames
