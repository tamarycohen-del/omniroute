# One film out of the three Victor parts. Part 1 whole, part 2 from its frame 120 (the crash was already seen), the linking scene (link.js), part 3 whole.
# run from the scratchpad: join_victor_parts.py <out.mp4> [song]   (song = part 2 with its own song; without it, the version YouTube did not block)
import subprocess as sp,numpy as np,wave,sys
D='w2/out/'; P=[D+'victor_part1_youtube.mp4',D+'victor_part2_youtube_no_song.mp4',D+'victor_part3_youtube.mp4']; L='link/fr/f%04d.jpg'
N=[1799,1712,3037]   # part 2 stops at 1712 of 1753 frames: before the "NOW THERE ARE TWO" title (owner: without it)
NL=258; CUT=120; X=6; R=48000; S=R//30
def au(f,n,g,lag=0):
    a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)*10**(g/20)
    a=np.concatenate([np.zeros((lag,2)),a]); y=np.zeros((n*S,2)); m=min(len(a),n*S); y[:m]=a[:m]; return y
def sound(song):
    a,l,c=au(P[0],N[0],0),au('link/link2.wav',NL,0),au(P[2],N[2],0); b=au(D+'victor_part2_youtube.mp4',N[1],0,int(.0257*R)) if song else au(P[1],N[1],-.9); b=b[CUT*S:N[1]*S].copy(); k=X*S
    r=np.linspace(0,np.pi/2,k)[:,None]; b[-3840:]*=np.linspace(1,0,3840)[:,None]; l[-240:]*=np.linspace(1,0,240)[:,None]
    y=np.concatenate([a[:-k],a[-k:]*np.cos(r)+b[:k]*np.sin(r),b[k:],l,c]); assert len(y)==(sum(N)+NL-CUT-X)*S
    f='full/a%d.wav'%song; w=wave.open(f,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); w.close(); return f
out=sys.argv[1]; A=sound(int('song' in sys.argv))
if 'video=' in ' '.join(sys.argv):   # same picture, other sound: no second encode
    v=[x[6:] for x in sys.argv if x.startswith('video=')][0]; sp.run(['ffmpeg','-v','error','-y','-i',v,'-i',A,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',out],check=True); sys.exit()
j=(N[0]-X)/30; q=lambda i,o,t='':f'[{i}:v]{t}settb=1/30,setpts=N,fps=30,format=yuv420p[{o}];'
fc=(q(0,'a')+q(1,'b',f'trim=start_frame={CUT}:end_frame={N[1]},')+q(2,'l','scale=1080:1920:flags=lanczos:out_range=tv:out_color_matrix=bt601,setsar=1,')+q(3,'c','setsar=1,')+
    f'[a][b]xfade=transition=fade:duration={X/30}:offset={j}[ab];[ab]settb=1/30,setpts=N,format=yuv420p,setsar=1[ab2];[ab2][l][c]concat=n=3:v=1,format=yuv420p[v]')
sp.run(['ffmpeg','-v','error','-y','-i',P[0],'-i',P[1],'-framerate','30','-i',L,'-i',P[2],'-i',A,'-filter_complex',fc,'-map','[v]','-map','4:a','-c:v','libx264','-preset','fast','-crf','17','-maxrate','14M','-bufsize','28M','-r','30','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart',out],check=True)
