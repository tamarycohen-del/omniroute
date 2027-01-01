# One film out of the three Victor parts. Part 1 whole, part 2 from its frame 120 (the crash was already seen), part 3 whole.
import subprocess as sp,numpy as np,wave,sys
D='w2/out/'; P=[D+'victor_part1_youtube.mp4',D+'victor_part2_youtube_no_song.mp4',D+'victor_part3_youtube.mp4']
N=[1799,1753,3037]; CUT=120; X=6; R=48000; S=R//30
def au(f,n,g):
    a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)*10**(g/20)
    y=np.zeros((n*S,2)); m=min(len(a),n*S); y[:m]=a[:m]; return y
a,b,c=[au(f,n,g) for f,n,g in zip(P,N,(0,-.9,0))]; b=b[CUT*S:].copy(); k=X*S
r=np.linspace(0,np.pi/2,k)[:,None]
b[-480:]*=np.linspace(1,0,480)[:,None]
y=np.concatenate([a[:-k],a[-k:]*np.cos(r)+b[:k]*np.sin(r),b[k:],c]); F=sum(N)-CUT-X; assert len(y)==F*S
w=wave.open('full/a.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print(F,F/30)
j=(N[0]-X)/30
fc=(f'[0:v]settb=1/30,setpts=N,fps=30,format=yuv420p[a];[1:v]trim=start_frame={CUT},settb=1/30,setpts=N,fps=30,format=yuv420p[b];[2:v]settb=1/30,setpts=N,fps=30,format=yuv420p[c];'
    f'[a][b]xfade=transition=fade:duration={X/30}:offset={j}[ab];[ab]settb=1/30,setpts=N[ab2];[ab2][c]concat=n=2:v=1,format=yuv420p[v]')
col=['-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv'] if 'bt709' in sys.argv else []
sp.run(['ffmpeg','-v','error','-stats','-y']+sum([['-i',p] for p in P],[])+['-i','full/a.wav','-filter_complex',fc,'-map','[v]','-map','3:a','-c:v','libx264','-preset','fast','-crf','16','-maxrate','14M','-bufsize','28M','-r','30','-pix_fmt','yuv420p']+col+['-c:a','aac','-b:a','256k','-movflags','+faststart','full/victor_full_film.mp4'],check=True)
