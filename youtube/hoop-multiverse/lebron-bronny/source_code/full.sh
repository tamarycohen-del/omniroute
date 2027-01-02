# full render: bash full.sh <frames dir> <mix.wav> <out.mp4>   (1312 frames, 3 workers)
cd "$(dirname "$0")"; N=1311; mkdir -p $1; for k in 0 1 2; do node render.mjs $1 $k $N 3 & done; wait
ffmpeg -y -loglevel error -framerate 30 -i $1/f%04d.jpg -i $2 -vf "scale=1080:1920:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 16 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -shortest $3 && ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv $3
