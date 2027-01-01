"""Full Victor film for YouTube: a CC BY track in the place of a song that YouTube blocks, on the same beat grid, entrance and loudness.
run from the scratchpad: swap_song.py <track.mp3> <track bpm> <out.wav>   needs full/a0.wav (film without the song), full/res.npy (the song alone, song_beat.py)"""
import sys,numpy as np,wave,subprocess as sp
from scipy.ndimage import gaussian_filter1d as gf
# .035: measured lag of Motherlode's beat against the old song
R=48000; A,B,BPM=61.0,112.95,90.85; trk,bpm,out=sys.argv[1],float(sys.argv[2]),sys.argv[3]
w=wave.open('full/a0.wav'); y=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float64)/32768; r=np.load('full/res.npy').astype(np.float64)
x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',trk,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
first=lambda v,t0,thr:t0+np.argmax(np.sqrt(np.convolve(v[int(t0*R):int((t0+4)*R)]**2,np.ones(240)/240,'same'))>thr)/R
s0=first(r,61.0,.045); m0=first(x.mean(1),0,.10); print('song enters %.3f, track starts %.3f'%(s0,m0))
n=int((B-s0)*R); t=(m0+.035)*R+np.arange(-240,n)*(BPM/bpm); m=np.stack([np.interp(t,np.arange(len(x)),x[:,c],left=0) for c in(0,1)],1); i0=int(s0*R)-240
lev=lambda v,s:np.sqrt(gf(v**2,s*R/50)+1e-9)
blk=lambda v:np.sqrt((v[:len(v)//960*960].reshape(-1,960)**2).mean(1)); q=blk(r[i0:i0+len(m)]); z=blk(m.mean(1)); G=np.sqrt(gf(q**2,75)/(gf(z**2,75)+1e-9)); G=np.clip(G,np.median(G)*.6,np.median(G)*1.5); g=np.interp(np.arange(len(m)),np.arange(len(G))*960+480,G)
f=np.ones(len(m)); f[:240]=np.linspace(0,1,240); f[-int(.35*R):]=np.cos(np.linspace(0,np.pi/2,int(.35*R))); m*=(g*f)[:,None]
k=np.ones(len(y)); k[i0:i0+len(m)]=.9; k=gf(k,2400); o=y*k[:,None]; o[i0:i0+len(m)]+=m
pk=np.abs(o).max(1); need=np.minimum(1,.93/np.maximum(pk,1e-9)); from scipy.ndimage import minimum_filter1d as mf; o*=gf(mf(need,481),120)[:,None]
w=wave.open(out,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes()); w.close(); print('gain',20*np.log10(np.median(G)),'peak',np.abs(o).max())
