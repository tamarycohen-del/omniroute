#!/bin/sh
# YouTube voice: Drew v1 lines 1-3 + Drew yt_v1 (lines 4-5) + Drew v1 lines 6-7 + Drew yt_v1 (line 8). Output in the scratchpad.
S=/tmp/claude-0/s/799467672445/scratchpad/about; cd "$(dirname "$0")/../assets/el"
ffmpeg -v error -y -i drew_v1.mp3 -i drew_yt_v1.mp3 -filter_complex "[0]aformat=sample_rates=48000:channel_layouts=mono,asplit=2[o1][o2];[1]aformat=sample_rates=48000:channel_layouts=mono,asplit=2[n1][n2];[o1]atrim=0:10.45,asetpts=N/SR/TB,afade=t=out:st=10.40:d=0.05[a];[n1]atrim=0:5.85,asetpts=N/SR/TB,afade=t=out:st=5.80:d=0.05[b];[o2]atrim=17.55:22.95,asetpts=N/SR/TB,afade=t=in:d=0.03,afade=t=out:st=5.35:d=0.05[c];[n2]atrim=6.05:10.37,asetpts=N/SR/TB,afade=t=in:d=0.03[d];[a][b][c][d]concat=n=4:v=0:a=1,apad=pad_dur=1.5[out]" -map "[out]" -ar 48000 -ac 1 $S/voice_yt.wav
