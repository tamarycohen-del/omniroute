# full render: bash full.sh <work dir> <mix.wav> <out.mp4>   (1392 frames, 4 workers, straight to video)
cd "$(dirname "$0")"; N=1391; Q=348; : > $1/l.txt; for k in 0 1 2 3; do a=$((k*Q)); b=$((a+Q-1)); [ $b -gt $N ] && b=$N; echo "file '$1/p$k.mp4'" >> $1/l.txt; node render.mjs $1/p$k.mp4 $a $b & done; wait
ffmpeg -y -loglevel error -f concat -safe 0 -i $1/l.txt -i $2 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart $3 && ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv $3
